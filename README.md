# Libreta de cocina

Libreta de apuntes para el teléfono. Se instala desde Chrome, abre sin internet y guarda todo dentro del teléfono.

**Los apuntes nunca están en este repositorio.** Aquí solo está el programa, con las secciones vacías.

## Archivos

- `index.html`: la libreta completa (diseño, textos y funciones).
- `sw.js`: hace que abra sin internet y avisa cuando hay una versión nueva.
- `manifest.webmanifest`: nombre, icono y accesos directos de la app.
- `icono-*.png` y `*.woff2`: icono y letras. Licencias de las letras en `licencias-letras.txt`.

## Publicar en GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, carpeta `/ (root)` → Save.

## Cambiar algo

Edita `index.html` y guarda el cambio en `main`. En unos minutos, cuando el teléfono tenga internet, la libreta muestra "Hay una versión nueva" con el botón **Actualizar**. Los apuntes no se tocan.
