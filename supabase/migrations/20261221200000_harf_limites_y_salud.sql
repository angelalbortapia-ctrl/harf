-- C14 · límites contra abuso (aplicada el 21 dic 2026): 1,500 eventos por perfil cada 10 minutos y 40 perfiles nuevos por hora.
-- C13 · vista harf.salud_semanal: aperturas, errores, errores atrapados y web-vitals (p75) por versión en 7 días. Sin acceso desde la app.
-- Consulta: select * from harf.salud_semanal order by hasta desc;
create index if not exists eventos_perfil_rec_idx on harf.eventos (perfil_id, recibido_at desc);
create index if not exists perfiles_creado_idx on harf.perfiles (creado_at desc);
-- harf_eventos: antes del ciclo
--   select count(*) into v_rec from (select 1 from harf.eventos where perfil_id = p_id and recibido_at > now() - interval '10 minutes' limit 1500) x;
--   if v_rec >= 1500 then return jsonb_build_object('ok', true, 'nuevos', 0, 'limite', true); end if;
-- harf_hola: antes de crear un perfil
--   if (select count(*) from harf.perfiles where creado_at > now() - interval '1 hour') >= 40 then
--     raise exception 'harf: muchos perfiles nuevos, intenta en un rato' using errcode = '54000'; end if;
create or replace view harf.salud_semanal with (security_invoker = true) as
select version_app as version,
  count(*) filter (where ev = 'abrir') as aperturas,
  count(distinct perfil_id) as perfiles,
  count(*) filter (where ev = 'err') as errores,
  count(*) filter (where ev = 'err_atrapado') as errores_atrapados,
  percentile_disc(0.75) within group (order by (datos->>'v')::numeric) filter (where ev = 'vital' and datos->>'n' = 'LCP' and (datos->>'v') ~ '^\d+(\.\d+)?$') as lcp_p75_ms,
  percentile_disc(0.75) within group (order by (datos->>'v')::numeric) filter (where ev = 'vital' and datos->>'n' = 'INP' and (datos->>'v') ~ '^\d+(\.\d+)?$') as inp_p75_ms,
  percentile_disc(0.75) within group (order by (datos->>'v')::numeric) filter (where ev = 'vital' and datos->>'n' = 'FCP' and (datos->>'v') ~ '^\d+(\.\d+)?$') as fcp_p75_ms,
  min(recibido_at) as desde, max(recibido_at) as hasta
from harf.eventos where recibido_at > now() - interval '7 days'
group by version_app;
revoke all on harf.salud_semanal from anon, authenticated;
