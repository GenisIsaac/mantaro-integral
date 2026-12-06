const ICONS = {
  home:
    '<path d="M3 9.5 12 3l9 6.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  sprout:
    '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/>',
  money:
    '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  alert:
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  alertCircle:
    '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  cloudOff:
    '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
  checkCircle:
    '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  camera:
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
  droplet:
    '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/>',
  wheat:
    '<path d="M12 22V8"/><path d="M12 8c0-3 2-5 5-5 0 3-2 5-5 5Z"/><path d="M12 8C12 5 10 3 7 3c0 3 2 5 5 5Z"/><path d="M12 13c0-2.5 1.7-4 4-4 0 2.5-1.7 4-4 4Z"/><path d="M12 13c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4Z"/><path d="M12 18c0-2.5 1.7-4 4-4 0 2.5-1.7 4-4 4Z"/><path d="M12 18c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4Z"/>',
  calendar:
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock:
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mapPin:
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  search:
    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  qr:
    '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  refresh:
    '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  truck:
    '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  leaf:
    '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  store:
    '<path d="m2 7 1.5-4h17L22 7"/><path d="M2 7h20"/><path d="M4 7v14h16V7"/><path d="M9 21v-7h6v7"/>',
  settings:
    '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.5 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.5 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.05.37.27.7.6 1 .3.27.68.4 1.1.4H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.6Z"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
  type:
    '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  whatsapp:
    '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.3A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.4 8.7c.4 2.7 2.2 4.5 4.9 5.2l1.4-1.4-1.5-1.4-1 .5c-.5-.4-.9-.8-1.2-1.3l.5-1-1.4-1.5-1.7.9Z"/>',
  download:
    '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  file:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  route:
    '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h5a4 4 0 0 0 4-4V8"/>',
  mic:
    '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
};

function icon(name, cls = "icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

const WEATHER = { place: "Chupaca", temp: "12°C", min: "-1°C" };

const CROPS = [
  {
    id: "yungay",
    name: "Papa Yungay",
    status: "En cultivo",
    planted: "15 oct",
    area: "0.8 ha",
    location: "Chupaca",
    lot: "PAPA-2026-001",
    icon: "sprout",
    price: 1.2,
    previousPrice: 1.15,
    trend: "up",
    series: [1.08, 1.1, 1.09, 1.12, 1.14, 1.17, 1.2],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Mayo 2026",
      inputs: "Abono orgánico · 10 nov",
      alerts: "Helada -1 °C · 5 dic",
    },
    events: [
      { id: "yungay-alert", type: "alert", date: "Hoy", text: "Alerta de helada esta noche" },
      { id: "yungay-photo", type: "photo", date: "28 nov", text: "Foto de tu papa", thumb: true },
      {
        id: "yungay-input",
        type: "input",
        date: "10 nov",
        text: "Aplicaste abono",
        fields: [
          { label: "Insumo", value: "Abono orgánico" },
          { label: "Cantidad", value: "2 sacos" },
        ],
      },
      {
        id: "yungay-water",
        type: "water",
        date: "3 nov",
        text: "Regaste tu papa",
        fields: [
          { label: "Riego", value: "Por gravedad" },
          { label: "Duración", value: "2 horas" },
        ],
      },
      {
        id: "yungay-sow",
        type: "sow",
        date: "15 oct",
        text: "Sembraste la papa",
        fields: [
          { label: "Cultivo", value: "Papa Yungay" },
          { label: "Semilla", value: "40 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Restaurante El Huerto",
        offer: "S/ 1.15 x kilo",
        meta: "Huancayo · Recoge en chacra",
        tag: "Cerca",
      },
      {
        name: "Mercado Mayorista",
        offer: "S/ 1.18 x kilo",
        meta: "El Tambo · Pago al día",
        tag: "Mejor oferta",
      },
      {
        name: "Acopiadora del Valle",
        offer: "S/ 1.12 x kilo",
        meta: "Chupaca · Compra por volumen",
        tag: "Volumen",
      },
    ],
  },
  {
    id: "canchan",
    name: "Papa Canchán",
    status: "En cultivo",
    planted: "2 nov",
    area: "0.5 ha",
    location: "Chupaca",
    lot: "PAPA-2026-002",
    icon: "sprout",
    price: 1.05,
    previousPrice: 1.08,
    trend: "down",
    series: [1.12, 1.1, 1.08, 1.09, 1.07, 1.08, 1.05],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Junio 2026",
      inputs: "Fungicida · 12 nov",
      alerts: "Sin alertas activas",
    },
    events: [
      { id: "canchan-photo", type: "photo", date: "24 nov", text: "Foto de tu papa", thumb: true },
      {
        id: "canchan-input",
        type: "input",
        date: "12 nov",
        text: "Aplicaste fungicida",
        fields: [
          { label: "Insumo", value: "Fungicida" },
          { label: "Cantidad", value: "1 litro" },
        ],
      },
      {
        id: "canchan-water",
        type: "water",
        date: "8 nov",
        text: "Regaste tu papa",
        fields: [
          { label: "Riego", value: "Por aspersión" },
          { label: "Duración", value: "1 hora" },
        ],
      },
      {
        id: "canchan-sow",
        type: "sow",
        date: "2 nov",
        text: "Sembraste la papa",
        fields: [
          { label: "Cultivo", value: "Papa Canchán" },
          { label: "Semilla", value: "25 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Restaurante El Huerto",
        offer: "S/ 1.02 x kilo",
        meta: "Huancayo · Recoge en chacra",
        tag: "Cerca",
      },
      {
        name: "Mercado Mayorista",
        offer: "S/ 1.05 x kilo",
        meta: "El Tambo · Pago al día",
        tag: "Mejor oferta",
      },
    ],
  },
  {
    id: "maiz",
    name: "Maíz",
    status: "Creciendo",
    planted: "20 sep",
    area: "1.2 ha",
    location: "Chupaca",
    lot: "MAIZ-2026-003",
    icon: "wheat",
    price: 0.95,
    previousPrice: 0.92,
    trend: "up",
    series: [0.88, 0.89, 0.9, 0.89, 0.92, 0.93, 0.95],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Abril 2026",
      inputs: "Urea · 18 nov",
      alerts: "Sin alertas activas",
    },
    events: [
      {
        id: "maiz-water",
        type: "water",
        date: "2 dic",
        text: "Regaste tu maíz",
        fields: [
          { label: "Riego", value: "Por gravedad" },
          { label: "Duración", value: "3 horas" },
        ],
      },
      {
        id: "maiz-input",
        type: "input",
        date: "18 nov",
        text: "Aplicaste urea",
        fields: [
          { label: "Insumo", value: "Urea" },
          { label: "Cantidad", value: "1 saco" },
        ],
      },
      {
        id: "maiz-sow",
        type: "sow",
        date: "20 sep",
        text: "Sembraste el maíz",
        fields: [
          { label: "Cultivo", value: "Maíz" },
          { label: "Semilla", value: "12 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Molino San Jorge",
        offer: "S/ 0.92 x kilo",
        meta: "Huancayo · Compra seca",
        tag: "Cerca",
      },
      {
        name: "Acopiadora del Valle",
        offer: "S/ 0.95 x kilo",
        meta: "Chupaca · Compra por volumen",
        tag: "Mejor oferta",
      },
    ],
  },
];

const TRANSPORT =
  "Camión compartido a Lima. Salida: mañana. Costo: S/ 0.10 por kilo.";

const COLLECTIVE_PURCHASE = {
  joinedBase: 35,
  total: 40,
  products: [
    { id: "semillasPapa", name: "Semillas Papa", price: 16.4 },
    { id: "fertilizante", name: "Fertilizante NPK", price: 12.0 },
    { id: "semillasMaiz", name: "Semillas Maíz", price: 14.0 },
  ],
};

function cloneCrops() {
  return JSON.parse(JSON.stringify(CROPS));
}

function getCrop(crops = CROPS, cropId) {
  return crops.find((crop) => crop.id === cropId) || crops[0];
}

function statusBar() {
  return `<div class="statusbar" aria-hidden="true">
    <span>9:41</span>
    <span class="statusbar__icons">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 18v-3M8 18v-6M13 18V9M18 18V6M21 18V3"/></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15a5 5 0 0 1 7 0"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="7" width="17" height="10" rx="2"/><rect x="4.5" y="9.5" width="10" height="5" rx="1" fill="currentColor" stroke="none"/><path d="M21 10v4"/></svg>
    </span>
  </div>`;
}

function nav(active) {
  const items = [
    { id: "home", label: "Inicio", iconName: "home" },
    { id: "lote", label: "Mis Lotes", iconName: "sprout" },
    { id: "vender", label: "Vender", iconName: "money" },
  ];

  return `<nav class="nav" aria-label="Barra principal">
    ${items
      .map(
        (item) => `<button type="button" class="nav__item ${
          active === item.id ? "is-active" : ""
        }" data-action="tab" data-tab="${item.id}" ${
          active === item.id ? 'aria-current="page"' : ""
        }>
          ${icon(item.iconName)}
          <span>${item.label}</span>
        </button>`
      )
      .join("")}
  </nav>`;
}

function phoneShell(active, content, overlays = "") {
  return `<div class="phone">
    <div class="phone__screen">
      ${statusBar()}
      <div class="app-content app-content--${active}">
        ${content}
      </div>
      ${nav(active)}
      ${overlays}
    </div>
  </div>`;
}

function greeting() {
  return `<header class="greeting">
    <div class="greeting__text">
      <p class="greeting__date">Sábado, 5 de diciembre</p>
      <h1 class="h1">Hola, Juan</h1>
    </div>
    <button type="button" class="greeting__settings" data-action="settings" aria-label="Ajustes de inclusión">
      ${icon("settings")}
    </button>
  </header>`;
}

function weatherCard(crop) {
  return `<article class="weather-card">
    <div class="weather-card__top">
      <div class="weather-card__now">
        <span class="weather-card__icon">${icon("sun")}</span>
        <div>
          <p class="weather-card__place">${esc(WEATHER.place)} · hoy</p>
          <p class="weather-card__temp">${esc(WEATHER.temp)}</p>
        </div>
      </div>
      <button type="button" class="weather-card__button" data-action="frost">
        ${icon("chevronRight")}
        Ver recomendación
      </button>
    </div>
    <div class="weather-card__alert">
      ${icon("alert")}
      <span>Helada esta noche: <strong>${esc(WEATHER.min)}</strong></span>
    </div>
  </article>`;
}

function cropRow(crop) {
  return `<button type="button" class="crop-row" data-action="open-crop" data-crop="${esc(crop.id)}">
    <span class="crop-row__icon">${icon(crop.icon)}</span>
    <span class="crop-row__body">
      <span class="crop-row__name">${esc(crop.name)}</span>
      <span class="crop-row__meta">${esc(crop.status)} · Sembrada ${esc(crop.planted)}</span>
    </span>
    <span class="crop-row__action">Ver detalles${icon("chevronRight", "icon crop-row__chev")}</span>
  </button>`;
}

function cropList(crops) {
  return `<section class="crops" aria-label="Tus cultivos">
    <div class="crops__head">
      <h2>Tus cultivos</h2>
      <span>${crops.length} activos</span>
    </div>
    ${crops.map(cropRow).join("")}
  </section>`;
}

function groupCard() {
  return `<button type="button" class="group-card" data-action="group">
    <span class="group-card__icon">${icon("users")}</span>
    <span class="group-card__body">
      <strong>Compra de semillas en grupo</strong>
      <span>Únete a la compra del sector Chupaca. Ahorra 15%</span>
    </span>
    <span class="group-card__chev">${icon("chevronRight")}</span>
  </button>`;
}

function offlineStrip() {
  return `<div class="offline-strip">
    ${icon("cloudOff")}
    <span><strong>Sin conexión.</strong> Tus registros se guardan en el celular.</span>
  </div>`;
}

function homeMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="home">
    ${greeting()}
    ${offline ? offlineStrip() : ""}
    ${weatherCard(crop)}
    ${cropList(crops)}
    ${groupCard()}
  </div>
  ${fabButton("Registrar algo", "register", "plus")}`;
}

function cropSelect(cropId, crops = CROPS) {
  const crop = getCrop(crops, cropId);
  return `<label class="crop-select">
    <span class="crop-select__icon">${icon(crop.icon)}</span>
    <span class="sr-only">Elegir cultivo</span>
    <select class="crop-select__field" data-crop-select>
      ${crops
        .map(
          (item) =>
            `<option value="${esc(item.id)}" ${
              item.id === crop.id ? "selected" : ""
            }>${esc(item.name)} · ${esc(item.status)}</option>`
        )
        .join("")}
    </select>
    <span class="crop-select__chev">${icon("chevronRight")}</span>
  </label>`;
}

function eventIconName(type) {
  return {
    alert: "alert",
    photo: "camera",
    input: "leaf",
    water: "droplet",
    sow: "sprout",
    harvest: "wheat",
  }[type] || "sprout";
}

function potatoThumb() {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="Foto del cultivo" focusable="false">
    <rect width="64" height="64" fill="#E7F2E8"/>
    <path d="M0 45h64v19H0z" fill="#C9A06A"/>
    <path d="M32 45V25" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 34c-8 0-14-5-15-13 9 0 15 5 15 13Z" fill="#16A34A"/>
    <path d="M32 30c8 0 14-5 15-13-9 0-15 5-15 13Z" fill="#2E7D32"/>
    <circle cx="19" cy="53" r="5" fill="#D9A05B"/>
    <circle cx="32" cy="55" r="6" fill="#C98B4B"/>
    <circle cx="45" cy="52" r="5" fill="#E2AD6A"/>
    <path d="M11 11h42v42H11z" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2"/>
  </svg>`;
}

function eventItem(event) {
  const isAlert = event.type === "alert";
  return `<button type="button" class="event ${
    isAlert ? "event--alert" : ""
  }" data-action="event" data-event-id="${esc(event.id)}">
    <span class="event__icon">${icon(eventIconName(event.type))}</span>
    <span class="event__body">
      <span class="event__date">${esc(event.date)}</span>
      <span class="event__text">${esc(event.text)}</span>
    </span>
    ${event.thumb ? `<span class="event__thumb">${potatoThumb()}</span>` : ""}
    <span class="event__chev">${icon("chevronRight")}</span>
  </button>`;
}

function transportButton() {
  return `<button type="button" class="btn btn--ghost transport-btn" data-action="transport">
    ${icon("truck")} Buscar transporte compartido
  </button>`;
}

function loteMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="lote">
    <header class="screen-head">
      <div class="screen-head__row">
        <h1 class="h1">Mis Lotes</h1>
        <span class="chip chip--green">${crops.length} cultivos</span>
      </div>
      <p class="sub">${esc(crop.name)} · ${esc(crop.area)} · ${esc(crop.status)}</p>
    </header>
    ${cropSelect(crop.id, crops)}
    ${
      offline
        ? `<div class="offline-note">
            ${icon("cloudOff")}
            <div>
              <strong>Guardado en tu celular</strong>
              <span>Se enviará cuando tengas señal.</span>
            </div>
          </div>`
        : ""
    }
    ${transportButton()}
    <div class="timeline-head">
      <h2>Últimos eventos</h2>
      <span>Toca para ver</span>
    </div>
    <div class="timeline">
      ${crop.events.map(eventItem).join("")}
    </div>
  </div>`;
}

function sparkline(crop) {
  const width = 296;
  const height = 38;
  const padding = 3;
  const min = Math.min(...crop.series);
  const max = Math.max(...crop.series);
  const range = max - min || 1;
  const points = crop.series.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (crop.series.length - 1);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return [x, y];
  });
  const line = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const last = points[points.length - 1];
  const area = `${line} L ${last[0].toFixed(1)} ${height - padding} L ${points[0][0].toFixed(
    1
  )} ${height - padding} Z`;

  return `<svg class="sparkline sparkline--${crop.trend}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="sparkline__area" d="${area}"/>
    <path class="sparkline__line" d="${line}"/>
    <circle class="sparkline__dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5"/>
  </svg>`;
}

function marketCard(crop, offline = false) {
  const difference = crop.price - crop.previousPrice;
  const sign = difference >= 0 ? "+" : "−";
  const trendLabel = `${sign}S/ ${Math.abs(difference).toFixed(2)}`;
  return `<article class="market-card">
    <div class="market-card__top">
      <div>
        <p class="eyebrow">${offline ? "Último precio guardado" : "Precio de hoy"}</p>
        <h2 class="market-card__crop">${esc(crop.name)}</h2>
      </div>
      <span class="trend trend--${crop.trend}">
        ${icon(crop.trend === "up" ? "arrowUp" : "arrowDown")}
        ${trendLabel}
      </span>
    </div>
    <div class="price">
      <span class="price__currency">S/</span>
      <span class="price__amount">${crop.price.toFixed(2)}</span>
      <span class="price__unit">por kilo</span>
    </div>
    ${sparkline(crop)}
    <p class="market-card__meta">
      ${icon("mapPin")}
      <span>Huancayo · ${esc(offline ? crop.stored : crop.updated)}</span>
    </p>
  </article>`;
}

function passportPanel(crop) {
  return `<article class="passport-panel">
    <div class="passport-panel__body">
      <div class="qr-frame qr-frame--small">
        <img src="qr.svg" alt="Código QR del pasaporte de ${esc(crop.name)}" />
      </div>
      <div class="passport-panel__copy">
        <p class="eyebrow">Pasaporte digital</p>
        <h2>${esc(crop.name)}</h2>
        <p>El comprador ve el origen y los cuidados de tu cultivo.</p>
        <span class="passport-panel__code">${esc(crop.lot)}</span>
      </div>
    </div>
    <button type="button" class="btn btn--ghost passport-panel__btn" data-action="passport">
      ${icon("qr")} Ver detalles del pasaporte
    </button>
  </article>`;
}

function fabButton(label, action, iconName) {
  return `<button type="button" class="fab" data-action="${action}">
    ${icon(iconName)} ${label}
  </button>`;
}

function venderMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="vender">
    <header class="screen-head">
      <div class="screen-head__row">
        <h1 class="h1">Vender</h1>
        <span class="chip chip--green">${esc(crop.status)}</span>
      </div>
    </header>
    ${cropSelect(crop.id, crops)}
    ${marketCard(crop, offline)}
    ${passportPanel(crop)}
  </div>
  ${fabButton("Buscar comprador", "find-buyer", "search")}`;
}

function successBanner(offline = false) {
  return `<div class="app-banner app-banner--success" role="status">
    <span class="app-banner__icon">${icon("checkCircle")}</span>
    <span class="app-banner__body">
      <strong>Registrado</strong>
      <span>${offline ? "Guardado en tu celular. Se enviará con señal." : "Se guardó en tu celular."}</span>
    </span>
  </div>`;
}

function savingBanner() {
  return `<div class="app-banner app-banner--saving" role="status">
    <span class="app-banner__icon">${icon("clock")}</span>
    <span class="app-banner__body">
      <strong>Guardando...</strong>
      <span>Se guarda en tu celular.</span>
    </span>
    <span class="progress"><i></i></span>
  </div>`;
}

function errorBanner() {
  return `<div class="app-banner app-banner--error" role="alert">
    <span class="app-banner__icon">${icon("alertCircle")}</span>
    <span class="app-banner__body">
      <strong>No se pudo guardar</strong>
      <span>Revisa tu conexión e intenta de nuevo.</span>
    </span>
    <button type="button" class="retry-mini" data-action="retry">
      ${icon("refresh")} Reintentar
    </button>
  </div>`;
}

function noteBanner(title, sub, iconName = "checkCircle") {
  return `<div class="app-banner app-banner--note" role="status">
    <span class="app-banner__icon">${icon(iconName)}</span>
    <span class="app-banner__body">
      <strong>${esc(title)}</strong>
      <span>${esc(sub)}</span>
    </span>
  </div>`;
}

function sheetShell(title, body, { sub = "", className = "" } = {}) {
  return `<div class="sheet-layer">
    <div class="sheet-backdrop" aria-hidden="true"></div>
    <section class="sheet ${className}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sheet__head">
        <div class="sheet__titles">
          <h2>${esc(title)}</h2>
          ${sub ? `<p class="sheet__sub">${esc(sub)}</p>` : ""}
        </div>
        <button type="button" class="sheet__close" data-action="close-sheet">
          ${icon("close")} Cerrar
        </button>
      </div>
      ${body}
    </section>
  </div>`;
}

function tipList() {
  return `<ul class="tip-list">
    <li>
      <span class="tip-list__num">1</span>
      <div><strong>Cubre tus plantas</strong><p>Usa paja o plástico antes de las 6 p. m.</p></div>
    </li>
    <li>
      <span class="tip-list__num">2</span>
      <div><strong>Riega temprano</strong><p>El suelo húmedo conserva mejor el calor.</p></div>
    </li>
    <li>
      <span class="tip-list__num">3</span>
      <div><strong>Revisa al amanecer</strong><p>Anota si alguna planta se dañó.</p></div>
    </li>
  </ul>`;
}

function frostBody(crop) {
  return `<div class="tip-banner">
    <span class="tip-banner__icon">${icon("alert")}</span>
    <div>
      <strong>Helada esta noche: ${esc(WEATHER.min)}</strong>
      <p>${esc(crop.name)} en ${esc(WEATHER.place)}. Protege el cultivo antes de que baje la temperatura.</p>
    </div>
  </div>
  ${tipList()}
  <button type="button" class="btn btn--primary" data-action="close-sheet">Entendido</button>`;
}

function frostSheet(crop) {
  return sheetShell("Recomendación", frostBody(crop), {
    sub: "Alerta de helada",
  });
}

function stepper(step) {
  return `<div class="stepper">
    <span class="stepper__bars" aria-hidden="true">
      ${[1, 2, 3]
        .map((number) => `<span class="${number <= step ? "is-on" : ""}"></span>`)
        .join("")}
    </span>
    <span class="stepper__label">Paso ${step} de 3</span>
    ${
      step > 1
        ? `<button type="button" class="stepper__back" data-action="reg-back">
            ${icon("arrowLeft")} Atrás
          </button>`
        : ""
    }
  </div>`;
}

function registerStepOne(crops) {
  return `<div class="sheet__list">
    ${crops
      .map(
        (crop) => `<button type="button" class="sheet-option" data-action="reg-crop" data-crop="${esc(crop.id)}">
          <span class="icon-tile">${icon(crop.icon)}</span>
          <span class="sheet-option__body">
            <span class="sheet-option__label">${esc(crop.name)}</span>
            <span class="sheet-option__meta">${esc(crop.status)} · ${esc(crop.area)}</span>
          </span>
          <span class="sheet-option__chevron">${icon("chevronRight")}</span>
        </button>`
      )
      .join("")}
  </div>`;
}

const REGISTER_KINDS = [
  { kind: "sow", iconName: "sprout", label: "Sembré" },
  { kind: "input", iconName: "leaf", label: "Apliqué insumo" },
  { kind: "water", iconName: "droplet", label: "Regué" },
  { kind: "harvest", iconName: "wheat", label: "Coseché" },
];

function registerStepTwo() {
  return `<div class="sheet__list">
    ${REGISTER_KINDS.map(
      (item) => `<button type="button" class="sheet-option" data-action="reg-kind" data-kind="${item.kind}">
        <span class="icon-tile">${icon(item.iconName)}</span>
        <span class="sheet-option__body">
          <span class="sheet-option__label">${item.label}</span>
        </span>
        <span class="sheet-option__chevron">${icon("chevronRight")}</span>
      </button>`
    ).join("")}
  </div>`;
}

function kindLabel(kind) {
  return REGISTER_KINDS.find((item) => item.kind === kind)?.label || "Registro";
}

function registerFields(kind, crop) {
  return {
    sow: {
      first: ["¿Qué sembraste?", crop.name],
      second: ["¿Cuánta semilla?", "Ej. 40 kg"],
    },
    input: {
      first: ["¿Qué insumo?", "Ej. Abono orgánico"],
      second: ["¿Cuánta cantidad?", "Ej. 2 sacos"],
    },
    water: {
      first: ["¿Cómo regaste?", "Ej. Riego por gravedad"],
      second: ["¿Cuánto tiempo?", "Ej. 2 horas"],
    },
    harvest: {
      first: ["¿Qué cosechaste?", crop.name],
      second: ["¿Cuánta cantidad?", "Ej. 80 arrobas"],
    },
  }[kind];
}

function registerStepThree(kind, crop) {
  const fields = registerFields(kind, crop);
  return `<div class="reg-summary">
      <span class="chip chip--green">${esc(crop.name)}</span>
      <span class="chip chip--gray">${esc(kindLabel(kind))}</span>
    </div>
    <div class="sheet-form">
      <label class="field">
        <span>${esc(fields.first[0])}</span>
        <input id="reg-value" type="text" placeholder="${esc(fields.first[1])}" autocomplete="off" />
      </label>
      <label class="field">
        <span>${esc(fields.second[0])}</span>
        <input id="reg-amount" type="text" placeholder="${esc(fields.second[1])}" autocomplete="off" />
      </label>
      <button type="button" class="btn btn--primary" data-action="reg-save">
        ${icon("checkCircle")} Guardar registro
      </button>
    </div>`;
}

function registerSheet({ step = 1, cropId, kind }, crops = CROPS) {
  const crop = getCrop(crops, cropId);
  const title = step === 1 ? "¿En qué cultivo?" : step === 2 ? "¿Qué pasó?" : "Detalles";
  const sub =
    step === 1
      ? "Elige dónde harás el registro"
      : step === 2
      ? `${crop.name} · Elige el evento`
      : `${crop.name} · ${kindLabel(kind)}`;
  const body = `${stepper(step)}${
    step === 1 ? registerStepOne(crops) : step === 2 ? registerStepTwo() : registerStepThree(kind, crop)
  }`;

  return sheetShell(title, body, {
    sub,
    className: step === 3 ? "sheet--form" : "",
  });
}

function passportSheet(crop) {
  const rows = [
    ["Cultivo", crop.name],
    ["Lote", crop.lot],
    ["Siembra", crop.planted],
    ["Cosecha", crop.passport.harvest],
    ["Insumos", crop.passport.inputs],
    ["Alertas", crop.passport.alerts],
  ];

  return sheetShell(
    "Pasaporte digital",
    `<div class="passport-sheet__top">
      <div class="qr-frame qr-frame--passport">
        <img src="qr.svg" alt="Código QR del pasaporte de ${esc(crop.name)}" />
      </div>
      <div class="passport-sheet__copy">
        <span class="chip chip--green">Verificado</span>
        <p class="passport-sheet__hint">Escanea para ver el historial completo del cultivo.</p>
        <span class="passport-sheet__code">${esc(crop.lot)}</span>
      </div>
    </div>
    <dl class="detail-list">
      ${rows
        .map(
          ([label, value]) => `<div class="detail-list__row">
            <dt>${esc(label)}</dt>
            <dd>${esc(value)}</dd>
          </div>`
        )
        .join("")}
    </dl>`,
    { sub: crop.name, className: "sheet--tall" }
  );
}

function buyersSheet(crop) {
  return sheetShell(
    "Compradores",
    `<p class="sheet-note">Precio de referencia: S/ ${crop.price.toFixed(2)} por kilo.</p>
    <div class="buyer-list">
      ${crop.buyers
        .map(
          (buyer) => `<button type="button" class="buyer-row" data-action="accept-offer" data-buyer="${esc(
            buyer.name
          )}">
            <span class="buyer-row__icon">${icon("store")}</span>
            <span class="buyer-row__body">
              <strong>${esc(buyer.name)}</strong>
              <span class="buyer-row__offer">Oferta: ${esc(buyer.offer)}</span>
              <span>${esc(buyer.meta)}</span>
            </span>
            <span class="buyer-row__accept">
              <span class="chip chip--green">${esc(buyer.tag)}</span>
              <span class="buyer-row__cta">Aceptar ${icon("arrowRight")}</span>
            </span>
          </button>`
        )
        .join("")}
    </div>
    <article class="transport-card">
      <span class="transport-card__icon">${icon("truck")}</span>
      <div>
        <strong>Transporte compartido</strong>
        <p>${esc(TRANSPORT)}</p>
      </div>
    </article>`,
    { sub: `${crop.name} · Compra directa`, className: "sheet--tall" }
  );
}

function collectiveSheet(opts = {}) {
  const purchase = COLLECTIVE_PURCHASE;
  const productId = opts.productId || purchase.products[0].id;
  const product = purchase.products.find((p) => p.id === productId) || purchase.products[0];
  const qty = Math.max(0, Math.min(purchase.total, Math.floor(Number(opts.qty) || 0)));
  const joined = Math.min(purchase.total, purchase.joinedBase + qty);
  const missing = Math.max(0, purchase.total - joined);
  const percent = Math.round((joined / purchase.total) * 100);
  const reached = joined >= purchase.total;
  const total = qty * product.price;

  return sheetShell(
    "Compra colectiva",
    `<div class="collective-head">
      <span class="collective-head__icon">${icon("users")}</span>
      <div class="collective-head__body">
        <span class="eyebrow">Sector Chupaca</span>
        <strong>${joined} de ${purchase.total} sacos</strong>
      </div>
      <span class="chip ${reached ? "chip--green" : ""}">${reached ? "Meta lista" : "15% ahorro"}</span>
    </div>
    <label class="sheet-field">
      <span class="sheet-label">Producto</span>
      <select class="sheet-select" data-collective-product>
        ${purchase.products
          .map((p) => `<option value="${p.id}" ${p.id === product.id ? "selected" : ""}>${esc(p.name)}</option>`)
          .join("")}
      </select>
    </label>
    <label class="sheet-field">
      <span class="sheet-label">Cantidad (sacos)</span>
      <input class="sheet-input" type="number" min="0" max="${purchase.total}" value="${qty}" data-collective-qty />
    </label>
    <div class="collective-progress" aria-label="${percent}% completado">
      <i style="width:${percent}%"></i>
    </div>
    <p class="collective-progress__label">
      <span>${joined} de ${purchase.total} sacos${reached ? " (¡Meta alcanzada!)" : ""}</span>
      <span>${reached ? "Grupo completo" : `Faltan ${missing} sacos`}</span>
    </p>
    <div class="contribution-card">
      <span>Tu parte</span>
      <strong>S/ ${total.toFixed(2)}</strong>
    </div>
    <button type="button" class="btn btn--primary" data-action="collective-pay" ${qty <= 0 ? "disabled" : ""}>
      ${icon("money")} Pagar mi parte
    </button>`,
    { sub: "Compra de semillas en grupo", className: "sheet--tall" }
  );
}
function transportSheet() {
  return sheetShell(
    "Transporte compartido",
    `<div class="route-card">
      <div class="route-card__places">
        <span class="route-place">
          <span class="route-place__dot"></span>
          <strong>Chupaca</strong>
          <span>Origen</span>
        </span>
        <span class="route-card__line">
          <span class="route-card__truck">${icon("truck")}</span>
        </span>
        <span class="route-place route-place--end">
          <span class="route-place__dot"></span>
          <strong>Lima</strong>
          <span>Destino</span>
        </span>
      </div>
      <p class="route-card__meta">${icon("clock")} Salida mañana · 5:00 a. m.</p>
    </div>
    <div class="saving-grid">
      <div class="saving-card">
        <span>Antes</span>
        <strong>S/ 0.25</strong>
        <small>por kilo</small>
      </div>
      <div class="saving-card saving-card--now">
        <span>Ahora</span>
        <strong>S/ 0.10</strong>
        <small>por kilo</small>
      </div>
    </div>
    <div class="saving-banner">
      ${icon("checkCircle")}
      <span><strong>Ahorras 60%</strong> en el flete de tu cosecha.</span>
    </div>
    <dl class="detail-list">
      <div class="detail-list__row"><dt>Punto de recojo</dt><dd>Chupaca · Mercado</dd></div>
      <div class="detail-list__row"><dt>Cupo</dt><dd>12 de 20 sacos</dd></div>
      <div class="detail-list__row"><dt>Llegada</dt><dd>Lima · mañana 9:00 a. m.</dd></div>
    </dl>
    <button type="button" class="btn btn--primary" data-action="reserve">
      ${icon("truck")} Reservar espacio
    </button>`,
    { sub: "Chupaca → Lima · mañana", className: "sheet--tall" }
  );
}

function settingsSheet(prefs = {}) {
  const lang = prefs.lang || "es";
  const font = prefs.font || "normal";
  const whatsapp = prefs.whatsapp !== false;

  return sheetShell(
    "Ajustes de inclusión",
    `<div class="settings-group">
      <p class="settings-label">${icon("globe")} Idioma</p>
      <div class="segmented" role="group" aria-label="Idioma">
        <button type="button" class="segment ${
          lang === "qu" ? "is-on" : ""
        }" data-action="set-lang" data-value="qu" aria-pressed="${lang === "qu"}">Quechua</button>
        <button type="button" class="segment ${
          lang === "es" ? "is-on" : ""
        }" data-action="set-lang" data-value="es" aria-pressed="${lang === "es"}">Español</button>
      </div>
    </div>
    <div class="settings-group">
      <p class="settings-label">${icon("type")} Tamaño de letra</p>
      <div class="segmented" role="group" aria-label="Tamaño de letra">
        <button type="button" class="segment ${
          font === "normal" ? "is-on" : ""
        }" data-action="set-font" data-value="normal" aria-pressed="${font === "normal"}">Normal</button>
        <button type="button" class="segment ${
          font === "large" ? "is-on" : ""
        }" data-action="set-font" data-value="large" aria-pressed="${font === "large"}">Grande</button>
      </div>
    </div>
    <button type="button" class="settings-row" data-action="toggle-whatsapp" aria-pressed="${whatsapp}">
      <span class="settings-row__icon">${icon("whatsapp")}</span>
      <span class="settings-row__body">
        <strong>Recibir alertas por WhatsApp</strong>
        <span>También sin abrir la aplicación.</span>
      </span>
      <span class="toggle ${whatsapp ? "is-on" : ""}" aria-hidden="true"></span>
    </button>
    <button type="button" class="btn btn--ghost settings-preview" data-action="whatsapp-preview">
      ${icon("whatsapp")} Ver ejemplo de alerta
    </button>
    <button type="button" class="btn btn--primary" data-action="close-sheet">Listo</button>`,
    { sub: "Idioma, letra y alertas a tu medida", className: "sheet--tall" }
  );
}

function whatsappChatBody({ inSheet = false } = {}) {
  return `<div class="wa ${inSheet ? "wa--sheet" : ""}" role="img" aria-label="Ejemplo de chat de WhatsApp con alerta de helada">
    <header class="wa__top">
      <span class="wa__back">${icon("arrowLeft")}</span>
      <span class="wa__avatar">${icon("sprout")}</span>
      <span class="wa__meta">
        <strong>Mantaro Integral</strong>
        <span>en línea · alerta automática</span>
      </span>
      <span class="wa__verified">${icon("checkCircle")}</span>
    </header>
    <div class="wa__chat">
      <span class="wa__date">Hoy, 5:00 p. m.</span>
      <div class="wa__bubble wa__bubble--bot">
        <span class="wa__bubble-title">${icon("alert")} Alerta de helada</span>
        <p>Esta noche bajará a <strong>-1 °C</strong> en Chupaca. Tu Papa Yungay está en riesgo.</p>
        <time>5:00 p. m.</time>
      </div>
      <div class="wa__bubble wa__bubble--bot wa__bubble--short">¿Qué quieres hacer?</div>
      <div class="wa__quick">
        <button type="button" data-action="wa-reply" data-reply="proteger">1. Cómo proteger</button>
        <button type="button" data-action="wa-reply" data-reply="ignorar">2. Ignorar</button>
      </div>
    </div>
    <div class="wa__input">
      <span class="wa__input-box">Escribe un mensaje</span>
      <span class="wa__mic">${icon("mic")}</span>
    </div>
  </div>`;
}

function whatsappMockup() {
  return `<div class="phone phone--whatsapp">
    <div class="phone__screen">
      ${statusBar()}
      ${whatsappChatBody()}
    </div>
  </div>`;
}

function whatsappSheet() {
  return sheetShell("WhatsApp", whatsappChatBody({ inSheet: true }), {
    sub: "Así llega la alerta al celular",
    className: "sheet--tall",
  });
}

function saleSheet(crop, buyerName) {
  const buyer = crop.buyers.find((item) => item.name === buyerName) || crop.buyers[0];

  return sheetShell(
    "Venta confirmada",
    `<div class="sale-hero">
      <span class="sale-hero__icon">${icon("checkCircle")}</span>
      <h3>¡Trato cerrado con ${esc(buyer.name)}!</h3>
      <p>${esc(crop.name)} · ${esc(buyer.offer)}</p>
    </div>
    <dl class="detail-list">
      <div class="detail-list__row"><dt>Precio acordado</dt><dd>${esc(buyer.offer)}</dd></div>
      <div class="detail-list__row"><dt>Transporte</dt><dd>S/ 0.10 por kilo</dd></div>
      <div class="detail-list__row"><dt>Entrega</dt><dd>${esc(buyer.meta)}</dd></div>
    </dl>
    <button type="button" class="btn btn--primary" data-action="download-contract">
      ${icon("download")} Descargar contrato
    </button>
    <button type="button" class="btn btn--ghost sale-close" data-action="close-sheet">Volver al inicio</button>`,
    { sub: `${crop.name} · Compra directa`, className: "sheet--tall" }
  );
}

function eventSheet(crop, event) {
  if (!event) return "";

  const body =
    event.type === "alert"
      ? frostBody(crop)
      : `<div class="event-detail">
          ${
            event.thumb
              ? `<div class="event-photo">${potatoThumb()}</div>`
              : `<div class="event-detail__head">
                  <span class="event__icon">${icon(eventIconName(event.type))}</span>
                  <div>
                    <strong>${esc(event.text)}</strong>
                    <span>${esc(event.date)} · ${esc(crop.name)}</span>
                  </div>
                </div>`
          }
          ${
            event.fields
              ? `<dl class="detail-list">
                  ${event.fields
                    .map(
                      (field) => `<div class="detail-list__row">
                        <dt>${esc(field.label)}</dt>
                        <dd>${esc(field.value)}</dd>
                      </div>`
                    )
                    .join("")}
                </dl>`
              : `<p class="sheet-note">Foto guardada en el historial de ${esc(crop.name)}.</p>`
          }
          <button type="button" class="btn btn--primary" data-action="close-sheet">Cerrar</button>
        </div>`;

  return sheetShell(event.text, body, {
    sub: `${event.date} · ${crop.name}`,
    className: event.type === "alert" ? "" : "sheet--tall",
  });
}

function homeScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "tip") overlays = frostSheet(crop);
  if (state === "register") overlays = registerSheet({ step: 2, cropId: crop.id, kind: "water" }, crops);
  if (state === "register3") overlays = registerSheet({ step: 3, cropId: crop.id, kind: "input" }, crops);
  if (state === "collective") overlays = collectiveSheet({ productId: "semillasPapa", qty: 5 });
  if (state === "settings") overlays = settingsSheet();

  return phoneShell(
    "home",
    homeMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function loteScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "alert") {
    overlays = eventSheet(crop, crop.events.find((event) => event.type === "alert"));
  }
  if (state === "event") {
    overlays = eventSheet(crop, crop.events.find((event) => event.type === "input") || crop.events[0]);
  }
  if (state === "transport") overlays = transportSheet();
  if (state === "buyers") overlays = buyersSheet(crop);

  return phoneShell(
    "lote",
    loteMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function venderScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "passport") overlays = passportSheet(crop);
  if (state === "buyers") overlays = buyersSheet(crop);
  if (state === "transport") overlays = transportSheet();
  if (state === "sale") overlays = saleSheet(crop, crop.buyers[0].name);

  return phoneShell(
    "vender",
    venderMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function renderScreen(screen, state = "normal", crops = CROPS, cropId) {
  if (screen === "home") return homeScreen(state, crops, cropId);
  if (screen === "lote") return loteScreen(state, crops, cropId);
  if (screen === "vender") return venderScreen(state, crops, cropId);
  if (screen === "whatsapp") return whatsappMockup();
  return "";
}

const demo = {
  root: null,
  tab: "home",
  cropId: "yungay",
  crops: cloneCrops(),
  offline: false,
  error: false,
  sheet: null,
  flash: null,
  busy: false,
  timers: [],
  prefs: { lang: "es", font: "normal", whatsapp: true },
};

function queue(fn, delay) {
  const timer = window.setTimeout(fn, delay);
  demo.timers.push(timer);
  return timer;
}

function clearTimers() {
  demo.timers.forEach((timer) => window.clearTimeout(timer));
  demo.timers = [];
}

function currentCrop() {
  return getCrop(demo.crops, demo.cropId);
}

function renderDemo() {
  if (!demo.root) return;

  let content = "";
  let overlays = "";

  if (demo.tab === "home") {
    content = homeMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  } else if (demo.tab === "lote") {
    content = loteMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  } else {
    content = venderMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  }

  if (demo.flash?.type === "saving") overlays += savingBanner();
  if (demo.flash?.type === "success") overlays += successBanner(demo.offline);
  if (demo.flash?.type === "note") {
    overlays += noteBanner(demo.flash.title, demo.flash.sub, demo.flash.iconName);
  }
  if (demo.error && demo.flash?.type !== "saving" && demo.flash?.type !== "success") {
    overlays += errorBanner();
  }

  if (demo.sheet?.type === "frost") overlays += frostSheet(currentCrop());
  if (demo.sheet?.type === "register") {
    overlays += registerSheet(demo.sheet, demo.crops);
  }
  if (demo.sheet?.type === "passport") overlays += passportSheet(currentCrop());
  if (demo.sheet?.type === "buyers") overlays += buyersSheet(currentCrop());
  if (demo.sheet?.type === "collective") overlays += collectiveSheet(demo.sheet);
  if (demo.sheet?.type === "transport") overlays += transportSheet();
  if (demo.sheet?.type === "settings") overlays += settingsSheet(demo.prefs);
  if (demo.sheet?.type === "whatsapp") overlays += whatsappSheet();
  if (demo.sheet?.type === "sale") {
    overlays += saleSheet(currentCrop(), demo.sheet.buyer);
  }
  if (demo.sheet?.type === "event") {
    const event = currentCrop().events.find((item) => item.id === demo.sheet.eventId);
    overlays += eventSheet(currentCrop(), event);
  }

  demo.root.innerHTML = phoneShell(demo.tab, content, overlays);
  const phone = demo.root.querySelector(".phone");
  phone?.classList.toggle("phone--large-type", demo.prefs.font === "large");
  updateDemoControls();
}

function updateDemoControls() {
  const labels = { home: "Inicio", lote: "Mis Lotes", vender: "Vender" };
  const crop = currentCrop();

  const offlineButton = document.querySelector('[data-demo="offline"]');
  if (offlineButton) {
    offlineButton.setAttribute("aria-pressed", String(demo.offline));
    offlineButton.innerHTML = demo.offline
      ? `${icon("checkCircle")} Volver con señal`
      : `${icon("cloudOff")} Probar sin conexión`;
  }

  const errorButton = document.querySelector('[data-demo="error"]');
  if (errorButton) {
    errorButton.setAttribute("aria-pressed", String(demo.error));
    errorButton.innerHTML = demo.error
      ? `${icon("checkCircle")} Quitar error`
      : `${icon("alert")} Probar error`;
  }

  const status = document.getElementById("demo-status");
  if (status) {
    status.textContent = `Ahora: ${labels[demo.tab]} · ${crop.name} · ${
      demo.offline ? "Sin conexión" : "Con señal"
    }${demo.error ? " · Error" : ""}`;
  }
}

function makeEvent(kind, crop, firstValue, secondValue) {
  const data = {
    sow: {
      text: `Sembraste ${crop.name.toLowerCase()}`,
      firstLabel: "Cultivo",
      firstFallback: crop.name,
      secondLabel: "Semilla",
      secondFallback: "No indicado",
    },
    input: {
      text: `Aplicaste ${firstValue || "un insumo"}`,
      firstLabel: "Insumo",
      firstFallback: "Insumo",
      secondLabel: "Cantidad",
      secondFallback: "No indicado",
    },
    water: {
      text: `Regaste ${crop.name.toLowerCase()}`,
      firstLabel: "Riego",
      firstFallback: firstValue || "Riego",
      secondLabel: "Duración",
      secondFallback: "No indicado",
    },
    harvest: {
      text: `Cosechaste ${crop.name.toLowerCase()}`,
      firstLabel: "Cosecha",
      firstFallback: firstValue || crop.name,
      secondLabel: "Cantidad",
      secondFallback: "No indicado",
    },
  }[kind];

  return {
    id: `event-${Date.now()}`,
    type: kind,
    date: "Hoy",
    text: data.text,
    fields: [
      { label: data.firstLabel, value: firstValue || data.firstFallback },
      { label: data.secondLabel, value: secondValue || data.secondFallback },
    ],
  };
}

function openRegister() {
  if (demo.busy) return;
  demo.sheet = {
    type: "register",
    step: 1,
    cropId: demo.cropId,
    kind: null,
  };
  renderDemo();
}

function handleRegisterSave() {
  if (demo.busy || !demo.sheet || demo.sheet.type !== "register") return;

  const { cropId, kind } = demo.sheet;
  const crop = getCrop(demo.crops, cropId);
  const firstValue = document.getElementById("reg-value")?.value.trim() || "";
  const secondValue = document.getElementById("reg-amount")?.value.trim() || "";
  const event = makeEvent(kind, crop, firstValue, secondValue);

  crop.events.unshift(event);
  if (kind === "harvest") crop.status = "Cosechado";
  demo.cropId = crop.id;
  demo.sheet = null;
  demo.busy = true;
  demo.flash = { type: "saving" };
  renderDemo();

  queue(() => {
    demo.flash = { type: "success" };
    renderDemo();

    queue(() => {
      demo.flash = null;
      demo.busy = false;
      renderDemo();
    }, 2000);
  }, 700);
}

function handleRetry() {
  if (demo.busy) return;

  clearTimers();
  demo.busy = true;
  demo.error = false;
  demo.flash = { type: "saving" };
  renderDemo();

  queue(() => {
    demo.flash = { type: "success" };
    renderDemo();

    queue(() => {
      demo.flash = null;
      demo.busy = false;
      renderDemo();
    }, 2000);
  }, 700);
}

function showNote(title, sub, iconName = "checkCircle") {
  if (demo.busy) return;

  clearTimers();
  demo.flash = { type: "note", title, sub, iconName };
  renderDemo();

  queue(() => {
    if (demo.flash?.type === "note") {
      demo.flash = null;
      renderDemo();
    }
  }, 2600);
}


function handleCollectivePay(state, sheet) {
  const product = COLLECTIVE_PURCHASE.products.find((p) => p.id === (sheet?.productId || "semillasPapa")) || COLLECTIVE_PURCHASE.products[0];
  const qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(sheet?.qty) || 0)));
  if (qty <= 0) {
    state.note = { tone: "warn", text: "Ingresa una cantidad para calcular tu parte." };
    return;
  }
  const total = qty * product.price;
  state.sheet = null;
  state.note = { tone: "ok", text: `✓ Pago registrado: ${product.name} · ${qty} sacos · S/ ${total.toFixed(2)}.` };
}
function resetDemo() {
  clearTimers();
  demo.tab = "home";
  demo.cropId = "yungay";
  demo.crops = cloneCrops();
  demo.offline = false;
  demo.error = false;
  demo.sheet = null;
  demo.flash = null;
  demo.busy = false;
  demo.prefs = { lang: "es", font: "normal", whatsapp: true };
  renderDemo();
}

function onDemoPhoneClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "tab") {
    if (demo.busy) return;
    demo.tab = button.dataset.tab;
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "open-crop") {
    if (demo.busy) return;
    demo.cropId = button.dataset.crop;
    demo.tab = "lote";
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "register") {
    openRegister();
    return;
  }

  if (action === "reg-crop") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.cropId = button.dataset.crop;
    demo.sheet = {
      ...demo.sheet,
      cropId: button.dataset.crop,
      step: 2,
    };
    renderDemo();
    return;
  }

  if (action === "reg-kind") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.sheet = {
      ...demo.sheet,
      kind: button.dataset.kind,
      step: 3,
    };
    renderDemo();
    return;
  }

  if (action === "reg-back") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.sheet = {
      ...demo.sheet,
      step: Math.max(1, demo.sheet.step - 1),
    };
    renderDemo();
    return;
  }

  if (action === "reg-save") {
    handleRegisterSave();
    return;
  }

  if (action === "close-sheet") {
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "frost") {
    if (demo.busy) return;
    demo.sheet = { type: "frost" };
    renderDemo();
    return;
  }

  if (action === "passport") {
    if (demo.busy) return;
    demo.sheet = { type: "passport" };
    renderDemo();
    return;
  }

  if (action === "transport") {
    if (demo.busy) return;
    demo.sheet = { type: "transport" };
    renderDemo();
    return;
  }

  if (action === "find-buyer") {
    if (demo.busy) return;
    demo.sheet = { type: "buyers" };
    renderDemo();
    return;
  }

  if (action === "event") {
    if (demo.busy) return;
    demo.sheet = { type: "event", eventId: button.dataset.eventId };
    renderDemo();
    return;
  }

  if (action === "group") {
    if (demo.busy) return;
    demo.sheet = { type: "collective", productId: "semillasPapa", qty: 5 };
    renderDemo();
    return;
  }

  if (action === "settings") {
    if (demo.busy) return;
    demo.sheet = { type: "settings" };
    renderDemo();
    return;
  }

  if (action === "set-lang") {
    demo.prefs.lang = button.dataset.value;
    renderDemo();
    return;
  }

  if (action === "set-font") {
    demo.prefs.font = button.dataset.value;
    renderDemo();
    return;
  }

  if (action === "toggle-whatsapp") {
    demo.prefs.whatsapp = !demo.prefs.whatsapp;
    renderDemo();
    return;
  }

  if (action === "whatsapp-preview") {
    demo.sheet = { type: "whatsapp" };
    renderDemo();
    return;
  }

  if (action === "wa-reply") {
    const reply = button.dataset.reply === "proteger" ? "Cómo proteger" : "Ignorar";
    demo.sheet = null;
    showNote(`Respuesta enviada: ${reply}`, "Mantaro Integral responderá por WhatsApp.");
    return;
  }

  if (action === "accept-offer") {
    if (demo.busy) return;
    demo.sheet = { type: "sale", buyer: button.dataset.buyer };
    renderDemo();
    return;
  }

    if (action === "collective-pay") {
    if (demo.busy) return;
    handleCollectivePay(demo, demo.sheet || {});
    renderDemo();
    return;
  }

  if (action === "reserve") {
    demo.sheet = null;
    showNote("Espacio reservado", "Camión compartido a Lima · salida mañana.");
    return;
  }

  if (action === "download-contract") {
    demo.sheet = null;
    showNote("Contrato descargado", "Revisa el archivo en tu celular.");
    return;
  }

  if (action === "retry") {
    handleRetry();
  }
}

function initDemo(root) {
  demo.root = root;
  renderDemo();

  root.addEventListener("click", onDemoPhoneClick);
  root.addEventListener("change", (event) => {
    const select = event.target.closest("[data-crop-select]");
    if (select && !demo.busy) {
      demo.cropId = select.value;
      demo.sheet = null;
      renderDemo();
      return;
    }
    if (demo.sheet?.type === "collective") {
      const product = event.target.closest("[data-collective-product]");
      const qtyInput = event.target.closest("[data-collective-qty]");
      if (product) {
        demo.sheet.productId = product.value;
        renderDemo();
        return;
      }
      if (qtyInput) {
        demo.sheet.qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(qtyInput.value) || 0)));
        renderDemo();
      }
    }
  });
  root.addEventListener("input", (event) => {
    if (demo.sheet?.type !== "collective") return;
    const qtyInput = event.target.closest("[data-collective-qty]");
    if (!qtyInput) return;
    demo.sheet.qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(qtyInput.value) || 0)));
    renderDemo();
  });

  const offlineButton = document.querySelector('[data-demo="offline"]');
  if (offlineButton) {
    offlineButton.addEventListener("click", () => {
      clearTimers();
      demo.busy = false;
      demo.flash = null;
      demo.offline = !demo.offline;
      renderDemo();
    });
  }

  const errorButton = document.querySelector('[data-demo="error"]');
  if (errorButton) {
    errorButton.addEventListener("click", () => {
      clearTimers();
      demo.busy = false;
      demo.flash = null;
      demo.error = !demo.error;
      renderDemo();
    });
  }

  const resetButton = document.querySelector('[data-demo="reset"]');
  if (resetButton) {
    resetButton.addEventListener("click", resetDemo);
  }
}

function initGallery() {
  document.querySelectorAll("[data-screen]").forEach((slot) => {
    const screen = slot.dataset.screen;
    const state = slot.dataset.state || "normal";
    slot.innerHTML = renderScreen(screen, state);
    const phone = slot.querySelector(".phone");
    if (phone) {
      phone.setAttribute("inert", "");
      phone.setAttribute("aria-hidden", "true");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  const demoRoot = document.getElementById("demo-phone");
  if (demoRoot) {
    demo.offline = !navigator.onLine;
    initDemo(demoRoot);
    const syncConnection = () => {
      const offline = !navigator.onLine;
      if (demo.offline === offline) return;
      demo.offline = offline;
      renderDemo();
    };
    window.addEventListener("online", syncConnection);
    window.addEventListener("offline", syncConnection);
  }
});






