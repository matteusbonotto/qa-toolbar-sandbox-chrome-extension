-- activate_free_trial() roda a cada login (auth-sign-in). O ramo "on conflict" zerava revoked_at e
-- ressuscitava um teste grátis revogado pelo Admin ou cancelado pelo usuário (cancel-access).
-- Agora só renova um grant ainda não revogado; revogado continua revogado e a função responde
-- free_trial_unavailable, que os dois chamadores já tratam como "sem teste".
create or replace function public.activate_free_trial(target_user_id uuid)
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  free_plan_id uuid;
  trial_end timestamptz;
begin
  select id into free_plan_id from public.plans where key = 'release-manager' and is_active;
  select trial_ends_at into trial_end from public.profiles where id = target_user_id for update;
  if free_plan_id is null or trial_end is null or trial_end <= now() then
    raise exception 'free_trial_unavailable';
  end if;
  if exists (
    select 1 from public.entitlement_grants
    where user_id = target_user_id and revoked_at is null
      and starts_at <= now() and (expires_at is null or expires_at > now())
      and source <> 'trial'
  ) then
    raise exception 'active_entitlement_exists';
  end if;
  insert into public.entitlement_grants (user_id, plan_id, source, source_reference, expires_at)
  values (target_user_id, free_plan_id, 'trial', 'initial-free-trial', trial_end)
  on conflict (user_id, source, source_reference) where source_reference is not null
  do update set plan_id = excluded.plan_id, expires_at = excluded.expires_at
  where public.entitlement_grants.revoked_at is null;
  if not found then
    raise exception 'free_trial_unavailable';
  end if;
  return trial_end;
end;
$$;
revoke all on function public.activate_free_trial(uuid) from public, anon, authenticated;
grant execute on function public.activate_free_trial(uuid) to service_role;
