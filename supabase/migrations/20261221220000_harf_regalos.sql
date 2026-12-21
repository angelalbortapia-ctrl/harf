-- M16 · regalos a tu pareja de estudio: un objeto de la tienda que aparece en su cuarto con tu nombre.
create table if not exists harf.regalos(
  id bigserial primary key,
  de uuid not null,
  para uuid not null,
  lang text not null check (lang in ('tr','ar','en','fr','zh')),
  item text not null check (item ~ '^[a-z]{2,20}$'),
  de_nombre text not null default '',
  creado_at timestamptz not null default now(),
  recibido_at timestamptz
);
alter table harf.regalos enable row level security;
revoke all on harf.regalos from anon, authenticated;
create index if not exists regalos_para_idx on harf.regalos(para) where recibido_at is null;
create index if not exists regalos_de_idx on harf.regalos(de, creado_at);

create or replace function public.harf_pareja_regalar(p_id uuid, p_key text, p_lang text, p_item text)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare r harf.parejas; o uuid; nom text; n int;
begin
  if not harf.ok(p_id,p_key) then raise exception 'harf: clave' using errcode='28000'; end if;
  if p_lang not in ('tr','ar','en','fr','zh') or p_item !~ '^[a-z]{2,20}$' then raise exception 'harf: regalo' using errcode='22023'; end if;
  select * into r from harf.parejas where a=p_id or b=p_id limit 1;
  if r.codigo is null then return jsonb_build_object('ok',false,'por','sin_pareja'); end if;
  if r.a=p_id then o:=r.b; nom:=r.a_nombre; else o:=r.a; nom:=r.b_nombre; end if;
  if o is null then return jsonb_build_object('ok',false,'por','espera'); end if;
  select count(*) into n from harf.regalos where de=p_id and creado_at > now()-interval '1 day';
  if n >= 3 then return jsonb_build_object('ok',false,'por','limite'); end if;
  insert into harf.regalos(de,para,lang,item,de_nombre) values (p_id,o,p_lang,p_item,left(coalesce(nom,''),20));
  return jsonb_build_object('ok',true);
end $$;

create or replace function public.harf_pareja_regalos(p_id uuid, p_key text)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare out jsonb;
begin
  if not harf.ok(p_id,p_key) then raise exception 'harf: clave' using errcode='28000'; end if;
  with x as (update harf.regalos set recibido_at=now() where para=p_id and recibido_at is null returning lang,item,de_nombre,creado_at)
  select coalesce(jsonb_agg(jsonb_build_object('lang',lang,'item',item,'de',coalesce(nullif(de_nombre,''),'Tu compañero')) order by creado_at),'[]'::jsonb) into out from x;
  return jsonb_build_object('ok',true,'regalos',out);
end $$;

revoke all on function public.harf_pareja_regalar(uuid,text,text,text) from public;
revoke all on function public.harf_pareja_regalos(uuid,text) from public;
grant execute on function public.harf_pareja_regalar(uuid,text,text,text) to anon, authenticated, service_role;
grant execute on function public.harf_pareja_regalos(uuid,text) to anon, authenticated, service_role;
