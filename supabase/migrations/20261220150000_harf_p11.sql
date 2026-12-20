-- Harf · parte 11: repasos como eventos (sin pisar), historial de respaldos, borrar cuenta, vista de uso.
-- Solo esquema harf y funciones public.harf_*. No toca avera ni cabina.

-- 1) Repasos: un renglón por respuesta, solo se agrega (idempotente por perfil + eid).
create table if not exists harf.review_events(
  perfil_id uuid not null references harf.perfiles(id) on delete cascade,
  eid text not null,
  idioma text not null,
  item text not null,
  ok boolean,
  caja int,
  vence timestamptz,
  ms int,
  at timestamptz not null,
  aparato text,
  recibido_at timestamptz not null default now(),
  primary key(perfil_id, eid)
);
alter table harf.review_events enable row level security;
revoke all on harf.review_events from anon, authenticated;
create index if not exists review_events_item_idx on harf.review_events(perfil_id, idioma, item, at desc);
comment on table harf.review_events is 'Respuestas de repaso (SRS), una por evento. Solo se agregan; no se editan ni se borran salvo al borrar la cuenta.';

create or replace function harf.solo_agregar() returns trigger language plpgsql set search_path = '' as $$
begin
  if coalesce(current_setting('harf.borrando', true), '') = '1' then
    return case when tg_op = 'DELETE' then old else new end;
  end if;
  raise exception 'harf: review_events solo acepta altas' using errcode = '42501';
end $$;
drop trigger if exists review_events_solo_agregar on harf.review_events;
create trigger review_events_solo_agregar before update or delete on harf.review_events
  for each row execute function harf.solo_agregar();

-- 2) Estado de repaso por elemento, calculado de los eventos (gana el más reciente por fecha del evento).
create table if not exists harf.srs_estado(
  perfil_id uuid not null references harf.perfiles(id) on delete cascade,
  idioma text not null,
  item text not null,
  caja int,
  vence timestamptz,
  aciertos int not null default 0,
  fallos int not null default 0,
  ult_at timestamptz not null,
  primary key(perfil_id, idioma, item)
);
alter table harf.srs_estado enable row level security;
revoke all on harf.srs_estado from anon, authenticated;

-- 3) Lote de repasos en una sola transacción (cola sin conexión del celular).
create or replace function public.harf_sync_review_batch(p_id uuid, p_key text, p_dev text, p_batch jsonb, p_desde timestamptz default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare e jsonb; n int := 0; v_at timestamptz; v_ok boolean; v_l text; v_it text; v_eid text; out jsonb;
begin
  if not harf.ok(p_id, p_key) then raise exception 'harf: clave' using errcode = '28000'; end if;
  if jsonb_typeof(p_batch) <> 'array' or jsonb_array_length(p_batch) > 500 then
    raise exception 'harf: lote no válido' using errcode = '22023'; end if;
  for e in select value from jsonb_array_elements(p_batch) loop
    if jsonb_typeof(e) <> 'object' then continue; end if;
    v_eid := left(coalesce(e->>'eid',''), 48); v_l := left(coalesce(e->>'l',''), 5); v_it := left(coalesce(e->>'k',''), 160);
    if v_eid = '' or v_l = '' or v_it = '' then continue; end if;
    v_at := case when (e->>'t') ~ '^\d{12,14}$' then to_timestamp((e->>'t')::bigint / 1000.0) else now() end;
    if v_at > now() + interval '1 day' or v_at < now() - interval '400 days' then v_at := now(); end if;
    v_ok := case when jsonb_typeof(e->'ok') = 'boolean' then (e->>'ok')::boolean end;
    insert into harf.review_events(perfil_id, eid, idioma, item, ok, caja, vence, ms, at, aparato)
    values (p_id, v_eid, v_l, v_it, v_ok,
      case when (e->>'b') ~ '^\d{1,2}$' then (e->>'b')::int end,
      case when (e->>'due') ~ '^\d{12,14}$' then to_timestamp((e->>'due')::bigint / 1000.0) end,
      case when (e->>'ms') ~ '^\d{1,7}$' then (e->>'ms')::int end,
      v_at, harf.cut(p_dev, 12))
    on conflict (perfil_id, eid) do nothing;
    if not found then continue; end if;
    n := n + 1;
    insert into harf.srs_estado as s(perfil_id, idioma, item, caja, vence, aciertos, fallos, ult_at)
    values (p_id, v_l, v_it,
      case when (e->>'b') ~ '^\d{1,2}$' then (e->>'b')::int end,
      case when (e->>'due') ~ '^\d{12,14}$' then to_timestamp((e->>'due')::bigint / 1000.0) end,
      case when v_ok then 1 else 0 end, case when v_ok = false then 1 else 0 end, v_at)
    on conflict (perfil_id, idioma, item) do update set
      aciertos = s.aciertos + excluded.aciertos,
      fallos = s.fallos + excluded.fallos,
      caja = case when excluded.ult_at >= s.ult_at then coalesce(excluded.caja, s.caja) else s.caja end,
      vence = case when excluded.ult_at >= s.ult_at then coalesce(excluded.vence, s.vence) else s.vence end,
      ult_at = greatest(s.ult_at, excluded.ult_at);
  end loop;
  select coalesce(jsonb_agg(jsonb_build_object('l', idioma, 'k', item, 'b', caja,
           'due', (extract(epoch from vence) * 1000)::bigint, 'at', (extract(epoch from ult_at) * 1000)::bigint)), '[]'::jsonb)
    into out from (select * from harf.srs_estado where perfil_id = p_id and (p_desde is null or ult_at > p_desde) order by ult_at desc limit 3000) x;
  update harf.perfiles set visto_at = now() where id = p_id;
  return jsonb_build_object('ok', true, 'nuevos', n, 'estado', out, 'ahora', (extract(epoch from now()) * 1000)::bigint);
end $$;
revoke all on function public.harf_sync_review_batch(uuid, text, text, jsonb, timestamptz) from public;
grant execute on function public.harf_sync_review_batch(uuid, text, text, jsonb, timestamptz) to anon, service_role;

-- 4) Respaldos: un respaldo más de 10 min más viejo ya no pisa uno más nuevo (10 min de margen por relojes desfasados); cada versión reemplazada se guarda (últimas 10).
create table if not exists harf.estado_hist(
  id bigint generated always as identity primary key,
  perfil_id uuid not null references harf.perfiles(id) on delete cascade,
  snap jsonb not null,
  motivo text not null,
  guardado_at timestamptz not null default now()
);
alter table harf.estado_hist enable row level security;
revoke all on harf.estado_hist from anon, authenticated;
create index if not exists estado_hist_perfil_idx on harf.estado_hist(perfil_id, guardado_at desc);

create or replace function harf.snap_t(s jsonb) returns bigint language sql immutable set search_path = '' as $$
  select case when (s->>'updatedAt') ~ '^\d{12,14}$' then (s->>'updatedAt')::bigint else 0 end
$$;

create or replace function public.harf_guardar(p_id uuid, p_key text, p_snap jsonb, p_ver text default null, p_plat text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare d jsonb; l text; u text; b jsonb; n int := 0; prev jsonb; viejo boolean := false;
begin
  if not harf.ok(p_id, p_key) then raise exception 'harf: clave' using errcode = '28000'; end if;
  if p_snap is null or jsonb_typeof(p_snap) <> 'object' or coalesce(p_snap->>'app','') <> 'harf' then
    raise exception 'harf: estado no válido' using errcode = '22023'; end if;
  if pg_column_size(p_snap) > 3000000 then raise exception 'harf: estado muy grande' using errcode = '54000'; end if;
  d := coalesce(p_snap->'data', '{}'::jsonb);

  select snap into prev from harf.estado where perfil_id = p_id for update;
  if prev is not null and harf.snap_t(p_snap) > 0 and harf.snap_t(p_snap) < harf.snap_t(prev) - 600000 then
    viejo := true;  -- llegó un respaldo más viejo que el guardado: se archiva, no pisa
    insert into harf.estado_hist(perfil_id, snap, motivo) values (p_id, p_snap, 'llego_viejo');
  else
    if prev is not null then insert into harf.estado_hist(perfil_id, snap, motivo) values (p_id, prev, 'reemplazado'); end if;
    insert into harf.estado(perfil_id, snap) values (p_id, p_snap)
    on conflict (perfil_id) do update set snap = excluded.snap, actualizado_at = now();
  end if;
  delete from harf.estado_hist where perfil_id = p_id and id not in
    (select id from harf.estado_hist where perfil_id = p_id order by guardado_at desc, id desc limit 10);

  update harf.perfiles set
    apodo = coalesce(harf.cut(p_snap#>>'{profile,name}',20), apodo),
    avatar = coalesce(case when (p_snap#>>'{profile,av}') ~ '^\d+$' then (p_snap#>>'{profile,av}')::int end, avatar),
    idioma = case when viejo then idioma else coalesce(harf.cut(d->>'lang',5), idioma) end,
    modo = coalesce(harf.cut(p_snap->>'mode',12), modo),
    xp = case when not viejo and (d->>'xp') ~ '^\d+$' then greatest(xp, (d->>'xp')::int) else xp end,
    racha = case when not viejo and (d->>'streak') ~ '^\d+$' then (d->>'streak')::int else racha end,
    version_app = coalesce(harf.cut(p_ver,20), version_app),
    plataforma = coalesce(harf.cut(p_plat,20), plataforma),
    visto_at = now(), guardado_at = now()
  where id = p_id;

  -- harf.progreso: solo suma (hecha nunca vuelve a falso); va por índice como lo guarda la app
  if not viejo and jsonb_typeof(d->'prog') = 'object' then
    for l, b in select key, value from jsonb_each(d->'prog') loop
      if jsonb_typeof(b) <> 'object' then continue; end if;
      for u in select key from jsonb_each(b) loop
        if u !~ '^\d+$' or jsonb_typeof(b->u) <> 'object' then continue; end if;
        insert into harf.progreso as p (perfil_id, idioma, unidad, hecha, mejor, partes, hecha_at)
        values (p_id, left(l,5), u::int, coalesce(b->u->>'done' = 'true', false),
          case when (b->u->>'best') ~ '^[0-9.]+$' then (b->u->>'best')::numeric end,
          case when jsonb_typeof(b->u->'parts') = 'array'
               then array(select coalesce(x::text = 'true', false) from jsonb_array_elements(b->u->'parts') x) end,
          case when b->u->>'done' = 'true' then now() end)
        on conflict (perfil_id, idioma, unidad) do update set
          hecha = p.hecha or excluded.hecha,
          mejor = greatest(p.mejor, excluded.mejor),
          partes = coalesce(excluded.partes, p.partes),
          hecha_at = coalesce(p.hecha_at, excluded.hecha_at),
          actualizado_at = now()
        where p.hecha is distinct from (p.hecha or excluded.hecha)
           or p.mejor is distinct from greatest(p.mejor, excluded.mejor)
           or p.partes is distinct from coalesce(excluded.partes, p.partes);
        n := n + 1;
      end loop;
    end loop;
  end if;
  return jsonb_build_object('ok', true, 'unidades', n, 'viejo', viejo);
end $$;

-- 5) Borrar la cuenta: todo lo del perfil, en una transacción. Pide la clave y la palabra BORRAR.
create or replace function public.harf_borrar_cuenta(p_id uuid, p_key text, p_confirma text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare r jsonb := '{}'::jsonb; c int;
begin
  if not harf.ok(p_id, p_key) then raise exception 'harf: clave' using errcode = '28000'; end if;
  if coalesce(p_confirma,'') <> 'BORRAR' then raise exception 'harf: falta confirmar' using errcode = '22023'; end if;
  perform set_config('harf.borrando', '1', true);
  delete from harf.review_events where perfil_id = p_id; get diagnostics c = row_count; r := r || jsonb_build_object('repasos', c);
  delete from harf.srs_estado where perfil_id = p_id;
  delete from harf.estado_hist where perfil_id = p_id;
  delete from harf.eventos where perfil_id = p_id; get diagnostics c = row_count; r := r || jsonb_build_object('eventos', c);
  delete from harf.progreso where perfil_id = p_id;
  delete from harf.estado where perfil_id = p_id;
  delete from harf.ia_uso where perfil_id = p_id;
  delete from harf.voz_uso where perfil_id = p_id;
  delete from harf.avisos where perfil_id = p_id;
  delete from harf.perfiles where id = p_id;
  return jsonb_build_object('ok', true, 'borrado', r);
end $$;
revoke all on function public.harf_borrar_cuenta(uuid, text, text) from public;
grant execute on function public.harf_borrar_cuenta(uuid, text, text) to anon, service_role;

-- 6) Índices para lo que más se consulta.
create index if not exists eventos_perfil_at_idx on harf.eventos(perfil_id, at desc);
create index if not exists eventos_ver_idx on harf.eventos(version_app, at desc);

-- 7) Vista de uso diario (sin texto de nadie), se refresca una vez al día.
create materialized view if not exists harf.uso_diario as
  select dia, idioma, count(distinct perfil_id) as perfiles,
         count(*) filter (where ev = 'lec_fin') as lecciones,
         count(*) filter (where ev = 'paso') as pasos,
         count(*) filter (where ev = 'paso' and ok = false) as fallos
  from harf.eventos group by dia, idioma with data;
create unique index if not exists uso_diario_idx on harf.uso_diario(dia, idioma);
revoke all on harf.uso_diario from anon, authenticated;
select cron.schedule('harf-uso-diario', '15 12 * * *', $c$refresh materialized view concurrently harf.uso_diario$c$);
