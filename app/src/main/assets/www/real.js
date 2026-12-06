'use strict';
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


const URL_BASE='https://uzgmotzvdhvmpujjrggb.supabase.co', KEY='sb_publishable_J-z48LWr6Q5qB6j9ZqdC1A_wP7_45LI';
let session=JSON.parse(localStorage.getItem('mi-session')||'null'), profile, lots=[], crops=[];
const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function req(path,method='GET',data,auth=true){const r=await fetch(URL_BASE+path,{method,headers:{apikey:KEY,...(auth&&session?{Authorization:'Bearer '+session.access_token}:{}),'Content-Type':'application/json',Prefer:'return=representation'},...(data===undefined?{}:{body:JSON.stringify(data)})});const t=await r.text();let j;try{j=JSON.parse(t)}catch{j=t}if(!r.ok)throw Error(j.message||j.msg||j.error_description||`HTTP ${r.status}`);return j;}
function save(s){session=s;localStorage.setItem('mi-session',JSON.stringify(s));}
let loginPending;
async function login(){if(!loginPending)loginPending=loginImpl().finally(()=>{loginPending=null;});return loginPending;}
async function loginImpl(){if(session){if(session.expires_at>Date.now()/1000+90)return;save(await req('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token},false));}else throw Error('Inicia sesión para continuar.');}
async function db(table,query=''){await login();return req('/rest/v1/'+table+'?'+query)}
async function rpc(name,data){await login();return req('/rest/v1/rpc/'+name,'POST',data)}
async function insert(table,data){await login();return req('/rest/v1/'+table,'POST',data)}
function run(fn){return async e=>{e?.preventDefault();const b=e?.submitter||e?.currentTarget;if(b)b.disabled=true;$('status').textContent='Consultando…';try{await fn(e);$('status').textContent='';}catch(err){$('status').textContent=err.message;}finally{if(b)b.disabled=false;}}}
let gpsPending=null;
function form(html,fn){$('content').innerHTML='<form id="f">'+html+'<button>Guardar</button></form>';const gps=$('gps');if(gps)gps.onclick=run(getGPS);const perm=$('gps_permissions');if(perm)perm.onclick=()=>{if(window.MantaroNative?.openLocationPermissions)MantaroNative.openLocationPermissions();else alert('Permite la ubicación en los ajustes del navegador.');};const activate=$('gps_activate');if(activate)activate.onclick=()=>{if(window.MantaroNative?.openLocationSettings)MantaroNative.openLocationSettings();else alert('Activa la ubicación del dispositivo.');};$('f').onsubmit=run(async e=>{if(gpsPending)await gpsPending;const d=Object.fromEntries(new FormData(e.target));if('latitude' in d){if((d.latitude==='')!==(d.longitude===''))throw Error('Completa ambas coordenadas.');if(d.latitude===''&&!confirm('¿Guardar sin ubicación GPS?'))return;}await fn(d);});}
const input=(name,label,type='text',extra='')=>`<label>${label}<input name="${name}" type="${type}" required ${extra}></label>`;
const select=(name,label,options)=>`<label>${label}<select name="${name}">${options.map(([v,l])=>`<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></label>`;
async function register(){crops=await db('crops','active=eq.true');form('<h2>Registra tu terreno</h2><p>Completa tus datos para registrar tu terreno.</p>'+input('full_name','Nombre completo')+input('dni','DNI','text','pattern="[0-9]{8}"')+input('phone','Celular','tel','pattern="9[0-9]{8}"')+input('province','Provincia')+input('district','Distrito')+input('sector','Sector')+gpsFields()+input('area_value','Área','number','min="0.001" step="0.001"')+select('area_unit','Unidad',[['ha','Hectáreas'],['topo','Topos'],['m2','m²']])+select('crop','Cultivo',crops.map(c=>[c.id,c.name]))+'<label><input type="checkbox" name="whatsapp"> Acepto avisos por WhatsApp</label><label><input type="checkbox" name="terms" required> Acepto registrar mis datos y terreno para usar Mantaro Integral</label>',async d=>{await rpc('rpc_register_account',{p:{full_name:d.full_name,dni:d.dni,phone:d.phone,terms:!!d.terms,whatsapp:!!d.whatsapp,crops:[d.crop],sow_status:'not_sown',plot:{province:d.province,district:d.district,sector:d.sector,latitude:d.latitude||null,longitude:d.longitude||null,area_value:Number(d.area_value),area_unit:d.area_unit}}});await boot();}); action('Mi cuenta',account);}
function cards(rows,render){$('content').innerHTML=rows.length?rows.map(render).join(''):'<section>Sin registros disponibles.</section>';}
async function boot(){if(!session)return welcome();await login();profile=(await db('profiles','id=eq.'+session.user.id))[0];if(!profile)return register();$('nav').innerHTML='';for(const [label,fn,i] of [['Inicio',home,'home'],['Mis lotes',showLots,'sprout'],['Vender',market,'money'],['Más',more,'settings']]){const b=document.createElement('button');b.className='nav__item';b.innerHTML=icon(i)+'<span>'+label+'</span>';b.onclick=run(async()=>{document.querySelectorAll('.nav__item').forEach(x=>x.classList.remove('is-active'));b.classList.add('is-active');await fn();window.scrollTo(0,0);});$('nav').append(b);} $('nav').firstChild.classList.add('is-active');await home();await tokenSync().catch(e=>console.warn(e.message));}
async function tokenSync(){if(!session||!profile)return;const token=window.MantaroNative?.token();if(token&&profile)await rpc('rpc_register_device',{p_token:token});}
async function showLots(){lots=await db('v_lots','user_id=eq.'+session.user.id);cards(lots,l=>`<section><h2>${esc(l.crop_name)}</h2>${esc(l.lot_code)} · ${esc(l.district)}<p>${esc(l.status)} · ${esc(l.area_ha)} ha</p><button data-id="${esc(l.id)}">Registrar actividad</button></section>`);$('content').querySelectorAll('button').forEach(b=>b.onclick=()=>form(select('event_type','Actividad',[['sow','Siembra'],['input','Insumo'],['water','Riego'],['harvest','Cosecha']])+input('title','Descripción'),async d=>{await insert('crop_events',{...d,plot_crop_id:b.dataset.id});await showLots();}));action('Agregar terreno',addPlot);}
async function groups(){const rows=await db('v_group_buys','status=eq.abierto&deadline=gte.'+new Date().toISOString().slice(0,10));cards(rows,g=>`<section><h2>${esc(g.product_name)}</h2>${esc(g.joined_sacks)}/${esc(g.goal_sacks)} sacos · S/ ${esc(g.unit_price)}<p>${esc(g.pickup_point)} · ${esc(g.deadline)}</p><button data-id="${g.id}" >Reservar sacos (pago al recoger)</button></section>`);$('content').querySelectorAll('button').forEach(b=>b.onclick=()=>form('<p>Reserva con pago al recoger; no realiza un pago electrónico.</p>'+input('qty','Sacos','number','min="1" step="1"'),async d=>{await rpc('rpc_join_group_cash',{p_group:b.dataset.id,p_qty:Number(d.qty)});await groups();}));action('Crear compra colectiva',createGroup);}
async function transports(){const rows=await db('v_transports','status=eq.abierto');cards(rows,t=>`<section><h2>${esc(t.origin)} → ${esc(t.destination)}</h2>${esc(t.taken_sacks)}/${esc(t.capacity_sacks)} sacos · S/ ${esc(t.price_per_kg)}/kg<p>${esc(t.departure_at)}</p><button data-id="${t.id}">Reservar</button></section>`);$('content').querySelectorAll('button').forEach(b=>b.onclick=()=>form(input('qty','Sacos','number','min="1" step="1"'),async d=>{await rpc('rpc_reserve_transport',{p_transport:b.dataset.id,p_sacks:Number(d.qty)});await transports();}));action('Publicar transporte',createTransport);}
async function market(){const rows=await db('buyer_requests','select=*,buyers(business_name),crops(name)&status=eq.abierto');cards(rows,r=>`<section><h2>${esc(r.crops?.name)}</h2>${esc(r.buyers?.business_name)} · S/ ${esc(r.price_per_kg)}/kg<p>Oferta registrada en la base; verificar disponibilidad con el comprador.</p></section>`);action('Publicar cosecha',createSale);}
async function notices(){cards(await db('notifications','user_id=eq.'+session.user.id+'&order=created_at.desc'),n=>`<section><h2>${esc(n.title)}</h2>${esc(n.body)}<p>${esc(n.created_at)}</p></section>`);}
const weatherDate=(v,utc=false)=>{const d=new Date(utc?String(v).replace(' ','T')+'Z':v);return Number.isNaN(d.getTime())?'—':d.toLocaleString('es-PE',{timeZone:'America/Lima',dateStyle:'medium',timeStyle:'short'});};
const measure=(v,unit)=>v==null||!Number.isFinite(Number(v))?'—':`${Number(v).toLocaleString('es-PE',{maximumFractionDigits:1})} ${unit}`;
const weatherIcon=v=>/^(01|02|03|04|09|10|11|13|50)[dn]$/.test(v||'')?`<img width="56" height="56" alt="" src="https://openweathermap.org/img/wn/${v}@2x.png">`:'';
async function weather(){
 const plots=await db('plots','user_id=eq.'+session.user.id+'&order=created_at.asc');
 if(!plots.length){cards([],()=> '');return;}
 $('content').innerHTML='<section><h2>Clima de mi terreno</h2>'+select('weather_plot','Seleccionar terreno',plots.map(p=>[p.id,[p.district,p.sector].filter(Boolean).join(' · ')]))+'<button id="weather_gps">Actualizar ubicación GPS</button></section><div id="weather_data"></div>';
 const picker=$('content').querySelector('select');
 const render=async()=>{
  const p=plots.find(x=>x.id===picker.value), target=$('weather_data');
  if(!p||!target)return;
  target.textContent='Consultando clima…';
  try{
   const [rows,alerts]=await Promise.all([db('weather_current','plot_id=eq.'+p.id),db('weather_alerts','district=eq.'+encodeURIComponent(p.district)+'&forecast_date=gte.'+new Date().toLocaleDateString('sv-SE',{timeZone:'America/Lima'}))]);
   if(picker.value!==p.id||!target.isConnected)return;
   const w=rows[0];
   const missing=p.latitude==null||p.longitude==null;
   let html=missing?'<section>Registra la ubicación GPS para obtener el clima de tu terreno.</section>':!w?'<section>Clima aún no disponible. Espera la próxima actualización automática.</section>':`<section><h2>Clima actual</h2>${weatherIcon(w.icon)}<h2>${measure(w.temperature_c,'°C')}</h2><p>${esc(w.description)}</p><p>Sensación térmica: ${measure(w.feels_like_c,'°C')}<br>Humedad: ${measure(w.humidity,'%')}<br>Viento: ${measure(w.wind_kmh,'km/h')}</p><small>Actualizado: ${esc(weatherDate(w.updated_at))}</small></section>`;
   if(w&&!missing){const days={};for(const f of Array.isArray(w.forecast)?w.forecast:[]){const d=new Date(String(f.fecha).replace(' ','T')+'Z');if(Number.isNaN(d.getTime()))continue;const day=d.toLocaleDateString('sv-SE',{timeZone:'America/Lima'});(days[day]??=[]).push(f);}
    html+='<section><h2>Pronóstico por intervalos de 3 horas</h2>'+Object.entries(days).map(([day,fs])=>`<details><summary>${esc(day)}</summary>${fs.map(f=>`<p>${weatherIcon(f.icono)} ${esc(weatherDate(f.fecha,true))}<br>${measure(f.temperatura,'°C')} · ${esc(f.descripcion)}<br>Lluvia: ${measure(f.lluvia,'%')} · Humedad: ${measure(f.humedad,'%')}</p>`).join('')}</details>`).join('')+'</section>';}
   html+='<section><h2>Alertas climáticas</h2>'+(alerts.length?alerts.map(a=>`<p><strong>${esc(a.alert_type)}</strong><br>${esc(a.message)} · ${esc(a.forecast_date)}</p>`).join(''):'<p>No hay alertas registradas.</p>')+'</section>';target.innerHTML=html;
  }catch(e){if(picker.value===p.id&&target.isConnected)target.textContent=e.message;}
 };
 picker.onchange=render;
 $('weather_gps').onclick=run(async()=>{const p=plots.find(x=>x.id===picker.value);form('<h2>Actualizar ubicación del terreno</h2>'+gpsFields(),async d=>{if(d.latitude===''||d.longitude==='')throw Error('Completa ambas coordenadas.');await login();const changed=await req('/rest/v1/plots?id=eq.'+p.id+'&user_id=eq.'+session.user.id,'PATCH',{latitude:Number(d.latitude),longitude:Number(d.longitude)});if(!changed.length)throw Error('No se pudo actualizar el terreno.');await weather();alert('Ubicación guardada. El clima se renovará en la próxima ejecución automática.');});$('f').elements.latitude.value=p.latitude??'';$('f').elements.longitude.value=p.longitude??'';});
 await render();
}
function action(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=run(fn);$('content').prepend(b);}
function gpsFields(){return '<p>Para conocer el clima de tu terreno, necesitamos su ubicación. Pulsa el botón y elige Permitir mientras usas la aplicación.</p><button type="button" id="gps">Permitir ubicación y obtener GPS</button><p id="gps_status" role="status"></p><button type="button" id="gps_permissions">Abrir permisos de ubicación</button><button type="button" id="gps_activate">Activar GPS del teléfono</button><small>Si abriste los ajustes, vuelve aquí y pulsa Obtener GPS nuevamente.</small><label>Latitud (opcional)<input name="latitude" type="number" step="any" min="-90" max="90"></label><label>Longitud (opcional)<input name="longitude" type="number" step="any" min="-180" max="180"></label>';}
async function getGPS(){if(gpsPending)return gpsPending;const f=$('f');const status=$('gps_status');if(window.MantaroNative?.locationEnabled&&!MantaroNative.locationEnabled()){status.textContent='La ubicación está apagada. Pulsa Activar GPS del teléfono y vuelve aquí.';return;}status.textContent='Buscando tu ubicación…';gpsPending=(async()=>{try{const pos=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:true,timeout:45000,maximumAge:0}));if(f.isConnected){f.elements.latitude.value=pos.coords.latitude.toFixed(6);f.elements.longitude.value=pos.coords.longitude.toFixed(6);status.textContent='Ubicación obtenida. Pulsa Guardar.';}}catch(e){if(f.isConnected)status.textContent=e.code===1?'Pulsa Abrir permisos de ubicación, entra en Permisos > Ubicación y elige Permitir mientras usas la aplicación. Luego vuelve e intenta otra vez.':e.code===3?'GPS sin respuesta. Activa la ubicación y vuelve a intentar al aire libre.':'No se pudo obtener GPS. Puedes ingresar las coordenadas manualmente.';}})().finally(()=>{gpsPending=null;});return gpsPending;}
function tile(label,desc,i,fn){const b=document.createElement('button');b.className='tile';b.innerHTML=icon(i)+'<span><strong>'+esc(label)+'</strong><small>'+esc(desc)+'</small></span>'+icon('chevronRight');b.onclick=run(fn);$('content').append(b);}
async function home(){ $('content').innerHTML=`<div class="greeting"><p class="greeting__date">${new Date().toLocaleDateString('es-PE',{dateStyle:'full'})}</p><h1 class="h1">Hola, ${esc(profile.full_name)}</h1><p class="sub">Tu campo, conectado.</p></div>`;try{const w=(await db('weather_current','select=temperature_c,description,updated_at&order=updated_at.desc&limit=1'))[0];if(w){const c=document.createElement('section');c.className='climate-hero';c.innerHTML=icon('sun')+'<h2>'+measure(w.temperature_c,'°C')+'</h2><p>'+esc(w.description)+'</p><small>Actualizado: '+esc(weatherDate(w.updated_at))+'</small>';c.onclick=run(weather);$('content').append(c);}}catch(e){console.warn(e.message);}for(const [l,d,i,f] of [['Mis lotes','Gestiona tus cultivos','sprout',showLots],['Compra colectiva','Reserva insumos con otros agricultores','users',groups],['Transporte compartido','Reserva espacio para tu cosecha','truck',transports],['Vender cosecha','Consulta ofertas de compradores','store',market],['Clima','Pronóstico de tu terreno','sun',weather],['Avisos','Notificaciones y alertas','alert',notices]])tile(l,d,i,f);}
async function more(){ $('content').innerHTML='<h1 class="h1">Más opciones</h1>';for(const [l,d,i,f] of [['Mis reservas','Transporte reservado','truck',reservations],['Mis pedidos','Compras colectivas','store',orders],['Clima','Pronóstico y GPS','sun',weather],['Avisos','Notificaciones','alert',notices],['Mi cuenta','Acceso y seguridad','settings',account]])tile(l,d,i,f);}
function authForm(title,html,fn){$('content').innerHTML='<section class="auth-card"><h1 class="h1">'+title+'</h1><form id="authform">'+html+'<button>Continuar</button></form></section>'; $('authform').onsubmit=run(async e=>fn(Object.fromEntries(new FormData(e.target))));}
const credentials=()=>input('email','Correo electrónico','email','autocomplete="email"')+input('password','Contraseña','password','minlength="8" autocomplete="current-password"');
function welcome(){ $('nav').innerHTML='';$('content').innerHTML='<section class="welcome"><div class="brand-icon">'+icon('sprout')+'</div><h1>Mantaro Integral</h1><p>Tu campo, conectado.</p><p>Organiza tus cultivos, compra en comunidad y conoce el clima de tu terreno.</p></section>';tile('Iniciar sesión','Ya tengo una cuenta','users',signIn);tile('Crear cuenta','Soy nuevo en Mantaro Integral','plus',signUp);}
function signIn(){authForm('Iniciar sesión',credentials(),async d=>{save(await req('/auth/v1/token?grant_type=password','POST',d,false));await boot();});action('Volver',welcome);}
function signUp(){authForm('Crear cuenta',credentials(),async d=>{const r=await req('/auth/v1/signup','POST',d,false);if(r.access_token){save(r);await boot();}else{signIn();alert('Revisa tu correo para confirmar tu cuenta y luego inicia sesión.');}});action('Volver',welcome);}
async function account(){await login();const u=await req('/auth/v1/user');save({...session,user:u}); $('content').innerHTML='<section><h1 class="h1">Mi cuenta</h1><p>'+esc(profile?.full_name||'')+'</p><p>'+esc(session?.user?.email||'Cuenta vinculada al dispositivo')+'</p></section>';if(!session?.user?.email||session.user.is_anonymous||!session.user.email_confirmed_at){tile('Vincular correo y contraseña','Conserva tus terrenos y pedidos','settings',linkAccount);}else{tile('Cerrar sesión','Podrás volver con tu correo y contraseña','arrowLeft',signOut);} }
function linkAccount(){authForm('Proteger mi cuenta','<p>Vincula un correo y contraseña a tu usuario actual. Confirma el correo antes de cerrar sesión.</p>'+credentials(),async d=>{await login();const u=await req('/auth/v1/user','PUT',d);save({...session,user:u});alert('Revisa tu correo. No borres los datos ni cierres sesión hasta confirmar el correo.');await account();});}
async function signOut(){await login();const u=await req('/auth/v1/user');if(!u.email_confirmed_at||u.is_anonymous)throw Error('Confirma tu correo antes de cerrar sesión.');if(!confirm('¿Cerrar sesión?'))return;const token=window.MantaroNative?.token();if(token)await req('/rest/v1/device_tokens?user_id=eq.'+session.user.id+'&token=eq.'+encodeURIComponent(token),'DELETE');await req('/auth/v1/logout','POST');save(null);profile=null;lots=[];welcome();}
async function addPlot(){const c=await db('crops','active=eq.true');form(input('province','Provincia')+input('district','Distrito')+input('sector','Sector')+gpsFields()+input('area_value','Área','number','min="0.001" step="0.001"')+select('area_unit','Unidad',[['ha','Hectáreas'],['topo','Topos'],['m2','m²']])+select('crop_id','Cultivo',c.map(x=>[x.id,x.name])),async d=>{await rpc('rpc_add_plot',{p:{...d,latitude:d.latitude||null,longitude:d.longitude||null}});await showLots();});}
async function createGroup(){const products=await db('products');form(select('product_id','Producto',products.map(x=>[x.id,x.name]))+input('unit_price','Precio por saco','number','min="0.01" step="0.01"')+input('goal_sacks','Meta de sacos','number','min="1" step="1"')+input('pickup_point','Punto de entrega')+input('deadline','Fecha límite','date'),async d=>{await rpc('rpc_create_group_buy',{p:{...d,my_sacks:0}});await groups();});}
async function createTransport(){form(select('vehicle','Vehículo',[['camioneta_1_5t','Camioneta 1.5 t'],['camion_5t','Camión 5 t'],['camion_10t','Camión 10 t']])+input('origin','Origen')+input('destination','Destino')+input('pickup_point','Recojo')+input('departure_at','Salida (hora Perú)','datetime-local')+input('price_per_kg','Precio por kg','number','min="0.001" step="0.001"')+input('capacity_sacks','Capacidad de sacos','number','min="1" step="1"'),async d=>{await rpc('rpc_publish_transport',{p:{...d,departure_at:d.departure_at+':00-05:00'}});await transports();});}
async function createSale(){const c=await db('crops','active=eq.true');form(select('crop_id','Cultivo',c.map(x=>[x.id,x.name]))+input('kg','Kilogramos','number','min="0.01" step="0.01"')+input('price_per_kg','Precio por kg','number','min="0.01" step="0.01"')+input('available_from','Disponible desde','date'),async d=>{await insert('sale_listings',d);await market();});}
async function reservations(){cards(await db('transport_bookings','user_id=eq.'+session.user.id),r=>`<section><h2>${esc(r.code)}</h2>${esc(r.sacks)} sacos · ${esc(r.status)}${r.status==='reservado'&&!r.is_owner_load?`<button data-id="${esc(r.id)}">Cancelar reserva</button>`:''}</section>`);$('content').querySelectorAll('button').forEach(b=>b.onclick=run(async()=>{if(confirm('¿Cancelar reserva?'))await rpc('rpc_cancel_booking',{p_booking:b.dataset.id});await reservations();}));}
async function orders(){cards(await db('orders','user_id=eq.'+session.user.id),r=>`<section><h2>${esc(r.product_name)}</h2>${esc(r.qty)} sacos · S/ ${esc(r.total)}<p>${esc(r.status==='paid'&&r.payment_method==='pago_al_recoger'?'Reservado, pago pendiente':r.status)} · ${esc(r.payment_method)}</p></section>`);}
run(boot)();setInterval(()=>tokenSync().catch(()=>{}),60000);
