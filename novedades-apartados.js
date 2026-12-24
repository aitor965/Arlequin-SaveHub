// Hecho con herramientas/notas_web.py de GameHub a partir de src/notas.js: no se cambia aquí a mano.
(function () {
  // Los colores del menú, de Opciones y de los botones de arriba. Va el primero que encaje.
  const COLORES = [
    [/^sugerencias de usuarios/i, '#ff4d5e'],
    [/savehub/i, '#ff4d5e'], [/loothub/i, '#1de9d0'], [/shophub/i, '#c6ff3d'], [/socialhub|^directos/i, '#5b8cff'], [/fixhub/i, '#ffe14d'],
    [/replayhub/i, '#ff6a3d'], [/benchhub|benchlab|hall of fame/i, '#2ee6a0'], [/aimhub/i, '#b06bff'], [/diskhub/i, '#ffb547'],
    [/emuhub/i, '#ff3d9a'], [/tvhub/i, '#3ddcff'], [/remotehub/i, '#7c6bff'], [/protonhub/i, '#ff5fc8'], [/play hub|^mandos?$/i, '#ff9000'],
    [/\bhud\b|mirilla/i, '#ff3b3b'], [/^estad[ií]sticas/i, '#3d9bff'], [/^mi resumen|^tu año/i, '#ff5fb8'], [/^caja de la suerte/i, '#ffd23f'],
    [/potato/i, '#ffd23f'], [/^chat|^discord/i, '#ff5fb8'], [/^ajustes gr[aá]ficos/i, '#a970ff'],
    [/^nube/i, '#3d9bff'], [/^(tu pc|tus fps|fps|sensores|gr[aá]fica|bater[ií]a|salud de tu pc)/i, '#3d9bff'],
    [/^biblioteca|^ficha del juego|^steam|^colecciones|^b[uú]squeda|^horas jugadas/i, '#ff9000'],
    [/^actualizar/i, '#2ee6a0'], [/^men[uú] lateral|^barra lateral/i, '#8b95ff'], [/^(privacidad|datos|ayuda a mejorar|comunidad)/i, '#ff3d8b'],
    [/^(poca memoria|rendimiento)/i, '#b8e04a'], [/^avisos/i, '#ffd23f'], [/^al jugar/i, '#2ee6a0'], [/^(pro\b|planes)/i, '#ffd23f'], [/^opciones/i, '#b06bff'],
  ]
  const OTRO = '#1de9d0'
  // El de quien lo propuso: «Jakub: …».
  const COLOR_PERSONA = '#ffd23f'

  const buscar = (apartado) => COLORES.find(([r]) => r.test(apartado))
  const colorApartado = (apartado) => (buscar(apartado) || [null, OTRO])[1]

  const lineas = (s) => (s || '').trim().split(/\r?\n/).map((l) => l.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean)
  const partir = (l, max) => {
    const m = /^([^:：]+)[:：]\s*(.+)$/.exec(l)
    return m && m[1].trim().length <= max ? [m[1].trim(), m[2]] : null
  }
  // Lo que sugiere un usuario va siempre en su apartado, el último, con su nombre delante (23-12-2026, lo pidió el dueño).
  const SUGERENCIAS = {
    es: 'Sugerencias de usuarios de Arlequin',
    en: 'Suggestions from Arlequin users',
    de: 'Vorschläge von Arlequin-Nutzern',
    fr: "Suggestions des utilisateurs d'Arlequin",
    it: 'Suggerimenti degli utenti di Arlequin',
    'pt-BR': 'Sugestões de usuários do Arlequin',
    ru: 'Предложения пользователей Arlequin',
    'zh-CN': 'Arlequin 用户的建议',
    ja: 'Arlequin ユーザーからの提案',
    ko: 'Arlequin 사용자들의 제안',
    pl: 'Sugestie użytkowników Arlequin',
    tr: 'Arlequin kullanıcılarının önerileri',
    uk: 'Пропозиції користувачів Arlequin',
    ca: "Suggeriments d'usuaris d'Arlequin",
    ar: 'اقتراحات مستخدمي Arlequin',
    hi: 'Arlequin यूज़र के सुझाव',
    th: 'ข้อเสนอแนะจากผู้ใช้ Arlequin',
    id: 'Saran dari pengguna Arlequin',
    vi: 'Đề xuất từ người dùng Arlequin',
  }
  // Las notas ya publicadas lo decían en el título de otro apartado: «Biblioteca (ideas de Jakub)» → 'Jakub'.
  const deQuien = (apartado) => (/\(ideas? de ([^()]+)\)$/i.exec(apartado) || [])[1] || ''
  const tituloSugerencias = (idioma) => SUGERENCIAS[idioma] || SUGERENCIAS.es
  // Una línea y quién la sugirió («Jakub: la ficha…»).
  const linea = (texto, sugerencia) => {
    const q = sugerencia && partir(texto, 40)
    return q ? { persona: q[0], texto: q[1] } : { persona: '', texto }
  }
  const esSugerencia = (apartado) => /^sugerencias de usuarios/i.test(apartado || '')

  // Las líneas de un apartado, juntas por quien las sugirió: su nombre una sola vez y debajo todas sus ideas.
  const porPersona = (lista) => {
    const salida = []
    lista.forEach((l) => {
      let g = salida.find((x) => x.persona === l.persona)
      if (!g) salida.push((g = { persona: l.persona, textos: [] }))
      g.textos.push(l.texto)
    })
    return salida
  }

  // [{ clave, titulo, color, sugerencia, lineas: [{ persona, texto }] }] en el orden de las notas: lo que no lleva apartado, primero y sin título;
  // las sugerencias, al final. `traducidas`: las mismas líneas en otro idioma (si no cuadran, valen por sí solas), que es `idioma`.
  function apartados(es, traducidas, idioma = 'es') {
    const tr = lineas(traducidas || es)
    let base = lineas(es)
    if (base.length !== tr.length) base = tr
    const grupos = []
    base.forEach((l, i) => {
      const suyo = partir(l, 45)
      // Una frase con dos puntos no es un apartado: solo los conocidos o los cortos.
      const vale = suyo && (buscar(suyo[0]) || suyo[0].length <= 24)
      const enTr = vale ? partir(tr[i], 60) : null
      const persona = vale ? deQuien(suyo[0]) : ''
      const clave = persona ? SUGERENCIAS.es : vale ? suyo[0] : ''
      const titulo = persona ? tituloSugerencias(idioma) : vale ? (enTr || suyo)[0] : ''
      const texto = vale ? (enTr || suyo)[1] : tr[i]
      let g = grupos.find((x) => x.clave === clave)
      if (!g) {
        g = { clave, titulo, color: colorApartado(clave), sugerencia: esSugerencia(clave), lineas: [] }
        grupos.push(g)
      }
      g.lineas.push(persona ? { persona, texto } : linea(texto, g.sugerencia))
    })
    const puesto = (g) => (g.sugerencia ? 2 : g.clave ? 1 : 0)
    return grupos.sort((a, b) => puesto(a) - puesto(b))
  }

  // Lo de la web: los apartados ya en HTML (`apartadosHtml`) y las listas «Qué cambia de la … a la …» de la página.
  var IDIOMA = document.documentElement.lang || 'es'
  var limpio = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML }
  var titulo = function (texto, color) {
    return '<p style="margin: 14px 0 4px; font-weight: 800; color: ' + color + '">' + limpio(texto) + '</p>'
  }
  var quien = function (persona) { return persona ? '<p style="margin: 6px 0 4px; font-weight: 700; color: ' + COLOR_PERSONA + '">' + limpio(persona) + '</p>' : '' }
  var lista = function (g) {
    return (g.titulo ? titulo(g.titulo, g.color) : '') + porPersona(g.lineas).map(function (q) {
      return quien(q.persona) + '<ul style="margin: 0; padding-inline-start: 20px; line-height: 1.5; color: #c9cfe3">' + q.textos.map(function (l) { return '<li style="margin: 0 0 6px">' + limpio(l) + '</li>' }).join('') + '</ul>'
    }).join('')
  }
  window.NOVEDADES = { color: colorApartado, lista: lista, sugerencia: esSugerencia, linea: linea, deQuien: deQuien, titulo: tituloSugerencias(IDIOMA), html: function (es, tr) { return apartados(es, tr, IDIOMA).map(lista).join('') } }
  // «Qué cambia…»: cada <li><b>Apartado</b>: … pasa a su apartado. En otro idioma, `data-a` dice cuál es en español.
  document.querySelectorAll('section[id^="estable-"] ul').forEach(function (ul) {
    var grupos = []
    ul.querySelectorAll(':scope > li').forEach(function (li) {
      var b = li.querySelector('b')
      if (!b) return
      var clave = (li.dataset.a || b.textContent).trim(), persona = deQuien(clave)
      if (persona) clave = SUGERENCIAS.es
      var g = grupos.filter(function (x) { return x.clave === clave })[0]
      if (!g) { g = { clave: clave, titulo: persona ? tituloSugerencias(IDIOMA) : b.textContent.trim(), lis: [] }; grupos.push(g) }
      b.remove()
      li.innerHTML = li.innerHTML.replace(/^[^:：]{0,6}[:：]\s*/, '')
      li.style.margin = '0 0 6px'
      g.lis.push({ persona: persona, texto: li })
    })
    if (!grupos.length || grupos.reduce(function (n, g) { return n + g.lis.length }, 0) !== ul.children.length) return
    grupos.sort(function (a, b) { return esSugerencia(a.clave) - esSugerencia(b.clave) })
    var caja = document.createElement('div')
    grupos.forEach(function (g) {
      caja.insertAdjacentHTML('beforeend', titulo(g.titulo, colorApartado(g.clave)))
      porPersona(g.lis).forEach(function (q) {
        caja.insertAdjacentHTML('beforeend', quien(q.persona))
        var u = document.createElement('ul')
        u.style.cssText = 'margin: 0; padding-inline-start: 20px; line-height: 1.5'
        q.textos.forEach(function (li) { u.appendChild(li) })
        caja.appendChild(u)
      })
    })
    ul.replaceWith(caja)
  })
})()
