/* =========================================================
   AVISOS REALES · Notificaciones push y WhatsApp
   ---------------------------------------------------------
   - Registra el celular para recibir avisos.
   - Envía eventos a Supabase (que avisará a otros y disparará WhatsApp).
   - Al tocar el aviso, abre el evento.
   - ACTUALIZADO: Incluye plantillas nombradas para WhatsApp Cloud API.
   ========================================================= */
(function () {
  "use strict";

  /* ▼▼ Completa estos dos datos (Supabase → Project Settings → API) ▼▼ */
    /* ▼▼ Configuración de Supabase ▼▼ */
  const CONFIG = {
    supabaseUrl: "https://uzgmotzvdhvmpujjrggb.supabase.co", // Sin el /rest/v1/
    anonKey: "sb_publishable_J-z48LWr6Q5qB6j9ZqdC1A_wP7_45LI",
    channelId: "mantaro_eventos",
  };

  const LS_STATE = "mi_push_state";
  const LS_OUTBOX = "mi_push_outbox";
  const OUTBOX_MAX = 20;
  const OUTBOX_TTL_MS = 2 * 60 * 60 * 1000;

  const TARGET = { group: "group", transport: "transport", sale: "sale", buyer: "buyer-request", frost: "frost", price: "market" };

  /* ---------- Utilidades ---------- */
  function load(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function store(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  const state = load(LS_STATE, {});
  if (!state.deviceId) {
    state.deviceId = uuid();
    store(LS_STATE, state);
  }
  let pending = null;
  let syncTimer = null;

  const configured = () => !CONFIG.supabaseUrl.includes("TU-PROYECTO") && !CONFIG.anonKey.startsWith("TU_");
  const isNative = () => !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
  const getPlugin = () => (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.PushNotifications) || null;

  /* ---------- Servidor ---------- */
  async function call(body) {
    const res = await fetch(`${CONFIG.supabaseUrl}/functions/v1/push`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CONFIG.anonKey, Authorization: `Bearer ${CONFIG.anonKey}` },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`push ${res.status}`);
    return res.json();
  }

  function queueEvent(body) {
    const box = load(LS_OUTBOX, []).filter((x) => Date.now() - x.at < OUTBOX_TTL_MS);
    box.push({ at: Date.now(), body });
    store(LS_OUTBOX, box.slice(-OUTBOX_MAX));
  }

  async function flushOutbox() {
    if (!configured()) return;
    const box = load(LS_OUTBOX, []).filter((x) => Date.now() - x.at < OUTBOX_TTL_MS);
    if (!box.length) return;
    store(LS_OUTBOX, []);
    for (const item of box) {
      try { await call(item.body); } catch (e) { queueEvent(item.body); }
    }
  }

  function snapshot() {
    const p = (typeof demo !== "undefined" && demo.profile) || null;
    const rules = {};
    if (typeof demo !== "undefined") demo.db.automation_rules.forEach((r) => (rules[r.kind] = !!r.enabled));
    const crops = typeof demo !== "undefined" && demo.profile ? (demo.crops || []).map((c) => c.name) : state.crops || [];
    const whatsapp = typeof demo !== "undefined" && demo.profile ? !!(demo.prefs && demo.prefs.whatsapp) : !!state.whatsapp;
    
    // Aseguramos que el teléfono tenga el formato 51XXXXXXXXX para Meta
    let phone = (p && p.phone) || state.phone || null;
    if (phone) phone = phone.replace(/[^0-9]/g, ''); // Quitamos + o espacios

    return {
      district: (p && p.district) || state.district || null,
      crops,
      rules: Object.keys(rules).length ? rules : state.rules || {},
      whatsapp,
      phone: whatsapp ? phone : null,
      full_name: (p && p.fullName) || state.full_name || null,
    };
  }

  async function sync() {
    if (!configured()) return false;
    const snap = snapshot();
    if (!state.token && !snap.phone) return false;
    Object.assign(state, snap);
    try {
      await call({ action: "register", device_id: state.deviceId, token: state.token || null, platform: "android", ...snap });
      state.dirty = false;
      state.registered = true;
      store(LS_STATE, state);
      return true;
    } catch (e) {
      state.dirty = true;
      store(LS_STATE, state);
      return false;
    }
  }

  function syncSoon() {
    window.clearTimeout(syncTimer);
    syncTimer = window.setTimeout(sync, 800);
  }

  /* ---------- Texto de cada aviso (Push Notification) ---------- */
  const money = (n) => `S/ ${Number(n).toFixed(2)}`;

  function compose(kind, rec, extra) {
    const x = extra || {};
    if (kind === "group") {
      return { title: "Nueva compra en grupo cerca de ti", body: `${rec.organizer_name} organiza ${rec.product_name} a ${money(rec.unit_price)} el saco.` };
    }
    if (kind === "transport") {
      return { title: `Nuevo transporte a ${rec.destination}`, body: `Sale ${rec.depart} desde ${rec.origin}.` };
    }
    if (kind === "sale") {
      return { title: `Cosecha a la venta: ${rec.crop_name}`, body: `${rec.kg} kg a ${money(rec.price_per_kg)} por kilo.` };
    }
    if (kind === "buyer") {
      return { title: `Un comprador busca ${rec.crop_name}`, body: `${rec.buyer_name} paga ${money(rec.price_per_kg)} por kilo.` };
    }
    if (kind === "price") {
      return { title: `Sube el precio de ${x.crop || "tu cultivo"}`, body: x.detail || "Buen momento para vender." };
    }
    return { title: "Alerta de helada esta noche", body: `Bajará a -2 °C en ${x.district || "tu zona"}. Protege tu ${x.crop || "cultivo"}.` };
  }

  /* ---------- Enviar un evento a los demás celulares ---------- */
  function publish({ kind, record = null, target = null, toSelf = false, delay = 0, crop = null, detail = null }) {
    if (!configured()) return null;
    const snap = snapshot();
    const text = compose(kind, record, { crop, detail, district: snap.district });
    const eventId = uuid();
    if (record) record.sync_id = eventId; 

    // --- NUEVA LÓGICA: MAPEO DE PLANTILLAS DE WHATSAPP ---
    let waTemplate = null;
    let templateData = null;

    if (kind === "group" && record) {
      waTemplate = "compra_grupal_completada";
      templateData = {
        nombre_organizador: record.organizer_name || "El organizador",
        producto: record.product_name || "Insumos",
        lugar: record.origin || snap.district || "Chupaca"
      };
    } else if (kind === "frost") {
      waTemplate = "alerta_helada";
      templateData = {
        zona: snap.district || "tu zona",
        temperatura: detail || "-2°C",
        cultivo: crop || "tu cultivo"
      };
    } else if (kind === "transport" && record) {
      waTemplate = "transporte_completo";
      templateData = {
        destino: record.destination || "Lima",
        nombre_organizador: record.owner_name || "El organizador",
        fecha_salida: record.depart || "mañana"
      };
    }
    // -----------------------------------------------------

    const body = {
      action: "publish",
      event_id: eventId,
      sender_device_id: state.deviceId,
      kind,
      title: text.title,
      body: text.body,
      target: target || { type: TARGET[kind] },
      payload: record ? { record } : null,
      district: snap.district,
      crop,
      to_self: !!toSelf,
      delay_seconds: delay,
      whatsapp_template: waTemplate, // <-- Se envía a la base de datos
      template_data: templateData,   // <-- Se envía a la base de datos
    };
    call(body).catch(() => queueEvent(body));
    return body.event_id;
  }

  /* ---------- Participar y completar eventos ---------- */
  function act(body) {
    if (!configured()) return;
    const full = { device_id: state.deviceId, ...body };
    (state.registered ? Promise.resolve() : sync()).then(() => call(full)).catch(() => queueEvent(full));
  }

  function join(record, sacks) {
    if (record && record.sync_id) act({ action: "join", event_id: record.sync_id, sacks });
  }

  function leave(record) {
    if (record && record.sync_id) act({ action: "leave", event_id: record.sync_id });
  }

  function complete(record) {
    // Al completarse, la Edge Function de Supabase leerá el template_data guardado y enviará el WhatsApp.
    if (record && record.sync_id) act({ action: "complete", event_id: record.sync_id });
  }

  /* ---------- Recibir y abrir ---------- */
  function materialize(data) {
    const type = data.target_type || TARGET[data.kind];
    let id = data.target_id || null;
    let payload = null;
    try { payload = data.payload ? JSON.parse(data.payload) : null; } catch (e) { payload = null; }
    const rec = payload && payload.record;
    
    if (rec && rec.id) {
      const short = String(data.event_id || "").replace(/-/g, "").slice(0, 4);
      const newId = `${rec.id}-${short}`;
      const db = demo.db;
      if (type === "group" && !findGroup(newId)) db.group_buys.push({ ...rec, id: newId, organizer_user_id: null, status: "abierto" });
      else if (type === "transport" && !findTransport(newId)) db.transports.push({ ...rec, id: newId, owner_user_id: null, status: "abierto" });
      else if (type === "buyer-request" && !db.buyer_requests.some((r) => r.id === newId)) db.buyer_requests.push({ ...rec, id: newId, status: "abierto" });
      else if (type === "sale" && !db.sale_listings.some((r) => r.id === newId)) db.sale_listings.push({ ...rec, id: newId, user_id: null, status: "activa" });
      id = newId;
    }
    return id ? { type, id } : { type };
  }

  function applyCompletion(kind, id) {
    if (kind === "group") {
      const g = findGroup(id);
      if (g && g.status === "abierto") {
        g.joined = g.goal;
        onGroupComplete(g, { fromServer: true });
      }
    } else if (kind === "transport") {
      const t = findTransport(id);
      if (t && !t.completed) {
        t.taken = t.capacity;
        onTransportComplete(t, { fromServer: true });
      }
    }
  }

  function handleIncoming(data, note, tapped) {
    if (!data || !data.kind) return;
    if (typeof demo === "undefined") return;

    if (tapped && demo.stage !== "app") {
      pending = { data, note };
      return;
    }

    const phase = data.phase || "";
    const key = phase ? `${data.event_id}:${phase}` : data.event_id;
    const rule = ruleFor(data.kind);
    if (!tapped && !phase && rule && !rule.enabled) return;

    const target = materialize(data);
    let item = demo.db.app_notifications.find((x) => x.event_id === key);
    const isNew = !item;
    if (!item) {
      item = addFeed({
        direction: "in",
        kind: data.kind,
        title: (note && note.title) || data.title || "Mantaro Integral",
        body: (note && note.body) || data.body || "",
        target,
        event_id: key,
        read: !!tapped,
      });
      if (phase && target.id) applyCompletion(data.kind, target.id);
    }

    if (tapped) {
      item.read = true;
      openTarget(item.target);
      renderDemo();
    } else if (isNew) {
      showPush(item); 
    }
  }

  function onReceived(note) { handleIncoming((note && note.data) || {}, note, false); }
  function onTap(action) { handleIncoming((action && action.notification && action.notification.data) || {}, action && action.notification, true); }

  /* ---------- Permisos y registro ---------- */
  async function ensurePermission() {
    const P = getPlugin();
    if (!P) return;
    try {
      let st = await P.checkPermissions();
      if (st.receive === "prompt" || st.receive === "prompt-with-rationale") st = await P.requestPermissions();
      if (st.receive === "granted") await P.register();
    } catch (e) {
      console.warn("Push: permisos", e);
    }
  }

  async function init() {
    window.addEventListener("online", () => {
      flushOutbox();
      if (state.dirty) sync();
    });
    flushOutbox();

    if (!isNative()) return;
    const P = getPlugin();
    if (!P) {
      console.warn("Push: falta instalar @capacitor/push-notifications");
      return;
    }

    P.addListener("registration", (t) => {
      state.token = t.value;
      store(LS_STATE, state);
      sync();
    });
    P.addListener("registrationError", (e) => console.warn("Push: no se pudo registrar", e));
    P.addListener("pushNotificationReceived", onReceived);
    P.addListener("pushNotificationActionPerformed", onTap);

    try {
      await P.createChannel({
        id: CONFIG.channelId,
        name: "Avisos de Mantaro Integral",
        description: "Compras en grupo, transportes, compradores, heladas y precios",
        importance: 5, visibility: 1, sound: "default", vibration: true, lights: true,
      });
    } catch (e) {}

    try {
      const st = await P.checkPermissions();
      if (st.receive === "granted") await P.register();
    } catch (e) {
      console.warn("Push: registro", e);
    }
  }

  function onAppReady() {
    syncSoon();
    if (isNative()) ensurePermission();
    if (pending) {
      const p = pending;
      pending = null;
      window.setTimeout(() => handleIncoming(p.data, p.note, true), 500);
    }
  }

  async function test(seconds) {
    if (!isNative()) return "web";
    if (!configured()) return "config";
    if (!state.token) { await ensurePermission(); return "token"; }
    const ok = await sync();
    if (!ok) return "red";
    const id = publish({ kind: "frost", toSelf: true, delay: seconds || 15 });
    return id ? "ok" : "config";
  }

  window.Push = { init, onAppReady, publish, syncSoon, test, isNative, join, leave, complete };

  document.addEventListener("DOMContentLoaded", init);
})();