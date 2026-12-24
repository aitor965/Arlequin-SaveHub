// Novedades: dos botones, Windows (marcado) y Linux, cada uno con estables y betas (pedido por el dueño el 03-12-2026).
// Lo de Linux sale de descargas/versiones-linux.json (lo pone publicar_linux_web.py de GameHub); las notas, en español,
// como las de Windows. Los títulos de las columnas se copian de los de la página (ya traducidos).
(function () {
  var TEXTOS = {
    es: ['GameHub para Linux tiene sus propias versiones.', 'Basada en la {v} de Windows', 'LA ÚLTIMA', 'Aún no hay ninguna.', 'No se han podido cargar las versiones.'],
    en: ['GameHub for Linux has its own versions.', 'Based on Windows {v}', 'LATEST', 'None yet.', "The versions couldn't be loaded."],
    'zh-CN': ['Linux 版 GameHub 有自己的版本号。', '基于 Windows 版 {v}', '最新', '暂时还没有。', '无法加载版本列表。'],
    ru: ['У GameHub для Linux свои версии.', 'Основана на версии {v} для Windows', 'ПОСЛЕДНЯЯ', 'Пока нет.', 'Не удалось загрузить версии.'],
    'pt-BR': ['O GameHub para Linux tem suas próprias versões.', 'Baseada na {v} do Windows', 'A MAIS NOVA', 'Ainda não há nenhuma.', 'Não foi possível carregar as versões.'],
    de: ['GameHub für Linux hat eigene Versionen.', 'Basiert auf Windows-Version {v}', 'NEUESTE', 'Noch keine.', 'Die Versionen konnten nicht geladen werden.'],
    fr: ['GameHub pour Linux a ses propres versions.', 'Basée sur la {v} de Windows', 'LA DERNIÈRE', 'Aucune pour l’instant.', 'Impossible de charger les versions.'],
    it: ['GameHub per Linux ha le sue versioni.', 'Basata sulla {v} per Windows', 'LA PIÙ RECENTE', 'Ancora nessuna.', 'Impossibile caricare le versioni.'],
    ja: ['Linux版GameHubには独自のバージョンがあります。', 'Windows版 {v} がベース', '最新', 'まだありません。', 'バージョンを読み込めませんでした。'],
    pl: ['GameHub na Linuksa ma własne wersje.', 'Oparta na wersji {v} dla Windows', 'NAJNOWSZA', 'Jeszcze żadnej.', 'Nie udało się wczytać wersji.'],
    ar: ['لإصدار Linux من GameHub أرقام إصدارات خاصة به.', 'مبني على إصدار Windows {v}', 'الأحدث', 'لا يوجد بعد.', 'تعذّر تحميل الإصدارات.'],
    ca: ['El GameHub per a Linux té les seves pròpies versions.', 'Basada en la {v} de Windows', 'L’ÚLTIMA', 'Encara no n’hi ha cap.', 'No s’han pogut carregar les versions.'],
    tr: ['Linux için GameHub’ın kendi sürümleri var.', 'Windows {v} sürümüne dayanır', 'EN YENİ', 'Henüz yok.', 'Sürümler yüklenemedi.'],
    ko: ['Linux용 GameHub는 자체 버전 번호를 사용합니다.', 'Windows {v} 버전 기반', '최신', '아직 없습니다.', '버전을 불러올 수 없습니다.'],
    uk: ['GameHub для Linux має власні версії.', 'На основі версії {v} для Windows', 'ОСТАННЯ', 'Поки немає.', 'Не вдалося завантажити версії.'],
    hi: ['Linux के लिए GameHub के अपने वर्शन हैं।', 'Windows {v} पर आधारित', 'नवीनतम', 'अभी कोई नहीं है।', 'वर्शन लोड नहीं हो सके।'],
    th: ['GameHub สำหรับ Linux มีเลขเวอร์ชันของตัวเอง', 'อิงจากเวอร์ชัน {v} ของ Windows', 'ล่าสุด', 'ยังไม่มี', 'โหลดเวอร์ชันไม่ได้'],
    id: ['GameHub untuk Linux punya versinya sendiri.', 'Berdasarkan versi {v} untuk Windows', 'TERBARU', 'Belum ada.', 'Versi tidak dapat dimuat.'],
    vi: ['GameHub cho Linux có các phiên bản riêng.', 'Dựa trên phiên bản {v} cho Windows', 'MỚI NHẤT', 'Chưa có.', 'Không tải được các phiên bản.'],
  }
  var windows = document.getElementById('versiones')
  if (!windows) return
  var lang = document.documentElement.lang || 'es'
  var T = TEXTOS[lang] || TEXTOS.en
  var titulos = windows.querySelectorAll('.titulo-version')
  var texto = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML }

  var botones = document.createElement('div')
  botones.className = 'hall-pestanas'
  botones.style.cssText = 'justify-content: center; gap: 10px; padding-top: 28px'
  botones.innerHTML = '<button type="button" data-so="windows" class="activa" style="--c: var(--azul)">💻 Windows</button>' +
    '<button type="button" data-so="linux" style="--c: var(--amarillo)">🐧 Linux</button>'
  var linux = document.createElement('section')
  linux.id = 'versiones-linux'
  linux.hidden = true
  linux.style.paddingTop = '28px'
  var columna = function (i, color, caja) {
    return '<div><h2 class="titulo-version" style="margin: 0 0 14px; font-size: 22px; color: var(--' + color + ')">' + texto(titulos[i] ? titulos[i].textContent : '') + '</h2><div data-caja="' + caja + '"></div></div>'
  }
  linux.innerHTML = '<p class="nota" style="margin-top: 0">' + texto(T[0]) + '</p>' +
    '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 28px; align-items: start">' +
    columna(0, 'turquesa', 'estables') + columna(1, 'naranja', 'betas') + '</div>'
  windows.parentNode.insertBefore(botones, windows)
  windows.parentNode.insertBefore(linux, windows.nextSibling)
  windows.style.paddingTop = '28px'

  botones.addEventListener('click', function (e) {
    var b = e.target.closest('[data-so]')
    if (!b) return
    var esLinux = b.dataset.so === 'linux'
    botones.querySelectorAll('[data-so]').forEach(function (x) { x.classList.toggle('activa', x === b) })
    linux.hidden = !esLinux
    windows.hidden = esLinux
    // «Qué cambia de la … a la …» es de Windows.
    document.querySelectorAll('section[id^="estable-"]').forEach(function (s) { s.hidden = esLinux })
  })

  var pintar = function (caja, lista) {
    caja.innerHTML = lista.length ? lista.map(function (v, i) {
      var fecha = new Date(v.published_at).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric' })
      return '<div class="cristal version-publicada"' + (i === 0 ? ' style="box-shadow: inset 0 0 0 1px #ffd23f66"' : '') + '>' +
        '<h3>' + texto(v.visible) + (i === 0 ? ' <span class="chip" style="--c: var(--amarillo)">' + texto(T[2]) + '</span>' : '') + ' <span class="fecha">' + texto(fecha) + '</span></h3>' +
        (v.base_windows ? '<p class="nota" style="margin: 0 0 8px">' + texto(T[1].replace('{v}', v.base_windows)) + '</p>' : '') +
        '<div' + (v.body_idiomas && v.body_idiomas[lang] ? '' : ' dir="ltr"') + '>' + NOVEDADES.html(v.body, v.body_idiomas && v.body_idiomas[lang]) + '</div></div>'
    }).join('') : '<p class="nota">' + texto(T[3]) + '</p>'
  }
  var estables = linux.querySelector('[data-caja="estables"]'), betas = linux.querySelector('[data-caja="betas"]')
  fetch('/descargas/versiones-linux.json')
    .then(function (r) { return r.ok ? r.json() : Promise.reject() })
    .then(function (lista) {
      lista.sort(function (x, y) { return new Date(y.published_at) - new Date(x.published_at) })
      var esBeta = function (v) { return /beta|preview/i.test(v.visible) }
      pintar(estables, lista.filter(function (v) { return !esBeta(v) }))
      pintar(betas, lista.filter(esBeta))
    })
    .catch(function () { estables.innerHTML = betas.innerHTML = '<p class="nota">' + texto(T[4]) + '</p>' })
})()
