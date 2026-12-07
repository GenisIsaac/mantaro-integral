# Mantaro Integral v1.7
1. Compilar APK mediante el workflow existente. Instalar en dos celulares y conceder permisos de notificaciones.
2. Ejecutar supabase/notificaciones-v1.7.sql en SQL Editor (copia de seguridad previa). Reemplaza los dos triggers de publicación originales; no modifica usuarios ni WhatsApp. Difusión a perfiles no anónimos con notify_app habilitado, excepto organizador. No crea registros broadcasts para estas publicaciones.
3. Actualizar Edge Function push con supabase/functions/push/index.ts. Conservar configuración de autenticación, WORKER_SECRET y cron existente. Se usa como base el worker corregido anterior, no una copia verificada del desplegado actualmente.
4. Publicar una compra y un transporte desde un celular; esperar el cron y comprobar recepción en el otro. El icono grande se muestra cuando el servicio Java construye la notificación; en segundo plano FCM/Android controla la presentación. Al tocar abre la app, no el detalle directo todavía. Si el canal ya existía, Android conserva sus preferencias de sonido/importancia.
No se modificó la interfaz web. No se compiló ni se desplegó el backend.
