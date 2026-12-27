// Arlequin GameHub: lo que no cabe en Cloudflare (archivos de 25 MB o más) está en la release de GitHub, y este Worker manda allí.
// Solo corre en /descargas/*.AppImage y, si el instalador de Windows ya no cabe, en /descargas/*.exe (run_worker_first de
// wrangler.jsonc); lo demás son archivos estáticos. Las direcciones, en descargas/linux.json y descargas/windows.json.
// Lo copian a la web, como worker.js, publicar_linux_web.py y publicar_web.py del repo de GameHub
// (herramientas/worker_linux.js): se cambia allí.
const GITHUB = 'https://github.com/aitor965/Arlequin-GameHub-Releases/releases/download/'

// Dónde está ese archivo en GitHub, o null.
async function destino(nombre, url, env) {
  const windows = nombre.endsWith('.exe')
  const datos = await env.ASSETS.fetch(new URL(windows ? '/descargas/windows.json' : '/descargas/linux.json', url))
  if (!datos.ok) return null
  const lista = await datos.json()
  // Windows: { archivo: dirección }. Linux: con nombre fijo (el botón de la web) o con el de la versión.
  if (windows) return lista && Object.hasOwn(lista, nombre) ? lista[nombre] : null
  return lista && (nombre === lista.nombre || nombre === 'Arlequin-GameHub-Linux.AppImage') ? lista.url : null
}

export default {
  async fetch(peticion, env) {
    if (peticion.method !== 'GET' && peticion.method !== 'HEAD') return new Response(null, { status: 405 })
    const url = new URL(peticion.url)
    // Una lista rota o un % mal escrito en la dirección: el archivo de la web o el 404 de siempre, no la página de error de Cloudflare.
    let a = null
    try {
      a = await destino(decodeURIComponent(url.pathname.split('/').pop()), url, env)
    } catch (e) {}
    if (typeof a !== 'string' || !a.startsWith(GITHUB)) return env.ASSETS.fetch(peticion)
    return new Response(null, { status: 302, headers: { 'Location': a, 'Cache-Control': 'public, max-age=300' } })
  },
}
