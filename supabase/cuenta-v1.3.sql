-- Ejecutar una sola vez. Permite desvincular el dispositivo propio al cerrar sesión.
ALTER TABLE public.device_tokens ENABLE ROW LEVEL SECURITY;
GRANT SELECT, DELETE ON public.device_tokens TO authenticated;
DROP POLICY IF EXISTS device_tokens_self_read_v13 ON public.device_tokens;
CREATE POLICY device_tokens_self_read_v13 ON public.device_tokens FOR SELECT TO authenticated USING (user_id = auth.uid());
DROP POLICY IF EXISTS device_tokens_self_delete_v13 ON public.device_tokens;
CREATE POLICY device_tokens_self_delete_v13 ON public.device_tokens FOR DELETE TO authenticated USING (user_id = auth.uid());
