# Cómo obtener el APK de Mantaro Integral

La app del celular es solo el demo en forma de celular, a pantalla completa (`app-movil/`).
Toma `app.js`, `app.css` y `push.js` de `frontend/` tal cual, así que lo que cambies ahí se incluye en el APK.

## Compilar con GitHub Actions (no necesitas instalar Android)

1. Sube esta carpeta a un repositorio de GitHub (rama `main`).
2. Nada más que configurar: el `google-services.json` de Firebase ya está en `firebase/` (paquete `com.mantaro.integral`, proyecto `mantaro-integral`) y el logo ya está en `resources/android/res/` como ícono y pantalla de inicio. (Opcional: un secreto `GOOGLE_SERVICES_JSON` en base64 tiene prioridad sobre el archivo.)
3. Pestaña **Actions → Compilar APK → Run workflow**.
4. Al terminar (unos 5–10 minutos) descarga el artefacto **mantaro-integral-apk** → `app-debug.apk`.
5. Pásalo al celular e instálalo (permite "instalar apps de orígenes desconocidos").

## Compilar en tu computadora (opcional)

Requiere Node 20, Java 17 y Android Studio:

```bash
npm install
npm run build          # arma dist/ solo con el celular
npx cap add android
cp firebase/google-services.json android/app/
cp -r resources/android/res/. android/app/src/main/res/
# agrega el permiso POST_NOTIFICATIONS al AndroidManifest
npx cap sync android
cd android && ./gradlew assembleDebug
```

El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Qué es y qué no es

- Es un APK de **depuración**, instalable directamente. Para publicar en Play Store hace falta uno firmado (release).
- El ícono y la pantalla de inicio son tu logo del brote verde. Si cambias el logo, regenera las imágenes de `resources/android/res/`.
- Los datos siguen siendo los de ejemplo del demo y no se guardan al cerrar la app (así estaba en el demo).
