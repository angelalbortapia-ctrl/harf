-- Harf · copias del avance por día.
-- Antes: solo las 10 copias más nuevas. Como la app guarda cada pocos segundos, esas 10 cubrían de 40 segundos a 4 horas,
-- y si el avance se dañaba ya no había una copia de ayer. Ahora además se queda la última de cada día (14 días con uso).
-- Es la misma función harf_guardar; solo cambia lo que se borra. Correr después de 20261220150000_harf_p11.sql.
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
  -- se quedan las 10 copias más nuevas y la última de cada día de los últimos 14 días con uso (hora de México)
  delete from harf.estado_hist h using (
    select id, row_number() over (order by guardado_at desc, id desc) n,
      row_number() over (partition by (guardado_at at time zone 'America/Mexico_City')::date order by guardado_at desc, id desc) del_dia,
      dense_rank() over (order by (guardado_at at time zone 'America/Mexico_City')::date desc) dia
    from harf.estado_hist where perfil_id = p_id) k
  where h.id = k.id and k.n > 10 and not (k.del_dia = 1 and k.dia <= 14);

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
