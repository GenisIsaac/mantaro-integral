begin;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('crop-photos','crop-photos',false,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
drop policy if exists v18_photo_read on storage.objects;
create policy v18_photo_read on storage.objects for select to authenticated using(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists v18_photo_insert on storage.objects;
create policy v18_photo_insert on storage.objects for insert to authenticated with check(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists v18_photo_delete on storage.objects;
create policy v18_photo_delete on storage.objects for delete to authenticated using(bucket_id='crop-photos' and (storage.foldername(name))[1]=auth.uid()::text);

commit;
NOTIFY pgrst, 'reload schema';
