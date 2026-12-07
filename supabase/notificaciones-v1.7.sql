-- Sustituye los triggers originales de publicación, sin tocar otros avisos.
BEGIN;
CREATE OR REPLACE FUNCTION public.fn_group_after_insert() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NEW.organizer_user_id IS NULL OR NEW.status <> 'abierto' THEN RETURN NULL; END IF;
 INSERT INTO public.notifications(user_id,kind,title,body,target_type,target_ref,channels)
 SELECT p.id,'group','¡Nueva compra colectiva!',format('%s · %s organiza %s a S/ %s por saco. Meta: %s sacos.',coalesce(NEW.district,NEW.sector),NEW.organizer_name,NEW.product_name,NEW.unit_price,NEW.goal_sacks),'group',NEW.code,ARRAY['app']
 FROM public.profiles p JOIN auth.users u ON u.id=p.id WHERE p.notify_app AND NOT coalesce(u.is_anonymous,false) AND p.id <> NEW.organizer_user_id;
 RETURN NULL;
END $$;
CREATE OR REPLACE FUNCTION public.fn_transport_after_insert() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NEW.owner_user_id IS NULL OR NEW.status <> 'abierto' THEN RETURN NULL; END IF;
 INSERT INTO public.notifications(user_id,kind,title,body,target_type,target_ref,transport_id,channels)
 SELECT p.id,'transport','¡Nuevo transporte compartido!',format('%s → %s. Sale %s. S/ %s por kg.',NEW.origin,NEW.destination,to_char(NEW.departure_at AT TIME ZONE 'America/Lima','DD/MM HH24:MI'),NEW.price_per_kg),'transport',NEW.code,NEW.id,ARRAY['app']
 FROM public.profiles p JOIN auth.users u ON u.id=p.id WHERE p.notify_app AND NOT coalesce(u.is_anonymous,false) AND p.id <> NEW.owner_user_id;
 RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS trg_group_after_insert ON public.group_buys;
CREATE TRIGGER trg_group_after_insert AFTER INSERT ON public.group_buys FOR EACH ROW EXECUTE FUNCTION public.fn_group_after_insert();
DROP TRIGGER IF EXISTS trg_transport_after_insert ON public.transports;
CREATE TRIGGER trg_transport_after_insert AFTER INSERT ON public.transports FOR EACH ROW EXECUTE FUNCTION public.fn_transport_after_insert();
REVOKE EXECUTE ON FUNCTION public.fn_group_after_insert(),public.fn_transport_after_insert() FROM PUBLIC,anon,authenticated;
COMMIT;
