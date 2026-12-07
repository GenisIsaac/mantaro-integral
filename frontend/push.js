/* =========================================================
   AVISOS REALES · Notificaciones push y WhatsApp (React Ready)
   ========================================================= */
(function () {
  "use strict";

  const CONFIG = {
    supabaseUrl: "https://uzgmotzvdhvmpujjrggb.supabase.co",
    anonKey: "sb_publishable_J-z48LWr6Q5qB6j9ZqdC1A_wP7_45LI",
    channelId: "mantaro_eventos",
  };

  const LS_STATE = "mi_push_state";
  const LS_OUTBOX = "mi_push_outbox";
  const OUTBOX_MAX = 20;
  const OUTBOX_TTL_MS = 2 * 60 * 60 * 1000;

  const TARGET = { group: "group", transport: "transport", sale: "sale", buyer: "buyer-request", frost: "frost", price: "market" };

  function load(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function store(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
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
  let syncTimer = null;

  const configured = () => !CONFIG.supabaseUrl.includes("TU-PROYECTO") && !CONFIG.anonKey.startsWith("TU_");
  const isNative = () => !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
  const getPlugin = () => (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.PushNotifications) || null;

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

  // Función que React llamará después de que el usuario se registre
  async function registerUser(userData) {
    if (!configured()) return false;
    let phone = userData.phone ? userData.phone.replace(/[^0-9]/g, '') : null;
    
    const payload = {
      action: "register",
      device_id: state.deviceId,
      token: state.token || null,
      platform: "android",
      district: userData.district || null,
      crops: userData.crops || [],
      rules: userData.rules || {},
      whatsapp: !!userData.whatsapp,
      phone: phone,
      full_name: userData.full_name || null
    };

    try {
      await call(payload);
      state.registered = true;
      store(LS_STATE, state);
      return true;
    } catch (e) {
      console.warn("Error registrando en push:", e);
      return false;
    }
  }

  async function publish({ kind, record = null, target = null, toSelf = false, delay = 0, crop = null, detail = null }) {
    if (!configured()) return null;
    const eventId = uuid();
    if (record) record.sync_id = eventId; 

    let waTemplate = null;
    let templateData = null;

    if (kind === "group" && record) {
      waTemplate = "compra_grupal_completada";
      templateData = {
        nombre_organizador: record.organizer_name || "El organizador",
        producto: record.product_name || "Insumos",
        lugar: record.origin || "Chupaca"
      };
    } else if (kind === "frost") {
      waTemplate = "alerta_helada";
      templateData = {
        zona: record?.district || "tu zona",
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

    const body = {
      action: "publish",
      event_id: eventId,
      sender_device_id: state.deviceId,
      kind,
      title: "Notificación de Mantaro Integral",
      body: "Tienes una nueva actualización en tu aplicación.",
      target: target || { type: TARGET[kind] },
      payload: record ? { record } : null,
      district: record?.district || null,
      crop,
      to_self: !!toSelf,
      delay_seconds: delay,
      whatsapp_template: waTemplate,
      template_data: templateData,
    };
    
    call(body).catch(() => queueEvent(body));
    return body.event_id;
  }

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
    });
    flushOutbox();

    if (!isNative()) return;
    const P = getPlugin();
    if (!P) return;

    P.addListener("registration", (t) => {
      state.token = t.value;
      store(LS_STATE, state);
    });
    
    P.addListener("registrationError", (e) => console.warn("Push: no se pudo registrar", e));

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
    } catch (e) {}
  }

  window.Push = { init, registerUser, publish, isNative };

  document.addEventListener("DOMContentLoaded", init);
})();