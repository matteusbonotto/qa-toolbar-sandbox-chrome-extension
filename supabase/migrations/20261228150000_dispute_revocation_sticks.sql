-- B-0006: um chargeback (charge.dispute.created) revogava o grant da assinatura, mas o próximo
-- customer.subscription.updated / invoice.* rodava sync_stripe_subscription, que zerava revoked_at e
-- devolvia o acesso pago com a disputa ainda aberta. Agora cada disputa fica registrada em
-- payment_disputes e sync_stripe_subscription não reativa o grant enquanto o usuário tiver alguma
-- disputa que não terminou a favor do vendedor. Só 'won' e 'warning_closed' (consulta encerrada sem
-- virar chargeback) liberam; qualquer outro status, inclusive um que o Stripe invente no futuro,
-- continua bloqueando (fail closed). A assinatura no Stripe não é cancelada aqui.
create table if not exists public.payment_disputes (
  id uuid primary key default gen_random_uuid(),
  -- ON DELETE SET NULL: registro financeiro sobrevive anonimizado à exclusão da conta (LGPD art. 16).
  user_id uuid references auth.users(id) on delete set null,
  provider_dispute_id text not null unique,
  provider_charge_id text,
  status text not null check (char_length(status) between 1 and 60),
  reason text,
  amount_minor bigint check (amount_minor is null or amount_minor >= 0),
  currency text check (currency is null or currency ~ '^[a-z]{3}$'),
  last_provider_event_created bigint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_payment_disputes_user on public.payment_disputes(user_id);

alter table public.payment_disputes enable row level security;
revoke all on public.payment_disputes from anon, authenticated;
drop policy if exists "founder reads payment_disputes" on public.payment_disputes;
create policy "founder reads payment_disputes" on public.payment_disputes for select using (public.is_founder());

-- Chamada só pelo stripe-webhook (service_role). Eventos fora de ordem não regridem o status: o mais
-- novo (event.created) vence. Se o status atual bloqueia, revoga os grants de assinatura do usuário.
create or replace function public.record_stripe_dispute(
  target_user_id uuid,
  dispute_id text,
  charge_id text,
  dispute_status text,
  dispute_reason text,
  dispute_amount_minor bigint,
  dispute_currency text,
  provider_event_created bigint
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_status text;
begin
  if target_user_id is null or dispute_id !~ '^[a-z]{2,4}_[A-Za-z0-9]+$'
    or dispute_status is null or char_length(dispute_status) not between 1 and 60
    or provider_event_created is null then
    raise exception 'invalid_dispute';
  end if;
  insert into public.payment_disputes (
    user_id, provider_dispute_id, provider_charge_id, status, reason, amount_minor, currency, last_provider_event_created
  ) values (
    target_user_id, dispute_id, charge_id, dispute_status, left(dispute_reason, 120), dispute_amount_minor,
    lower(dispute_currency), provider_event_created
  )
  on conflict (provider_dispute_id) do update set
    status = excluded.status, reason = excluded.reason, amount_minor = excluded.amount_minor,
    currency = excluded.currency, last_provider_event_created = excluded.last_provider_event_created,
    updated_at = now()
  where public.payment_disputes.last_provider_event_created <= excluded.last_provider_event_created;

  select status into current_status from public.payment_disputes where provider_dispute_id = dispute_id;
  if current_status not in ('won', 'warning_closed') then
    update public.entitlement_grants set revoked_at = now()
    where user_id = target_user_id and source = 'subscription' and revoked_at is null;
  end if;
  insert into public.audit_logs (actor_id, action, target_type, target_id, metadata)
  values (null, 'billing.dispute_recorded', 'payment_dispute', dispute_id,
    jsonb_build_object('userId', target_user_id, 'status', current_status));
  return current_status not in ('won', 'warning_closed');
end;
$$;
revoke all on function public.record_stripe_dispute(uuid, text, text, text, text, bigint, text, bigint) from public, anon, authenticated;
grant execute on function public.record_stripe_dispute(uuid, text, text, text, text, bigint, text, bigint) to service_role;

create or replace function public.sync_stripe_subscription(
  target_user_id uuid,
  target_plan_id uuid,
  stripe_subscription_id text,
  stripe_price_id text,
  subscription_status text,
  billing_interval text,
  period_start timestamptz,
  period_end timestamptz,
  will_cancel boolean,
  canceled_timestamp timestamptz,
  provider_event_created bigint
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  subscription_row_id uuid;
  previous_event bigint;
  previous_user_id uuid;
  disputed boolean;
begin
  if subscription_status not in ('incomplete', 'incomplete_expired', 'trialing', 'active', 'past_due', 'canceled', 'unpaid', 'paused')
    or billing_interval not in ('monthly', 'yearly') then
    raise exception 'invalid_subscription_state';
  end if;
  select id, last_provider_event_created, user_id into subscription_row_id, previous_event, previous_user_id
  from public.subscriptions where provider_subscription_id = stripe_subscription_id for update;
  if previous_user_id is not null and previous_user_id <> target_user_id then
    raise exception 'subscription_user_mismatch';
  end if;
  if previous_event is not null and previous_event > provider_event_created then return false; end if;

  insert into public.subscriptions (
    user_id, plan_id, provider, provider_subscription_id, provider_price_id, billing_cycle,
    status, current_period_start, current_period_end, cancel_at_period_end, canceled_at, last_provider_event_created
  ) values (
    target_user_id, target_plan_id, 'stripe', stripe_subscription_id, stripe_price_id, billing_interval,
    subscription_status, period_start, period_end, coalesce(will_cancel, false), canceled_timestamp, provider_event_created
  )
  on conflict (provider_subscription_id) do update set
    plan_id = excluded.plan_id, provider_price_id = excluded.provider_price_id,
    billing_cycle = excluded.billing_cycle, status = excluded.status,
    current_period_start = excluded.current_period_start, current_period_end = excluded.current_period_end,
    cancel_at_period_end = excluded.cancel_at_period_end, canceled_at = excluded.canceled_at,
    last_provider_event_created = excluded.last_provider_event_created;

  -- Disputa aberta ou perdida: o grant continua existindo (período atualizado) mas revogado.
  disputed := exists (
    select 1 from public.payment_disputes
    where user_id = target_user_id and status not in ('won', 'warning_closed')
  );
  if subscription_status in ('trialing', 'active', 'past_due') then
    insert into public.entitlement_grants (user_id, plan_id, source, source_reference, starts_at, expires_at, revoked_at)
    values (target_user_id, target_plan_id, 'subscription', stripe_subscription_id, coalesce(period_start, now()), period_end,
      case when disputed then now() end)
    on conflict (user_id, source, source_reference) where source_reference is not null
    do update set plan_id = excluded.plan_id, starts_at = excluded.starts_at,
      expires_at = excluded.expires_at,
      revoked_at = case when disputed then coalesce(public.entitlement_grants.revoked_at, now()) end;
  else
    update public.entitlement_grants set revoked_at = coalesce(revoked_at, now())
    where user_id = target_user_id and source = 'subscription' and source_reference = stripe_subscription_id;
  end if;
  return true;
end;
$$;
revoke all on function public.sync_stripe_subscription(uuid, uuid, text, text, text, text, timestamptz, timestamptz, boolean, timestamptz, bigint) from public, anon, authenticated;
grant execute on function public.sync_stripe_subscription(uuid, uuid, text, text, text, text, timestamptz, timestamptz, boolean, timestamptz, bigint) to service_role;

-- Reverter: restaurar sync_stripe_subscription de 20260717010000_bootstrap.sql e
-- drop function public.record_stripe_dispute(uuid, text, text, text, text, bigint, text, bigint); drop table public.payment_disputes;
