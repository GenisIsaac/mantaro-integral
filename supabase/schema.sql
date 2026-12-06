-- Avisos reales · Mantaro Integral
-- Pega esto en Supabase → SQL Editor → Run. Se puede ejecutar más de una vez sin problema.

-- Un registro por celular/persona que puede recibir avisos.
create table if not exists public.device_tokens (
  device_id       text primary key,
  token           text unique,                     -- token de Firebase (vacío si no aceptó notificaciones)
  platform        text not null default 'android',
  district        text,                            -- para avisar solo a la misma zona
  crops           text[] not null default '{}',    -- para avisar solo a quien siembra ese cultivo
  rules           jsonb  not null default '{}',    -- {"group":true,"frost":false,...} reglas que dejó activas
  full_name       text,
  phone           text,                            -- con código de país, solo dígitos: 519XXXXXXXX
  whatsapp_optin  boolean not null default false,  -- aceptó "Avisos por WhatsApp" al registrarse
  updated_at      timestamptz not null default now()
);
alter table public.device_tokens alter column token drop not null;
alter table public.device_tokens add column if not exists full_name text;
alter table public.device_tokens add column if not exists phone text;
alter table public.device_tokens add column if not exists whatsapp_optin boolean not null default false;

-- Eventos enviados (compra en grupo, transporte, cosecha, helada…).
create table if not exists public.push_events (
  id               text primary key,
  kind             text not null,
  title            text not null,
  body             text,
  target           jsonb,
  payload          jsonb,
  sender_device_id text not null,                  -- quien inició el evento (organizador)
  district         text,
  crop             text,
  recipients       int,
  goal             int,                            -- meta de sacos (compra) o cupos del camión (transporte)
  base_filled      int not null default 0,         -- lo que ya aportó el organizador al crear el evento
  completed_at     timestamptz,                    -- cuándo se completó (evita avisar dos veces)
  created_at       timestamptz not null default now()
);
alter table public.push_events add column if not exists goal int;
alter table public.push_events add column if not exists base_filled int not null default 0;
alter table public.push_events add column if not exists completed_at timestamptz;

create index if not exists push_events_sender_idx on public.push_events (sender_device_id, created_at desc);

-- Quiénes se unieron a cada evento y con cuántos sacos.
create table if not exists public.event_members (
  event_id   text not null references public.push_events(id) on delete cascade,
  device_id  text not null,
  sacks      int  not null check (sacks > 0),
  joined_at  timestamptz not null default now(),
  primary key (event_id, device_id)
);

-- Seguridad: nadie con la clave pública (anon) puede leer ni escribir estas tablas.
-- Solo la función "push" (con la clave de servicio) accede a ellas.
alter table public.device_tokens enable row level security;
alter table public.push_events   enable row level security;
alter table public.event_members enable row level security;
