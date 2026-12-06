// Arma la carpeta "dist" (la que empaqueta Capacitor en el APK): solo el celular del demo.
import { cpSync, rmSync, mkdirSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

cpSync("app-movil/index.html", "dist/index.html");
cpSync("app-movil/app-movil.css", "dist/app-movil.css");
// La app en sí se toma tal cual de frontend/: si cambias app.js o app.css, el APK lo incluye.
for (const f of ["app.css", "app.js", "push.js"]) cpSync(`frontend/${f}`, `dist/${f}`);

console.log("dist listo: index.html, app-movil.css, app.css, app.js, push.js");
