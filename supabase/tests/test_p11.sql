-- pruebas de la parte 11 (todo dentro de una transacción que se deshace)
do $t$
declare pid uuid := gen_random_uuid(); k text := 'PRUEBA-P11-XYZ'; r jsonb; c int; ok boolean;
begin
  insert into harf.perfiles(id, clave_hash, apodo) values (pid, harf.hash(k), 'p11');
  -- lote de repasos: 2 nuevos, uno repetido
  r := public.harf_sync_review_batch(pid, k, 'dev1', '[{"eid":"a1","l":"tr","k":"s:merhaba","ok":true,"b":2,"due":1797800000000,"t":1797700000000},{"eid":"a2","l":"tr","k":"s:merhaba","ok":false,"b":1,"due":1797710000000,"t":1797600000000},{"eid":"a1","l":"tr","k":"s:merhaba","ok":true,"b":2,"t":1797700000000}]'::jsonb);
  if (r->>'nuevos')::int <> 2 then raise exception 'nuevos %', r; end if;
  select caja into c from harf.srs_estado where perfil_id = pid and item = 's:merhaba';
  if c <> 2 then raise exception 'gana el evento más reciente, caja=%', c; end if;
  r := public.harf_sync_review_batch(pid, k, 'dev1', '[{"eid":"a1","l":"tr","k":"s:merhaba","ok":true,"b":2,"t":1797700000000}]'::jsonb);
  if (r->>'nuevos')::int <> 0 then raise exception 'idempotencia %', r; end if;
  -- solo agregar
  begin update harf.review_events set ok = false where perfil_id = pid; raise exception 'dejó editar';
  exception when insufficient_privilege then null; end;
  -- respaldo viejo no pisa
  r := public.harf_guardar(pid, k, '{"app":"harf","updatedAt":1797700000000,"data":{"prog":{"tr":{"0":{"done":true}}}}}'::jsonb);
  r := public.harf_guardar(pid, k, '{"app":"harf","updatedAt":1797600000000,"data":{"prog":{"tr":{"0":{"done":false}}}}}'::jsonb);
  if (r->>'viejo')::boolean is not true then raise exception 'no detectó viejo %', r; end if;
  if (select harf.snap_t(snap) from harf.estado where perfil_id = pid) <> 1797700000000 then raise exception 'lo pisó'; end if;
  select count(*) into c from harf.estado_hist where perfil_id = pid and motivo = 'llego_viejo'; if c <> 1 then raise exception 'hist %', c; end if;
  r := public.harf_guardar(pid, k, '{"app":"harf","updatedAt":1797700300000,"data":{}}'::jsonb);
  if (r->>'viejo')::boolean then raise exception 'dentro del margen no es viejo'; end if;
  -- clave mala
  begin r := public.harf_sync_review_batch(pid, 'MALA', 'd', '[]'::jsonb); raise exception 'aceptó clave mala';
  exception when invalid_authorization_specification then null; end;
  -- borrar cuenta
  begin r := public.harf_borrar_cuenta(pid, k, 'no'); raise exception 'borró sin confirmar';
  exception when invalid_parameter_value then null; end;
  r := public.harf_borrar_cuenta(pid, k, 'BORRAR');
  if exists(select 1 from harf.perfiles where id = pid) or exists(select 1 from harf.review_events where perfil_id = pid) then raise exception 'quedó algo'; end if;
  raise notice 'p11 ok';
end $t$;
