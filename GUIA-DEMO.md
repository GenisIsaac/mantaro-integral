# Laboratorio de exposición
1. Vincula y confirma el correo de la cuenta Android existente (guía 1.3). No crees otra cuenta si quieres recibir los avisos en el mismo teléfono.
2. Ejecuta solamente supabase/demo-laboratorio.sql para habilitar los avisos de prueba de la cuenta propietaria de la parcela de prueba existente. No reejecutes las migraciones anteriores.
3. Desde la raíz del ZIP ejecuta `python -m http.server 8000` y abre http://localhost:8000/frontend/index.html. La galería original es visual; su botón abre el laboratorio conectado. El prototipo visual sigue disponible separado. No publiques credenciales privadas. Para acceso remoto usa HTTPS.
4. Inicia sesión en el teléfono virtual con el mismo correo y contraseña. Usa el selector de pantallas y los formularios reales. Las operaciones comerciales afectan la base de producción: usa exclusivamente datos de prueba. No hay aislamiento de las operaciones comerciales.
5. Genera un aviso DEMO y espera el Cron push. Comprueba Avisos y la notificación en Android. El aviso no cambia el estado de compras o transportes ni crea alertas meteorológicas reales. WhatsApp se conserva en los flujos normales, sujeto a aprobación de Meta.
6. No es necesario recompilar el APK 1.3 para usar la web. GPS en navegador requiere localhost o HTTPS y permiso del navegador.
Validación local: sintaxis JS e integridad ZIP. No se ha ejecutado SQL ni probado la conexión real, el APK o los envíos desde este entorno.
