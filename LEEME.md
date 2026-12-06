# Mantaro Integral — APK del prototipo móvil

Contiene solo el prototipo del celular (el de `demo.html`), a pantalla completa, sin la lámina
de diseño ni el marco de escritorio. Funciona sin internet. Los datos son de ejemplo.

Detecta sola si hay conexión o no y muestra el aviso "Sin conexión" cuando la pierdes.

## Opción A: compilar con GitHub (sin instalar nada)
1. Crea un repositorio en github.com y sube TODO el contenido de esta carpeta
   (incluida `.github`, que es una carpeta oculta).
2. Entra a la pestaña **Actions** → "Compilar APK" → **Run workflow**.
3. Al terminar (unos 5 min), abre la ejecución y descarga **MantaroIntegral-apk** (zip con `app-debug.apk`).
4. Pasa el APK al celular e instálalo (permite "instalar apps de orígenes desconocidos").

## Opción B: compilar en tu PC
Requisitos: Android Studio (trae JDK 21 y el SDK) y Node 22+.
```
npm install
npx cap sync android
cd android
./gradlew assembleDebug        # en Windows: gradlew.bat assembleDebug
```
El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.
También puedes abrir la carpeta `android` con Android Studio y pulsar Run.

## Si cambias el diseño
Edita los archivos de `www/` y vuelve a ejecutar `npx cap sync android`.
