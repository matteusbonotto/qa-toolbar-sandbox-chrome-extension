-- Preços em várias moedas (decisão D-0006: BRL, USD e EUR).
-- Cada Stripe Price continua com moeda base (stripe_prices.currency / amount_minor, hoje brl) e
-- ganha currency_options no Stripe. currency_amounts espelha essas opções para a LP exibir o valor
-- e para checkout-create-session aceitar só moedas que o Price realmente tem.
-- Formato: {"usd": 500, "eur": 500} (código ISO minúsculo -> valor em centavos, inteiro > 0).

create or replace function public.valid_currency_amounts(amounts jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select jsonb_typeof(amounts) = 'object' and not exists (
    select 1 from jsonb_each(amounts) as entry(key, value)
    where entry.key !~ '^[a-z]{3}$'
      or jsonb_typeof(entry.value) <> 'number'
      or (entry.value::text)::numeric <= 0
      or (entry.value::text)::numeric <> trunc((entry.value::text)::numeric)
  );
$$;

alter table public.stripe_prices
  add column if not exists currency_amounts jsonb not null default '{}'::jsonb;
alter table public.stripe_prices drop constraint if exists stripe_prices_currency_amounts_check;
alter table public.stripe_prices
  add constraint stripe_prices_currency_amounts_check check (public.valid_currency_amounts(currency_amounts));

-- Moeda real da sessão de Checkout (antes era sempre brl implícito).
alter table public.checkout_sessions
  add column if not exists currency text not null default 'brl';
alter table public.checkout_sessions drop constraint if exists checkout_sessions_currency_check;
alter table public.checkout_sessions
  add constraint checkout_sessions_currency_check check (currency ~ '^[a-z]{3}$');

-- configure_stripe_price ganha currency_amounts (default '{}' mantém chamadas de 4 argumentos).
drop function if exists public.configure_stripe_price(text, text, text, bigint);
create or replace function public.configure_stripe_price(
  plan_key_input text,
  billing_cycle_input text,
  provider_price_id_input text,
  amount_minor_input bigint,
  currency_amounts_input jsonb default '{}'::jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_plan_id uuid;
  configured_id uuid;
begin
  select id into target_plan_id from public.plans where key = plan_key_input and is_active;
  if target_plan_id is null or billing_cycle_input not in ('monthly', 'yearly')
    or provider_price_id_input !~ '^price_[A-Za-z0-9]+$' or amount_minor_input <= 0
    or currency_amounts_input is null or not public.valid_currency_amounts(currency_amounts_input) then
    raise exception 'invalid_stripe_price_configuration';
  end if;
  insert into public.stripe_prices (plan_id, billing_cycle, provider_price_id, amount_minor, currency_amounts, is_active)
  values (target_plan_id, billing_cycle_input, provider_price_id_input, amount_minor_input, currency_amounts_input, true)
  on conflict (plan_id, billing_cycle) do update set
    provider_price_id = excluded.provider_price_id,
    amount_minor = excluded.amount_minor,
    currency_amounts = excluded.currency_amounts,
    is_active = true
  returning id into configured_id;
  return configured_id;
end;
$$;
revoke all on function public.configure_stripe_price(text, text, text, bigint, jsonb) from public, anon, authenticated;
grant execute on function public.configure_stripe_price(text, text, text, bigint, jsonb) to service_role;
