# Arlequin

Web de Arlequin GameHub (https://arlequinsavehub.com y https://arlequingamehub.com) y datos de la comunidad.

La rama `main` es lo que se publica: la web se sirve desde Cloudflare (archivos estáticos, `wrangler.jsonc` y
`worker.js`). Lo que no se sirve está en `.assetsignore`, y las cabeceras de seguridad y la caché, en `_headers`.

## Páginas

- Una página por sección: `index.html` (inicio), `funciones.html` (índice de funciones) y una por cada función
  (`biblioteca.html`, `savehub.html`, `replayhub.html`…), `linux.html`, `pro.html`, `comunidad.html`,
  `halloffame.html`, `estadisticas.html`, `capturas.html`, `novedades.html`, `historia.html`, `soporte.html`,
  `privacy-policy.html` y `terms-of-service.html`. `gamehub.html` es la antigua: redirige a la nueva que toque.
- `404.html` es la página de «no existe», suelta: no usa `comun.js`.
- `/probar/` (GameHub en el navegador, sin instalar) no está en este repositorio.

## Idiomas

18: español en la raíz y una carpeta por idioma (`en`, `zh-cn`, `ru`, `pt-br`, `de`, `fr`, `it`, `ja`, `pl`, `ar`, `ca`,
`tr`, `ko`, `uk`, `hi`, `th`, `id`), con las mismas páginas en todas. El árabe va de derecha a izquierda. Al cambiar una
página hay que cambiarla en todos. Cada página lleva los `hreflang` de todos los idiomas, y `canonical`, `hreflang` y
`og:url` van sin `.html`.

Quien entra por primera vez va a su idioma; el botón de idioma lo cambia y se recuerda.

## Archivos comunes

- `comun.js`: la cabecera, el menú y el pie de todas las páginas, los idiomas, los botones de descarga y los vídeos en
  bucle. La página actual se ilumina con `<body data-pagina="…">`. Estilos en `estilo.css`.
- `halloffame.js` y `estadisticas.js`: leen los datos públicos de `bd/`. `estadisticas-textos.js`, `rendimiento.js` y
  `fabrica.js` los genera un programa: no se cambian a mano.
- `novedades-linux.js`: la pestaña Linux de Novedades.
- `img/gamehub/` (capturas, una por idioma) e `img/clips/` (vídeos en bucle, uno por idioma).
- `llms.txt`, `screenshots.txt` y `screenshots/`: la web explicada para las IA. `robots.txt` y `sitemap.xml`: para los
  buscadores. `googlef7977f6eef6786b0.html` es la verificación de Google: no se borra.
- `sqljs/` es la librería sql.js 1.13.0 (MIT), servida desde aquí, sin CDN.

## Datos

- `descargas/`: el instalador de Windows, la versión para Linux y las notas de cada versión. Las versiones se guardan
  también en https://github.com/aitor965/Arlequin-GameHub-Releases.
- `bd/`: la base de datos pública de la comunidad (juegos, Hall of Fame y estadísticas agrupadas). No se toca a mano.
- `contribuciones/`: lo que comparten los usuarios con «Ayuda a mejorar Arlequin», agregado
  (`.github/workflows/contribuciones.yml`): rutas de partidas (`arlequin_bd.json`), clasificación de juegos
  (`clasificacion.json`), estadísticas de hardware (`HARDWARE.md`) y FPS (`FPS.md`). El receptor de los envíos está en
  `contribuciones/servidor/`. No se toca a mano.

Las llaves que se ven en el código de la web (`sb_publishable_…` de Supabase) son **públicas a propósito**: solo leen lo
público y dejan añadir envíos; no son una filtración. Las llaves secretas nunca van a este repositorio (`.gitignore`).
