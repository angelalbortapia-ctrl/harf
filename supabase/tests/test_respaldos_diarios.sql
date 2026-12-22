-- copias por día: se queda la última de cada día de los últimos 14 días con uso y las 10 más nuevas (correr dentro de una transacción que se deshace)
do $t$
declare pid uuid := gen_random_uuid(); otro uuid := gen_random_uuid(); k text := 'PRUEBA-DIAS-XYZ'; r jsonb; c int; d int; i int; t0 bigint := 1797000000000;
begin
  insert into harf.perfiles(id, clave_hash, apodo) values (pid, harf.hash(k), 'dias'), (otro, harf.hash('OTRO-PERFIL-XYZ'), 'otro');
  insert into harf.estado_hist(perfil_id, snap, motivo, guardado_at) values (otro, '{"app":"harf"}', 'reemplazado', now() - interval '90 days');
  -- 20 días de uso con 15 guardados cada uno
  for d in reverse 20..1 loop
    for i in 1..15 loop
      r := public.harf_guardar(pid, k, jsonb_build_object('app','harf','updatedAt',t0 + ((20 - d) * 100 + i) * 700000,'data',jsonb_build_object('xp', (20 - d) * 100 + i)));
    end loop;
    -- lo recién guardado pasa a ser de hace d días
    update harf.estado_hist set guardado_at = date_trunc('day', now() at time zone 'America/Mexico_City') at time zone 'America/Mexico_City' - d * interval '1 day' + interval '9 hours' + id * interval '1 second'
      where perfil_id = pid and guardado_at = now();
  end loop;
  -- hoy, 30 guardados seguidos
  for i in 1..30 loop
    r := public.harf_guardar(pid, k, jsonb_build_object('app','harf','updatedAt',t0 + (2100 + i) * 700000,'data',jsonb_build_object('xp', 2100 + i)));
  end loop;
  select count(*) into c from harf.estado_hist where perfil_id = pid and guardado_at = now(); if c <> 10 then raise exception 'de hoy quedan 10, hay %', c; end if;
  select count(distinct (guardado_at at time zone 'America/Mexico_City')::date) into c from harf.estado_hist where perfil_id = pid; if c <> 14 then raise exception 'días con copia: %', c; end if;
  select count(*) into c from harf.estado_hist where perfil_id = pid; if c <> 23 then raise exception 'copias: %', c; end if;
  -- la de ayer es la última de ayer (el guardado 15 reemplazó al 14)
  select (snap#>>'{data,xp}')::int into c from harf.estado_hist where perfil_id = pid and guardado_at < now() order by guardado_at desc, id desc limit 1;
  if c <> 1914 then raise exception 'ayer quedó %', c; end if;
  select count(*) into c from harf.estado_hist where perfil_id = otro; if c <> 1 then raise exception 'tocó a otro perfil'; end if;
  raise notice 'respaldos por día ok';
end $t$;
