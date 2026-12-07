# Mantaro Integral 1.3
Proyecto Android completo. La interfaz activa usa real.html, real-ui.css y real.js, con los estilos e iconos del prototipo original app.css/app.js. El prototipo se conserva como referencia, no se ejecuta en producción.

1. En Supabase Authentication > Providers, habilitar Email y configurar confirmación de correo y URL de redirección válida. Verificar que se entreguen los correos. No desactivar confirmación para evitar apropiación de cuentas.
2. Revisar y ejecutar únicamente supabase/cuenta-v1.3.sql para permitir desvincular el token del dispositivo propio al cerrar sesión. No repetir los SQL históricos. Revisar políticas existentes de device_tokens antes de producción.
3. Compilar en GitHub Actions e instalar sobre la versión anterior con la misma firma. No borrar datos.
4. Usuario existente: Más > Mi cuenta > Vincular correo y contraseña. Confirmar correo, volver a Mi cuenta y verificar que permite cerrar sesión. Después probar inicio de sesión con ese correo y contraseña. Se conserva el UUID si la vinculación se completa correctamente. No crear otra cuenta para recuperar una cuenta anónima perdida.
5. Usuario nuevo: Crear cuenta, confirmar correo si corresponde, iniciar sesión y registrar terreno.
6. Probar compras, transporte, clima, GPS, notificaciones y cierre/reinicio de sesión en dispositivo real. WhatsApp depende de aprobación de Meta.

Validación local: sintaxis JavaScript e integridad ZIP. No se ha compilado ni probado contra Supabase en este entorno. El diseño es una adaptación funcional del prototipo, no una reproducción exacta de todas sus pantallas simuladas.
