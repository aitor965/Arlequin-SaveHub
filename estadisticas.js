// Estadísticas de la comunidad en la web (31-10-2026, pedido por el dueño): lo mismo que Estadísticas de GameHub
// (src/componentes/Estadisticas.jsx), con sus pestañas, filtros y detalle, pero sin «lo tuyo» (la web no conoce tu PC).
// Lee bd/hall.json (o, si falta, la BD pública con sql.js) como el Hall of Fame: hardware_stats (las listas ya
// contadas), hardware_rows + meta.hw_columns (equipos anónimos para los filtros) y lab_runs (Rendimiento).
// Textos: en español aquí; los demás idiomas, en estadisticas-textos.js (sacados de los de GameHub con
// herramientas/textos_web_estadisticas.py del repo de GameHub, más los propios de la web).
(function () {
  var lang = document.documentElement.lang
  var DIC = (window.TEXTOS_ESTADISTICAS || {})[lang] || {}
  var raiz = lang === 'es' ? '' : '../'
  var SQLJS = raiz + 'sqljs/' // sql.js 1.13.0 propio (sin CDN, 17-11-2026)
  function t(s, v) {
    var r = DIC[s] || s
    return v ? r.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m }) : r
  }
  // Texto según la cantidad, como `tp` de GameHub: los idiomas con más formas (ruso, polaco…) llevan «<otros>|few», etc.
  function tp(uno, otros, n, v) {
    var vars = Object.assign({ n: n }, v), forma = null
    try { forma = DIC[otros + '|' + new Intl.PluralRules(lang).select(n)] } catch (e) { /* idioma raro: uno u otros */ }
    if (forma) return forma.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m })
    return t(n === 1 ? uno : otros, vars)
  }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }

  // Con menos equipos que esto, un filtro no enseña nada (así nadie queda señalado).
  var MIN_GRUPO = 3
  var VISIBLES = 5
  var SECCIONES = [
    { id: 'hardware', nombre: 'Hardware', color: '#ffd23f', icono: '🖥️',
      grupos: [
        ['Procesador', ['Procesador (marca)', 'Procesador (modelo)', 'Núcleos', 'Hilos']],
        ['Gráfica', ['Gráfica (marca)', 'Gráfica (modelo)', 'Gráfica (ensamblador)', 'Memoria de la gráfica', 'Vatios de gráficas NVIDIA de portátil']],
        ['Memoria', ['RAM', 'Tipo de RAM', 'Velocidad de RAM', 'Latencia CL de la RAM', 'Velocidad y latencia de la RAM', 'Perfil de la RAM']],
        ['Placa base', ['Placa base (marca, sobremesa)', 'Placa base (modelo, sobremesa)', 'Placa base (marca, portátil)', 'Placa base (modelo, portátil)']],
        ['Discos', ['Espacio total en discos', 'Discos (modelo)', 'Discos NVMe (M.2)', 'Espacio NVMe total', 'Discos SSD SATA', 'Espacio SSD SATA total', 'Discos duros (HDD)', 'Espacio HDD total']],
      ],
      filtros: ['Procesador (marca)', 'Procesador (modelo)', 'Gráfica (marca)', 'Gráfica (modelo)', 'Memoria de la gráfica', 'RAM', 'Tipo de RAM', 'Tipo de equipo', 'GameHub descargado de'] },
    { id: 'perifericos', nombre: 'Periféricos', color: '#ff5fb8', icono: '🖱️',
      grupos: [
        ['Pantalla principal', ['Pulgadas (monitor principal)', 'Resolución (pantalla principal)', 'Frecuencia (pantalla principal)', 'Tipo de panel (monitor principal)', 'Monitor principal (modelo)']],
        ['Todas las pantallas', ['Número de pantallas', 'Modelo (todos los monitores)', 'Pulgadas (todos los monitores)', 'Resolución (todos los monitores)', 'Frecuencia (todos los monitores)', 'Tipo de panel (todos los monitores)']],
        ['Teclado y ratón', ['Teclado (marca)', 'Teclado (modelo)', 'Ratón (marca)', 'Ratón (modelo)']],
        ['Mandos', ['Mandos (marca)', 'Mandos (modelo)']],
        ['Cascos', ['Cascos (marca)', 'Cascos (modelo)']],
      ],
      filtros: ['Pulgadas (monitor principal)', 'Resolución (pantalla principal)', 'Frecuencia (pantalla principal)', 'Tipo de panel (monitor principal)', 'Monitor principal (modelo)', 'Número de pantallas', 'Teclado (marca)', 'Ratón (marca)', 'Tipo de equipo', 'GameHub descargado de'] },
    { id: 'sistema', nombre: 'Sistema e Internet', color: '#1de9d0', icono: '🌐',
      grupos: [
        ['Sistema', ['Sistema operativo', 'Tipo de equipo', 'Consolas portátiles', 'GameHub descargado de']],
        ['Internet', ['Conexión a internet', 'Velocidad de bajada', 'Velocidad de subida', 'Ping', 'País']],
      ],
      filtros: ['Sistema operativo', 'Tipo de equipo', 'GameHub descargado de', 'Conexión a internet', 'Velocidad de bajada', 'Velocidad de subida', 'Ping'] },
  ]
  var MAS_USADO = { id: 'top', nombre: 'Lo más usado', color: '#b06bff', icono: '🏆', grupos: [], filtros: [], resumen: 'Lo que más tiene la gente en cada cosa' }
  var RENDIMIENTO = { id: 'rendimiento', nombre: 'Rendimiento', color: '#3d9bff', icono: '⚡', filtros: [], resumen: 'BenchHub: puntos por modelo y overclock',
    grupos: [['Overclock', ['Overclock del procesador', 'Overclock de la RAM', 'Overclock de la gráfica']],
      ['Errores de hardware (WHEA)', ['WHEA en BenchHub', 'WHEA jugando']]] }
  var JUEGOS = { id: 'juegos', nombre: 'Juegos', color: '#2ee6a0', icono: '🎮', filtros: [], resumen: 'A qué juega la gente',
    grupos: [['Lo más jugado', ['Juegos (último mes)', 'Juegos (últimos 2 meses)']]],
    nota: 'Cada PC cuenta una vez por juego, aunque lo juegue muchas veces. Salen de las partidas con los FPS medidos (de 1 minuto o más) de quien comparte sus partidas.' }
  var PESTANAS = [MAS_USADO].concat(SECCIONES, [RENDIMIENTO, JUEGOS])
  var MES_JUEGOS = /^Juegos \((\d{4})-(\d{2})\)$/
  function gruposJuegos(cats) {
    var meses = Object.keys(cats || {}).filter(function (c) { return MES_JUEGOS.test(c) }).sort().reverse()
    return meses.length ? [[JUEGOS.grupos[0][0], meses]] : JUEGOS.grupos
  }
  function nombreCategoria(c) {
    var m = MES_JUEGOS.exec(c)
    if (!m) return t(c)
    var mes = new Date(Number(m[1]), Number(m[2]) - 1, 1).toLocaleDateString(lang, { month: 'long', year: 'numeric' })
    return mes.charAt(0).toUpperCase() + mes.slice(1)
  }
  var COLUMNAS_MAS_USADO = [['hardware'], ['perifericos', 'sistema']]
  var FUERA_DE_MAS_USADO = ['Número de pantallas', 'Modelo (todos los monitores)', 'Pulgadas (todos los monitores)', 'Resolución (todos los monitores)',
    'Frecuencia (todos los monitores)', 'Tipo de panel (todos los monitores)', 'Vatios de gráficas NVIDIA de portátil', 'Perfil de la RAM',
    'Espacio NVMe total', 'Espacio SSD SATA total', 'Espacio HDD total']
  var JUNTO = { 'Discos NVMe (M.2)': 'Espacio NVMe total', 'Discos SSD SATA': 'Espacio SSD SATA total', 'Discos duros (HDD)': 'Espacio HDD total' }
  var NOTAS = { 'País': 'Sale del «País o región» que tiene puesto cada uno en Windows, nunca de su IP: si alguien lo tiene mal, su país sale mal.' }
  var MODELOS_DE = { 'Procesador (marca)': 'Procesador (modelo)', 'Gráfica (marca)': 'Gráfica (modelo)',
    'Teclado (marca)': 'Teclado (modelo)', 'Ratón (marca)': 'Ratón (modelo)', 'Mandos (marca)': 'Mandos (modelo)',
    'Cascos (marca)': 'Cascos (modelo)' }

  // Colores de cada marca (Intel azul, NVIDIA verde; AMD: Radeon en rojo, Ryzen en naranja) en procesadores y gráficas.
  var CON_MARCA = ['Procesador (marca)', 'Procesador (modelo)', 'Gráfica (marca)', 'Gráfica (modelo)', 'Vatios de gráficas NVIDIA de portátil']
  var MARCAS = [[/\bamd\b|ryzen|radeon|threadripper/i, '#ed1c24'], [/intel/i, '#0071c5'], [/nvidia|geforce|\brtx\b|\bgtx\b/i, '#76b900']]
  function colorMarca(c, v) {
    if (CON_MARCA.indexOf(c) < 0) return null
    var m = MARCAS.filter(function (x) { return x[0].test(String(v)) })[0]
    if (!m) return null
    return m[1] === '#ed1c24' && c.indexOf('Procesador') === 0 ? '#ff8a00' : m[1]
  }
  // Procesadores y gráficas: la marca delante, en su color (11-12-2026, el dueño). Devuelve HTML ya escapado.
  var NOMBRE_MARCA = { '#ed1c24': 'AMD', '#ff8a00': 'AMD', '#0071c5': 'Intel', '#76b900': 'NVIDIA' }
  function nombreHtml(c, v) {
    // En los vatios la marca va delante de la gráfica, no de los vatios.
    if (c === 'Vatios de gráficas NVIDIA de portátil') return esc(soloModelo(c, v)).replace('· ', '· <b style="color:#76b900">NVIDIA</b> ')
    var color = (c === 'Procesador (modelo)' || c === 'Gráfica (modelo)') && colorMarca(c, v)
    return (color ? '<b style="color:' + (color === '#0071c5' ? '#3d9bff' : color) + '">' + NOMBRE_MARCA[color] + '</b> ' : '') + esc(soloModelo(c, v))
  }
  var pulgadas = function (p) { return Math.round(p * 10) / 10 + '"' }
  // Solo el modelo (la marca ya la dice el color), como GameHub; el nombre completo, al pasar el ratón.
  function soloModelo(c, v) {
    var s = String(v).replace(/\((r|tm)\)|®|™/gi, '').replace(/\s+/g, ' ').trim()
    if (/custom (apu|gpu) 0(405|932)/i.test(s)) return 'Steam Deck'
    if (c === 'Procesador (modelo)') {
      return s.replace(/\b\d+(st|nd|rd|th) Gen\s*/i, '').replace(/\s+(with|w\/)\s.*$/i, '').replace(/\s+\d+-Core.*$/i, '')
        .replace(/\s*\bProcessor\b/i, '').replace(/^(AMD|Intel)\s+/i, '').replace(/^Core\s+(?=i\d|Ultra)/i, '')
        .replace(/^Ryzen\s+(\d\s+)?/i, '').trim() || s
    }
    if (c === 'Gráfica (modelo)') {
      return s.replace(/^(NVIDIA|AMD|Intel)\s+/i, '').replace(/^GeForce\s+/i, '').replace(/^Radeon\s+(?=RX\s)/i, '')
        .replace(/\s+GPU$/i, '').replace(/^(.*\d\w*)\s+Graphics$/i, '$1').trim() || s
    }
    if (c === 'País' && /^[A-Z]{2}$/.test(s)) {
      try { return new Intl.DisplayNames([lang], { type: 'region' }).of(s) || s } catch (e) { return s }
    }
    var cuantos = s.match(/^(\d+) (núcleos|hilos)$/)
    if (cuantos) return t('{n} ' + cuantos[2], { n: cuantos[1] })
    // Los aparatos sin marca (lo pone Control Hub): se traduce la palabra, no el nombre.
    var sinMarca = s.match(/^Genérico: (.+)$/)
    if (sinMarca) return t('Genérico') + ': ' + sinMarca[1]
    return t(s.replace(/(\d+\.\d{2,})"/g, function (_, p) { return pulgadas(Number(p)) }))
  }

  // Orden: de más a menos equipos; con los mismos, de mejor a peor (más es mejor).
  var numeros = function (v) { return (String(v).match(/\d+(\.\d+)?/g) || []).map(Number) }
  var tope = function (v) { var n = numeros(v); return n.length ? n[n.length - 1] * (String(v).charAt(0) === '>' ? 1.01 : 1) : 0 }
  var menosEsMejor = function (v) { return -tope(v) }
  // Los modelos de procesador y gráfica valen por sus puntos en juegos (rendimiento.js, la lista de GameHub);
  // los que no están en la lista van detrás.
  var R = window.RENDIMIENTO || {}
  var F = window.FABRICA || {}
  var puntos = function (f) { return function (v) { var p = f ? f(v) : null; return p == null ? -Infinity : p } }
  var ORDEN = {
    'Procesador (modelo)': puntos(R.puntuacionProcesador), 'Gráfica (modelo)': puntos(R.puntuacionGrafica),
    'Núcleos': tope, 'Hilos': tope, 'Memoria de la gráfica': tope, 'Vatios de gráficas NVIDIA de portátil': function (v) { return tope(String(v).split(' · ')[0]) },
    'RAM': tope, 'Tipo de RAM': tope, 'Velocidad de RAM': tope, 'Latencia CL de la RAM': menosEsMejor,
    'Velocidad y latencia de la RAM': function (v) { var n = numeros(v); return n[0] && n[1] ? -n[1] * 2000 / n[0] : -Infinity },
    'Espacio total en discos': tope, 'Discos NVMe (M.2)': tope, 'Espacio NVMe total': tope, 'Discos SSD SATA': tope, 'Espacio SSD SATA total': tope, 'Discos duros (HDD)': tope, 'Espacio HDD total': tope,
    'Pulgadas (monitor principal)': tope, 'Resolución (pantalla principal)': function (v) { return numeros(v).slice(0, 2).reduce(function (a, b) { return a * b }, 1) },
    'Frecuencia (pantalla principal)': tope, 'Número de pantallas': tope,
    'Velocidad de bajada': tope, 'Velocidad de subida': tope, 'Ping': menosEsMejor,
  }
  var sinValor = function (v) { return v === 'Otros' || v === 'Sin marca conocida' }
  function ordenar(c, filas) {
    var valor = ORDEN[c]
    return filas.map(function (f, i) { return [f, i] }).sort(function (a, b) {
      return sinValor(a[0].valor) - sinValor(b[0].valor) || b[0].equipos - a[0].equipos || (valor ? valor(b[0].valor) - valor(a[0].valor) || 0 : 0) || a[1] - b[1]
    }).map(function (x) { return x[0] })
  }
  function reparto(filas, i) {
    var cuenta = {}, orden = []
    filas.forEach(function (f) {
      // Un PC con arranque doble lleva varios sistemas en su casilla (lista): cuenta en cada uno, pero sigue siendo una fila.
      ;[].concat(f[i]).forEach(function (v) {
        if (v == null || v === '') return
        if (!(v in cuenta)) { cuenta[v] = 0; orden.push(v) }
        cuenta[v]++
      })
    })
    var total = orden.reduce(function (a, v) { return a + cuenta[v] }, 0)
    return orden.map(function (v) { return { valor: v, equipos: cuenta[v], porcentaje: Math.round(1000 * cuenta[v] / total) / 10 } })
  }

  // Sistema operativo (como GameHub): la tarjeta cuenta cada Windows entero («Windows 11» suma 25H2, 26H2…) y todo lo que
  // no es Windows como «Linux»; el detalle lo despliega: Windows → versiones; Linux → distros → versiones de cada una.
  var SO = 'Sistema operativo', SIN_VERSION = 'Sin versión', OC_RAM = 'Overclock de la RAM'
  function familiaSO(v) {
    var x = String(v), w = x.match(/^Windows \d+/)
    return w ? w[0] : sinValor(x) || /^Windows/.test(x) ? x : 'Linux'
  }
  function mismoValor(c, a, b) { return c === SO && a != null && b != null ? [].concat(a).some(function (x) { return familiaSO(x) === familiaSO(b) }) : a === b }
  function caminoSO(valor) {
    var fam = familiaSO(valor), v = String(valor)
    if (fam !== 'Linux') return [fam, v === fam ? SIN_VERSION : v.slice(fam.length).trim()]
    var m = v.replace(/\s*\/\s*kernel.*$/i, '').trim().match(/^(.*?)\s+(\d.*)$/)
    return v === 'Linux' ? ['Linux', SIN_VERSION] : ['Linux', m ? m[1] : v, m ? m[2] : SIN_VERSION]
  }
  function agruparSO(filas) {
    var total = filas.reduce(function (a, f) { return a + f.equipos }, 0), raiz = { hijos: [] }
    filas.forEach(function (f) {
      var nodo = raiz
      ;(sinValor(f.valor) ? [f.valor] : caminoSO(f.valor)).forEach(function (k) {
        var h = nodo.hijos.filter(function (x) { return x.valor === k })[0]
        if (!h) { h = { valor: k, equipos: 0, hijos: [] }; nodo.hijos.push(h) }
        h.equipos += f.equipos
        nodo = h
      })
    })
    function pasar(n) {
      var hijos = n.hijos.slice().sort(function (a, b) { return (a.valor === SIN_VERSION) - (b.valor === SIN_VERSION) || b.equipos - a.equipos }).map(pasar)
      var solo = hijos.length === 1 && hijos[0].valor === SIN_VERSION
      return { valor: n.valor, equipos: n.equipos, porcentaje: total ? Math.round(1000 * n.equipos / total) / 10 : 0, versiones: solo ? [] : hijos }
    }
    return raiz.hijos.map(pasar)
  }

  // ---- Rendimiento (BenchHub): los puntos de cada modelo con la mejor prueba de cada PC (lab_runs) ----
  function json(x) { if (typeof x !== 'string') return x; try { return JSON.parse(x) } catch (e) { return null } }
  var mediana = function (v) { var s = v.slice().sort(function (a, b) { return a - b }), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2 }
  // Lista de la BD o []: un valor raro (no una lista, elementos nulos) no rompe la página.
  function lista(x) { var l = json(x); return Array.isArray(l) ? l.filter(function (y) { return y && typeof y === 'object' }) : [] }
  function ajuste(f, k) { var a = lista(f.settings).filter(function (x) { return x[0] === k })[0]; return a ? a[1] : null }
  function whea(f) {
    var w = lista(f.warnings).filter(function (a) { return a.id === 'whea' })[0]
    if (w) return Number(w.n) || 0
    var s = ajuste(f, 'WHEA')
    return s == null ? null : Number(s) || 0
  }
  function deBench(lab) {
    var filas = lab.filter(function (f) { return !f.old_version })
    function modelos(modelo, valor, dec, lista) {
      var g = {}, orden = []
      var e10 = Math.pow(10, dec || 0), red = function (x) { return Math.round(x * e10) / e10 }
      ;(lista || filas).forEach(function (f) {
        var m = modelo(f), v = valor(f)
        if (!m || v == null || isNaN(v)) return
        if (!g[m]) { g[m] = []; orden.push(m) }
        g[m].push(Number(v))
      })
      return orden.map(function (m) { return { modelo: m, pcs: g[m].length, normal: red(mediana(g[m])), mejor: red(Math.max.apply(null, g[m])) } })
        .sort(function (a, b) { return b.normal - a.normal })
    }
    var num = function (x) { var v = parseFloat(x); return v > 0 ? v : null }
    var pc = function (f) { return [f.nickname || '', f.cpu_model || '', f.gpu_model || '', !!f.laptop].join('|') }
    var porPc = {}
    filas.forEach(function (f) { var w = whea(f); if (w != null) porPc[pc(f)] = (porPc[pc(f)] || 0) + w })
    var w = reparto(Object.keys(porPc).map(function (k) { return [porPc[k] > 0 ? 'Con WHEA' : 'Sin WHEA'] }), 0)
    // Overclock (`ocDe` de fabrica.js): cada PC una vez, sin portátiles (no se mira) y solo si pasó esa parte.
    var conOc = function (f, parte) { var o = F.ocDeFila ? F.ocDeFila(f) : null; return !!(o && o[parte].length) }
    function oc(puntos, parte) {
      return F.ocDeFila ? reparto(filas.filter(function (f) { return f[puntos] != null && !f.laptop && f.cpu_model }).map(function (f) { return [conOc(f, parte) ? 'Con OC' : 'Sin OC'] }), 0) : []
    }
    // RAM: cada configuración («DDR5-6000 CL30») con sus puntos y su latencia real en ns (CL × 2000 / MT/s).
    function configRam(f) {
      var m = parseFloat(f.ram_mts || ajuste(f, 'RAM')), cl = parseInt(f.ram_timings || ajuste(f, 'tCL-tRCD-tRP-tRAS'), 10)
      return m > 0 && cl > 0 ? (f.ram_type ? f.ram_type + '-' : '') + Math.round(m) + ' CL' + cl : null
    }
    function ram(lista) {
      return modelos(configRam, function (f) { return f.ram_score }, 0, lista).map(function (m) {
        var x = /(\d+) CL(\d+)$/.exec(m.modelo)
        m.info = x ? Math.round(x[2] * 2000 / x[1] * 100) / 100 : null
        return m
      }).sort(function (a, b) { return b.normal - a.normal || (a.info == null ? Infinity : a.info) - (b.info == null ? Infinity : b.info) })
    }
    return {
      ram: ram(filas.filter(function (f) { return !conOc(f, 'ram') })),
      ramOc: ram(filas.filter(function (f) { return conOc(f, 'ram') })),
      mhzVram: modelos(function (f) { return f.gpu_model }, function (f) { return F.gbpsVram ? F.gbpsVram(num(ajuste(f, 'VRAM MHz')), f.gpu_model) : null }, 1),
      cpu: modelos(function (f) { return f.cpu_model }, function (f) { return f.cpu_score }),
      gpu: modelos(function (f) { return f.gpu_model }, function (f) { return f.gpu_score }),
      mhzCpu: modelos(function (f) { return f.cpu_model }, function (f) { return num((json(f.data) || {})['cpu.mhz_1']) }),
      mhzGpu: modelos(function (f) { return f.gpu_model }, function (f) { return num(ajuste(f, 'Gráfica MHz')) }),
      categorias: { 'Overclock del procesador': oc('cpu_score', 'cpu'), 'Overclock de la RAM': oc('ram_score', 'ram'), 'Overclock de la gráfica': oc('gpu_score', 'gpu'),
        'WHEA en BenchHub': w },
    }
  }

  // ---- Carga ----
  var caja = document.getElementById('estadisticas')
  var d = null, bench = null, error = false
  var estado = { seccion: 'top', filtros: {} }
  try { var g0 = JSON.parse(sessionStorage.getItem('estadisticas') || 'null'); if (g0) estado = Object.assign(estado, g0) } catch (e) { /* sin almacenamiento */ }
  function guardar() { try { sessionStorage.setItem('estadisticas', JSON.stringify(estado)) } catch (e) { /* nada */ } }
  function plazo(o) { if (window.AbortSignal && AbortSignal.timeout) o.signal = AbortSignal.timeout(15000); return o }
  function cargarScript(src) {
    return new Promise(function (ok, mal) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s) })
  }
  // Los datos (06-12-2026): primero `bd/hall.json`, que publica Control Hub con cada BD con solo las tablas que leen esta
  // página y Estadísticas (~250 KB, sin sql.js). Si no está o es de otra BD que la del manifest, la BD entera con sql.js,
  // como antes. Cada tabla llega como la da sql.js: { columns, values } (o null si no está).
  var CONSULTAS = {
    bench_runs: 'SELECT * FROM bench_runs ORDER BY position',
    lab_runs: 'SELECT * FROM lab_runs ORDER BY position',
    hardware_stats: 'SELECT category, value, installations, percent FROM hardware_stats ORDER BY category, position',
    hardware_rows: 'SELECT data FROM hardware_rows ORDER BY position',
    meta: 'SELECT key, value FROM meta',
  }
  function cargarDatos() {
    return fetch(raiz + 'bd/manifest.json', plazo({ cache: 'no-cache' })).then(function (r) { if (!r.ok) throw r; return r.json() }).then(function (m) {
      var hall = fetch(raiz + 'bd/hall.json?v=' + encodeURIComponent(m.version), plazo({})).then(function (r) { if (!r.ok) throw r; return r.json() })
        .then(function (h) {
          if (!h || h.version !== m.version || !h.tablas) throw new Error('hall.json de otra BD')
          return { m: m, tabla: function (n) { return h.tablas[n] || null }, cerrar: function () { /* nada */ } }
        })
      return hall.catch(function () {
        return Promise.all([
          cargarScript(SQLJS + 'sql-wasm.js').then(function () { return window.initSqlJs({ locateFile: function (f) { return SQLJS + f } }) }),
          fetch(raiz + 'bd/' + m.file, plazo({})).then(function (r) { if (!r.ok) throw r; return r.arrayBuffer() }),
        ]).then(function (t) {
          var bd = new t[0].Database(new Uint8Array(t[1]))
          return { m: m, tabla: function (n) { try { return bd.exec(CONSULTAS[n])[0] || null } catch (e) { return null } }, cerrar: function () { bd.close() } }
        })
      })
    })
  }
  function objetos(t) { return t ? t.values.map(function (v) { var o = {}; t.columns.forEach(function (c, i) { o[c] = v[i] }); return o }) : [] }
  function filasDe(bd, n) { try { return objetos(bd.tabla(n)) } catch (e) { return [] } }
  caja.innerHTML = '<p class="hall-aviso">' + esc(t('Cargando las estadísticas de la comunidad…')) + '</p>'
  cargarDatos().then(function (bd) {
    var meta = {}
    filasDe(bd, 'meta').forEach(function (f) { meta[f.key] = f.value })
    var categorias = {}
    filasDe(bd, 'hardware_stats').forEach(function (f) {
      (categorias[f.category] = categorias[f.category] || []).push({ valor: f.value, equipos: f.installations, porcentaje: f.percent })
    })
    d = {
      equipos: Number(meta.hw_installations) || 0, dias: Number(meta.hw_days) || 180,
      actualizado: String(meta.generated_at || '').slice(0, 10), categorias: categorias,
      columnas: json(meta.hw_columns) || [],
      filas: filasDe(bd, 'hardware_rows').map(function (f) { return json(f.data) }).filter(Boolean),
    }
    // Un mismo modelo escrito de varias formas, en una sola fila.
    if (R.unirModelos) d = R.unirModelos(d)
    // Si las pruebas de BenchHub fallan, el resto (hardware) se sigue viendo.
    try { bench = deBench(filasDe(bd, 'lab_runs')) } catch (e) { bench = null }
    bd.cerrar()
    pintar()
  }).catch(function () { error = true; pintar() })

  // ---- Pintar ----
  // «Sin marca conocida» no lleva barra ni cuenta para la más larga: así se ven las de las marcas.
  // El embudo va dibujado: el símbolo de texto «⏷» no existe en muchos móviles (salía un cuadrado).
  var EMBUDO = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M3 4h18l-7 8.5V20l-4-2v-5.5z"/></svg>'
  var SIN_BARRA = 'Sin marca conocida'
  function maxDe(filas, campo) { return Math.max.apply(null, filas.filter(function (f) { return f.valor !== SIN_BARRA }).map(function (f) { return f[campo || 'porcentaje'] }).concat([0])) }
  function barra(pct, color, max, valor) {
    if (valor === SIN_BARRA) return '<span class="est-barra vacia"></span>'
    return '<span class="est-barra"><span style="width:' + Math.max(3, pct / (max || 100) * 100) + '%;background:' + color + '"></span></span>'
  }
  // Con la coma o el punto de cada idioma (cifras de siempre, como las de al lado).
  var nfPct = new Intl.NumberFormat(lang + '-u-nu-latn', { maximumFractionDigits: 1 })
  function pct(v) { return esc(nfPct.format(v) + '%') }
  function cifra(f) { return '<span class="est-cifra"><b>' + pct(f.porcentaje) + '</b> · ' + esc(f.equipos) + '</span>' }

  var detalle = null, abiertas = {}
  function pintar() {
    if (error || !d) { caja.innerHTML = '<p class="hall-aviso">' + esc(error ? t('No se han podido cargar las estadísticas. Prueba a recargar la página.') : t('Cargando las estadísticas de la comunidad…')) + '</p>'; return }
    if (!Object.keys(d.categorias).length) { caja.innerHTML = '<p class="hall-aviso">' + esc(t('Todavía no hay estadísticas')) + '</p>'; return }
    var s = PESTANAS.filter(function (x) { return x.id === estado.seccion })[0] || PESTANAS[0]
    var esTop = s === MAS_USADO, esRend = s === RENDIMIENTO, esJuegos = s === JUEGOS
    var conSecciones = SECCIONES.indexOf(s) >= 0
    var columnas = d.columnas, todas = d.filas
    var conFiltros = columnas.length > 0 && todas.length > 0
    // «Lo más usado» tiene su propio filtro de tipo de equipo (Todo / Sobremesa / Portátil), aparte de los de las demás pestañas.
    var activos = conSecciones ? Object.keys(estado.filtros).filter(function (c) { return estado.filtros[c] != null && columnas.indexOf(c) >= 0 }).map(function (c) { return [c, estado.filtros[c]] })
      : esTop && estado.tipoTop && columnas.indexOf('Tipo de equipo') >= 0 ? [['Tipo de equipo', estado.tipoTop]] : []
    var filtradas = todas.filter(function (f) { return activos.every(function (a) { return mismoValor(a[0], f[columnas.indexOf(a[0])], a[1]) }) })
    var filtrando = activos.length > 0
    var pocos = filtrando && filtradas.length < MIN_GRUPO
    function datosDe(c) {
      var l = datosBrutos(c)
      return c === SO && l ? ordenar(c, agruparSO(l)) : l
    }
    function datosBrutos(c) {
      // El overclock de la RAM de todos los PC lo cuenta Control Hub con el hardware; sin ese dato, el de BenchHub.
      if (bench && bench.categorias[c] && !(c === OC_RAM && (d.categorias[c] || []).length)) return bench.categorias[c].length ? ordenar(c, bench.categorias[c]) : null
      if (!filtrando) return d.categorias[c] && ordenar(c, d.categorias[c])
      var origen = activos.length === 1 && activos[0][0] === 'GameHub descargado de' && d.categorias['País (' + activos[0][1] + ')']
      if (c === 'País' && origen) return ordenar(c, origen)
      var i = columnas.indexOf(c)
      return i < 0 ? null : ordenar(c, reparto(filtradas, i))
    }
    function opcionesDe(c) {
      var i = columnas.indexOf(c)
      var base = todas.filter(function (f) { return activos.every(function (a) { return a[0] === c || mismoValor(a[0], f[columnas.indexOf(a[0])], a[1]) }) })
      var l = reparto(base, i)
      return ordenar(c, (c === SO ? agruparSO(l) : l).filter(function (o) { return o.valor !== 'Otros' }))
    }
    var nFiltros = Object.keys(estado.filtros).filter(function (c) { return estado.filtros[c] != null }).length
    var fecha = /^\d{4}-\d{2}-\d{2}$/.test(d.actualizado) ? new Date(d.actualizado + 'T12:00:00').toLocaleDateString(lang) : d.actualizado
    var h = '<p class="est-intro">' + esc(t(d.equipos === 1 ? '1 equipo de la comunidad (últimos {dias} días) · actualizado el {fecha}. Solo datos agrupados: nada identifica a nadie.' : '{n} equipos de la comunidad (últimos {dias} días) · actualizado el {fecha}. Solo datos agrupados: nada identifica a nadie.', { n: d.equipos, dias: d.dias, fecha: fecha })) +
      ' ' + esc(t('Los datos se revisan a mano antes de salir, así que pueden tardar en actualizarse.')) + '</p>'

    h += '<div class="est-pestanas">' + PESTANAS.map(function (x) {
      var n = SECCIONES.indexOf(x) >= 0 ? nFiltros : 0
      var sub = n ? tp('1 filtro puesto', '{n} filtros puestos', n) : x.resumen ? t(x.resumen) : x.grupos.map(function (g) { return t(g[0]) }).join(' · ')
      return '<button type="button" data-pestana="' + x.id + '" style="--c:' + x.color + '"' + (x === s ? ' class="activa"' : '') + '>' +
        '<span class="est-icono">' + x.icono + '</span><span class="est-nombre"><b>' + esc(t(x.nombre)) + '</b><small title="' + esc(sub) + '">' + esc(sub) + '</small></span></button>'
    }).join('') + '</div>'

    if (esTop && conFiltros && columnas.indexOf('Tipo de equipo') >= 0) {
      h += '<div class="est-tipos" role="group" aria-label="' + esc(t('Tipo de equipo')) + '">' + [[null, 'Todo'], ['Sobremesa', 'Sobremesa'], ['Portátil', 'Portátil']].map(function (o) {
        return '<button type="button" data-tipo="' + esc(o[0] || '') + '" style="--c:' + s.color + '"' + ((estado.tipoTop || null) === o[0] ? ' class="activa" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(t(o[1])) + '</button>'
      }).join('') + (estado.tipoTop ? '<span class="est-cuenta" style="color:' + s.color + '">' + esc(tp('Coincide 1 de {total} equipos ({p} %).', 'Coinciden {n} de {total} equipos ({p} %).', filtradas.length, { total: todas.length, p: Math.round(1000 * filtradas.length / Math.max(1, todas.length)) / 10 })) + '</span>' : '') + '</div>'
    }

    if (esTop && pocos) {
      h += '<div class="cristal est-vacio"><b>' + esc(t('Muy pocos equipos con estos filtros')) + '</b><br>' + esc(t('Hacen falta al menos {n} para enseñar algo (así nadie queda señalado). Quita algún filtro.', { n: MIN_GRUPO })) + '</div>'
    } else if (esTop) {
      h += '<div class="est-top">' + COLUMNAS_MAS_USADO.map(function (ids) {
        return '<div class="est-top-col">' + SECCIONES.filter(function (sec) { return ids.indexOf(sec.id) >= 0 }).map(function (sec) {
          var grupos = sec.grupos.map(function (g) { return [g[0], g[1].filter(function (c) { return FUERA_DE_MAS_USADO.indexOf(c) < 0 && (datosDe(c) || []).length })] })
            .filter(function (g) { return g[1].length })
          if (!grupos.length) return ''
          return '<div class="cristal est-caja"><p class="est-seccion" style="color:' + sec.color + '">' + esc(t(sec.nombre)) + '</p>' + grupos.map(function (g) {
            return '<p class="est-grupo-top">' + esc(t(g[0])) + '</p>' + g[1].map(function (c) { return masUsado(c, datosDe(c), sec.color, JUNTO[c] && datosDe(JUNTO[c])) }).join('')
          }).join('') + '</div>'
        }).join('') + '</div>'
      }).join('') + '</div>'
    }

    if (esRend) {
      if (!bench || (!bench.cpu.length && !bench.gpu.length)) h += '<div class="cristal est-vacio">' + esc(t('Aún no hay pruebas de BenchHub publicadas.')) + '</div>'
      else {
        h += '<p class="est-titulo" style="color:' + s.color + '">' + esc(t('Puntos por modelo')) + '</p>' +
          '<p class="est-nota">' + esc(t('La mejor prueba limpia de cada PC en BenchHub. Lo normal es la mitad de los PC con ese modelo; la raya, el mejor.')) + '</p>' +
          '<div class="est-rejilla ancha">' + rendimiento('Procesador', 'Procesador (modelo)', bench.cpu, s.color) + rendimiento('Gráfica', 'Gráfica (modelo)', bench.gpu, '#2ee6a0') +
          rendimiento('RAM de serie (XMP/EXPO): velocidad y latencia', 'RAM', bench.ram, '#3d9bff') + rendimiento('RAM con OC: velocidad y latencia', 'RAM', bench.ramOc, '#ff5fb8') + '</div>'
        if (bench.ram.length || bench.ramOc.length) h += '<p class="est-nota">' + esc(t('RAM: manda lo que mide BenchHub (puntos); los ns son la latencia real de cada configuración (CL × 2000 / MT/s), menos es mejor. De serie es la del perfil XMP/EXPO de los módulos (o más lenta); con OC, más rápida o con menos CL que ese perfil. Cada una sale solo en su tarjeta.')) + '</p>'
        if (bench.mhzCpu.length || bench.mhzGpu.length || bench.mhzVram.length) {
          h += '<p class="est-titulo" style="color:' + s.color + '">' + esc(t('Frecuencias (información)')) + '</p>' +
            '<p class="est-nota">' + esc(t('Solo información: más MHz no siempre es más rendimiento. Lo normal es la mitad de los PC con ese modelo; la raya, el más alto.')) + '</p>' +
            '<div class="est-rejilla ancha">' + rendimiento('Procesador: MHz con 1 núcleo', 'Procesador (modelo)', bench.mhzCpu, s.color, 'MHz') + rendimiento('Gráfica: MHz', 'Gráfica (modelo)', bench.mhzGpu, '#2ee6a0', 'MHz') +
            rendimiento('Memoria de la gráfica: Gbps', 'Gráfica (modelo)', bench.mhzVram, '#3d9bff', 'Gbps') + '</div>'
        }
      }
    }

    var grupos = esJuegos ? gruposJuegos(d.categorias) : s.grupos
    if (esJuegos) {
      h += '<p class="est-nota">' + esc(t(JUEGOS.nota)) + '</p>'
      if (!grupos.some(function (g) { return g[1].some(function (c) { return (datosDe(c) || []).length }) })) h += '<div class="cristal est-vacio">' + esc(t('Los juegos más jugados llegan con la próxima actualización de las estadísticas.')) + '</div>'
    }

    if (conSecciones) {
      var aqui = s.filtros.concat(activos.map(function (a) { return a[0] }).filter(function (c) { return s.filtros.indexOf(c) < 0 }))
      h += '<div class="cristal est-filtros"><div class="est-filtros-cabeza"><b>' + s.icono + ' ' + esc(t('Compárate: filtra por lo que quieras')) + '</b>' +
        (filtrando ? '<button type="button" class="hall-quitar" data-quitar>✕ ' + esc(t('Quitar filtros')) + '</button>' : '') + '</div>'
      if (conFiltros) {
        h += '<div class="est-selects">' + aqui.filter(function (c) { return columnas.indexOf(c) >= 0 }).map(function (c) {
          var v = estado.filtros[c]
          return '<label' + (v != null ? ' class="activo" style="--c:' + s.color + '"' : '') + '><span>' + esc(nombreCategoria(c)) + '</span><select data-filtro="' + esc(c) + '">' +
            '<option value="">' + esc(t('Todos')) + '</option>' + opcionesDe(c).map(function (o) {
              return '<option value="' + esc(o.valor) + '"' + (o.valor === v ? ' selected' : '') + '>' + esc(soloModelo(c, o.valor)) + ' · ' + o.equipos + '</option>'
            }).join('') + '</select></label>'
        }).join('') + '</div>'
        h += '<p class="est-cuenta"' + (filtrando ? ' style="color:' + s.color + '"' : '') + '>' + esc(filtrando
          ? tp('Coincide 1 de {total} equipos ({p} %).', 'Coinciden {n} de {total} equipos ({p} %).', filtradas.length, { total: todas.length, p: Math.round(1000 * filtradas.length / Math.max(1, todas.length)) / 10 })
          : t('Elige, por ejemplo, una gráfica o unas pulgadas y verás qué tienen los equipos como ese.')) + '</p>'
      } else h += '<p class="est-cuenta">' + esc(t('Los filtros llegan con la próxima actualización de las estadísticas.')) + '</p>'
      h += '</div>'
    }

    if (!esTop) {
      if (pocos) {
        h += '<div class="cristal est-vacio"><b>' + esc(t('Muy pocos equipos con estos filtros')) + '</b><br>' + esc(t('Hacen falta al menos {n} para enseñar algo (así nadie queda señalado). Quita algún filtro.', { n: MIN_GRUPO })) + '</div>'
      } else {
        grupos.forEach(function (g) {
          var presentes = g[1].filter(function (c) { return (datosDe(c) || []).length })
          if (!presentes.length) return
          h += '<p class="est-titulo" style="color:' + s.color + '">' + esc(t(g[0])) + '</p><div class="est-rejilla">' +
            presentes.map(function (c) { return categoria(c, datosDe(c), s.color) }).join('') + '</div>'
        })
      }
      if (filtrando && !pocos) h += '<p class="est-nota">' + esc(t('Con filtros, el país solo sale al filtrar únicamente por «GameHub descargado de» y, si quedan menos de 3 equipos, no se enseña el resultado.')) + '</p>'
    }
    caja.innerHTML = h

    caja.querySelectorAll('[data-pestana]').forEach(function (b) { b.onclick = function () { estado.seccion = b.getAttribute('data-pestana'); guardar(); pintar() } })
    caja.querySelectorAll('[data-abrir]').forEach(function (b) {
      b.onclick = function () { detalle = b.getAttribute('data-abrir'); abiertas = {}; conAtras(); pintarDetalle() }
      // Las tarjetas no son botones de verdad: con el teclado, Intro o Espacio.
      if (b.tagName !== 'BUTTON') b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click() } }
    })
    caja.querySelectorAll('[data-tipo]').forEach(function (b) { b.onclick = function () { estado.tipoTop = b.getAttribute('data-tipo') || null; guardar(); pintar() } })
    caja.querySelectorAll('[data-filtro]').forEach(function (sel) {
      sel.onchange = function () { var c = sel.getAttribute('data-filtro'); if (sel.value) estado.filtros[c] = sel.value; else delete estado.filtros[c]; guardar(); pintar() }
    })
    var q = caja.querySelector('[data-quitar]')
    if (q) q.onclick = function () { estado.filtros = {}; guardar(); pintar() }

    // El detalle de una categoría, en una capa encima (como el comparador del Hall of Fame).
    var capa = document.querySelector('.est-capa')
    if (capa && !detalle) capa.remove()
    if (detalle) pintarDetalle()
    function pintarDetalle() {
      var filas = datosDe(detalle)
      if (!filas || !filas.length) { detalle = null; var c0 = document.querySelector('.est-capa'); if (c0) c0.remove(); return }
      var modelos = MODELOS_DE[detalle] ? datosDe(MODELOS_DE[detalle]) : null
      var junto = esTop && JUNTO[detalle] ? datosDe(JUNTO[detalle]) : null
      var filtrable = conFiltros && s.filtros.indexOf(detalle) >= 0 && columnas.indexOf(detalle) >= 0
      var max = maxDe(filas)
      var total = filas.reduce(function (a, f) { return a + f.equipos }, 0)
      function fila(c, f, mx, sangria, extra, puesto) {
        return '<div class="est-fila' + (sangria ? sangria > 1 ? ' sangria dos' : ' sangria' : '') + '"><span class="est-puesto">' + puesto + '</span><span class="est-valor" title="' + esc(String(f.valor).replace(/^Genérico: /, t('Genérico') + ': ')) + '">' + nombreHtml(c, f.valor) + '</span>' +
          barra(f.porcentaje, colorMarca(c, f.valor) || s.color, mx, f.valor) + cifra(f) + (extra || (modelos ? '<span class="est-modelos"></span>' : '')) +
          (filtrable && !sangria && c === detalle && f.valor !== 'Otros' ? '<button type="button" class="est-embudo" data-filtrar="' + esc(f.valor) + '" title="' + esc(t('Filtrar por esto')) + '" aria-label="' + esc(t('Filtrar por esto')) + '">' + EMBUDO + '</button>' : filtrable ? '<span class="est-embudo"></span>' : '') + '</div>'
      }
      // Sistema operativo: cada fila lleva sus versiones (Linux: distros y, dentro de cada una, sus versiones).
      function filaSO(n, ruta, nivel, puesto) {
        var clave = ruta + '/' + n.valor, hijos = n.versiones || [], abierta = abiertas[clave]
        var boton = hijos.length ? '<button type="button" class="est-modelos" data-marca="' + esc(clave) + '" style="color:' + s.color + '" aria-expanded="' + !!abierta + '" title="' + esc(t('Ver sus versiones')) + '">' + hijos.length + ' ' + (abierta ? '▴' : '▾') + '</button>' : ''
        var numHijos = puestosDe(hijos)
        return fila(SO, n, max, nivel, boton, puesto) + (abierta ? hijos.map(function (x, k) { return filaSO(x, clave, nivel + 1, numHijos[k]) }).join('') : '')
      }
      var num = puestosDe(filas)
      var lista = filas.map(function (f, i) {
        if (detalle === SO) return filaSO(f, '', 0, num[i])
        var suyos = modelos ? modelos.filter(function (m) { return m.valor !== 'Otros' && String(m.valor).toLowerCase().indexOf(String(f.valor).toLowerCase()) >= 0 }) : []
        var abierta = abiertas[f.valor]
        var extra = suyos.length ? '<button type="button" class="est-modelos" data-marca="' + esc(f.valor) + '" style="color:' + s.color + '" title="' + esc(t('Ver sus modelos')) + '">' + suyos.length + ' ' + (abierta ? '▴' : '▾') + '</button>' : ''
        var numSuyos = puestosDe(suyos)
        return fila(detalle, f, max, false, extra, num[i]) + (abierta ? suyos.map(function (m, k) { return fila(MODELOS_DE[detalle], m, Math.max.apply(null, suyos.map(function (x) { return x.porcentaje })), true, '', numSuyos[k]) }).join('') : '')
      }).join('')
      var h2 = '<div class="hall-capa-caja cristal est-detalle" role="dialog" aria-modal="true" aria-label="' + esc(nombreCategoria(detalle)) + '"><div class="hall-capa-cabeza"><b>' + esc(nombreCategoria(detalle)) + '</b>' +
        '<button type="button" class="hall-capa-x" data-cerrar aria-label="' + esc(t('Cerrar')) + '">✕</button></div>' +
        '<p class="hall-capa-ayuda">' + esc(tp('1 respuesta', '{n} respuestas', total) + ' · ' + tp('1 valor distinto', '{n} valores distintos', filas.length)) + '</p><div class="est-detalle-lista' + (junto ? ' dos' : '') + '" tabindex="0">'
      if (junto) {
        var mj = Math.max.apply(null, junto.map(function (f) { return f.porcentaje }))
        var numJunto = puestosDe(junto)
        h2 += '<div><p class="est-grupo-top">' + esc(t('Cantidad')) + '</p>' + lista + '</div><div><p class="est-grupo-top">' + esc(t('Tamaño')) + '</p>' +
          junto.map(function (f, k) { return fila(JUNTO[detalle], f, mj, false, '', numJunto[k]) }).join('') + '</div>'
      } else h2 += '<div>' + lista + '</div>'
      h2 += '</div>' + (NOTAS[detalle] ? '<p class="est-nota">' + esc(t(NOTAS[detalle])) + '</p>' : '') +
        (modelos ? '<p class="est-nota">' + esc(t('Pulsa el número de una marca para ver sus modelos.')) + '</p>' : '') +
        (detalle === SO && filas.some(function (f) { return f.versiones.length }) ? '<p class="est-nota">' + esc(t('Pulsa el número de un sistema para ver sus versiones.')) + '</p>' : '') +
        (filtrable ? '<p class="est-nota">' + esc(t('El embudo filtra todas las estadísticas por ese valor.')) + '</p>' : '') + '</div>'
      var capa2 = document.querySelector('.est-capa')
      var nueva = !capa2
      if (!capa2) {
        volverA = document.activeElement
        capa2 = document.createElement('div')
        capa2.className = 'hall-capa est-capa'
        document.body.appendChild(capa2)
        capa2.addEventListener('mousedown', function (e) { if (e.target === capa2) cerrar() })
      }
      capa2.innerHTML = h2
      capa2.querySelector('[data-cerrar]').onclick = cerrar
      // Al repintar (abrir una marca), el foco sigue en su botón y no se cae a la página de detrás.
      var enfocar = !nueva && marcaPulsada != null && [].filter.call(capa2.querySelectorAll('[data-marca]'), function (b) { return b.getAttribute('data-marca') === marcaPulsada })[0]
      marcaPulsada = null
      ;(enfocar || capa2.querySelector('[data-cerrar]')).focus()
      capa2.querySelectorAll('[data-marca]').forEach(function (b) { b.onclick = function () { var m = b.getAttribute('data-marca'); abiertas[m] = !abiertas[m]; marcaPulsada = m; pintarDetalle() } })
      capa2.querySelectorAll('[data-filtrar]').forEach(function (b) { b.onclick = function () { estado.filtros[detalle] = b.getAttribute('data-filtrar'); detalle = null; sinAtras(); guardar(); pintar() } })
    }
  }
  var volverA = null, marcaPulsada = null
  function quitarCapa() {
    detalle = null
    var c = document.querySelector('.est-capa')
    if (c) c.remove()
    // El foco vuelve al botón desde el que se abrió.
    if (c && volverA && volverA.focus && document.contains(volverA)) volverA.focus()
    volverA = null
  }
  function cerrar() { quitarCapa(); sinAtras() }
  // En el móvil, «atrás» cierra la ventanita en vez de irse de la página: al abrirla se apunta un paso en el historial.
  function conAtras() { if (!(history.state && history.state.estDetalle)) history.pushState({ estDetalle: 1 }, '') }
  function sinAtras() { if (history.state && history.state.estDetalle) history.back() }
  window.addEventListener('popstate', function () { if (detalle) quitarCapa() })
  document.addEventListener('keydown', function (e) { if (!detalle) return; if (e.key === 'Escape') cerrar(); else if (window.tabDentro) window.tabDentro(e, document.querySelector('.est-capa')) })

  // El número de cada fila: lo empatado lleva el mismo y no se salta ninguno (1, 2, 2, 3), como en GameHub.
  function puestos(filas, valor) {
    var n = []
    filas.forEach(function (f, i) { n.push(i ? n[i - 1] + (valor(f) === valor(filas[i - 1]) ? 0 : 1) : 1) })
    return n
  }
  // «Otros» y «Sin marca conocida» no empatan con nadie.
  function puestosDe(filas) { return puestos(filas, function (f) { return sinValor(f.valor) ? f.valor : f.equipos }) }
  // Una tarjeta: las 5 primeras con su barra y «Ver todos».
  function categoria(c, todas, color) {
    var max = maxDe(todas)
    var num = puestosDe(todas)
    return '<div class="cristal est-tarjeta" role="button" tabindex="0" aria-haspopup="dialog" data-abrir="' + esc(c) + '" title="' + esc(t('Ver el detalle')) + '"><p class="est-tarjeta-titulo">' + esc(nombreCategoria(c)) + '</p>' +
      todas.slice(0, VISIBLES).map(function (f, k) {
        return '<div class="est-fila"><span class="est-puesto">' + num[k] + '</span><span class="est-valor" title="' + esc(String(f.valor).replace(/^Genérico: /, t('Genérico') + ': ')) + '">' + nombreHtml(c, f.valor) + '</span>' +
          barra(f.porcentaje, colorMarca(c, f.valor) || color, max, f.valor) + cifra(f) + '</div>'
      }).join('') +
      (todas.length > VISIBLES ? '<span class="est-ver" style="color:' + color + '">' + esc(t('Ver todos ({n})', { n: todas.length })) + '</span>' : '') +
      (NOTAS[c] ? '<p class="est-nota">' + esc(t(NOTAS[c])) + '</p>' : '') + '</div>'
  }
  // «Lo más usado»: una línea con lo que más tiene la gente en una categoría (y el espacio, en los discos).
  function masUsado(c, filas, color, junto) {
    var top = filas.filter(function (f) { return !sinValor(f.valor) })[0]
    if (!top) return ''
    // Lo más común es no tener discos de ese tipo: «Ninguno», no «Cantidad 0 · Tamaño Ninguno».
    var sinDisco = !!junto && String(top.valor) === '0'
    var otro = !sinDisco && junto && junto.filter(function (f) { return !sinValor(f.valor) && f.valor !== 'Ninguno' })[0]
    var empatados = filas.filter(function (f) { return f !== top && !sinValor(f.valor) && f.equipos === top.equipos }).length
    return '<button type="button" class="est-linea" data-abrir="' + esc(c) + '" title="' + esc(t('Ver el detalle')) + '">' +
      '<span class="est-linea-cat">' + esc(nombreCategoria(c)) + '</span>' +
      '<span class="est-linea-valor" title="' + esc(sinDisco ? t('Ninguno') : top.valor) + '">' + (otro ? '<small>' + esc(t('Cantidad')) + '</small> ' : '') + (sinDisco ? esc(t('Ninguno')) : nombreHtml(c, top.valor)) +
      (otro ? ' <small class="est-junto">' + esc(t('Tamaño')) + '</small> ' + nombreHtml(JUNTO[c], otro.valor) + ' <small>' + pct(otro.porcentaje) + '</small>' : '') + '</span>' +
      '<span class="est-linea-barra">' + barra(top.porcentaje, colorMarca(c, top.valor) || color) + cifra(top) + '</span>' +
      (empatados ? '<span class="est-linea-nota">' + esc(tp('Empatado con 1 más', 'Empatado con {n} más', empatados)) + '</span>' : '') + '</button>'
  }
  // Rendimiento: lo normal (la mediana de los PC con ese modelo), el mejor (la raya) y cuántos PC.
  function rendimiento(titulo, tipo, filas, color, unidad) {
    if (!filas || !filas.length) return ''
    var max = Math.max.apply(null, filas.map(function (f) { return f.mejor }))
    var nf = new Intl.NumberFormat(lang)
    var num = puestos(filas, function (f) { return f.normal })
    return '<div class="cristal est-tarjeta fija"><p class="est-tarjeta-titulo">' + esc(t(titulo)) + '</p>' + filas.map(function (f, k) {
      return '<div class="est-fila"><span class="est-puesto">' + num[k] + '</span><span class="est-valor" title="' + esc(f.modelo) + '">' + nombreHtml(tipo, f.modelo) + '</span>' +
        '<span class="est-barra"><span style="width:' + Math.max(3, f.normal / max * 100) + '%;background:' + color + '"></span>' +
        (f.mejor > f.normal ? '<i style="left:calc(' + (f.mejor / max * 100) + '% - 2px)" title="' + esc(t('El mejor')) + '"></i>' : '') + '</span>' +
        '<span class="est-cifra" title="' + esc(t('Lo normal · el mejor · PC')) + '"><b>' + nf.format(f.normal) + ' ' + esc(unidad || t('puntos')) + '</b> · ' + nf.format(f.mejor) + (f.info != null ? ' · ' + nf.format(f.info) + ' ns' : '') + ' · ' +
        esc(tp('1 PC', '{n} PC', f.pcs)) + '</span></div>'
    }).join('') + '</div>'
  }
})()
