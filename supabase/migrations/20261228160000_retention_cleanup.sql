-- B-0008: api_rate_limits e audit_logs só cresciam. Prazos seguem a Política de Privacidade
-- (LP, seção "5. Retenção de dados"):
--   * contadores de limite de uso "até 24 horas": a maior janela usada pelas Edge Functions é de
--     86.400 s (keep-alive), então uma janela iniciada há mais de 1 dia já terminou e pode sair;
--   * audit_logs registra concessões/revogações de plano, pontos, vouchers e disputas, ou seja,
--     trilha de pagamento: "Registros fiscais e de pagamento: 5 anos".
-- Roda de hora em hora pelo pg_cron. Só o service_role (e o próprio cron, como postgres) executa.
create or replace function public.purge_expired_operational_rows()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  rate_rows integer;
  audit_rows integer;
begin
  delete from public.api_rate_limits where window_started_at < now() - interval '1 day';
  get diagnostics rate_rows = row_count;
  delete from public.audit_logs where created_at < now() - interval '5 years';
  get diagnostics audit_rows = row_count;
  return jsonb_build_object('apiRateLimits', rate_rows, 'auditLogs', audit_rows);
end;
$$;
revoke all on function public.purge_expired_operational_rows() from public, anon, authenticated;
grant execute on function public.purge_expired_operational_rows() to service_role;

create index if not exists idx_api_rate_limits_window on public.api_rate_limits(window_started_at);
create index if not exists idx_audit_logs_created on public.audit_logs(created_at);

-- pg_cron existe em todo projeto Supabase; fora dele (PGlite nos testes, Postgres puro) o agendamento
-- é pulado com aviso em vez de quebrar a migration. cron.schedule com o mesmo nome substitui o job,
-- então reaplicar é idempotente.
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron with schema pg_catalog;
    perform cron.schedule('purge-expired-operational-rows', '17 * * * *', 'select public.purge_expired_operational_rows()');
  else
    raise notice 'pg_cron indisponivel: agende public.purge_expired_operational_rows() manualmente';
  end if;
end;
$$;

-- Reverter: select cron.unschedule('purge-expired-operational-rows');
-- drop function public.purge_expired_operational_rows();
