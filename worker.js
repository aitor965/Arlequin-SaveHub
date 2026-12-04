// Arlequin GameHub: la AppImage de Linux está en la release de GitHub (en Cloudflare no caben archivos de 25 MB o más).
// Este Worker solo corre en /descargas/*.AppImage (run_worker_first de wrangler.jsonc) y manda a la dirección de
// descargas/linux.json; lo demás son archivos estáticos. Lo copia a la web, como worker.js, publicar_linux_web.py
// del repo de GameHub (herramientas/worker_linux.js): se cambia allí.
const GITHUB = 'https://github.com/aitor965/Arlequin-GameHub-Releases/releases/download/'

export default {
  async fetch(peticion, env) {
    if (peticion.method !== 'GET' && peticion.method !== 'HEAD') return new Response(null, { status: 405 })
    const url = new URL(peticion.url)
    const datos = await env.ASSETS.fetch(new URL('/descargas/linux.json', url))
    if (!datos.ok) return env.ASSETS.fetch(peticion)
    // Un linux.json roto o un % mal escrito en la dirección: el 404 de siempre, no la página de error de Cloudflare.
    let linux, nombre
    try {
      linux = await datos.json()
      nombre = decodeURIComponent(url.pathname.split('/').pop())
    } catch (e) {
      return env.ASSETS.fetch(peticion)
    }
    if (!linux || typeof linux.url !== 'string' || !linux.url.startsWith(GITHUB)) return env.ASSETS.fetch(peticion)
    // Con nombre fijo (el botón de la web) o con el de la versión; otro .AppImage, el 404 de siempre.
    if (nombre !== linux.nombre && nombre !== 'Arlequin-GameHub-Linux.AppImage') return env.ASSETS.fetch(peticion)
    return new Response(null, { status: 302, headers: { 'Location': linux.url, 'Cache-Control': 'public, max-age=300' } })
  },
}
