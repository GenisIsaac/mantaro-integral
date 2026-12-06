import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// Clima de Chupaca (OpenWeather). Si el pronóstico baja a 0 °C o menos, publica la alerta de helada
// a través de la función "push" (notificación al celular + WhatsApp con la plantilla alerta_helada).
// Usa los mismos secretos que ya tenías: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY y OPENWEATHER_API_KEY.

serve(async (_req) => {
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const apiKey = Deno.env.get("OPENWEATHER_API_KEY");
  // Coordenadas de Chupaca, Junín
  const lat = -12.06;
  const lon = -75.28;
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json" } });

  try {
    if (!apiKey) return json({ error: "falta OPENWEATHER_API_KEY" }, 500);

    // 1. Consultar el clima (pronóstico de 5 días)
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=es`);
    const data = await res.json();
    if (!res.ok || !Array.isArray(data.list)) return json({ error: `openweather ${res.status}: ${data?.message ?? "respuesta inválida"}` }, 502);

    // 2. Buscar temperaturas bajo cero en las próximas 24 h (8 tramos de 3 h)
    const heladas = data.list.slice(0, 8).filter((item: any) => Number(item.main?.temp_min) <= 0);
    if (!heladas.length) return json({ success: true, heladas: 0 });
    const tempMin = Math.min(...heladas.map((h: any) => Number(h.main.temp_min)));

    // 3. Publicar la alerta por la función "push" (guarda el evento y avisa a los celulares y por WhatsApp).
    //    El id lleva la fecha: si el cron corre dos veces el mismo día, la segunda vez se ignora como duplicado.
    const hoy = new Date().toISOString().slice(0, 10);
    const push = await fetch(`${supabaseUrl}/functions/v1/push`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
      body: JSON.stringify({
        action: "publish",
        event_id: `frost-chupaca-${hoy}`,
        sender_device_id: "system",
        kind: "frost",
        title: "⚠️ Alerta de Helada",
        body: `Se pronostica una temperatura mínima de ${Math.round(tempMin)}°C en Chupaca. Protege tus cultivos.`,
        target: { type: "frost" },
        district: "Chupaca",
        payload: { record: { temp: tempMin } },
      }),
    });
    const resultado = await push.json().catch(() => null);
    return json({ success: push.ok, heladas: heladas.length, push: push.status, resultado }, push.ok ? 200 : 502);
  } catch (error) {
    return json({ error: String((error as Error).message ?? error) }, 500);
  }
});
