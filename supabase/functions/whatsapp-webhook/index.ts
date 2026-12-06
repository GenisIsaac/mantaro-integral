import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Manejo de CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const url = new URL(req.url);
  
  // Meta envía una petición GET para verificar el webhook
  if (req.method === 'GET') {
    const mode = url.searchParams.get('hub.mode');
    const token = url.searchParams.get('hub.verify_token');
    const challenge = url.searchParams.get('hub.challenge');
    
    const VERIFY_TOKEN = Deno.env.get('WHATSAPP_VERIFY_TOKEN');

    // Verificamos que el token coincida con el que guardamos en Supabase
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log('✅ Webhook verificado exitosamente por Meta.');
      // IMPORTANTE: Devolver el challenge como texto plano
      return new Response(challenge, { status: 200, headers: corsHeaders });
    } else {
      console.error('❌ Fallo en la verificación del webhook (token incorrecto o sin configurar).');
      return new Response('Forbidden', { status: 403, headers: corsHeaders });
    }
  }

  // Meta enviará un POST aquí con los mensajes entrantes (por ahora solo respondemos ok)
  if (req.method === 'POST') {
    // No se imprime el cuerpo completo: trae teléfonos y textos de las personas.
    try {
      const body = await req.json();
      const estados = (body.entry ?? []).flatMap((e: any) => (e.changes ?? []).flatMap((c: any) => c.value?.statuses ?? []));
      estados.forEach((s: any) => console.log('📩 WhatsApp estado:', s.status, s.status === 'failed' ? JSON.stringify(s.errors ?? []) : ''));
    } catch (_) { /* cuerpo no válido: se responde 200 igual para que Meta no reintente */ }
    return new Response('Event received', { status: 200, headers: corsHeaders });
  }

  return new Response('Method Not Allowed', { status: 405, headers: corsHeaders });
});