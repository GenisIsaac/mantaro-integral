begin;
create or replace function public.fn_v18_crop_event() returns trigger language plpgsql security definer set search_path='' as $$
declare l public.plot_crops%rowtype; k text; next_status text;
begin
 if new.source='sistema' or new.event_type='alert' then return new; end if;
 select * into l from public.plot_crops where id=new.plot_crop_id for update;
 if not found or (auth.uid() is not null and l.user_id<>auth.uid()) then raise exception 'Lote no autorizado'; end if;
 select x->>'value' into k from jsonb_array_elements(new.details) x where x->>'label'='v18_action' limit 1;
 -- Registro inicial creado por rpc_register_account no es una siembra real.
 if k is null and new.event_type='sow' and new.title in ('Registraste tu lote','Registraste tu cultivo') then return new; end if;
 k:=coalesce(k,new.event_type::text);
 if (k in ('growth','maturity') and new.event_type<>'photo') or (k not in ('growth','maturity') and k<>new.event_type::text) then raise exception 'Actividad inválida'; end if;
 if k='photo' then return new; end if;
 if k in ('input','water') and l.status::text in ('por_sembrar','en_cultivo','creciendo','listo_para_cosechar') then return new; end if;
 next_status:=case when k='sow' and l.status='por_sembrar' then 'en_cultivo' when k='growth' and l.status='en_cultivo' then 'creciendo' when k='maturity' and l.status='creciendo' then 'listo_para_cosechar' when k='harvest' and l.status::text='listo_para_cosechar' then 'cosechado' end;
 if next_status is null then raise exception 'Actividad no permitida para el estado actual del cultivo'; end if;
 update public.plot_crops set status=next_status::public.crop_status, sowing_date=case when k='sow' then new.event_date else sowing_date end, est_harvest_date=case when k='sow' then (new.event_date+make_interval(months=>(select cycle_months from public.crops where id=l.crop_id)))::date else est_harvest_date end, harvest_date=case when k='harvest' then new.event_date else harvest_date end where id=l.id;
 return new;
end $$;
drop trigger if exists trg_v18_crop_event on public.crop_events;
create trigger trg_v18_crop_event after insert on public.crop_events for each row execute function public.fn_v18_crop_event();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('crop-photos','crop-photos',false,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
drop policy if exists v18_photo_read on storage.objects;
create policy v18_photo_read on storage.objects for select to authenticated using(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists v18_photo_insert on storage.objects;
create policy v18_photo_insert on storage.objects for insert to authenticated with check(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists v18_photo_delete on storage.objects;
create policy v18_photo_delete on storage.objects for delete to authenticated using(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);
create or replace function public.rpc_demo_self_notice(p_kind text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); nid uuid; label text;
begin
 if uid is null or not exists(select 1 from public.profiles where id=uid) then raise exception 'Inicia sesión y completa tu perfil'; end if;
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
