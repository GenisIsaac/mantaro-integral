import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Home, Sprout, Banknote, Plus, CloudSun, AlertTriangle, ChevronRight, X, Settings, CloudOff, Wifi, Users, Truck, ShoppingBag, QrCode, MapPin, TrendingUp, CheckCircle2, Download, MessageCircle, Droplets, Leaf, Wheat, Camera, Clock, ArrowRight, Store, Minus, Upload, User
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

// --- CONEXIÓN A SUPABASE ---
const supabaseUrl = "https://uzgmotzvdhvmpujjrggb.supabase.co";
const supabaseKey = "sb_publishable_J-z48LWr6Q5qB6j9ZqdC1A_wP7_45LI";
const supabase = createClient(supabaseUrl, supabaseKey);

const translations = {
  es: {
    inicio: "Inicio", misLotes: "Mis Lotes", vender: "Vender", holaJuan: "Hola", registrarAlgo: "Registrar algo", recomendacion: "Recomendación", helada: "Helada", entendido: "Entendido", buscarComprador: "Buscar comprador", guardadoCelular: "Guardado en tu celular", enLinea: "🟢 En línea", sinConexion: "🔴 Sin conexión", hoy: "Hoy", climaHoy: "Chupaca · hoy", heladaNoche: "Helada esta noche: -1°C", verRecomendacion: "Ver recomendación", tusCultivos: "Tus cultivos", activos: "activos", verDetalles: "Ver detalles", compraSemillas: "Compra de semillas en grupo", compraSemillasSub: "Únete a la compra del sector Chupaca. Ahorra 15%", compraColectiva: "Compra colectiva", producto: "Producto", cantidad: "Cantidad (sacos)", tuParte: "Tu parte", pagarMiParte: "Pagar mi parte", metaAlcanzada: "¡Meta alcanzada!", faltan: "Faltan", sacos: "sacos", semillasPapa: "Semillas Papa", fertilizante: "Fertilizante NPK", semillasMaiz: "Semillas Maíz", pagoRegistrado: "Tu parte quedó confirmada.", enQueCultivo: "¿En qué cultivo?", quePaso: "¿Qué pasó?", detalles: "Detalles", sembre: "Sembré", apliqueInsumo: "Apliqué insumo", regue: "Regué", coseche: "Coseché", queInsumo: "¿Qué insumo aplicaste?", cuantaCantidad: "¿Cuánta cantidad?", cuantasHoras: "¿Cuántas horas?", ejemploInsumo: "Ej. Abono NPK", ejemploCantidad: "Ej. 2 sacos", ejemploHoras: "Ej. 2 horas", guardar: "Guardar registro", paso: "Paso", de: "de", atras: "Atrás", cerrar: "Cerrar", ultimosEventos: "Últimos eventos", buscarTransporte: "Buscar transporte compartido", transporteCompartido: "Transporte compartido", cuantosKilos: "¿Cuántos kilos enviarás?", fleteIndividual: "Flete individual", fleteCompartido: "Flete compartido", ahorro: "Ahorro", reservarEspacio: "Reservar espacio", espacioReservado: "Camión a Lima. Salida mañana.", precioHoy: "Precio de hoy", porKilo: "por kilo", actualizado: "Actualizado hoy", pasaporteDigital: "Pasaporte digital", pasaporteSub: "El comprador ve el origen y los cuidados.", verPasaporte: "Ver detalles", lote: "Lote", siembra: "Siembra", cosecha: "Cosecha", insumos: "Insumos", alertas: "Alertas", compradores: "Compradores", oferta: "Oferta", aceptar: "Aceptar", ventaConfirmada: "Venta confirmada", tratoCerrado: "¡Trato cerrado con", descargarContrato: "Descargar contrato", volverInicio: "Volver al inicio", ajustes: "Ajustes", idioma: "Idioma", espanol: "Español", quechua: "Quechua", tamanoLetra: "Tamaño de letra", normal: "Normal", grande: "Grande", alertasWhatsapp: "Alertas por WhatsApp", verEjemplo: "Ver ejemplo", listo: "Listo", cultivo: "Cultivo", estado: "Estado", enCultivo: "En cultivo", creciendo: "Creciendo", foto: "Subir foto", registrado: "✓ Registrado", pagoOk: "✓ Pagado", origen: "Origen", destino: "Destino", salida: "Salida mañana", verificado: "Verificado", hoyLabel: "Hoy", metaGrupo: "Meta del grupo", grupoCompleto: "Grupo completo", crearCuenta: "Crear mi cuenta", nombreCompleto: "Nombre completo", celular: "Celular (WhatsApp)", distrito: "Distrito", area: "Tamaño (hectáreas)", queSembraras: "¿Qué vas a sembrar?", registrando: "Registrando...",
  },
  qu: {
    inicio: "Qallariy", misLotes: "Allpap", vender: "Rantikuy", holaJuan: "Allillanchu", registrarAlgo: "Imatapas Qillqay", recomendacion: "Yuyaychay", helada: "Qasa", entendido: "Entendisqa", buscarComprador: "Rantiqta Maskay", guardadoCelular: "Celularniykichö", enLinea: "🟢 Línea kanmi", sinConexion: "🔴 Mana conexión", hoy: "Kunan", climaHoy: "Chupaca · kunan", heladaNoche: "Paqarin tuta qasa: -1°C", verRecomendacion: "Yuyaychayta rikuy", tusCultivos: "Chakraykikuna", activos: "kawsan", verDetalles: "Astawan rikuy", compraSemillas: "Tantakunapa muruta rantiy", compraSemillasSub: "Chupaca llaqtapi tantakuy.", compraColectiva: "Tantakunapa rantin", producto: "Imata rantiy", cantidad: "Hayka (saco)", tuParte: "Qampa pagayki", pagarMiParte: "Pagayta quy", metaAlcanzada: "¡Chayasqaña!", faltan: "Pishin", sacos: "saco", semillasPapa: "Papa muru", fertilizante: "Fertilizante", semillasMaiz: "Sara muru", pagoRegistrado: "Qampa rakinmi confirmasqa.", enQueCultivo: "¿Mayqin chakrapi?", quePaso: "¿Imata rurarqanki?", detalles: "Astawan willay", sembre: "Tarpurqani", apliqueInsumo: "Insumota churargani", regue: "Yakurqani", coseche: "Pallargani", queInsumo: "¿Ima insumota?", cuantaCantidad: "¿Haykata?", cuantasHoras: "¿Hayka hora?", ejemploInsumo: "Ej. Abono", ejemploCantidad: "Ej. 2 saco", ejemploHoras: "Ej. 2 hora", guardar: "Waqaychay", paso: "Paso", de: "manta", atras: "Kutiy", cerrar: "Wichqay", ultimosEventos: "Qipa ruwaykuna", buscarTransporte: "Tantaka aywiyta maskay", transporteCompartido: "Tantaka aywiy", cuantosKilos: "¿Hayka kilota?", fleteIndividual: "Sapallan flete", fleteCompartido: "Tantaka flete", ahorro: "Qullqi waqaychasqa", reservarEspacio: "Sitiyota waqaychay", espacioReservado: "Tantaka camión Lima-man.", precioHoy: "Kunan chanin", porKilo: "sapa kilo", actualizado: "Kunan musuqchasqa", pasaporteDigital: "Pasaporte digital", pasaporteSub: "Rantiqmi rikun maymanta shamushqanta.", verPasaporte: "Pasaporteta rikuy", lote: "Lote", siembra: "Tarpuy", cosecha: "Pallay", insumos: "Insumokuna", alertas: "Willaykuna", compradores: "Rantiqkuna", oferta: "Chanin", aceptar: "Chaskiy", ventaConfirmada: "Rantikuy confirmasqa", tratoCerrado: "¡Rantikuy rurasqa", descargarContrato: "Contratota uraykachiy", volverInicio: "Qallariyman kutiy", ajustes: "Ajustes", idioma: "Simi", espanol: "Español", quechua: "Quechua", tamanoLetra: "Letra hatunin", normal: "Normal", grande: "Hatun", alertasWhatsapp: "WhatsApp willayta chaskiy", verEjemplo: "Ejemplota rikuy", listo: "Allichu", cultivo: "Chakra", estado: "Imayna kachkan", enCultivo: "Wiñachkan", creciendo: "Wiñan", foto: "Fotota churay", registrado: "✓ Waqaychasqa", pagoOk: "✓ Pagasqa", origen: "Qallariy", destino: "Chayay", salida: "Paqarin", verificado: "Chiqaq", hoyLabel: "Kunan", metaGrupo: "Grupo meta", grupoCompleto: "Huntashqaña", crearCuenta: "Cuentata ruray", nombreCompleto: "Sutiyki", celular: "Celular", distrito: "Distrito", area: "Allpa sayaynin (ha)", queSembraras: "¿Imata tarpunki?", registrando: "Qillqachkan...",
  },
};

const PRODUCTS = [
  { id: "semillasPapa", price: 16.4 },
  { id: "fertilizante", price: 150.0 }, 
  { id: "semillasMaiz", price: 14.0 },
];

function BottomSheet({ open, onClose, title, subtitle, children, t }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (open) { setShow(false); const id = requestAnimationFrame(() => setShow(true)); return () => cancelAnimationFrame(id); }
    setShow(false);
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button type="button" aria-label={t.cerrar} className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div className={`relative w-full max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl bg-white px-4 pb-5 pt-4 shadow-2xl transition-transform duration-300 ease-out ${show ? "translate-y-0" : "translate-y-full"}`} style={{ scrollbarWidth: "none" }}>
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-gray-200" />
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[24px] font-extrabold leading-tight text-gray-900">{title}</h2>
            {subtitle ? <p className="mt-1 text-[13px] font-medium text-gray-500">{subtitle}</p> : null}
          </div>
          <button type="button" onClick={onClose} className="flex min-h-[56px] min-w-[56px] shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-700 active:scale-95"><X size={22} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  const isError = toast.type === "error";
  return (
    <div className="pointer-events-none fixed left-1/2 top-4 z-[70] w-[92%] max-w-md -translate-x-1/2">
      <div className={`flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg ${isError ? "border-red-200 bg-red-50 text-red-800" : "border-green-200 bg-[#F1F8F2] text-[#1E5A23]"}`}>
        {isError ? <AlertTriangle size={22} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={22} className="mt-0.5 shrink-0" />}
        <div>
          <p className="text-[15px] font-extrabold leading-tight">{toast.title}</p>
          {toast.message ? <p className="mt-0.5 text-[13px] leading-snug">{toast.message}</p> : null}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  // --- ESTADOS DE SESIÓN Y CARGA ---
  const [session, setSession] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [lotes, setLotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- ESTADOS DE ONBOARDING ---
  const [obNombre, setObNombre] = useState("");
  const [obCelular, setObCelular] = useState("");
  const [obDistrito, setObDistrito] = useState("Chupaca");
  const [obArea, setObArea] = useState("1.5");
  const [obCultivo, setObCultivo] = useState("yungay");

  // --- ESTADOS DE UI ---
  const [tab, setTab] = useState("inicio");
  const [lang, setLang] = useState("es");
  const [fontSize, setFontSize] = useState("normal");
  const [online, setOnline] = useState(true);
  const [cultivoActivoId, setCultivoActivoId] = useState(null);
  const [eventsByCrop, setEventsByCrop] = useState({});
  const [toast, setToast] = useState(null);

  // --- ESTADOS DE MODALES ---
  const [showSettings, setShowSettings] = useState(false);
  const [showReco, setShowReco] = useState(false);
  const [showCompra, setShowCompra] = useState(false);
  const [showRegistro, setShowRegistro] = useState(false);
  const [showTransporte, setShowTransporte] = useState(false);
  const [showPasaporte, setShowPasaporte] = useState(false);
  const [showCompradores, setShowCompradores] = useState(false);
  const [showVenta, setShowVenta] = useState(false);
  const [showWhatsapp, setShowWhatsapp] = useState(false);

  // --- ESTADOS DE DATOS ---
  const [purchaseProduct, setPurchaseProduct] = useState("semillasPapa");
  const [purchaseQty, setPurchaseQty] = useState(5);
  const [joinedBase, setJoinedBase] = useState(35);
  const [regStep, setRegStep] = useState(1);
  const [regCrop, setRegCrop] = useState(null);
  const [regAction, setRegAction] = useState("");
  const [regDetail, setRegDetail] = useState("");
  const [regQty, setRegQty] = useState("");
  const [fotoFile, setFotoFile] = useState(null);
  const [kilos, setKilos] = useState(100);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);

  const t = translations[lang];
  const large = fontSize === "large";
  const activeCrop = lotes.find((c) => c.id === cultivoActivoId) || lotes[0] || { precio: 0, lote: "", estado: "enCultivo", sembrada: "", cosecha: "", insumoKey: "sinAlertas", alertaKey: "sinAlertas" };

  // 1. INICIALIZAR SESIÓN Y DATOS DE SUPABASE
  useEffect(() => {
    const initSupabase = async () => {
      // Autenticación anónima para la demo (evita bloqueos de RLS)
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        await supabase.auth.signInAnonymously();
      }
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setSession(user);
        fetchPerfil(user.id);
      }
    };
    initSupabase();

    if (window.Push) window.Push.init();

    const fetchGroup = async () => {
      const { data } = await supabase.from('group_buys').select('*').eq('product_id', 'semillas-papa').single();
      if (data) setJoinedBase(data.joined_sacks);
    };
    fetchGroup();
  }, []);

  const fetchPerfil = async (userId) => {
    const { data: perf } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (perf) {
      setPerfil(perf);
      fetchLotes(userId);
    } else {
      setLoading(false); // No tiene perfil, mostrar onboarding
    }
  };

  const fetchLotes = async (userId) => {
    // Traemos los lotes con sus precios reales
    const { data: lotesData } = await supabase.from('v_lots').select('*').eq('user_id', userId);
    if (lotesData && lotesData.length > 0) {
      setLotes(lotesData);
      setCultivoActivoId(lotesData[0].id);
      fetchEvents(lotesData[0].id);
    }
    setLoading(false);
  };

  const fetchEvents = async (loteId) => {
    const { data } = await supabase.from('crop_events').select('*').eq('plot_crop_id', loteId).order('event_date', { ascending: false });
    if (data) {
      setEventsByCrop(prev => ({ ...prev, [loteId]: data }));
    }
  };

  // 2. REGISTRO INICIAL (ONBOARDING)
  const handleRegister = async () => {
    setLoading(true);
    const payload = {
      full_name: obNombre, dni: "12345678", phone: obCelular, whatsapp: true, terms: true, language: lang,
      plot: { province: "Chupaca", district: obDistrito, sector: "Centro", area_value: Number(obArea), area_unit: "ha", irrigation: "gravedad", tenure: "propio" },
      crops: [obCultivo], sow_status: "sown", sow_date: new Date().toISOString().split('T')[0]
    };
    
    const { data, error } = await supabase.rpc('rpc_register_account', { p: payload });
    
    if (error) {
      showToast("Error", error.message, "error");
      setLoading(false);
    } else {
      await fetchPerfil(session.id);
      showToast("¡Bienvenido!", "Tu cuenta ha sido creada.");
    }
  };

  const showToast = (title, message = "", type = "success") => setToast({ title, message, type });
  useEffect(() => { if (toast) { const id = setTimeout(() => setToast(null), 2500); return () => clearTimeout(id); } }, [toast]);

  const eventText = (event) => event.title || "";

  // 3. REGISTRAR EVENTO CON FOTO
  const openRegistro = () => {
    setRegStep(1);
    setRegCrop(cultivoActivoId);
    setRegAction("");
    setRegDetail("");
    setRegQty("");
    setFotoFile(null);
    setShowRegistro(true);
  };

  const saveRegistro = async () => {
    const actionMap = { sembre: "sow", insumo: "input", riego: "water", coseche: "harvest" };
    const eventType = actionMap[regAction] || "sow";
    const detailParts = [regDetail.trim(), regQty.trim()].filter(Boolean).join(" · ");
    
    // 1. Subir foto si existe
    let fotoUrl = null;
    if (fotoFile) {
      const fileExt = fotoFile.name.split('.').pop();
      const fileName = `${session.id}-${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage.from('fotos-cultivo').upload(fileName, fotoFile);
      if (!uploadError) {
        const { data: urlData } = supabase.storage.from('fotos-cultivo').getPublicUrl(uploadData.path);
        fotoUrl = urlData.publicUrl;
      }
    }

    // 2. Guardar en BD
    if (online && session) {
      const { error } = await supabase.from('crop_events').insert([{ 
        plot_crop_id: regCrop,
        user_id: session.id,
        title: detailParts || actionMap[regAction],
        event_type: eventType, 
        details: [{ label: 'Detalle', value: detailParts }],
        photo_path: fotoUrl
      }]);
      if (error) {
        showToast("Error", "No se pudo guardar en la nube.", "error");
        return;
      }
      fetchEvents(regCrop);
    }
    
    setShowRegistro(false);
    showToast(t.registrado, online ? "Guardado en tu historial." : t.guardadoCelular);
  };

  const payPurchase = async () => {
    if (purchaseQty <= 0) return;
    const totalJoined = Math.min(40, joinedBase + purchaseQty);
    setJoinedBase(totalJoined);
    setShowCompra(false);
    if (online) await supabase.from('group_buys').update({ joined_sacks: totalJoined }).eq('product_id', 'semillas-papa');
    showToast(t.pagoOk, t.pagoRegistrado);
    setPurchaseQty(0);
  };

  const kilosNum = Math.max(0, Number(kilos) || 0);
  const fleteIndividual = kilosNum * 0.25;
  const fleteCompartido = kilosNum * 0.1;
  const ahorro = fleteIndividual - fleteCompartido;

  const reserveTransport = () => {
    setShowTransporte(false);
    showToast(t.reservaOk, t.espacioReservado);
    if (window.Push) window.Push.publish({ kind: 'transport', record: { origin: 'Chupaca', destination: 'Lima' } });
  };

  const confirmDownload = () => { setShowVenta(false); showToast("✓ Contrato listo", "Guardado en tu celular."); };
  const cropEvents = eventsByCrop[cultivoActivoId] || [];
  const isPotato = activeCrop?.crop_name?.includes("Papa");

  const fontSmall = large ? "text-[15px]" : "text-[13px]";
  const fontTitle = large ? "text-[30px]" : "text-[26px]";
  const fontBody = large ? "text-[19px]" : "text-[18px]";

  const navItems = [
    { id: "inicio", label: t.inicio, icon: Home },
    { id: "lotes", label: t.misLotes, icon: Sprout },
    { id: "vender", label: t.vender, icon: Banknote },
  ];

  // --- PANTALLA DE CARGA ---
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB]"><Sprout size={40} className="animate-pulse text-[#2E7D32]" /></div>;
  }

  // --- PANTALLA DE ONBOARDING (REGISTRO) ---
  if (!perfil) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center p-6 text-[#111827]">
        <div className="w-full max-w-md space-y-4 pt-10">
          <div className="text-center mb-8">
            <div className="mx-auto bg-[#2E7D32] h-16 w-16 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg"><Sprout size={32} /></div>
            <h1 className="text-3xl font-extrabold text-[#2E7D32]">Mantaro Integral</h1>
            <p className="text-gray-500 mt-2">Registra tu cuenta para comenzar</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
            <div>
              <label className="text-sm font-bold text-gray-700">{t.nombreCompleto}</label>
              <input value={obNombre} onChange={e => setObNombre(e.target.value)} className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-[#2E7D32]" placeholder="Ej. Juan Quispe" />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">{t.celular}</label>
              <input value={obCelular} onChange={e => setObCelular(e.target.value)} className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-[#2E7D32]" placeholder="Ej. 987654321" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-bold text-gray-700">{t.distrito}</label>
                <input value={obDistrito} onChange={e => setObDistrito(e.target.value)} className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-[#2E7D32]" />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700">{t.area}</label>
                <input type="number" value={obArea} onChange={e => setObArea(e.target.value)} className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-[#2E7D32]" />
              </div>
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">{t.queSembraras}</label>
              <select value={obCultivo} onChange={e => setObCultivo(e.target.value)} className="w-full mt-1 p-3 border rounded-xl outline-none focus:border-[#2E7D32] bg-white">
                <option value="yungay">Papa Yungay</option>
                <option value="canchan">Papa Canchán</option>
                <option value="maiz">Maíz</option>
              </select>
            </div>
            <button onClick={handleRegister} className="w-full bg-[#2E7D32] text-white py-4 rounded-xl font-extrabold mt-4 shadow-md active:scale-95 transition-transform">
              {t.crearCuenta}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- APP PRINCIPAL ---
  return (
    <div className={`min-h-screen bg-[#F9FAFB] ${fontBody}`} style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#F9FAFB] shadow-sm">
        
        {/* HEADER */}
        <div className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
          <div className="flex items-center justify-between px-4 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2E7D32] text-white"><Sprout size={20} /></div>
              <span className={`truncate font-extrabold text-gray-900 ${large ? "text-[18px]" : "text-[16px]"}`}>Mantaro Integral</span>
            </div>
            <button type="button" onClick={() => setOnline((v) => !v)} className={`flex min-h-[56px] items-center gap-2 rounded-full px-3 font-bold active:scale-95 ${online ? "bg-green-50 text-[#2E7D32]" : "bg-red-50 text-red-700"}`}>
              {online ? <Wifi size={18} /> : <CloudOff size={18} />}
              <span className={fontSmall}>{online ? t.enLinea : t.sinConexion}</span>
            </button>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto px-4 pb-28 pt-4">
          {/* PESTAÑA INICIO */}
          {tab === "inicio" && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className={`${fontSmall} font-medium text-gray-500`}>{t.hoy}</p>
                  <h1 className={`${fontTitle} font-extrabold leading-tight text-gray-900`}>{t.holaJuan}, {perfil.full_name.split(' ')[0]}</h1>
                </div>
                <button type="button" onClick={() => setShowSettings(true)} className="flex min-h-[56px] min-w-[56px] items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-700 shadow-sm active:scale-95"><Settings size={26} /></button>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500"><CloudSun size={28} /></div>
                    <div>
                      <p className={`${fontSmall} font-medium text-gray-500`}>{t.climaHoy}</p>
                      <p className="text-[28px] font-extrabold leading-none text-gray-900">12°C</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => setShowReco(true)} className="flex min-h-[56px] items-center gap-1 rounded-xl px-2 font-bold text-[#2E7D32] active:scale-95"><span className={fontSmall}>{t.verRecomendacion}</span><ChevronRight size={18} /></button>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-amber-800">
                  <AlertTriangle size={18} className="shrink-0" /><span className={`${fontSmall} font-semibold`}>{t.heladaNoche}</span>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-gray-900">{t.tusCultivos}</h2>
                  <span className={`${fontSmall} font-semibold text-gray-500`}>{lotes.length} {t.activos}</span>
                </div>
                <div className="space-y-2">
                  {lotes.map((crop) => {
                    const active = cultivoActivoId === crop.id;
                    return (
                      <button key={crop.id} type="button" onClick={() => { setCultivoActivoId(crop.id); fetchEvents(crop.id); }} className={`flex min-h-[72px] w-full items-center gap-3 rounded-2xl border p-3 text-left active:scale-95 ${active ? "border-[#2E7D32] bg-[#F1F8F2]" : "border-gray-200 bg-white"}`}>
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${active ? "bg-[#2E7D32] text-white" : "bg-green-50 text-[#2E7D32]"}`}><Sprout size={24} /></div>
                        <div className="min-w-0 flex-1">
                          <p className="font-extrabold text-gray-900">{crop.crop_name}</p>
                          <p className={`${fontSmall} text-gray-500`}>{t.enCultivo} · {crop.sowing_date || "Hoy"}</p>
                        </div>
                        <span className={`${fontSmall} flex items-center gap-1 font-bold text-[#2E7D32]`}>{t.verDetalles} <ChevronRight size={16} /></span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button type="button" onClick={() => setShowCompra(true)} className="flex min-h-[72px] w-full items-center gap-3 rounded-2xl border border-[#CDE5D1] bg-[#F1F8F2] p-3 text-left active:scale-95">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#2E7D32]"><Users size={24} /></div>
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-gray-900">{t.compraSemillas}</p>
                  <p className={`${fontSmall} leading-snug text-[#315A38]`}>{t.compraSemillasSub}</p>
                </div>
                <ChevronRight size={20} className="shrink-0 text-[#2E7D32]" />
              </button>

              {!online && <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-gray-100 px-3 py-3 text-gray-600"><CloudOff size={18} className="mt-0.5 shrink-0" /><p className={`${fontSmall} leading-snug`}><span className="font-bold">{t.sinConexion}.</span> {t.guardadoCelular}</p></div>}

              <button type="button" onClick={openRegistro} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D32] px-4 py-3 text-[18px] font-extrabold text-white shadow-md active:scale-95"><Plus size={22} /> {t.registrarAlgo}</button>
            </div>
          )}

          {/* PESTAÑA MIS LOTES */}
          {tab === "lotes" && (
            <div className="space-y-4">
              <div>
                <p className={`${fontSmall} font-semibold text-gray-500`}>{t.misLotes}</p>
                <h1 className={`${fontTitle} font-extrabold leading-tight text-gray-900`}>{activeCrop?.crop_name}</h1>
                <p className={`${fontSmall} mt-1 text-gray-500`}>{activeCrop?.lot_code} · {t.enCultivo}</p>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                {lotes.map((crop) => (
                  <button key={crop.id} type="button" onClick={() => { setCultivoActivoId(crop.id); fetchEvents(crop.id); }} className={`min-h-[56px] shrink-0 rounded-full px-4 font-bold active:scale-95 ${cultivoActivoId === crop.id ? "bg-[#2E7D32] text-white" : "border border-gray-200 bg-white text-gray-700"}`}>{crop.crop_name}</button>
                ))}
              </div>

              <button type="button" onClick={() => setShowTransporte(true)} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#2E7D32] bg-white px-4 font-extrabold text-[#2E7D32] active:scale-95"><Truck size={22} /> {t.buscarTransporte}</button>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-[18px] font-extrabold text-gray-900">{t.ultimosEventos}</h2>
                </div>
                <div className="space-y-2">
                  {cropEvents.map((event) => {
                    const Icon = event.event_type === "alert" ? AlertTriangle : event.event_type === "photo" ? Camera : Sprout;
                    return (
                      <div key={event.id} className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3">
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${event.event_type === "alert" ? "bg-amber-50 text-amber-600" : "bg-green-50 text-[#2E7D32]"}`}><Icon size={20} /></div>
                        <div className="min-w-0 flex-1">
                          <p className={`${fontSmall} font-bold uppercase tracking-wide text-gray-400`}>{new Date(event.event_date).toLocaleDateString()}</p>
                          <p className="font-semibold leading-snug text-gray-900">{eventText(event)}</p>
                          {event.photo_path && <a href={event.photo_path} target="_blank" rel="noreferrer" className="text-xs text-[#2E7D32] underline mt-1 block">Ver foto adjunta</a>}
                        </div>
                      </div>
                    );
                  })}
                  {cropEvents.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No hay eventos aún.</p>}
                </div>
              </div>
            </div>
          )}

          {/* PESTAÑA VENDER */}
          {tab === "vender" && (
            <div className="space-y-4">
              <div>
                <p className={`${fontSmall} font-semibold text-gray-500`}>{t.vender}</p>
                <h1 className={`${fontTitle} font-extrabold leading-tight text-gray-900`}>{activeCrop?.crop_name}</h1>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                {lotes.map((crop) => (
                  <button key={crop.id} type="button" onClick={() => setCultivoActivoId(crop.id)} className={`min-h-[56px] shrink-0 rounded-full px-4 font-bold active:scale-95 ${cultivoActivoId === crop.id ? "bg-[#2E7D32] text-white" : "border border-gray-200 bg-white text-gray-700"}`}>{crop.crop_name}</button>
                ))}
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`${fontSmall} font-bold uppercase tracking-wide text-gray-400`}>{t.precioHoy}</p>
                    <p className="mt-1 text-[18px] font-extrabold text-gray-900">{activeCrop?.crop_name}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-[13px] font-bold text-[#2E7D32]"><TrendingUp size={16} /> {activeCrop?.price || 0}</span>
                </div>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-[22px] font-bold text-gray-500">S/</span>
                  <span className="text-[48px] font-extrabold leading-none text-gray-900">{Number(activeCrop?.price || 0).toFixed(2)}</span>
                  <span className={`${fontSmall} mb-1 font-semibold text-gray-500`}>{t.porKilo}</span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-gray-500"><MapPin size={16} /><span className={fontSmall}>Huancayo · {t.actualizado}</span></div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl border border-gray-200 bg-white p-2">
                    <QRCodeSVG value={`https://agroconecta.pe/pasaporte/${activeCrop?.passport_token}`} size={96} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`${fontSmall} font-bold uppercase tracking-wide text-gray-400`}>{t.pasaporteDigital}</p>
                    <p className="mt-1 font-extrabold text-gray-900">{activeCrop?.crop_name}</p>
                    <p className={`${fontSmall} mt-1 leading-snug text-gray-500`}>{t.pasaporteSub}</p>
                    <p className="mt-2 inline-block rounded-lg bg-gray-100 px-2 py-1 text-[12px] font-bold text-gray-700">{activeCrop?.lot_code}</p>
                  </div>
                </div>
                <button type="button" onClick={() => setShowPasaporte(true)} className="mt-3 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#2E7D32] bg-white px-4 font-extrabold text-[#2E7D32] active:scale-95"><QrCode size={20} /> {t.verPasaporte}</button>
              </div>

              <button type="button" onClick={() => setShowCompradores(true)} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D32] px-4 py-3 text-[18px] font-extrabold text-white shadow-md active:scale-95"><ShoppingBag size={22} /> {t.buscarComprador}</button>
            </div>
          )}
        </main>

        {/* NAVEGACIÓN INFERIOR */}
        <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-gray-200 bg-white px-2 pb-2 pt-1">
          <div className="grid grid-cols-3 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button key={item.id} type="button" onClick={() => setTab(item.id)} className={`flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-2xl font-bold active:scale-95 ${active ? "bg-[#F1F8F2] text-[#2E7D32]" : "text-gray-500"}`}>
                  <Icon size={24} strokeWidth={active ? 2.4 : 2} /><span className={fontSmall}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* MODALES (BOTTOM SHEETS) */}
      <BottomSheet open={showCompra} onClose={() => setShowCompra(false)} title={t.compraColectiva} subtitle={t.compraSemillasSub} t={t}>
        <div className="space-y-4">
          <div>
            <label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>{t.producto}</label>
            <select value={purchaseProduct} onChange={(e) => setPurchaseProduct(e.target.value)} className="min-h-[56px] w-full rounded-xl border border-gray-300 bg-white px-3 text-[16px] font-semibold text-gray-900 outline-none focus:border-[#2E7D32]">
              <option value="semillasPapa">{t.semillasPapa}</option>
              <option value="fertilizante">{t.fertilizante}</option>
              <option value="semillasMaiz">{t.semillasMaiz}</option>
            </select>
          </div>
          <div>
            <label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>{t.cantidad}</label>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setPurchaseQty(Math.max(0, purchaseQty - 1))} className="flex min-h-[56px] min-w-[56px] items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-700 active:scale-95"><Minus size={22} /></button>
              <input type="number" min={0} max={40} value={purchaseQty} onChange={(e) => setPurchaseQty(Math.max(0, Math.min(40, Number(e.target.value))))} className="min-h-[56px] w-full rounded-xl border border-gray-300 px-3 text-center text-[22px] font-extrabold text-gray-900 outline-none focus:border-[#2E7D32]" />
              <button type="button" onClick={() => setPurchaseQty(Math.min(40, purchaseQty + 1))} className="flex min-h-[56px] min-w-[56px] items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-700 active:scale-95"><Plus size={22} /></button>
            </div>
            <p className={`mt-2 ${fontSmall} text-gray-500`}>{t.precioUnidad}: S/ {PRODUCTS.find(p=>p.id===purchaseProduct).price.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-[#F9FAFB] p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className={`font-bold text-gray-700 ${fontSmall}`}>{t.metaGrupo}</span>
              <span className={`font-extrabold ${(joinedBase + purchaseQty) >= 40 ? "text-[#2E7D32]" : "text-gray-900"} ${fontSmall}`}>{Math.min(40, joinedBase + purchaseQty)} de 40 sacos</span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200"><div className="h-full rounded-full bg-[#2E7D32] transition-all duration-300" style={{ width: `${Math.min(100, ((joinedBase + purchaseQty) / 40) * 100)}%` }} /></div>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-1 py-1">
            <span className="text-[18px] font-bold text-gray-700">{t.tuParte}:</span>
            <span className="text-[28px] font-extrabold text-[#2E7D32]">S/ {(purchaseQty * PRODUCTS.find(p=>p.id===purchaseProduct).price).toFixed(2)}</span>
          </div>
          <button type="button" onClick={payPurchase} disabled={purchaseQty <= 0} className={`flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-[18px] font-extrabold text-white shadow-md active:scale-95 ${purchaseQty <= 0 ? "bg-gray-300" : "bg-[#2E7D32]"}`}><Banknote size={22} /> {t.pagarMiParte}</button>
        </div>
      </BottomSheet>

      <BottomSheet open={showReco} onClose={() => setShowReco(false)} title={t.recomendacion} subtitle={`${t.helada} · ${activeCrop?.crop_name}`} t={t}>
        <div className="space-y-3">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={24} />
              <p className="font-semibold leading-snug text-amber-900">{isPotato ? t.recomendacionHeladaPapa : t.recomendacionHeladaMaiz}</p>
            </div>
          </div>
          <ol className="space-y-2">
            {(isPotato ? [t.paso1Papa, t.paso2Papa, t.paso3Papa] : [t.paso1Maiz, t.paso2Maiz, t.paso3Maiz]).map((step, i) => (
              <li key={step} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2E7D32] font-bold text-white">{i + 1}</span><span className="leading-snug text-gray-800">{step}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setShowReco(false)} className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-[#2E7D32] px-4 text-[18px] font-extrabold text-white active:scale-95">{t.entendido}</button>
        </div>
      </BottomSheet>

      <BottomSheet open={showRegistro} onClose={() => setShowRegistro(false)} title={t.registrarAlgo} subtitle={`${t.paso} ${regStep} ${t.de} 3`} t={t}>
        <div className="space-y-4">
          <div className="flex gap-2">{[1, 2, 3].map((n) => <div key={n} className={`h-2 flex-1 rounded-full ${regStep >= n ? "bg-[#2E7D32]" : "bg-gray-200"}`} />)}</div>
          
          {regStep === 1 && (
            <div className="space-y-2">
              <p className="text-[18px] font-extrabold text-gray-900">{t.enQueCultivo}</p>
              {lotes.map((crop) => (
                <button key={crop.id} type="button" onClick={() => { setRegCrop(crop.id); setRegStep(2); }} className={`flex min-h-[64px] w-full items-center justify-between rounded-2xl border px-4 text-left font-bold active:scale-95 ${regCrop === crop.id ? "border-[#2E7D32] bg-[#F1F8F2] text-[#2E7D32]" : "border-gray-200 bg-white text-gray-900"}`}>
                  <span>{crop.crop_name}</span><ChevronRight size={20} />
                </button>
              ))}
            </div>
          )}
          
          {regStep === 2 && (
            <div className="space-y-2">
              <p className="text-[18px] font-extrabold text-gray-900">{t.quePaso}</p>
              {[{ id: "sembre", label: t.sembre, icon: Sprout }, { id: "insumo", label: t.apliqueInsumo, icon: Leaf }, { id: "riego", label: t.regue, icon: Droplets }, { id: "coseche", label: t.coseche, icon: Wheat }].map((action) => (
                <button key={action.id} type="button" onClick={() => { setRegAction(action.id); setRegStep(3); }} className={`flex min-h-[64px] w-full items-center gap-3 rounded-2xl border px-4 text-left font-bold active:scale-95 ${regAction === action.id ? "border-[#2E7D32] bg-[#F1F8F2] text-[#2E7D32]" : "border-gray-200 bg-white text-gray-900"}`}>
                  <action.icon size={22} /><span>{action.label}</span>
                </button>
              ))}
              <button type="button" onClick={() => setRegStep(1)} className="flex min-h-[56px] w-full items-center justify-center rounded-2xl border border-gray-300 bg-white font-bold text-gray-700 active:scale-95">{t.atras}</button>
            </div>
          )}
          
          {regStep === 3 && (
            <div className="space-y-3">
              <p className="text-[18px] font-extrabold text-gray-900">{t.detalles}</p>
              
              {regAction === "insumo" && (
                <div><label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>{t.queInsumo}</label><input value={regDetail} onChange={(e) => setRegDetail(e.target.value)} placeholder={t.ejemploInsumo} className="min-h-[56px] w-full rounded-xl border border-gray-300 px-3 text-[16px] outline-none focus:border-[#2E7D32]" /></div>
              )}
              {(regAction === "insumo" || regAction === "coseche" || regAction === "riego") && (
                <div><label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>{regAction === "riego" ? t.cuantasHoras : t.cuantaCantidad}</label><input value={regQty} onChange={(e) => setRegQty(e.target.value)} placeholder={regAction === "riego" ? t.ejemploHoras : t.ejemploCantidad} className="min-h-[56px] w-full rounded-xl border border-gray-300 px-3 text-[16px] outline-none focus:border-[#2E7D32]" /></div>
              )}
              
              {/* SUBIDA DE FOTO */}
              <div className="pt-2">
                <label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>Foto (Opcional)</label>
                <label className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#2E7D32] bg-[#F1F8F2] text-[#2E7D32] font-bold cursor-pointer">
                  <Camera size={20} />
                  {fotoFile ? fotoFile.name : t.foto}
                  <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => setFotoFile(e.target.files[0])} />
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setRegStep(2)} className="flex min-h-[56px] flex-1 items-center justify-center rounded-2xl border border-gray-300 bg-white font-bold text-gray-700 active:scale-95">{t.atras}</button>
                <button type="button" onClick={saveRegistro} className="flex min-h-[56px] flex-[2] items-center justify-center rounded-2xl bg-[#2E7D32] px-4 font-extrabold text-white active:scale-95">{t.guardar}</button>
              </div>
            </div>
          )}
        </div>
      </BottomSheet>

      {/* ... (El resto de modales como Transporte, Pasaporte, Compradores, Ajustes y WhatsApp se mantienen igual) ... */}
      
      <BottomSheet open={showTransporte} onClose={() => setShowTransporte(false)} title={t.transporteCompartido} subtitle="Lima · mercado mayorista" t={t}>
        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2 text-gray-900">
              <div><p className={`${fontSmall} font-bold text-gray-500`}>{t.origen}</p><p className="font-extrabold">Chupaca</p></div>
              <ArrowRight className="text-[#2E7D32]" />
              <div className="text-right"><p className={`${fontSmall} font-bold text-gray-500`}>{t.destino}</p><p className="font-extrabold">Lima</p></div>
            </div>
          </div>
          <div>
            <label className={`mb-1 block font-bold text-gray-700 ${fontSmall}`}>{t.cuantosKilos}</label>
            <input type="number" min={0} value={kilos} onChange={(e) => setKilos(e.target.value)} className="min-h-[56px] w-full rounded-xl border border-gray-300 px-3 text-[20px] font-extrabold text-gray-900 outline-none focus:border-[#2E7D32]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3"><p className={`${fontSmall} font-bold text-gray-500`}>{t.fleteIndividual}</p><p className="mt-1 text-[20px] font-extrabold text-gray-700">S/ {fleteIndividual.toFixed(2)}</p></div>
            <div className="rounded-2xl border border-[#CDE5D1] bg-[#F1F8F2] p-3"><p className={`${fontSmall} font-bold text-[#315A38]`}>{t.fleteCompartido}</p><p className="mt-1 text-[20px] font-extrabold text-[#2E7D32]">S/ {fleteCompartido.toFixed(2)}</p></div>
          </div>
          <div className="rounded-2xl bg-[#2E7D32] px-4 py-3 text-white"><p className={`${fontSmall} font-semibold text-green-100`}>{t.ahorro}</p><p className="text-[28px] font-extrabold">S/ {ahorro.toFixed(2)}</p></div>
          <button type="button" onClick={reserveTransport} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D32] px-4 text-[18px] font-extrabold text-white active:scale-95"><Truck size={22} /> {t.reservarEspacio}</button>
        </div>
      </BottomSheet>

      <BottomSheet open={showPasaporte} onClose={() => setShowPasaporte(false)} title={t.pasaporteDigital} subtitle={activeCrop?.crop_name} t={t}>
        <div className="space-y-4">
          <div className="flex justify-center rounded-2xl border border-gray-200 bg-white p-4"><QRCodeSVG value={`https://agroconecta.pe/pasaporte/${activeCrop?.passport_token}`} size={180} /></div>
          <div className="space-y-2 rounded-2xl border border-gray-200 bg-[#F9FAFB] p-4">
            {[[t.cultivo, activeCrop?.crop_name], [t.lote, activeCrop?.lot_code], [t.siembra, activeCrop?.sowing_date], [t.estado, activeCrop?.status]].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-3 border-b border-gray-200 py-2 last:border-b-0 last:pb-0">
                <span className={`${fontSmall} font-semibold text-gray-500`}>{label}</span><span className={`${fontSmall} text-right font-bold text-gray-900`}>{value || "—"}</span>
              </div>
            ))}
          </div>
        </div>
      </BottomSheet>

      <BottomSheet open={showCompradores} onClose={() => setShowCompradores(false)} title={t.compradores} subtitle={activeCrop?.crop_name} t={t}>
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#F1F8F2] px-4 py-3 text-[#1E5A23]"><p className={`${fontSmall} font-bold`}>{t.precioReferencia}</p><p className="text-[22px] font-extrabold">S/ {Number(activeCrop?.price || 0).toFixed(2)} / kg</p></div>
          {[
            { name: "Restaurante El Huerto", offer: 3.50, place: "Huancayo · Recoge en chacra", tag: "Cerca" },
            { name: "Mercado Mayorista", offer: 3.65, place: "El Tambo · Pago al día", tag: "Mejor oferta" }
          ].map((buyer) => (
            <div key={buyer.name} className="rounded-2xl border border-gray-200 bg-white p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="font-extrabold text-gray-900">{buyer.name}</p><p className={`${fontSmall} mt-1 text-gray-500`}>{buyer.place}</p></div>
                <p className="shrink-0 text-[20px] font-extrabold text-gray-900">S/ {buyer.offer.toFixed(2)}</p>
              </div>
              <button type="button" onClick={() => { setSelectedBuyer(buyer); setShowCompradores(false); setShowVenta(true); }} className="mt-3 flex min-h-[56px] w-full items-center justify-center rounded-xl bg-[#2E7D32] font-extrabold text-white active:scale-95">{t.aceptar}</button>
            </div>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet open={showVenta} onClose={() => setShowVenta(false)} title={t.ventaConfirmada} subtitle={selectedBuyer?.name} t={t}>
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF6EC] text-[#2E7D32]"><CheckCircle2 size={44} /></div>
          <div>
            <p className="text-[24px] font-extrabold leading-tight text-gray-900">{t.tratoCerrado} {selectedBuyer?.name}!</p>
            <p className={`mt-2 text-gray-600 ${fontSmall}`}>{activeCrop?.crop_name} · S/ {selectedBuyer?.offer.toFixed(2)} / kg</p>
          </div>
          <button type="button" onClick={confirmDownload} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#2E7D32] px-4 text-[18px] font-extrabold text-white active:scale-95"><Download size={22} /> {t.descargarContrato}</button>
          <button type="button" onClick={() => { setShowVenta(false); setTab("inicio"); }} className="flex min-h-[56px] w-full items-center justify-center rounded-2xl border border-gray-300 bg-white font-bold text-gray-700 active:scale-95">{t.volverInicio}</button>
        </div>
      </BottomSheet>

      <BottomSheet open={showSettings} onClose={() => setShowSettings(false)} title={t.ajustes} subtitle="Mantaro Integral" t={t}>
        <div className="space-y-4">
          <div>
            <p className={`mb-2 font-bold text-gray-700 ${fontSmall}`}>{t.idioma}</p>
            <div className="grid grid-cols-2 gap-2">
              {[{ id: "es", label: t.espanol }, { id: "qu", label: t.quechua }].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setLang(opt.id)} className={`min-h-[56px] rounded-2xl border font-extrabold active:scale-95 ${lang === opt.id ? "border-[#2E7D32] bg-[#F1F8F2] text-[#2E7D32]" : "border-gray-200 bg-white text-gray-700"}`}>{opt.label}</button>
              ))}
            </div>
          </div>
          <div>
            <p className={`mb-2 font-bold text-gray-700 ${fontSmall}`}>{t.tamanoLetra}</p>
            <div className="grid grid-cols-2 gap-2">
              {[{ id: "normal", label: t.normal }, { id: "large", label: t.grande }].map((opt) => (
                <button key={opt.id} type="button" onClick={() => setFontSize(opt.id)} className={`min-h-[56px] rounded-2xl border font-extrabold active:scale-95 ${fontSize === opt.id ? "border-[#2E7D32] bg-[#F1F8F2] text-[#2E7D32]" : "border-gray-200 bg-white text-gray-700"}`}>{opt.label}</button>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setShowSettings(false)} className="flex min-h-[56px] w-full items-center justify-center rounded-2xl bg-[#2E7D32] px-4 text-[18px] font-extrabold text-white active:scale-95">{t.listo}</button>
        </div>
      </BottomSheet>

      <Toast toast={toast} />
    </div>
  );
}