-- Ejecutar una vez en SQL Editor antes de instalar v1.8.
ALTER TYPE public.crop_status ADD VALUE IF NOT EXISTS 'listo_para_cosechar';
-- El enum nuevo debe estar confirmado antes de usarlo.
