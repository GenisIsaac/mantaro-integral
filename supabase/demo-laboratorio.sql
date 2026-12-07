-- Solo avisos propios, sin difusión ni WhatsApp. Ejecutar como postgres.
begin;
create or replace function public.rpc_demo_self_notice(p_kind text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); nid uuid; label text;
begin
 if uid is null or not exists(select 1 from public.profiles where id=uid) then raise exception 'Inicia sesión y completa tu perfil'; end if;
 -- Exclusivamente la cuenta de demostración ya registrada (parcela de prueba).
 if not exists(select 1 from public.plots where id='c7495ea4-e0e9-4538-87f0-80f5eac6fa12'::uuid and user_id=uid) then raise exception 'Cuenta no habilitada para el laboratorio'; end if;
 label := case p_kind when 'system' then 'Aviso general' when 'frost' then 'Ejemplo de helada' when 'group' then 'Ejemplo de compra colectiva' when 'transport' then 'Ejemplo de transporte' else null end;
 if label is null then raise exception 'Evento inválido'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,0));
 if exists(select 1 from public.notifications where user_id=uid and target_type='demo' and created_at > now()-interval '30 seconds') then raise exception 'Espera 30 segundos entre pruebas'; end if;
 insert into public.notifications(user_id,kind,title,body,target_type,channels) values(uid,p_kind::public.notif_kind,'[DEMO] '||label,'Prueba de exposición. No requiere ninguna acción agrícola ni comercial.','demo',array['app']) returning id into nid;
 return nid;
end $$;
revoke all on function public.rpc_demo_self_notice(text) from public,anon,authenticated;
grant execute on function public.rpc_demo_self_notice(text) to authenticated;
commit;
