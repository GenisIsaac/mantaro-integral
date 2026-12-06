# Avisos reales en Mantaro Integral

Qué cambia: cuando alguien crea un evento (compra en grupo, transporte, cosecha a la venta, helada…), los demás celulares reciben una **notificación del sistema** aunque la app esté cerrada, en otra app o con la pantalla bloqueada. Al tocarla, la app se abre **directo en ese evento**.

Archivos nuevos o cambiados:

| Archivo | Qué es |
|---|---|
| `frontend/push.js` (nuevo) | Registra el celular, envía eventos y abre el evento al tocar el aviso |
| `frontend/app.js` | Pequeños ganchos (ver "Qué toqué") |
| `frontend/index.html` | Carga `push.js` |
| `supabase/schema.sql` (nuevo) | Tablas: celulares, eventos y participantes |
| `supabase/functions/push/index.ts` (nuevo) | Servidor que envía los avisos por Firebase |

## Lo que debes hacer (una sola vez)

### 1. Firebase (gratis)
1. Entra a https://console.firebase.google.com → **Agregar proyecto** (nombre: `mantaro-integral`).
2. Dentro del proyecto: **Agregar app → Android**. En "nombre del paquete" pon **exactamente** el `appId` de tu `capacitor.config` (por ejemplo `com.mantaro.integral`).
3. Descarga **`google-services.json`**.
4. **Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada**. Se descarga un `.json`: es el secreto del servidor (no lo subas a GitHub).

### 2. Supabase
1. **SQL Editor** → pega y ejecuta `supabase/schema.sql`.
2. Instala la CLI y despliega la función:
   ```bash
   npm i -g supabase
   supabase login
   supabase link --project-ref TU_REF
   supabase secrets set FCM_SERVICE_ACCOUNT="$(cat ruta/a/la-clave-de-servicio.json)"
   supabase functions deploy push
   ```
3. En **Project Settings → API** copia la **Project URL** y la clave **anon public**, y pégalas arriba de `frontend/push.js` (`supabaseUrl` y `anonKey`).

### 3. Repositorio y APK (GitHub Actions)
1. En la carpeta del proyecto Capacitor:
   ```bash
   npm i @capacitor/push-notifications
   npx cap sync android
   ```
2. Copia `google-services.json` a `android/app/google-services.json` y haz commit. (Es configuración pública del cliente, no es un secreto.)
   *Si tu workflow regenera la carpeta `android` en cada compilación (`npx cap add android`), pon el contenido del archivo en base64 como secreto `GOOGLE_SERVICES_JSON` y agrega este paso después de crear `android`:*
   ```yaml
   - name: Firebase config
     run: echo "${{ secrets.GOOGLE_SERVICES_JSON }}" | base64 -d > android/app/google-services.json
   ```
   *(En tu equipo: `base64 -w0 google-services.json` para obtener el texto.)*
3. Asegura el permiso de Android 13+ en `android/app/src/main/AndroidManifest.xml`, dentro de `<manifest>`:
   ```xml
   <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
   ```
4. Compila el APK como siempre e instálalo.

## Aviso automático al completarse un evento (WhatsApp)

Cuando una **compra en grupo llega a su meta** (por ejemplo 40 sacos) o un **camión llena exactamente sus cupos**, todos los que se unieron reciben un WhatsApp en nombre de quien inició el evento:

- **Compra en grupo:** "Elena te avisa desde Mantaro Integral: ya se completó la compra… Tu parte son 5 sacos: debes pagar S/ 90.00 para confirmar tu pedido. Entrega en …"
- **Transporte:** "Don Marcos te avisa desde Mantaro Integral: ya se completaron los cupos del viaje a Lima. Sale mañana 5:00 a. m. Debes estar listo con tus 9 sacos en …"

Además llega la notificación al celular (al tocarla abre el evento) y quien inició el evento recibe "Tu compra/transporte se completó". Cada persona puede apagar este aviso en **Reglas de avisos** (hay dos reglas nuevas). Solo se avisa una vez por evento, y el monto a pagar de cada uno sale de sus sacos × el precio del saco.

### Activar el WhatsApp real (WhatsApp Cloud API de Meta)

1. En https://developers.facebook.com crea una app de tipo **Business** y agrega el producto **WhatsApp**. Necesitas un número de WhatsApp Business para Mantaro Integral (con el número de pruebas que da Meta puedes probar con hasta 5 destinatarios).
2. Copia el **Phone number ID** y genera un **token permanente** (usuario del sistema con permiso `whatsapp_business_messaging`).
3. En **Plantillas de mensajes** deben existir estas cuatro, categoría **Utilidad**, idioma **Español** (código `es`), con **parámetros con nombre** (no numerados), y aprobadas. Los nombres de las variables tienen que ser exactamente estos, porque es lo que envía el servidor:

   | Plantilla | Variables (con nombre) | Quién la dispara |
   |---|---|---|
   | `compra_grupal_completada` | `nombre_productor`, `organizador`, `producto`, `cantidad`, `monto`, `lugar` | Se completa la meta de una compra en grupo |
   | `transporte_completo` | `destino`, `organizador`, `fecha_salida` | Se llenan los cupos de un camión |
   | `alerta_helada` | `zona`, `temperatura`, `cultivo` | `clima-cron` (pronóstico ≤ 0 °C) |
   | `alerta_plaga` | `zona`, `cultivo` | Plan de contingencia (evento `pest` publicado por el sistema) |

   Los textos de cada plantilla son los que están aprobados en Meta; si cambias el texto, no cambies los nombres de las variables.
   Si una plantilla se llama distinto: `WA_TEMPLATE_GROUP`, `WA_TEMPLATE_TRANSPORT`, `WA_TEMPLATE_FROST`, `WA_TEMPLATE_PEST`.
4. Vuelve a ejecutar `supabase/schema.sql` en el SQL Editor (agrega las columnas y tablas nuevas sin borrar nada), guarda los datos de Meta y vuelve a desplegar la función:
   ```bash
   supabase secrets set WA_TOKEN="TU_TOKEN" WA_PHONE_ID="TU_PHONE_NUMBER_ID"
   supabase functions deploy push
   ```
5. **Alertas de helada automáticas (`clima-cron`)**. Usa los secretos que ya tienes (`OPENWEATHER_API_KEY`; `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` los pone Supabase). Después de cambiar el código, vuelve a desplegar las dos funciones:
   ```bash
   supabase functions deploy push
   supabase functions deploy clima-cron
   ```
   Para que corra solo todos los días, programa la ejecución en el SQL Editor (con las extensiones `pg_cron` y `pg_net` activadas). Este ejemplo corre a las 16:00 hora de Perú (21:00 UTC):
   ```sql
   select cron.schedule('clima-cron-diario', '0 21 * * *', $$
     select net.http_post(
       url := 'https://TU_REF.supabase.co/functions/v1/clima-cron',
       headers := '{"Content-Type":"application/json"}'::jsonb,
       body := '{}'::jsonb
     );
   $$);
   ```
   Solo se avisa una vez por día. Las alertas de helada por WhatsApp las envía únicamente el sistema (`clima-cron`); un celular solo puede mandar notificación.
   Si tus plantillas tienen otro nombre: `supabase secrets set WA_TEMPLATE_GROUP=... WA_TEMPLATE_TRANSPORT=...`

Sin `WA_TOKEN` el sistema sigue funcionando: solo envía la notificación al celular y no el WhatsApp.

### Qué hay que saber

- **El WhatsApp sale del número de Mantaro Integral, no del celular personal del organizador.** WhatsApp no permite que una app envíe mensajes automáticos desde el número personal de alguien. El mensaje dice el nombre del organizador ("Elena te avisa…") para que se entienda quién lo inició.
- Solo reciben el WhatsApp quienes marcaron **"Avisos por WhatsApp"** al registrarse; su número se guarda en el servidor únicamente en ese caso.
- Se necesitan **plantillas aprobadas** por Meta porque el mensaje lo inicia la empresa. Sin aprobación, Meta rechaza el envío.
- El servidor cuenta los sacos de quienes se unen **desde la app con internet**. Quien se une sin conexión se cuenta cuando se sincroniza.
- En la app, al unirse alguien a una compra, hoy el pedido ya sale como "Pago confirmado". El WhatsApp le pide pagar al completarse la meta; si quieres que el pago realmente ocurra después, hay que cambiar ese paso de la compra (no lo toqué).

## Cómo probar

1. Abre la app, regístrate (o "entrar con ejemplo") y **acepta** el permiso de notificaciones.
2. Abajo de **Avisos** toca **"Enviarme un aviso real"**.
3. **Cierra la app o bloquea el celular.** En ~15 segundos llega la notificación.
4. Tócala: la app se abre y muestra la alerta de helada.

Prueba con dos celulares: en uno crea una compra en grupo; el otro (misma zona) recibe el aviso y al tocarlo abre esa compra.

**Probar el aviso de "evento completado":**
1. Celular A: crea una compra en grupo con meta 10 y aporta 4 sacos.
2. Celular B (misma zona, con "Avisos por WhatsApp" activado): únete con 6 sacos.
3. Se completa la meta: B recibe el WhatsApp (y la notificación) pidiéndole pagar su parte, y A recibe "Tu compra se completó".
   Con un solo celular también lo ves dentro de la app: crea una compra con meta 8 aportando 5; un vecino simulado suma 3 a los pocos segundos y aparece el aviso. Lo mismo con un transporte de 6 cupos aportando 3.

## Cómo decide a quién avisar

- Compra en grupo, transporte y helada → celulares de **la misma zona (distrito)**.
- Comprador pide un producto y precio sube → celulares que **siembran ese cultivo**.
- Cosecha a la venta → todos los celulares registrados.
- Nunca se avisa a quien creó el evento, y se respetan las **Reglas de avisos** que cada persona apagó.

## Qué pasa en cada caso

| Situación | Resultado |
|---|---|
| App cerrada, en otra app o pantalla bloqueada | Llega al instante, con sonido y vibración |
| Celular **apagado** o sin internet | Un celular apagado no puede recibir nada. Firebase guarda el aviso y lo entrega al encender o reconectar (helada 6 h, otros 2–3 días; después caduca) |
| App abierta | Se muestra el banner dentro de la app, como antes |
| Tocas el aviso con la app cerrada | Arranca la app y, al entrar, abre el evento |
| Sin internet al crear un evento | Queda en cola y se envía al volver la conexión (hasta 2 h) |

## Límites que conviene conocer

- **Xiaomi, Huawei, Oppo, Samsung y similares**: a veces el ahorro de batería mata la app. Si no llegan avisos, en Ajustes → Batería → Mantaro Integral pon **"Sin restricciones"** y activa el **inicio automático**.
- La app guarda su estado solo en memoria: al reabrirla vuelve al registro, y el aviso tocado se abre apenas completes el ingreso. Cuando la app guarde la sesión (por ejemplo al conectar Supabase de verdad), el aviso abrirá el evento directamente.
- Los eventos de otros usuarios se copian al celular que recibe el aviso (para poder abrirlos). Cuando la base de datos real esté conectada, esa copia se reemplazará por leer el evento desde Supabase.
- La función admite como máximo 10 eventos por minuto por celular. Para producción conviene agregar autenticación real de usuarios.
- Solo Android por ahora. iPhone necesita además una cuenta Apple Developer y la clave APNs.

## Qué toqué en `app.js` (todo lo demás queda igual)

- `broadcast()`: cuando creas un evento propio, además del aviso local lo envía al servidor.
- Los 3 sitios donde se crea transporte / compra en grupo / cosecha: pasan el evento completo.
- Al entrar a la app: registra el celular y abre el aviso pendiente.
- Interruptores de **Reglas de avisos**: sincronizan tu elección con el servidor.
- Hoja de **Avisos**: botón "Enviarme un aviso real" para probar.
- Compra en grupo y transporte: cuando alguien se une, se informa al servidor; al completarse se muestran los avisos de "evento completado" (`onGroupComplete`, nueva `onTransportComplete`, `groupDoneText`) y las dos reglas nuevas.
