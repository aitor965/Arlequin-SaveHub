// Novedades: las versiones con sus notas y, encima, botones para ver solo un apartado. Lo usan las estables y las betas de
// Windows (novedades.html) y las de Linux (novedades-linux.js). Va después de novedades-apartados.js.
(function () {
  var NOMBRES = {
    es: ['Todo', 'Biblioteca', 'HUD y mirilla', 'Tu PC', 'Estadísticas', 'Otras cosas', 'Mi resumen', 'Chat', 'Opciones'],
    en: ['All', 'Library', 'HUD & crosshair', 'Your PC', 'Statistics', 'Other', 'My summary', 'Chat', 'Options'],
    ar: ['الكل', 'المكتبة', 'HUD وعلامة التصويب', 'حاسوبك', 'الإحصاءات', 'أخرى', 'ملخّصي', 'الدردشة', 'الخيارات'],
    ca: ['Tot', 'Biblioteca', 'HUD i mira', 'El teu PC', 'Estadístiques', 'Altres', 'El meu resum', 'Xat', 'Opcions'],
    de: ['Alle', 'Bibliothek', 'HUD und Fadenkreuz', 'Dein PC', 'Statistiken', 'Sonstiges', 'Meine Übersicht', 'Chat', 'Optionen'],
    fr: ['Tout', 'Bibliothèque', 'HUD et réticule', 'Ton PC', 'Statistiques', 'Autres', 'Mon résumé', 'Chat', 'Options'],
    hi: ['सभी', 'लाइब्रेरी', 'HUD और क्रॉसहेयर', 'आपका PC', 'आँकड़े', 'अन्य', 'मेरा सारांश', 'चैट', 'विकल्प'],
    id: ['Semua', 'Pustaka', 'HUD dan crosshair', 'PC Anda', 'Statistik', 'Lainnya', 'Ringkasan saya', 'Chat', 'Opsi'],
    it: ['Tutti', 'Libreria', 'HUD e mirino', 'Il tuo PC', 'Statistiche', 'Altro', 'Il mio riepilogo', 'Chat', 'Opzioni'],
    ja: ['すべて', 'ライブラリ', 'HUDとクロスヘア', 'あなたのPC', '統計', 'その他', 'マイサマリー', 'チャット', 'オプション'],
    ko: ['전체', '라이브러리', 'HUD 및 조준선', '내 PC', '통계', '기타', '내 요약', '채팅', '옵션'],
    pl: ['Wszystko', 'Biblioteka', 'HUD i celownik', 'Twój PC', 'Statystyki', 'Inne', 'Moje podsumowanie', 'Czat', 'Opcje'],
    'pt-BR': ['Todos', 'Biblioteca', 'HUD e mira', 'Seu PC', 'Estatísticas', 'Outros', 'Meu resumo', 'Chat', 'Opções'],
    ru: ['Все', 'Библиотека', 'HUD и прицел', 'Ваш ПК', 'Статистика', 'Другое', 'Моя сводка', 'Чат', 'Настройки'],
    th: ['ทั้งหมด', 'คลังเกม', 'HUD และ crosshair', 'พีซีของคุณ', 'สถิติ', 'อื่นๆ', 'สรุปของฉัน', 'แชต', 'ตัวเลือก'],
    tr: ['Tümü', 'Kütüphane', 'HUD ve nişangâh', 'Bilgisayarın', 'İstatistikler', 'Diğer', 'Özetim', 'Sohbet', 'Seçenekler'],
    uk: ['Усі', 'Бібліотека', 'HUD і приціл', 'Ваш ПК', 'Статистика', 'Інше', 'Мій підсумок', 'Чат', 'Параметри'],
    vi: ['Tất cả', 'Thư viện', 'HUD và tâm ngắm', 'Máy của bạn', 'Thống kê', 'Khác', 'Tổng kết của tôi', 'Trò chuyện', 'Tùy chọn'],
    'zh-CN': ['全部', '游戏库', 'HUD 和准星', '你的电脑', '统计', '其他', '我的概览', '聊天', '选项'],
  }
  var lang = document.documentElement.lang || 'es'
  var N = NOMBRES[lang] || NOMBRES.en
  var DIA = { es: 'es-ES', en: 'en-GB', ar: 'ar-u-nu-latn', th: 'th-TH-u-ca-gregory' }[lang] || lang
  // [clave, nombre, color, cómo se reconoce]. Las notas se escriben en español: «Apartado: lo que cambia».
  var hub = function (nombre, color) { return [nombre.toLowerCase(), nombre, color, new RegExp(nombre, 'i')] }
  var SECCIONES = [
    ['todo', N[0], '#1de9d0', null],
    ['biblioteca', N[1], '#ff9000', /biblioteca|caja de la suerte|car[aá]tula|portada|ficha|ajustes gr[aá]ficos|ubisoft|xbox|game pass|steam|epic|\bgog\b|itch\.io|rockstar|battle\.net|\bea app|b[uú]squeda|colecci[oó]n|horas jugadas|opciones de(l juego| lanzamiento)/i],
    ['savehub', 'SaveHub', '#ff4d5e', /savehub|partidas?\b|\bcopias?\b|\bnube\b/i],
    hub('LootHub', '#1de9d0'), hub('ShopHub', '#c6ff3d'), ['socialhub', 'SocialHub', '#5b8cff', /socialhub|^directos$/i], hub('FixHub', '#ffe14d'),
    ['playhub', 'Play Hub', '#ff9000', /play hub|\bmandos?\b/i],
    ['hud', N[2], '#ff3b3b', /\bhud\b|mirilla/i],
    hub('AimHub', '#b06bff'), hub('ReplayHub', '#ff6a3d'),
    ['bench', 'BenchHub', '#2ee6a0', /benchhub|benchlab|hall of fame/i],
    hub('EmuHub', '#ff3d9a'), hub('TVHub', '#3ddcff'), hub('RemoteHub', '#7c6bff'), hub('DiskHub', '#ffb547'), hub('ProtonHub', '#ff5fc8'),
    ['pc', N[3], '#3d9bff', /tu pc|\bfps\b|sensor|gr[aá]fica\b|procesador|\bram\b|whea|overclock|bater[ií]a|\bdiscos?\b|nvidia|\bamd\b|temperatura|monitor/i],
    ['estadisticas', N[4], '#3d9bff', /estad[ií]stica/i],
    ['resumen', N[6], '#ff5fb8', /mi resumen|tu a[nñ]o/i],
    ['potato', 'POTATO MODE', '#ffd23f', /potato|poca memoria|rendimiento/i],
    ['chat', N[7], '#ff5fb8', /\bchat\b|discord/i],
    ['opciones', N[8], '#b06bff', /^opciones$|idiomas?\b|actualizar|privacidad|^datos$|ayuda a mejorar|^avisos$|^ventana$|men[uú]|barra lateral|arranque|bandeja|interfaz|bienvenida|instala|\bplanes\b|^pro$/i],
    ['otros', N[5], '#1de9d0', null]
  ]
  var texto = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML }
  var lineas = function (s) { return (s || '').trim().split(/\r?\n/).filter(function (l) { return l.trim() }) }

  // Los apartados de una línea en español. Manda el que lleva delante; si no lleva, se adivina por sus palabras (puede caer
  // en varios). Lo que sugieren los usuarios va en «Otras cosas», con su título.
  function apartadosDe(l) {
    l = l.replace(/^\s*[-*•]\s*/, '').trim()
    var m = /^([^:]{2,45}):\s*(.+)$/.exec(l)
    var donde = m ? m[1] : l
    if (m && (NOVEDADES.sugerencia(donde) || NOVEDADES.deQuien(donde))) return ['otros']
    var en = function (s) { return SECCIONES.filter(function (x) { return x[3] && x[3].test(s) }).map(function (x) { return x[0] }) }
    var de = en(donde)
    // «LootHub y ShopHub: …» va en los dos; de cada nombre, el primero que encaja (revisión 5, V11-8).
    if (m) de = donde.split(/,| y | e |·|\/|\+/).map(function (s) { return en(s.trim())[0] }).filter(function (s, i, a) { return s && a.indexOf(s) === i })
    return de.length ? de : ['otros']
  }

  // Pinta en `caja` esas versiones ({ nombre, nota, published_at, body, body_idiomas }), la más nueva primero.
  // `o`: { color, borde, ultima (el letrero de la primera) }. Si se vuelve a pintar, sigue puesto el apartado elegido.
  NOVEDADES.versiones = function (caja, versiones, o) {
    var datos = versiones.map(function (v) {
      var tr = v.body_idiomas && v.body_idiomas[lang]
      var es = lineas(v.body), suyas = lineas(tr || v.body)
      return { v: v, tr: tr, es: es, suyas: suyas.length === es.length ? suyas : es, de: es.map(apartadosDe) }
    })
    var cuantas = function (sel) {
      return datos.reduce(function (n, d) { return n + d.de.filter(function (x) { return sel === 'todo' || x.indexOf(sel) >= 0 }).length }, 0)
    }
    var hay = SECCIONES.filter(function (s) { return cuantas(s[0]) })
    caja.innerHTML = '<div class="hall-pestanas" style="gap: 6px">' + hay.map(function (s) {
      return '<button type="button" data-s="' + s[0] + '" style="--c: ' + s[2] + '; font-size: 13px; padding: 6px 12px">' + texto(s[1]) + ' · ' + cuantas(s[0]) + '</button>'
    }).join('') + '</div><div></div>'
    var botones = caja.firstChild, lista = caja.lastChild
    function ver(sel) {
      caja.dataset.apartado = sel
      lista.innerHTML = datos.map(function (d, i) {
        var solo = function (ls) { return ls.filter(function (l, k) { return d.de[k].indexOf(sel) >= 0 }).join('\n') }
        var html = sel === 'todo' ? NOVEDADES.html(d.v.body, d.tr || d.v.body) : solo(d.es) && NOVEDADES.html(solo(d.es), solo(d.suyas))
        if (!html) return ''
        var fecha = new Date(d.v.published_at).toLocaleDateString(DIA, { day: 'numeric', month: 'long', year: 'numeric' })
        return '<div class="cristal version-publicada"' + (i ? '' : ' style="box-shadow: inset 0 0 0 1px ' + o.borde + '"') + '>' +
          '<h3>' + texto(d.v.nombre) + (i ? '' : ' <span class="chip" style="--c: ' + o.color + '">' + texto(o.ultima) + '</span>') + ' <span class="fecha">' + texto(fecha) + '</span></h3>' +
          (d.v.nota ? '<p class="nota" style="margin: 0 0 8px">' + texto(d.v.nota) + '</p>' : '') +
          '<div' + (d.tr ? '' : ' dir="ltr"') + '>' + html + '</div></div>'
      }).join('')
      botones.querySelectorAll('[data-s]').forEach(function (b) { b.classList.toggle('activa', b.dataset.s === sel) })
    }
    botones.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) ver(b.dataset.s) })
    ver(hay.some(function (s) { return s[0] === caja.dataset.apartado }) ? caja.dataset.apartado : 'todo')
  }
})()
