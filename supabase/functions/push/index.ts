// =====================================================================
// MANTARO INTEGRAL · Supabase Edge Function (push)
// =====================================================================
// Maneja: Registro de celulares, Envío de Push (FCM), y WhatsApp (Meta).
// Mejorado para usar Parámetros Nombrados en WhatsApp Cloud API.
// =====================================================================

import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const CHANNEL_ID = "mantaro_eventos";
const MAX_DELAY_S = 60;
const MAX_EVENTS_PER_MIN = 10;
const MAX_DATA_BYTES = 3500; // FCM permite 4 KB de datos
// TTL (Tiempo de vida) de la notificación si el celular está apagado
const TTL_S: Record<string, number> = { frost: 6 * 3600, price: 24 * 3600, buyer: 48 * 3600, group: 72 * 3600, transport: 48 * 3600, sale: 72 * 3600, pest: 24 * 3600 };
const KINDS = Object.keys(TTL_S);

// Los eventos "del sistema" (alerta de helada / plaga que genera clima-cron) se publican con este
// remitente y SOLO si llegan con la service role key de Supabase (la usa clima-cron). Un celular no puede hacerse pasar por el sistema.
const SYSTEM_SENDER = "system";
// Tipos que, cuando los genera el sistema, además de la notificación envían WhatsApp (plantilla aprobada en Meta).
const WA_ALERT_KINDS = ["frost", "pest"];

// Cliente Supabase con privilegios de administrador
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

/* ---------- 1. TOKEN DE ACCESO A FIREBASE (FCM) ---------- */
const sa = JSON.parse(Deno.env.get("FCM_SERVICE_ACCOUNT") ?? "{}");
let cached: { token: string; exp: number } | null = null;

const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

async function accessToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.exp - 60 > now) return cached.token;

  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const pem = String(sa.private_key).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${header}.${claims}`));
  const assertion = `${header}.${claims}.${b64url(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!res.ok) throw new Error(`oauth ${res.status}: ${await res.text()}`);
  const data = await res.json();
  cached = { token: data.access_token, exp: now + (data.expires_in ?? 3600) };
  return cached.token;
}

/* ---------- 2. ENVÍO A CELULAR (FCM) ---------- */
type SendResult = "ok" | "invalid" | "error";

async function sendOne(token: string, evt: Evt, bearer: string): Promise<SendResult> {
  const data: Record<string, string> = {
    event_id: evt.event_id,
    kind: evt.kind,
    target_type: evt.target?.type ?? "",
    target_id: evt.target?.id ?? "",
    title: evt.title,
    body: evt.body,
  };
  if (evt.phase) data.phase = evt.phase;
  const payload = evt.payload ? JSON.stringify(evt.payload) : "";
  if (payload && new TextEncoder().encode(payload).length < MAX_DATA_BYTES) data.payload = payload;

  const res = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
    method: "POST",
    headers: { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: {
        token,
        notification: { title: evt.title, body: evt.body },
        data,
        android: {
          priority: "HIGH",
          ttl: `${TTL_S[evt.kind] ?? 86400}s`,
          notification: {
            channel_id: CHANNEL_ID,
            sound: "default",
            default_vibrate_timings: true,
            notification_priority: "PRIORITY_MAX",
            visibility: "PUBLIC",
          },
        },
      },
    }),
  });
  if (res.ok) return "ok";
  const text = await res.text();
  // Solo se borra el celular si Firebase dice que el token ya no existe. INVALID_ARGUMENT puede ser un
  // problema del mensaje y no del token, así que se registra y no se borra a nadie por eso.
  if (res.status === 404 || text.includes("UNREGISTERED")) return "invalid";
  console.error("FCM", res.status, text);
  return "error";
}

/* ---------- 3. ENVÍO DE WHATSAPP (META CLOUD API) ---------- */
const WA_TOKEN = Deno.env.get("WA_TOKEN");
const WA_PHONE_ID = Deno.env.get("WA_PHONE_ID");

// Nombres exactos de las plantillas creadas en Meta
const WA_TEMPLATE: Record<string, string> = {
  group: Deno.env.get("WA_TEMPLATE_GROUP") ?? "compra_grupal_completada",
  transport: Deno.env.get("WA_TEMPLATE_TRANSPORT") ?? "transporte_completo",
  frost: Deno.env.get("WA_TEMPLATE_FROST") ?? "alerta_helada",
  pest: Deno.env.get("WA_TEMPLATE_PEST") ?? "alerta_plaga",
};

const money = (n: number) => `S/ ${Number(n).toFixed(2)}`;
const clean = (t: unknown) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, 200);

function normPhone(raw?: string | null): string | null {
  const d = String(raw ?? "").replace(/\D/g, "");
  if (/^9\d{8}$/.test(d)) return `51${d}`;
  if (/^519\d{8}$/.test(d)) return d;
  return null;
}

// Recibe los parámetros como un Objeto Key-Value para Named Parameters
async function sendWhatsApp(to: string, template: string, params: Record<string, string>): Promise<boolean> {
  if (!WA_TOKEN || !WA_PHONE_ID) return false;
  
  // Transformamos el objeto a la estructura que exige Meta
  const formattedParams = Object.entries(params).map(([key, value]) => ({
    type: "text",
    parameter_name: key,
    text: clean(value) || "-" // Meta rechaza parámetros vacíos
  }));

  const res = await fetch(`https://graph.facebook.com/v21.0/${WA_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: template,
        language: { code: "es" },
        components: [{ type: "body", parameters: formattedParams }],
      },
    }),
  });
  if (!res.ok) console.error("WhatsApp Error:", res.status, await res.text());
  return res.ok;
}

/* ---------- 4. LÓGICA DE EVENTOS COMPLETADOS ---------- */
function completionCopy(ev: any, sacks: number) {
  const rec = ev.payload?.record ?? {};
  
  if (ev.kind === "group") {
    const organizer = rec.organizer_name ?? "El organizador";
    const amount = money(sacks * Number(rec.unit_price ?? 0));
    return {
      title: "¡Se completó la compra en grupo!",
      body: `${organizer} avisa: ya se juntaron los ${ev.goal} sacos de ${rec.product_name}. Paga ${amount} para confirmar tu pedido.`,
      // Retornamos un OBJETO con los nombres exactos de las variables de la plantilla
      wa: (name: string) => ({
        nombre_productor: name,
        organizador: organizer,
        producto: rec.product_name,
        cantidad: String(sacks),
        monto: amount,
        lugar: rec.pickup_point ?? "el punto acordado"
      }),
    };
  }
  
  const organizer = rec.driver ?? "El chofer";
  const depart = String(rec.depart ?? "").replace(/\.$/, ""); 
  return {
    title: "¡Transporte completo!",
    body: `${organizer} avisa: se llenaron los ${ev.goal} cupos del viaje a ${rec.destination}. Sale ${depart}.`,
    // Retornamos un OBJETO para la plantilla de transporte
    wa: (name: string) => ({
      destino: rec.destination,
      organizador: organizer,
      fecha_salida: depart
    }),
  };
}

async function completeEvent(eventId: string) {
  // "Reclama" el evento para no enviar duplicados si se llama dos veces
  const { data: claimed } = await sb
    .from("push_events")
    .update({ completed_at: new Date().toISOString() })
    .eq("id", eventId)
    .is("completed_at", null)
    .in("kind", ["group", "transport"])
    .select("*")
    .maybeSingle();
  if (!claimed) return { completed: false };

  const { data: members } = await sb.from("event_members").select("device_id, sacks").eq("event_id", eventId);
  const ids = [...(members ?? []).map((m) => m.device_id), claimed.sender_device_id];
  const { data: devices } = await sb.from("device_tokens").select("device_id, token, full_name, phone, whatsapp_optin, rules").in("device_id", ids);
  const byId = new Map((devices ?? []).map((d) => [d.device_id, d]));
  const ruleKey = `${claimed.kind}_done`;
  let bearer = "";
  try { bearer = await accessToken(); } catch (e) { console.error("FCM token", e); } // si Firebase falla, el WhatsApp sigue
  
  let whatsappCount = 0;
  let pushesCount = 0;

  // 1) Avisar a los participantes (WhatsApp + Push)
  for (const m of members ?? []) {
    const d = byId.get(m.device_id);
    if (!d || d.rules?.[ruleKey] === false) continue; 
    
    const copy = completionCopy(claimed, m.sacks);
    const phone = normPhone(d.phone);
    
    // Enviar WhatsApp
    if (d.whatsapp_optin && phone) {
      const firstName = String(d.full_name ?? "vecino").split(" ")[0];
      if (await sendWhatsApp(phone, WA_TEMPLATE[claimed.kind], copy.wa(firstName))) {
        whatsappCount++;
      }
    }

    // Enviar Push
    if (d.token && bearer) {
      const r = await sendOne(d.token, { event_id: claimed.id, kind: claimed.kind, title: copy.title, body: copy.body, target: claimed.target, payload: claimed.payload, sender_device_id: claimed.sender_device_id, phase: "complete" }, bearer);
      if (r === "ok") pushesCount++;
      if (r === "invalid") await sb.from("device_tokens").delete().eq("device_id", d.device_id);
    }
  }

  // 2) Avisar al organizador que su evento se completó
  const owner = byId.get(claimed.sender_device_id);
  if (owner?.token && bearer && owner.rules?.[ruleKey] !== false) {
    const what = claimed.kind === "group" ? "compra en grupo" : "transporte";
    await sendOne(owner.token, {
      event_id: claimed.id,
      kind: claimed.kind,
      title: `¡Tu ${what} se completó!`,
      body: `Avisamos por WhatsApp a ${whatsappCount} participante${whatsappCount === 1 ? "" : "s"}.`,
      target: claimed.target,
      sender_device_id: claimed.sender_device_id,
      phase: "complete_owner",
    }, bearer);
  }

  return { completed: true, whatsapp: whatsappCount, pushes: pushesCount };
}

async function checkFilled(eventId: string) {
  const { data: ev } = await sb.from("push_events").select("goal, base_filled, completed_at").eq("id", eventId).maybeSingle();
  if (!ev || ev.completed_at || !ev.goal) return { completed: false };
  const { data: rows } = await sb.from("event_members").select("sacks").eq("event_id", eventId);
  const filled = Number(ev.base_filled ?? 0) + (rows ?? []).reduce((sum, r) => sum + r.sacks, 0);
  return filled >= ev.goal ? await completeEvent(eventId) : { completed: false, filled };
}

/* ---------- 5. SERVIDOR HTTP ---------- */
type Evt = {
  event_id: string; sender_device_id: string; kind: string; title: string; body: string;
  target?: { type: string; id?: string }; payload?: unknown; district?: string | null;
  crop?: string | null; to_self?: boolean; delay_seconds?: number; phase?: string;
};

const norm = (s?: string | null) => (s ?? "").trim().toLowerCase();

// Parámetros (con nombre) de las plantillas alerta_helada y alerta_plaga para un celular concreto.
function alertWa(evt: Evt, d: any): Record<string, string> {
  const rec = (evt.payload as any)?.record ?? {};
  const crops: string[] = Array.isArray(d.crops) ? d.crops : [];
  const cultivo = (evt.crop && crops.find((c) => norm(c) === norm(evt.crop))) || evt.crop || crops[0] || "sus cultivos";
  const zona = evt.district || d.district || "su zona";
  if (evt.kind === "frost") {
    const t = Number(rec.temp);
    return { zona, temperatura: Number.isFinite(t) ? `${Math.round(t)}°C` : "bajo cero", cultivo };
  }
  return { zona, cultivo };
}

async function deliver(evt: Evt, system = false) {
  let q = sb.from("device_tokens").select("device_id, token, district, crops, rules, phone, whatsapp_optin");
  q = evt.to_self ? q.eq("device_id", evt.sender_device_id) : q.neq("device_id", evt.sender_device_id);
  const { data: devices, error } = await q;
  if (error) throw error;

  const targets = (devices ?? []).filter((d) => {
    if (d.rules && d.rules[evt.kind] === false) return false;
    if (evt.to_self) return true;
    if (["group", "transport", "frost", "pest"].includes(evt.kind) && evt.district && d.district) {
      return norm(d.district) === norm(evt.district);
    }
    if (["buyer", "price"].includes(evt.kind) && evt.crop) {
      return (d.crops ?? []).some((c: string) => norm(c) === norm(evt.crop));
    }
    return true;
  });

  // Notificación al celular: solo a quien tiene token (quien dejó solo su teléfono no tiene)
  const pushTargets = targets.filter((d) => d.token);
  let bearer = "";
  if (pushTargets.length) {
    try { bearer = await accessToken(); } catch (e) { console.error("FCM token", e); }
  }
  const dead: string[] = [];
  let sent = 0;
  if (bearer) {
    for (let i = 0; i < pushTargets.length; i += 50) {
      const chunk = pushTargets.slice(i, i + 50);
      const results = await Promise.all(chunk.map((d) => sendOne(d.token!, evt, bearer)));
      results.forEach((r, k) => {
        if (r === "ok") sent++;
        if (r === "invalid") dead.push(chunk[k].device_id);
      });
    }
  }
  if (dead.length) await sb.from("device_tokens").delete().in("device_id", dead);

  // WhatsApp: solo alertas del sistema, solo a quien marcó "Avisos por WhatsApp", nunca en pruebas
  let wa = 0;
  if (system && !evt.to_self && WA_ALERT_KINDS.includes(evt.kind)) {
    const waTargets = targets.filter((d) => d.whatsapp_optin && normPhone(d.phone));
    for (let i = 0; i < waTargets.length; i += 10) {
      const chunk = waTargets.slice(i, i + 10);
      const results = await Promise.all(chunk.map((d) => sendWhatsApp(normPhone(d.phone)!, WA_TEMPLATE[evt.kind], alertWa(evt, d))));
      wa += results.filter(Boolean).length;
    }
  }

  await sb.from("push_events").update({ recipients: sent }).eq("id", evt.event_id);
  return { sent, whatsapp: wa };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);

  let body: any;
  try { body = await req.json(); } catch { return json({ error: "json" }, 400); }

  // ACCIÓN: REGISTRAR CELULAR
  if (body.action === "register") {
    if (!body.device_id || (!body.token && !body.phone)) return json({ error: "datos" }, 400);
    const row = {
      device_id: String(body.device_id).slice(0, 80),
      token: body.token ? String(body.token).slice(0, 400) : null,
      platform: "android",
      district: body.district ?? null,
      crops: Array.isArray(body.crops) ? body.crops.slice(0, 30) : [],
      rules: body.rules && typeof body.rules === "object" ? body.rules : {},
      full_name: body.full_name ? String(body.full_name).slice(0, 80) : null,
      phone: normPhone(body.phone),
      whatsapp_optin: body.whatsapp === true,
      updated_at: new Date().toISOString(),
    };
    let { error } = await sb.from("device_tokens").upsert(row, { onConflict: "device_id" });
    if (error && row.token) {
      await sb.from("device_tokens").delete().eq("token", row.token);
      ({ error } = await sb.from("device_tokens").upsert(row, { onConflict: "device_id" }));
    }
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true });
  }

  // ACCIÓN: UNIRSE / SALIR DE GRUPO
  if (body.action === "join" || body.action === "leave") {
    if (!body.event_id || !body.device_id) return json({ error: "datos" }, 400);
    const { data: ev } = await sb.from("push_events").select("sender_device_id, completed_at").eq("id", body.event_id).maybeSingle();
    if (!ev) return json({ error: "evento" }, 404);
    if (ev.sender_device_id === body.device_id) return json({ ok: true, ignored: "organizador" });
    if (body.action === "leave") {
      if (!ev.completed_at) await sb.from("event_members").delete().eq("event_id", body.event_id).eq("device_id", body.device_id);
      return json({ ok: true });
    }
    const sacks = Math.floor(Number(body.sacks));
    if (!(sacks >= 1 && sacks <= 500)) return json({ error: "sacos" }, 400);
    if (ev.completed_at) return json({ ok: true, completed: true });
    const { error } = await sb.from("event_members").upsert({ event_id: body.event_id, device_id: body.device_id, sacks }, { onConflict: "event_id,device_id" });
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, ...(await checkFilled(body.event_id)) });
  }

  // ACCIÓN: COMPLETAR EVENTO MANUALMENTE
  if (body.action === "complete") {
    if (!body.event_id || !body.device_id) return json({ error: "datos" }, 400);
    const { data: ev } = await sb.from("push_events").select("sender_device_id").eq("id", body.event_id).maybeSingle();
    if (!ev || ev.sender_device_id !== body.device_id) return json({ error: "no autorizado" }, 403);
    return json({ ok: true, ...(await completeEvent(body.event_id)) });
  }

  // ACCIÓN: PUBLICAR NUEVO EVENTO (Helada, Transporte, etc.)
  if (body.action === "publish") {
    const evt = body as Evt;
    if (!evt.event_id || !evt.sender_device_id || !KINDS.includes(evt.kind) || !evt.title) return json({ error: "datos" }, 400);

    const isSystem = evt.sender_device_id === SYSTEM_SENDER;
    if (isSystem && req.headers.get("authorization") !== `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")}`) return json({ error: "no autorizado" }, 403);

    if (!isSystem) {
      const since = new Date(Date.now() - 60_000).toISOString();
      const { count } = await sb.from("push_events").select("id", { count: "exact", head: true }).eq("sender_device_id", evt.sender_device_id).gte("created_at", since);
      if ((count ?? 0) >= MAX_EVENTS_PER_MIN) return json({ error: "demasiados" }, 429);
    }

    const rec = (evt.payload as any)?.record ?? {};
    const goal = evt.kind === "group" ? Number(rec.goal) : evt.kind === "transport" ? Number(rec.capacity) : NaN;
    const base = evt.kind === "group" ? Number(rec.joined) : evt.kind === "transport" ? Number(rec.taken) : 0;
    
    const { error: insErr } = await sb.from("push_events").insert({
      goal: Number.isFinite(goal) && goal > 0 ? goal : null,
      base_filled: Number.isFinite(base) && base >= 0 ? base : 0,
      id: evt.event_id,
      kind: evt.kind,
      title: evt.title,
      body: evt.body,
      target: evt.target ?? null,
      payload: evt.payload ?? null,
      sender_device_id: evt.sender_device_id,
      district: evt.district ?? null,
      crop: evt.crop ?? null,
    });
    if (insErr && insErr.code === "23505") return json({ ok: true, duplicate: true });
    if (insErr) return json({ error: insErr.message }, 500);

    const delay = Math.min(Math.max(Number(evt.delay_seconds) || 0, 0), MAX_DELAY_S);
    const run = async () => {
      if (delay) await new Promise((r) => setTimeout(r, delay * 1000));
      try { return await deliver(evt, isSystem); } catch (e) { console.error("deliver", e); return { sent: 0, whatsapp: 0 }; }
    };

    if (delay) {
      // @ts-ignore: EdgeRuntime existe en Supabase
      EdgeRuntime.waitUntil(run());
      return json({ ok: true, scheduled: true });
    }
    return json({ ok: true, ...(await run()) });
  }

  return json({ error: "action no válida" }, 400);
});