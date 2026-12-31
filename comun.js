// Cabecera y pie de todas las páginas de arlequinsavehub.com, escritos una sola vez aquí.
// Cada página pone <header data-cabecera></header> (y justo después este script) y
// <footer data-pie></footer>; en <body data-pagina="…"> dice cuál es, para iluminar su botón.
// Idiomas: las páginas en español en la raíz y las mismas traducidas en una carpeta por idioma (/en/, /zh-cn/…),
// con <html lang="…">. Idioma nuevo: su carpeta, una fila en IDIOMAS y sus textos en TEXTOS.
(function () {
  var DISCORD = 'https://discord.gg/nvu32qXGgg'
  var DESCARGA = 'https://arlequinsavehub.com/descargas/Arlequin-GameHub-Setup.exe'
  // La versión de la Microsoft Store y el día que salió esa versión (no el día que llegó a la Store): cambiarla con cada
  // estable que se suba a la Store.
  var TIENDA_MS = ['26.12.17', '2026-12-25']
  // La última versión de descarga directa (versión, día, bytes del instalador de descargas/): cambiarla al publicar.
  var DIRECTA = ['26.12.17.beta11', '2026-12-31', 24543690]
  // La versión de Linux del botón «Linux (beta)» (versión, día, bytes de la AppImage, que está en una release de GitHub):
  // la cambia publicar_linux_web.py de GameHub. null = aún no hay AppImage: el botón no sale.
  var LINUX = ['26.12.0.beta32', '2026-12-30', 205781496]
  var APPIMAGE = 'https://arlequinsavehub.com/descargas/Arlequin-GameHub-Linux.AppImage'
  // ¿Entra desde Linux de escritorio o Steam Deck? (Android y ChromeOS también dicen «Linux»).
  var ES_LINUX = /Linux|X11/.test(navigator.userAgent) && !/Android|CrOS/.test(navigator.userAgent)
  // [código, carpeta, abreviatura, nombre en su idioma, color del botón]
  var IDIOMAS = [
    ['es', '', 'ES', 'Español', 'linear-gradient(135deg, #ff3b3b, #ffd23f 140%)'],
    ['en', 'en/', 'EN', 'English', 'linear-gradient(135deg, #3d9bff, #1de9d0 140%)'],
    ['zh-CN', 'zh-cn/', '中文', '简体中文', 'linear-gradient(135deg, #ff3b3b, #ff9000 140%)'],
    ['ru', 'ru/', 'RU', 'Русский', 'linear-gradient(135deg, #3d9bff, #ff4d5e 140%)'],
    ['pt-BR', 'pt-br/', 'PT', 'Português (Brasil)', 'linear-gradient(135deg, #2ee6a0, #ffd23f 140%)'],
    ['de', 'de/', 'DE', 'Deutsch', 'linear-gradient(135deg, #ffd23f, #ff3b3b 140%)'],
    ['fr', 'fr/', 'FR', 'Français', 'linear-gradient(135deg, #3d9bff, #ff5fb8 140%)'],
    ['it', 'it/', 'IT', 'Italiano', 'linear-gradient(135deg, #2ee6a0, #ff3b3b 140%)'],
    ['ja', 'ja/', '日本語', '日本語', 'linear-gradient(135deg, #ff3b3b, #ff5fb8 140%)'],
    ['pl', 'pl/', 'PL', 'Polski', 'linear-gradient(135deg, #ff4d5e, #ffd23f 140%)'],
    ['ar', 'ar/', 'AR', 'العربية', 'linear-gradient(135deg, #2ee6a0, #3d9bff 140%)'],
    ['ca', 'ca/', 'CA', 'Català', 'linear-gradient(135deg, #ffd23f, #ff3b3b 140%)'],
    ['tr', 'tr/', 'TR', 'Türkçe', 'linear-gradient(135deg, #ff3b3b, #ff9000 140%)'],
    ['ko', 'ko/', '한국어', '한국어', 'linear-gradient(135deg, #3d9bff, #b06bff 140%)'],
    ['uk', 'uk/', 'UK', 'Українська', 'linear-gradient(135deg, #3d9bff, #ffd23f 140%)'],
    ['hi', 'hi/', 'हि', 'हिन्दी', 'linear-gradient(135deg, #ff9000, #2ee6a0 140%)'],
    ['th', 'th/', 'ไท', 'ไทย', 'linear-gradient(135deg, #ff4d5e, #3d9bff 140%)'],
    ['id', 'id/', 'ID', 'Indonesia', 'linear-gradient(135deg, #ff3b3b, #f4f5f8 140%)'],
    ['vi', 'vi/', 'VI', 'Tiếng Việt', 'linear-gradient(135deg, #ff3b3b, #ffd23f 140%)'],
  ]
  // Bandera de cada idioma, dibujada aquí (en Windows los emojis de banderas salen como letras).
  var BANDERAS = {
    'es': "<rect width='30' height='20' fill='#c60b1e'/><rect y='5' width='30' height='10' fill='#ffc400'/>",
    'en': "<rect width='30' height='20' fill='#012169'/><path d='M0,0 30,20M30,0 0,20' stroke='#fff' stroke-width='4'/><path d='M0,0 30,20M30,0 0,20' stroke='#c8102e' stroke-width='1.5'/><path d='M15,0V20M0,10H30' stroke='#fff' stroke-width='6'/><path d='M15,0V20M0,10H30' stroke='#c8102e' stroke-width='3.4'/>",
    'zh-CN': "<rect width='30' height='20' fill='#ee1c25'/><polygon points='5.0,2.0 5.7,4.1 7.9,4.1 6.1,5.4 6.8,7.4 5.0,6.1 3.2,7.4 3.9,5.4 2.1,4.1 4.3,4.1' fill='#ffff00'/><polygon points='9.1,2.5 9.6,2.0 9.2,1.3 9.9,1.6 10.4,1.1 10.3,1.8 11.0,2.1 10.3,2.3 10.2,3.0 9.9,2.4' fill='#ffff00'/><polygon points='11.0,4.1 11.7,3.8 11.6,3.1 12.1,3.6 12.7,3.3 12.4,3.9 12.9,4.5 12.2,4.3 11.8,5.0 11.7,4.3' fill='#ffff00'/><polygon points='11.0,6.7 11.8,6.7 12.0,6.0 12.2,6.7 12.9,6.7 12.4,7.1 12.6,7.8 12.0,7.4 11.4,7.8 11.6,7.1' fill='#ffff00'/><polygon points='9.2,8.4 9.9,8.6 10.4,8.1 10.3,8.8 11.0,9.0 10.3,9.2 10.3,10.0 9.9,9.4 9.2,9.5 9.6,9.0' fill='#ffff00'/>",
    'ru': "<rect y='0' width='30' height='6.7' fill='#fff'/><rect y='6.7' width='30' height='6.7' fill='#0039a6'/><rect y='13.3' width='30' height='6.7' fill='#d52b1e'/>",
    'pt-BR': "<rect width='30' height='20' fill='#009c3b'/><polygon points='15,2.5 27.5,10 15,17.5 2.5,10' fill='#ffdf00'/><circle cx='15' cy='10' r='4.3' fill='#002776'/>",
    'de': "<rect y='0' width='30' height='6.7' fill='#000'/><rect y='6.7' width='30' height='6.7' fill='#dd0000'/><rect y='13.3' width='30' height='6.7' fill='#ffce00'/>",
    'fr': "<rect x='0' width='10' height='20' fill='#0055a4'/><rect x='10' width='10' height='20' fill='#fff'/><rect x='20' width='10' height='20' fill='#ef4135'/>",
    'it': "<rect x='0' width='10' height='20' fill='#009246'/><rect x='10' width='10' height='20' fill='#fff'/><rect x='20' width='10' height='20' fill='#ce2b37'/>",
    'ja': "<rect width='30' height='20' fill='#fff'/><circle cx='15' cy='10' r='6' fill='#bc002d'/>",
    'pl': "<rect width='30' height='10' fill='#fff'/><rect y='10' width='30' height='10' fill='#dc143c'/>",
    'ar': "<rect width='30' height='20' fill='#00843d'/><path d='M17,4.5A6,6 0 1 0 17,15.5A4.7,4.7 0 1 1 17,4.5Z' fill='#fff'/>",
    'ca': "<rect width='30' height='20' fill='#fcdd09'/><path d='M0,2.2H30M0,6.7H30M0,11.1H30M0,15.6H30' stroke='#da121a' stroke-width='2.2'/>",
    'tr': "<rect width='30' height='20' fill='#e30a17'/><path d='M13.5,4.4A5.6,5.6 0 1 0 13.5,15.6A4.5,4.5 0 1 1 13.5,4.4Z' fill='#fff'/><polygon points='18.6,7.6 19.5,9.5 21.6,9.7 20.1,11.1 20.5,13.1 18.6,12.1 16.8,13.1 17.1,11.1 15.6,9.7 17.8,9.5' fill='#fff'/>",
    'ko': "<rect width='30' height='20' fill='#fff'/><path d='M10.5,10A4.5,4.5 0 0 1 19.5,10Z' fill='#cd2e3a'/><path d='M10.5,10A4.5,4.5 0 0 0 19.5,10Z' fill='#0047a0'/><g stroke='#000' stroke-width='1' fill='none'><path d='M3.5,3.2L6.5,2M4.2,5L7.2,3.8M5,6.7L8,5.5'/><path d='M22.8,14.5L25.8,13.3M23.6,16.3L26.6,15.1M21.9,12.8L24.9,11.6'/><path d='M22.5,3.5L25.5,4.7M21.8,5.3L24.8,6.5M21,7L24,8.2'/><path d='M4.5,13.3L7.5,14.5M3.7,15.1L6.7,16.3M5.3,11.6L8.3,12.8'/></g>",
    'uk': "<rect width='30' height='10' fill='#0057b7'/><rect y='10' width='30' height='10' fill='#ffd700'/>",
    'hi': "<rect width='30' height='6.7' fill='#ff9933'/><rect y='6.7' width='30' height='6.7' fill='#fff'/><rect y='13.3' width='30' height='6.7' fill='#138808'/><circle cx='15' cy='10' r='3' fill='none' stroke='#000080' stroke-width='.6'/><path d='M15,7V13M12,10H18M12.9,7.9 17.1,12.1M17.1,7.9 12.9,12.1M13.85,7.2 16.15,12.8M16.15,7.2 13.85,12.8M12.2,8.85 17.8,11.15M17.8,8.85 12.2,11.15' stroke='#000080' stroke-width='.25'/>",
    'th': "<rect width='30' height='20' fill='#a51931'/><rect y='3.33' width='30' height='13.34' fill='#f4f5f8'/><rect y='6.67' width='30' height='6.66' fill='#2d2a4a'/>",
    'id': "<rect width='30' height='20' fill='#f4f5f8'/><rect width='30' height='10' fill='#e70011'/>",
    'vi': "<rect width='30' height='20' fill='#da251d'/><polygon points='15,4 16.35,8.15 20.71,8.15 17.18,10.71 18.53,14.85 15,12.29 11.47,14.85 12.82,10.71 9.29,8.15 13.65,8.15' fill='#ffff00'/>",
  }
  function bandera(codigo) {
    return '<svg class="bandera" viewBox="0 0 30 20" aria-hidden="true">' + BANDERAS[codigo] + '</svg>'
  }
  var TEXTOS = {
    es: { linux: '🐧 Descargar para Linux (beta)', soloDirecta: "Solo en la descarga directa", general: 'General', hubs: 'Hubs', estadisticas: 'Estadísticas', inicio: 'Inicio', funciones: 'Funciones', hud: 'HUD y mirilla', comunidad: 'Comunidad', pro: 'Free y Pro', novedades: 'Novedades',
      soporte: 'Soporte', descargar: '⬇ Descargar', menu: 'Menú', paginas: 'Páginas', logoInicio: 'Arlequin GameHub: inicio',
      privacidad: 'Política de privacidad', condiciones: 'Condiciones del servicio', historia: 'La historia de Arlequin', contacto: 'Contacto', idioma: 'Idioma', version: 'Versión' },
    en: { linux: '🐧 Download for Linux (beta)', soloDirecta: "Direct download only", general: 'General', hubs: 'Hubs', estadisticas: 'Statistics', inicio: 'Home', funciones: 'Features', hud: 'HUD & crosshair', comunidad: 'Community', pro: 'Free & Pro', novedades: "What's new",
      soporte: 'Support', descargar: '⬇ Download', menu: 'Menu', paginas: 'Pages', logoInicio: 'Arlequin GameHub: home',
      privacidad: 'Privacy policy', condiciones: 'Terms of service', historia: 'The story of Arlequin', contacto: 'Contact', idioma: 'Language', version: 'Version' },
    'zh-CN': { linux: '🐧 下载 Linux 版（Beta）', soloDirecta: "仅限直接下载版", general: '通用', hubs: 'Hubs', estadisticas: '统计', inicio: '首页', funciones: '功能', hud: 'HUD 和准星', comunidad: '社区', pro: 'Free 和 Pro', novedades: '更新内容',
      soporte: '支持', descargar: '⬇ 下载', menu: '菜单', paginas: '页面', logoInicio: 'Arlequin GameHub：首页',
      privacidad: '隐私政策', condiciones: '服务条款', historia: 'Arlequin 的故事', contacto: '联系', idioma: '语言', version: '版本' },
    ru: { linux: '🐧 Скачать для Linux (beta)', soloDirecta: "Только при прямой загрузке", general: 'Общее', hubs: 'Hubs', estadisticas: 'Статистика', inicio: 'Главная', funciones: 'Функции', hud: 'HUD и прицел', comunidad: 'Сообщество', pro: 'Free и Pro', novedades: 'Новости',
      soporte: 'Поддержка', descargar: '⬇ Скачать', menu: 'Меню', paginas: 'Страницы', logoInicio: 'Arlequin GameHub: главная',
      privacidad: 'Политика конфиденциальности', condiciones: 'Условия использования', historia: 'История Arlequin', contacto: 'Контакты', idioma: 'Язык', version: 'Версия' },
    'pt-BR': { linux: '🐧 Baixar para Linux (beta)', soloDirecta: "Só no download direto", general: 'Geral', hubs: 'Hubs', estadisticas: 'Estatísticas', inicio: 'Início', funciones: 'Recursos', hud: 'HUD e mira', comunidad: 'Comunidade', pro: 'Free e Pro', novedades: 'Novidades',
      soporte: 'Suporte', descargar: '⬇ Baixar', menu: 'Menu', paginas: 'Páginas', logoInicio: 'Arlequin GameHub: início',
      privacidad: 'Política de privacidade', condiciones: 'Termos de serviço', historia: 'A história do Arlequin', contacto: 'Contato', idioma: 'Idioma', version: 'Versão' },
    de: { linux: '🐧 Für Linux herunterladen (Beta)', soloDirecta: "Nur im Direktdownload", general: 'Allgemein', hubs: 'Hubs', estadisticas: 'Statistiken', inicio: 'Start', funciones: 'Funktionen', hud: 'HUD und Fadenkreuz', comunidad: 'Community', pro: 'Free und Pro', novedades: 'Neuigkeiten',
      soporte: 'Support', descargar: '⬇ Herunterladen', menu: 'Menü', paginas: 'Seiten', logoInicio: 'Arlequin GameHub: Start',
      privacidad: 'Datenschutzerklärung', condiciones: 'Nutzungsbedingungen', historia: 'Die Geschichte von Arlequin', contacto: 'Kontakt', idioma: 'Sprache', version: 'Version' },
    fr: { linux: '🐧 Télécharger pour Linux (bêta)', soloDirecta: "Téléchargement direct uniquement", general: 'Général', hubs: 'Hubs', estadisticas: 'Statistiques', inicio: 'Accueil', funciones: 'Fonctionnalités', hud: 'HUD et réticule', comunidad: 'Communauté', pro: 'Free et Pro', novedades: 'Nouveautés',
      soporte: 'Assistance', descargar: '⬇ Télécharger', menu: 'Menu', paginas: 'Pages', logoInicio: 'Arlequin GameHub : accueil',
      privacidad: 'Politique de confidentialité', condiciones: 'Conditions d’utilisation', historia: 'L’histoire d’Arlequin', contacto: 'Contact', idioma: 'Langue', version: 'Version' },
    it: { linux: '🐧 Scarica per Linux (beta)', soloDirecta: "Solo con il download diretto", general: 'Generale', hubs: 'Hubs', estadisticas: 'Statistiche', inicio: 'Home', funciones: 'Funzioni', hud: 'HUD e mirino', comunidad: 'Community', pro: 'Free e Pro', novedades: 'Novità',
      soporte: 'Supporto', descargar: '⬇ Scarica', menu: 'Menu', paginas: 'Pagine', logoInicio: 'Arlequin GameHub: home',
      privacidad: 'Informativa sulla privacy', condiciones: 'Termini di servizio', historia: 'La storia di Arlequin', contacto: 'Contatti', idioma: 'Lingua', version: 'Versione' },
    ja: { linux: '🐧 Linux版をダウンロード(ベータ)', soloDirecta: "直接ダウンロード版のみ", general: '一般', hubs: 'Hubs', estadisticas: '統計', inicio: 'ホーム', funciones: '機能', hud: 'HUDとクロスヘア', comunidad: 'コミュニティ', pro: 'Free と Pro', novedades: '新着情報',
      soporte: 'サポート', descargar: '⬇ ダウンロード', menu: 'メニュー', paginas: 'ページ', logoInicio: 'Arlequin GameHub：ホーム',
      privacidad: 'プライバシーポリシー', condiciones: '利用規約', historia: 'Arlequin の物語', contacto: 'お問い合わせ', idioma: '言語', version: 'バージョン' },
    pl: { linux: '🐧 Pobierz na Linuksa (beta)', soloDirecta: "Tylko w pobieraniu bezpośrednim", general: 'Ogólne', hubs: 'Hubs', estadisticas: 'Statystyki', inicio: 'Strona główna', funciones: 'Funkcje', hud: 'HUD i celownik', comunidad: 'Społeczność', pro: 'Free i Pro', novedades: 'Nowości',
      soporte: 'Pomoc', descargar: '⬇ Pobierz', menu: 'Menu', paginas: 'Strony', logoInicio: 'Arlequin GameHub: strona główna',
      privacidad: 'Polityka prywatności', condiciones: 'Warunki korzystania', historia: 'Historia Arlequina', contacto: 'Kontakt', idioma: 'Język', version: 'Wersja' },
    ar: { linux: '🐧 تنزيل لنظام Linux (تجريبي)', soloDirecta: "في التنزيل المباشر فقط", general: 'عام', hubs: 'Hubs', estadisticas: 'الإحصاءات', inicio: 'الرئيسية', funciones: 'الميزات', hud: 'HUD وعلامة التصويب', comunidad: 'المجتمع', pro: 'Free وPro', novedades: 'الجديد',
      soporte: 'الدعم', descargar: '⬇ تنزيل', menu: 'القائمة', paginas: 'الصفحات', logoInicio: 'Arlequin GameHub: الرئيسية',
      privacidad: 'سياسة الخصوصية', condiciones: 'شروط الخدمة', historia: 'قصة Arlequin', contacto: 'التواصل', idioma: 'اللغة', version: 'الإصدار' },
    ca: { linux: '🐧 Baixa per a Linux (beta)', soloDirecta: "Només a la baixada directa", general: 'General', hubs: 'Hubs', estadisticas: 'Estadístiques', inicio: 'Inici', funciones: 'Funcions', hud: 'HUD i mira', comunidad: 'Comunitat', pro: 'Free i Pro', novedades: 'Novetats',
      soporte: 'Suport', descargar: '⬇ Baixa', menu: 'Menú', paginas: 'Pàgines', logoInicio: 'Arlequin GameHub: inici',
      privacidad: 'Política de privadesa', condiciones: 'Condicions del servei', historia: 'La història d’Arlequin', contacto: 'Contacte', idioma: 'Idioma', version: 'Versió' },
    tr: { linux: '🐧 Linux için indir (beta)', soloDirecta: "Yalnızca doğrudan indirmede", general: 'Genel', hubs: 'Hubs', estadisticas: 'İstatistikler', inicio: 'Ana sayfa', funciones: 'Özellikler', hud: 'HUD ve nişangâh', comunidad: 'Topluluk', pro: 'Free ve Pro', novedades: 'Yenilikler',
      soporte: 'Destek', descargar: '⬇ İndir', menu: 'Menü', paginas: 'Sayfalar', logoInicio: 'Arlequin GameHub: ana sayfa',
      privacidad: 'Gizlilik politikası', condiciones: 'Hizmet şartları', historia: 'Arlequin’in hikâyesi', contacto: 'İletişim', idioma: 'Dil', version: 'Sürüm' },
    ko: { linux: '🐧 Linux용 다운로드(베타)', soloDirecta: "직접 다운로드 전용", general: '일반', hubs: 'Hubs', estadisticas: '통계', inicio: '홈', funciones: '기능', hud: 'HUD 및 조준선', comunidad: '커뮤니티', pro: 'Free 및 Pro', novedades: '새 소식',
      soporte: '지원', descargar: '⬇ 다운로드', menu: '메뉴', paginas: '페이지', logoInicio: 'Arlequin GameHub: 홈',
      privacidad: '개인정보 처리방침', condiciones: '서비스 약관', historia: 'Arlequin 이야기', contacto: '문의', idioma: '언어', version: '버전' },
    uk: { linux: '🐧 Завантажити для Linux (бета)', soloDirecta: "Лише в прямому завантаженні", general: 'Загальне', hubs: 'Hubs', estadisticas: 'Статистика', inicio: 'Головна', funciones: 'Функції', hud: 'HUD і приціл', comunidad: 'Спільнота', pro: 'Free і Pro', novedades: 'Новини',
      soporte: 'Підтримка', descargar: '⬇ Завантажити', menu: 'Меню', paginas: 'Сторінки', logoInicio: 'Arlequin GameHub: головна',
      privacidad: 'Політика конфіденційності', condiciones: 'Умови користування', historia: 'Історія Arlequin', contacto: 'Контакти', idioma: 'Мова', version: 'Версія' },
    hi: { linux: '🐧 Linux के लिए डाउनलोड करें (बीटा)', soloDirecta: "सिर्फ़ सीधे डाउनलोड में", general: 'सामान्य', hubs: 'Hubs', estadisticas: 'आँकड़े', inicio: 'होम', funciones: 'फ़ीचर', hud: 'HUD और क्रॉसहेयर', comunidad: 'कम्युनिटी', pro: 'Free और Pro', novedades: 'नया क्या है',
      soporte: 'सहायता', descargar: '⬇ डाउनलोड', menu: 'मेनू', paginas: 'पेज', logoInicio: 'Arlequin GameHub: होम',
      privacidad: 'गोपनीयता नीति', condiciones: 'सेवा की शर्तें', historia: 'Arlequin की कहानी', contacto: 'संपर्क', idioma: 'भाषा', version: 'वर्शन' },
    th: { linux: '🐧 ดาวน์โหลดสำหรับ Linux (เบต้า)', soloDirecta: 'เฉพาะดาวน์โหลดตรง', general: 'ทั่วไป', hubs: 'Hubs', estadisticas: 'สถิติ', inicio: 'หน้าแรก', funciones: 'ฟีเจอร์', hud: 'HUD และ crosshair', comunidad: 'ชุมชน', pro: 'Free และ Pro', novedades: 'มีอะไรใหม่',
      soporte: 'ช่วยเหลือ', descargar: '⬇ ดาวน์โหลด', menu: 'เมนู', paginas: 'หน้า', logoInicio: 'Arlequin GameHub: หน้าแรก',
      privacidad: 'นโยบายความเป็นส่วนตัว', condiciones: 'ข้อกำหนดการให้บริการ', historia: 'เรื่องราวของ Arlequin', contacto: 'ติดต่อ', idioma: 'ภาษา', version: 'เวอร์ชัน' },
    id: { linux: '🐧 Unduh untuk Linux (beta)', soloDirecta: 'Hanya unduhan langsung', general: 'Umum', hubs: 'Hubs', estadisticas: 'Statistik', inicio: 'Beranda', funciones: 'Fitur', hud: 'HUD dan crosshair', comunidad: 'Komunitas', pro: 'Free dan Pro', novedades: 'Yang baru',
      soporte: 'Dukungan', descargar: '⬇ Unduh', menu: 'Menu', paginas: 'Halaman', logoInicio: 'Arlequin GameHub: beranda',
      privacidad: 'Kebijakan privasi', condiciones: 'Ketentuan layanan', historia: 'Kisah Arlequin', contacto: 'Kontak', idioma: 'Bahasa', version: 'Versi' },
    vi: { linux: '🐧 Tải cho Linux (beta)', soloDirecta: 'Chỉ có ở bản tải trực tiếp', general: 'Chung', hubs: 'Hubs', estadisticas: 'Thống kê', inicio: 'Trang chủ', funciones: 'Tính năng', hud: 'HUD và tâm ngắm', comunidad: 'Cộng đồng', pro: 'Free và Pro', novedades: 'Có gì mới',
      soporte: 'Hỗ trợ', descargar: '⬇ Tải xuống', menu: 'Menu', paginas: 'Trang', logoInicio: 'Arlequin GameHub: trang chủ',
      privacidad: 'Chính sách quyền riêng tư', condiciones: 'Điều khoản dịch vụ', historia: 'Câu chuyện của Arlequin', contacto: 'Liên hệ', idioma: 'Ngôn ngữ', version: 'Phiên bản' },
  }
  // Menú «Funciones»: [página, icono, color, beta (true), «directa» (solo en la descarga directa) o etiqueta] y, por idioma, «todas» y el nombre de cada una (null = el de HUD).
  var FUNCIONES = [
    ["biblioteca.html", "🎮", "var(--naranja)", false],
    ["savehub.html", "💾", "var(--rojo)", false],
    ["loothub.html", "💎", "var(--verde)"],
    ["shophub.html", "🛒", "var(--amarillo)", false],
    ["socialhub.html", "📡", "var(--azul)", false],
    ["fixhub.html", "🛠️", "var(--amarillo)"],
    ["emuhub.html", "🕹️", "var(--rosa)", "directa"],
    ["replayhub.html", "🎬", "var(--rosa)"],
    ["benchhub.html", "🏁", "var(--naranja)", false],
    ["aimhub.html", "🎯", "var(--morado)"],
    ["diskhub.html", "💽", "var(--azul)"],
    ["protonhub.html", "⚛️", "var(--rosa)", "Linux"],
    ["play-hub.html", "📺", "var(--naranja)", false],
    ["tvhub.html", "📽️", "var(--turquesa)", false],
    ["remotehub.html", "📱", "var(--verde)", false],
    ["ficha-del-juego.html", "🚦", "var(--verde)", false],
    ["ajustes-graficos.html", "🎛️", "var(--turquesa)", false],
    ["fps.html", "📈", "var(--turquesa)", false],
    ["tu-pc.html", "🖥️", "var(--azul)", false],
    ["hud.html", "📟", "var(--rosa)", false],
    ["chat.html", "💬", "var(--rosa)", false],
    ["caja-de-la-suerte.html", "🎁", "var(--amarillo)", false],
    ["potato-mode.html", "🥔", "var(--amarillo)", false],
    ["a-tu-gusto.html", "🎨", "var(--morado)", false],
  ]
  var NOMBRES_FUNCIONES = {
    "es": ["Todas las funciones", "Biblioteca", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "La ficha de cada juego", "Ajustes gráficos", "Tus FPS", "Tu PC", null, "Chat", "Caja de la suerte", "POTATO MODE", "A tu gusto"],
    "en": ["All features", "Library", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Each game's page", "Graphics settings", "Your FPS", "Your PC", null, "Chat", "Lucky box", "POTATO MODE", "Your way"],
    "zh-CN": ["全部功能", "游戏库", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "游戏详情页", "画面设置", "你的 FPS", "你的电脑", null, "聊天", "幸运宝箱", "POTATO MODE", "随心定制"],
    "ru": ["Все функции", "Библиотека", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Страница каждой игры", "Настройки графики", "Ваш FPS", "Ваш ПК", null, "Чат", "Коробка удачи", "POTATO MODE", "Под себя"],
    "pt-BR": ["Todos os recursos", "Biblioteca", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "A página de cada jogo", "Configurações gráficas", "Seu FPS", "Seu PC", null, "Chat", "Caixa da sorte", "POTATO MODE", "Do seu jeito"],
    "de": ["Alle Funktionen", "Bibliothek", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Die Seite jedes Spiels", "Grafikeinstellungen", "Deine FPS", "Dein PC", null, "Chat", "Glückskiste", "POTATO MODE", "Nach deinem Geschmack"],
    "fr": ["Toutes les fonctionnalités", "Bibliothèque", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "La fiche de chaque jeu", "Réglages graphiques", "Tes FPS", "Ton PC", null, "Chat", "Boîte chanceuse", "POTATO MODE", "À ton goût"],
    "it": ["Tutte le funzioni", "Libreria", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "La scheda di ogni gioco", "Impostazioni grafiche", "I tuoi FPS", "Il tuo PC", null, "Chat", "Scatola della fortuna", "POTATO MODE", "A modo tuo"],
    "ja": ["すべての機能", "ライブラリ", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "各ゲームの詳細ページ", "グラフィック設定", "あなたのFPS", "あなたのPC", null, "チャット", "ラッキーボックス", "POTATO MODE", "自分好みに"],
    "pl": ["Wszystkie funkcje", "Biblioteka", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Strona każdej gry", "Ustawienia graficzne", "Twoje FPS", "Twój PC", null, "Czat", "Skrzynia szczęścia", "POTATO MODE", "Po swojemu"],
    "ar": ["كل الميزات", "المكتبة", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "صفحة كل لعبة", "إعدادات الرسوميات", "FPS لديك", "حاسوبك", null, "الدردشة", "صندوق الحظ", "POTATO MODE", "على ذوقك"],
    "ca": ["Totes les funcions", "Biblioteca", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "La fitxa de cada joc", "Configuració gràfica", "Els teus FPS", "El teu PC", null, "Xat", "Caixa de la sort", "POTATO MODE", "Al teu gust"],
    "tr": ["Tüm özellikler", "Kütüphane", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Her oyunun sayfası", "Grafik ayarları", "FPS değerlerin", "Bilgisayarın", null, "Sohbet", "Şans kutusu", "POTATO MODE", "Sana göre"],
    "ko": ["모든 기능", "라이브러리", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "게임별 상세 페이지", "그래픽 설정", "내 FPS", "내 PC", null, "채팅", "행운 상자", "POTATO MODE", "내 취향대로"],
    "uk": ["Усі функції", "Бібліотека", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Сторінка кожної гри", "Графічні налаштування", "Ваш FPS", "Ваш ПК", null, "Чат", "Скриня удачі", "POTATO MODE", "На ваш смак"],
    "hi": ["सभी फ़ीचर", "लाइब्रेरी", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "हर गेम का पेज", "ग्राफ़िक्स सेटिंग्स", "आपके FPS", "आपका PC", null, "चैट", "लकी बॉक्स", "POTATO MODE", "आपके अंदाज़ में"],
    "th": ["ฟีเจอร์ทั้งหมด", "คลังเกม", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "หน้าของแต่ละเกม", "การตั้งค่ากราฟิก", "FPS ของคุณ", "พีซีของคุณ", null, "แชท", "กล่องสุ่มโชค", "POTATO MODE", "ตามใจคุณ"],
    "id": ["Semua fitur", "Pustaka", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Halaman tiap game", "Pengaturan grafis", "FPS Anda", "PC Anda", null, "Chat", "Kotak hoki", "POTATO MODE", "Sesuai gaya Anda"],
    "vi": ["Tất cả tính năng", "Thư viện", "SaveHub", "LootHub", "ShopHub", "SocialHub", "FixHub", "EmuHub", "ReplayHub", "BenchHub", "AimHub", "DiskHub", "ProtonHub", "Play Hub", "TVHub", "RemoteHub", "Trang của từng game", "Thiết lập đồ họa", "FPS của bạn", "Máy của bạn", null, "Trò chuyện", "Hộp may mắn", "POTATO MODE", "Theo ý bạn"],
  }
  var lang = document.documentElement.lang
  var este = IDIOMAS.filter(function (i) { return i[0] === lang })[0] || IDIOMAS[0]
  var raiz = este[1] ? '../' : ''
  var archivo = location.pathname.split('/').pop() || 'index.html'
  // Cloudflare sirve las páginas sin «.html» (/en/savehub): se compara sin él para marcar la página actual.
  function esActual(enlace) { return enlace.replace(/\.html$/, '') === archivo.replace(/\.html$/, '') }
  function buscar(codigo) { return IDIOMAS.filter(function (i) { return i[0] === codigo })[0] }

  // Idioma: el elegido en el selector; si no se ha elegido, el del navegador (los de la web; si no, inglés),
  // como el programa. Solo se cambia solo desde las páginas en español (un enlace a /en/ se respeta) o si se
  // eligió otro. Los buscadores no se redirigen (cada página tiene sus enlaces hreflang).
  var elegido = null
  try { elegido = localStorage.getItem('idioma') } catch (e) { /* sin almacenamiento */ }
  var robot = /bot|crawl|spider|slurp|google|bing|yandex|duckduck|baidu|facebookexternalhit|preview/i.test(navigator.userAgent)
  if (!robot) {
    var navegador = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase()
    // Los de la web por su prefijo (pt = Brasil); si no, inglés.
    var prefijos = { es: 'es', zh: 'zh-CN', ru: 'ru', pt: 'pt-BR', de: 'de', fr: 'fr', it: 'it', ja: 'ja', pl: 'pl', ar: 'ar', ca: 'ca', tr: 'tr', ko: 'ko', uk: 'uk', hi: 'hi', th: 'th', id: 'id', vi: 'vi' }
    var porNavegador = prefijos[navegador.slice(0, 2)] || 'en'
    var quiere = buscar(elegido) || (este[0] === 'es' ? buscar(porNavegador) : este)
    if (quiere[0] !== este[0]) { location.replace(raiz + quiere[1] + archivo + location.search + location.hash); return }
  }

  var T = TEXTOS[este[0]]
  // [id, enlace, texto, color]: cada botón se ilumina con su color al estar en su página.
  var PAGINAS = [
    ['inicio', 'index.html', T.inicio, '#ff3b3b'],
    ['funciones', 'funciones.html', T.funciones, '#ff9000'],
    ['comunidad', 'comunidad.html', T.comunidad, '#b06bff'],
    ['halloffame', 'halloffame.html', 'Hall of Fame', '#ffd23f'],
    ['estadisticas', 'estadisticas.html', T.estadisticas, '#ff5fb8'],
    ['pro', 'pro.html', T.pro, '#2ee6a0'],
    ['novedades', 'novedades.html', T.novedades, '#1de9d0'],
    ['soporte', 'soporte.html', T.soporte, '#3d9bff'],
  ]
  var actual = document.body.getAttribute('data-pagina') || ''
  var logo = '<span class="a">Arlequin</span><span class="hub">GameHub</span>'

  // «Funciones» se abre en la lista de todas (iluminado también en sus páginas y en las de SaveHub y HUD).
  var nombresF = NOMBRES_FUNCIONES[este[0]]
  function desplegable(p) {
    var activo = actual === 'funciones' || actual === 'hud' || actual === 'savehub'
    return '<details class="desplegable"><summary style="--c:' + p[3] + '"' + (activo ? ' class="activo"' : '') + '>' + p[2] + '</summary><div>' +
      '<a class="todas" href="funciones.html"' + (esActual('funciones.html') ? ' aria-current="page"' : '') + '>' + nombresF[0] + '</a>' +
      grupo(false, T.general) + grupo(true, T.hubs) + '</div></details>'
  }
  // Dos grupos con su título: lo general y los «…Hub» (Play Hub va en lo general).
  function grupo(hubs, titulo) {
    return '<div class="grupo"><h3>' + titulo + '</h3>' +
      FUNCIONES.map(function (f, i) {
        if (/hub\.html$/.test(f[0]) && f[0] !== 'play-hub.html' ? !hubs : hubs) return ''
        return '<a href="' + f[0] + '" style="--c:' + f[2] + '"' + (esActual(f[0]) ? ' aria-current="page"' : '') + '><span>' + f[1] + '</span>' +
          (nombresF[i + 1] || T.hud) + (f[3] ? ' <small>' + (f[3] === true ? 'beta' : f[3] === 'directa' ? T.soloDirecta : f[3]) + '</small>' : '') + '</a>'
      }).join('') + '</div>'
  }
  var enlaces = PAGINAS.map(function (p) {
    if (p[0] === 'funciones') return desplegable(p)
    var activo = p[0] === actual
    return '<a href="' + p[1] + '" style="--c:' + p[3] + '"' + (activo ? ' class="activo" aria-current="page"' : '') + '>' + p[2] + '</a>'
  }).join('')
  // Selector de idioma: el de la página iluminado con su color y, al abrirlo, la misma página en los demás.
  var idioma = '<details class="idioma"><summary title="' + T.idioma + '" aria-label="' + T.idioma + '" style="--c:' + este[4] + '">' + bandera(este[0]) + este[2] + '</summary><div>' +
    IDIOMAS.map(function (i) {
      return '<a href="' + raiz + i[1] + archivo + '" data-idioma="' + i[0] + '" hreflang="' + i[0] + '" lang="' + i[0] + '"' +
        (i === este ? ' aria-current="true"' : '') + '>' + bandera(i[0]) + i[3] + '</a>'
    }).join('') + '</div></details>'

  // Con una ventanita abierta (Hall of Fame, Estadísticas), el tabulador da la vuelta dentro y no pasa a la página de detrás.
  window.tabDentro = function (e, capa) {
    if (e.key !== 'Tab' || !capa) return
    var l = [].filter.call(capa.querySelectorAll('a[href], button, input, select, [tabindex]'), function (x) { return !x.disabled && x.tabIndex >= 0 && x.getClientRects().length })
    if (!l.length) return
    var a = document.activeElement, i = l.indexOf(a)
    if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus() }
  }

  var cabecera = document.querySelector('[data-cabecera]')
  if (cabecera) {
    cabecera.outerHTML =
      '<header class="cabecera"><div class="contenedor">' +
        '<a href="index.html" class="logo" aria-label="' + T.logoInicio + '">' + logo + '</a>' +
        '<nav class="menu" aria-label="' + T.paginas + '">' + enlaces + '</nav>' +
        '<button class="abrir-menu" type="button" aria-label="' + T.menu + '" aria-expanded="false">☰</button>' +
        idioma +
        (ES_LINUX && LINUX
          ? '<a class="boton neon" href="' + APPIMAGE + '" title="Linux (AppImage)">' + T.descargar + ' 🐧</a>'
          : '<a class="boton neon" href="' + DESCARGA + '">' + T.descargar + '</a>') +
      '</div></header>'
    var cab = document.querySelector('.cabecera')
    var boton = cab.querySelector('.abrir-menu')
    boton.addEventListener('click', function () {
      var abierta = cab.classList.toggle('abierta')
      boton.setAttribute('aria-expanded', abierta ? 'true' : 'false')
      boton.textContent = abierta ? '✕' : '☰'
    })
    // Lo elegido en el selector se recuerda (y ya no se cambia solo por el idioma del navegador).
    var selector = cab.querySelector('.idioma')
    selector.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        try { localStorage.setItem('idioma', this.getAttribute('data-idioma')) } catch (e) { /* nada */ }
        this.href = this.getAttribute('href').split('#')[0] + location.hash
      })
    })
    document.addEventListener('click', function (e) { if (!selector.contains(e.target)) selector.open = false })
    var funciones = cab.querySelector('.desplegable')
    document.addEventListener('click', function (e) { if (!funciones.contains(e.target)) funciones.open = false })
    // Que el panel no se salga de la ventana: si se pasa por la derecha, se mueve a la izquierda.
    var panel = funciones.querySelector('div')
    function encajar() {
      panel.style.marginLeft = ''
      if (!funciones.open || getComputedStyle(panel).position !== 'absolute') return
      var caja = panel.getBoundingClientRect()
      var sobra = caja.right - (document.documentElement.clientWidth - 16)
      if (sobra > 0) panel.style.marginLeft = -sobra + 'px'
      else if (caja.left < 16) panel.style.marginLeft = (16 - caja.left) + 'px' // árabe (de derecha a izquierda): se pasa por la izquierda
    }
    funciones.addEventListener('toggle', encajar)
    window.addEventListener('resize', encajar)
    // En el móvil, «atrás» cierra el menú ☰ o un desplegable en vez de irse a la página anterior: al abrir uno se
    // apunta un paso en el historial y al cerrarlo se quita. Un enlace pulsado con el menú abierto quita ese paso antes.
    var irA = null
    function abiertoAlgo() { return cab.classList.contains('abierta') || funciones.open || selector.open }
    function cerrarTodo() {
      cab.classList.remove('abierta'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = '☰'
      funciones.open = false; selector.open = false
    }
    function sincronizarAtras() {
      setTimeout(function () {
        var marcado = history.state && history.state.menuWeb
        if (abiertoAlgo() && !marcado) history.pushState({ menuWeb: 1 }, '')
        else if (!abiertoAlgo() && marcado) history.back()
      }, 0)
    }
    boton.addEventListener('click', sincronizarAtras)
    funciones.addEventListener('toggle', sincronizarAtras)
    selector.addEventListener('toggle', sincronizarAtras)
    window.addEventListener('popstate', function () {
      if (irA) { var a = irA; irA = null; location.href = a; return }
      if (abiertoAlgo()) cerrarTodo()
    })
    window.addEventListener('pageshow', function () { irA = null; if (abiertoAlgo()) cerrarTodo() })
    // Con teclado: Esc cierra el menú ☰ (si dentro hay un desplegable abierto, primero ese).
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && cab.classList.contains('abierta') && !funciones.open && !selector.open) { boton.click(); boton.focus() }
    }, true)
    // Con teclado: Esc cierra el desplegable abierto (y vuelve a su botón) y salir de él con Tab también lo cierra.
    ;[funciones, selector].forEach(function (d) {
      d.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus() }
      })
      d.addEventListener('focusout', function (e) { if (d.open && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false })
    })
    cab.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]')
      if (!a || !(history.state && history.state.menuWeb) || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey) return
      e.preventDefault(); irA = a.href; history.back()
    })
    // Si la barra no cabe (depende del idioma y del ancho), menú ☰ en vez de cortar botones.
    var fila = cab.querySelector('.contenedor')
    function caber() {
      cab.classList.remove('estrecha')
      if (fila.scrollWidth > fila.clientWidth) cab.classList.add('estrecha')
      else if (cab.classList.contains('abierta') && getComputedStyle(boton).display === 'none') {
        cab.classList.remove('abierta'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = '☰'
        sincronizarAtras()
      }
    }
    caber()
    window.addEventListener('resize', caber)
    if (document.fonts) document.fonts.ready.then(caber)
  }

  function pie() {
    var p = document.querySelector('[data-pie]')
    if (p) {
      p.outerHTML =
        '<div class="barra"></div>' +
        '<footer class="pie-web">' +
          '<span class="logo">' + logo + '</span>' +
          '<a class="discord" href="' + DISCORD + '" target="_blank" rel="noopener">Discord</a>' +
          '<a href="soporte.html">' + T.soporte + '</a>' +
          '<a href="historia.html">' + T.historia + '</a>' +
          '<a href="privacy-policy.html">' + T.privacidad + '</a>' +
          '<a href="terms-of-service.html">' + T.condiciones + '</a>' +
          '<a href="mailto:arlequinsavehub@gmail.com">' + T.contacto + '</a>' +
          '<span>© Arlequin</span>' +
        '</footer>'
    }
    // Debajo del texto de los botones de descarga (no el de la cabecera): qué versión es y qué día salió.
    function detalle(a, version, fecha, bytes) {
      var dia = new Date(fecha + (fecha.length === 10 ? 'T12:00:00' : ''))
      // Árabe (de derecha a izquierda): la versión y los MB, aislados de izquierda a derecha para que no se den la vuelta.
      var ltr = function (x) { return document.documentElement.dir === 'rtl' ? '\u2066' + x + '\u2069' : x }
      var texto = T.version + ' ' + ltr(version) + ' · ' + dia.toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' }) +
        (bytes ? ' · ' + ltr(Math.round(bytes / 1048576) + ' MB') : '')
      a.innerHTML = '<span class="boton-dos"><span>' + a.innerHTML + '</span><small class="detalle"></small></span>'
      a.querySelector('.detalle').textContent = texto
    }
    // Cómo se instala, desplegable debajo de la nota del botón de Linux (pedido por el dueño el 04-12-2026).
    function instalar(a) {
      // En Soporte los pasos ya están en la página, con el selector Windows / Linux.
      if (document.querySelector('.selector-so')) return
      var I = {
      "es": ["Cómo se instala en Linux y en la Steam Deck", "Descarga la AppImage con el botón de arriba.", "Permite que se ejecute: en KDE y en la Steam Deck te lo pregunta al darle doble clic; en GNOME, clic derecho → Propiedades → «Permitir ejecutar como programa».", "Ábrela con doble clic: GameHub se instala solo en tu carpeta personal y pone su icono en el menú y en el escritorio.", "Desde entonces, ábrelo desde el menú o desde el escritorio.", "En la Steam Deck, hazlo todo en Modo escritorio (botón STEAM → Encendido → Cambiar a escritorio).", "No tienes que volver a descargarla: se actualiza sola.", "Para desinstalarlo: Opciones → General → Desinstalar."],
      "en": ["How to install it on Linux and Steam Deck", "Download the AppImage with the button above.", "Allow it to run: on KDE and Steam Deck you're asked when you double-click it; on GNOME, right-click → Properties → “Allow executing as program”.", "Double-click it: GameHub installs itself in your home folder and adds its icon to the menu and the desktop.", "From then on, open it from the menu or the desktop.", "On Steam Deck, do all of this in Desktop Mode (STEAM button → Power → Switch to Desktop).", "You don't need to download it again: it updates itself.", "To uninstall it: Options → General → Uninstall."],
      "zh-CN": ["如何在 Linux 和 Steam Deck 上安装", "用上面的按钮下载 AppImage。", "允许它运行：在 KDE 和 Steam Deck 上，双击时会询问你；在 GNOME 上，右键单击 → 属性 → “允许作为程序执行”。", "双击打开：GameHub 会自行安装到你的个人文件夹，并在菜单和桌面添加图标。", "之后，从菜单或桌面打开它即可。", "在 Steam Deck 上，请在桌面模式下完成这些步骤（STEAM 键 → 电源 → 切换至桌面模式）。", "无需重新下载：它会自动更新。", "卸载方法：选项 → 常规 → 卸载。"],
      "ru": ["Как установить на Linux и Steam Deck", "Скачайте AppImage кнопкой выше.", "Разрешите запуск: в KDE и на Steam Deck об этом спросят при двойном щелчке; в GNOME — правый щелчок → Свойства → «Разрешить запуск как программы».", "Откройте двойным щелчком: GameHub установится сам в вашу домашнюю папку и добавит значок в меню и на рабочий стол.", "Дальше открывайте его из меню или с рабочего стола.", "На Steam Deck делайте всё это в режиме рабочего стола (кнопка STEAM → Питание → Перейти на рабочий стол).", "Скачивать заново не нужно: программа обновляется сама.", "Чтобы удалить: Настройки → Общие → Удалить."],
      "pt-BR": ["Como instalar no Linux e no Steam Deck", "Baixe a AppImage pelo botão acima.", "Permita que ela seja executada: no KDE e no Steam Deck isso é perguntado ao dar duplo clique; no GNOME, botão direito → Propriedades → “Permitir executar como programa”.", "Abra com um duplo clique: o GameHub se instala sozinho na sua pasta pessoal e coloca o ícone no menu e na área de trabalho.", "Depois disso, abra pelo menu ou pela área de trabalho.", "No Steam Deck, faça tudo no Modo Desktop (botão STEAM → Ligar/Desligar → Mudar para o desktop).", "Não precisa baixar de novo: ele se atualiza sozinho.", "Para desinstalar: Opções → Geral → Desinstalar."],
      "de": ["So installierst du es unter Linux und auf dem Steam Deck", "Lade die AppImage mit dem Knopf oben herunter.", "Erlaube das Ausführen: Unter KDE und auf dem Steam Deck wirst du beim Doppelklick gefragt; unter GNOME Rechtsklick → Eigenschaften → „Als Programm ausführen erlauben“.", "Öffne sie mit einem Doppelklick: GameHub installiert sich selbst in deinem persönlichen Ordner und legt sein Symbol ins Menü und auf den Desktop.", "Danach öffnest du es über das Menü oder den Desktop.", "Auf dem Steam Deck machst du das alles im Desktop-Modus (STEAM-Taste → Ein/Aus → Zum Desktop wechseln).", "Du musst sie nicht erneut herunterladen: Sie aktualisiert sich selbst.", "So deinstallierst du es: Optionen → Allgemein → Deinstallieren."],
      "fr": ["Comment l’installer sous Linux et sur Steam Deck", "Télécharge l’AppImage avec le bouton ci-dessus.", "Autorise son exécution : sous KDE et sur Steam Deck, c’est demandé au double-clic ; sous GNOME, clic droit → Propriétés → « Autoriser l’exécution comme un programme ».", "Ouvre-la par un double-clic : GameHub s’installe tout seul dans ton dossier personnel et ajoute son icône au menu et au bureau.", "Ensuite, ouvre-le depuis le menu ou le bureau.", "Sur Steam Deck, fais tout cela en mode Bureau (bouton STEAM → Marche/Arrêt → Passer au bureau).", "Pas besoin de la retélécharger : elle se met à jour toute seule.", "Pour le désinstaller : Options → Général → Désinstaller."],
      "it": ["Come installarlo su Linux e Steam Deck", "Scarica l’AppImage con il pulsante qui sopra.", "Consenti di eseguirla: su KDE e Steam Deck te lo chiede al doppio clic; su GNOME, clic destro → Proprietà → «Consenti l’esecuzione come programma».", "Aprila con un doppio clic: GameHub si installa da solo nella tua cartella personale e aggiunge l’icona al menu e al desktop.", "Da quel momento, aprilo dal menu o dal desktop.", "Su Steam Deck fai tutto in Modalità desktop (tasto STEAM → Alimentazione → Passa al desktop).", "Non devi riscaricarlo: si aggiorna da solo.", "Per disinstallarlo: Opzioni → Generale → Disinstalla."],
      "ja": ["Linux と Steam Deck へのインストール方法", "上のボタンから AppImage をダウンロードします。", "実行を許可します。KDE と Steam Deck ではダブルクリック時に確認されます。GNOME では右クリック → プロパティ → 「プログラムとして実行を許可」。", "ダブルクリックで開くと、GameHub がホームフォルダーに自動でインストールされ、メニューとデスクトップにアイコンが追加されます。", "以降はメニューかデスクトップから開きます。", "Steam Deck では、すべてデスクトップモードで行います(STEAM ボタン → 電源 → デスクトップに切り替え)。", "もう一度ダウンロードする必要はありません。自動で更新されます。", "アンインストール方法: オプション → 一般 → アンインストール。"],
      "pl": ["Jak zainstalować na Linuksie i Steam Decku", "Pobierz AppImage przyciskiem powyżej.", "Zezwól na uruchamianie: w KDE i na Steam Decku pojawi się pytanie po dwukrotnym kliknięciu; w GNOME prawy przycisk → Właściwości → „Zezwól na uruchamianie jako program”.", "Otwórz go dwukrotnym kliknięciem: GameHub zainstaluje się sam w katalogu domowym i doda ikonę do menu i na pulpit.", "Od tej pory otwieraj go z menu lub z pulpitu.", "Na Steam Decku zrób to wszystko w trybie pulpitu (przycisk STEAM → Zasilanie → Przełącz na pulpit).", "Nie musisz pobierać go ponownie: aktualizuje się sam.", "Aby odinstalować: Opcje → Ogólne → Odinstaluj."],
      "ar": ["طريقة التثبيت على Linux وSteam Deck", "نزّل ملف AppImage بالزر أعلاه.", "اسمح بتشغيله: في KDE وعلى Steam Deck يُطلب منك ذلك عند النقر المزدوج؛ وفي GNOME انقر بالزر الأيمن ← الخصائص ← «السماح بالتشغيل كبرنامج».", "افتحه بالنقر المزدوج: يثبّت GameHub نفسه في مجلدك الشخصي ويضيف أيقونته إلى القائمة وسطح المكتب.", "بعد ذلك افتحه من القائمة أو من سطح المكتب.", "على Steam Deck نفّذ كل ذلك في وضع سطح المكتب (زر STEAM ← الطاقة ← التبديل إلى سطح المكتب).", "لا حاجة لتنزيله مرة أخرى: فهو يحدّث نفسه.", "لإلغاء تثبيته: الخيارات → عام → إلغاء التثبيت."],
      "ca": ["Com s’instal·la a Linux i a la Steam Deck", "Baixa l’AppImage amb el botó de dalt.", "Permet que s’executi: a KDE i a la Steam Deck t’ho pregunta en fer-hi doble clic; a GNOME, clic dret → Propietats → «Permet executar com a programa».", "Obre-la amb un doble clic: GameHub s’instal·la sol a la teva carpeta personal i posa la seva icona al menú i a l’escriptori.", "A partir d’aleshores, obre’l des del menú o des de l’escriptori.", "A la Steam Deck, fes-ho tot en Mode escriptori (botó STEAM → Engegada → Canvia a l’escriptori).", "No cal que el tornis a baixar: s’actualitza sol.", "Per desinstal·lar-lo: Opcions → General → Desinstal·la."],
      "tr": ["Linux ve Steam Deck’e nasıl kurulur", "AppImage dosyasını yukarıdaki düğmeyle indir.", "Çalışmasına izin ver: KDE’de ve Steam Deck’te çift tıkladığında sorulur; GNOME’da sağ tıkla → Özellikler → “Program olarak çalıştırmaya izin ver”.", "Çift tıklayarak aç: GameHub kendini kişisel klasörüne kurar ve simgesini menüye ve masaüstüne ekler.", "Bundan sonra menüden ya da masaüstünden aç.", "Steam Deck’te bunların hepsini Masaüstü Modu’nda yap (STEAM düğmesi → Güç → Masaüstüne geç).", "Yeniden indirmen gerekmez: kendini günceller.", "Kaldırmak için: Seçenekler → Genel → Kaldır."],
      "ko": ["Linux와 Steam Deck에 설치하는 방법", "위 버튼으로 AppImage를 다운로드합니다.", "실행을 허용합니다. KDE와 Steam Deck에서는 더블 클릭하면 물어봅니다. GNOME에서는 마우스 오른쪽 클릭 → 속성 → ‘프로그램으로 실행 허용’.", "더블 클릭으로 엽니다. GameHub가 개인 폴더에 스스로 설치되고 메뉴와 바탕화면에 아이콘을 추가합니다.", "그 다음부터는 메뉴나 바탕화면에서 여세요.", "Steam Deck에서는 이 모든 과정을 데스크톱 모드에서 하세요(STEAM 버튼 → 전원 → 데스크톱 모드로 전환).", "다시 다운로드할 필요가 없습니다. 자동으로 업데이트됩니다.", "삭제 방법: 옵션 → 일반 → 삭제."],
      "uk": ["Як встановити на Linux і Steam Deck", "Завантажте AppImage кнопкою вище.", "Дозвольте запуск: у KDE і на Steam Deck про це запитають під час подвійного клацання; у GNOME — правий клац → Властивості → «Дозволити запуск як програми».", "Відкрийте подвійним клацанням: GameHub сам встановиться у вашу домашню теку й додасть значок у меню та на стільницю.", "Далі відкривайте його з меню або зі стільниці.", "На Steam Deck робіть усе це в режимі стільниці (кнопка STEAM → Живлення → Перейти до стільниці).", "Завантажувати знову не потрібно: програма оновлюється сама.", "Щоб видалити: Параметри → Загальні → Видалити."],
      "hi": ["Linux और Steam Deck पर इसे कैसे इंस्टॉल करें", "ऊपर दिए बटन से AppImage डाउनलोड करें।", "इसे चलने की अनुमति दें: KDE और Steam Deck पर डबल-क्लिक करने पर आपसे पूछा जाता है; GNOME में राइट-क्लिक → Properties → “Allow executing as program”।", "इस पर डबल-क्लिक करें: GameHub खुद को आपके होम फ़ोल्डर में इंस्टॉल करता है और मेनू व डेस्कटॉप पर अपना आइकन जोड़ता है।", "इसके बाद इसे मेनू या डेस्कटॉप से खोलें।", "Steam Deck पर यह सब Desktop Mode में करें (STEAM बटन → Power → Switch to Desktop)।", "आपको इसे दोबारा डाउनलोड करने की ज़रूरत नहीं है: यह खुद अपडेट होता है।", "अनइंस्टॉल करने के लिए: विकल्प → सामान्य → अनइंस्टॉल करें।"],
      "th": ["วิธีติดตั้งบน Linux และ Steam Deck", "ดาวน์โหลด AppImage ด้วยปุ่มด้านบน", "อนุญาตให้ไฟล์ทำงาน: บน KDE และ Steam Deck จะถามเมื่อดับเบิลคลิก ส่วนบน GNOME ให้คลิกขวา → Properties → “Allow executing as program”", "ดับเบิลคลิกที่ไฟล์: GameHub จะติดตั้งตัวเองในโฟลเดอร์ส่วนตัวของคุณ และเพิ่มไอคอนในเมนูกับเดสก์ท็อป", "หลังจากนั้นให้เปิดจากเมนูหรือเดสก์ท็อป", "บน Steam Deck ให้ทำทั้งหมดใน Desktop Mode (ปุ่ม STEAM → Power → Switch to Desktop)", "ไม่ต้องดาวน์โหลดใหม่อีก: โปรแกรมอัปเดตตัวเอง", "ถอนการติดตั้ง: ตัวเลือก → ทั่วไป → ถอนการติดตั้ง"],
      "id": ["Cara menginstalnya di Linux dan Steam Deck", "Unduh AppImage dengan tombol di atas.", "Izinkan untuk berjalan: di KDE dan Steam Deck Anda ditanya saat mengeklik dua kali; di GNOME, klik kanan → Properties → “Allow executing as program”.", "Klik dua kali: GameHub menginstal dirinya di folder home Anda dan menambahkan ikonnya ke menu dan desktop.", "Sejak itu, buka dari menu atau desktop.", "Di Steam Deck, lakukan semua ini di Desktop Mode (tombol STEAM → Power → Switch to Desktop).", "Anda tidak perlu mengunduhnya lagi: GameHub memperbarui dirinya sendiri.", "Untuk mencopotnya: Opsi → Umum → Copot instalasi."],
      "vi": ["Cách cài trên Linux và Steam Deck", "Tải AppImage bằng nút phía trên.", "Cho phép nó chạy: trên KDE và Steam Deck bạn được hỏi khi nhấp đúp; trên GNOME, nhấp chuột phải → Properties → “Allow executing as program”.", "Nhấp đúp để mở: GameHub tự cài vào thư mục cá nhân của bạn và thêm biểu tượng vào menu và màn hình nền.", "Từ đó, hãy mở nó từ menu hoặc màn hình nền.", "Trên Steam Deck, làm tất cả ở Desktop Mode (nút STEAM → Power → Switch to Desktop).", "Bạn không cần tải lại: nó tự cập nhật.", "Để gỡ cài đặt: Tùy chọn → Chung → Gỡ cài đặt."]
      }
      var t = I[document.documentElement.lang] || I.en
      var caja = a.closest('.acciones') || a
      var nota = caja.nextElementSibling
      var tras = nota && nota.classList.contains('nota') ? nota : caja
      var d = document.createElement('details')
      d.className = 'cristal'
      d.style.cssText = 'text-align: start; max-width: 640px; margin: 12px 0 0; padding: 12px 18px'
      if (getComputedStyle(tras).textAlign === 'center') d.style.margin = '12px auto 0'
      var titulo = document.createElement('summary')
      titulo.textContent = '🐧 ' + t[0]
      titulo.style.cssText = 'cursor: pointer; font-weight: 800; color: var(--amarillo)'
      var lista = document.createElement('ol')
      lista.style.cssText = 'margin: 10px 0; padding-inline-start: 22px; line-height: 1.6'
      t.slice(1, 5).forEach(function (paso) { var li = document.createElement('li'); li.textContent = paso; lista.appendChild(li) })
      d.appendChild(titulo)
      d.appendChild(lista)
      t.slice(5).forEach(function (linea) { var p = document.createElement('p'); p.className = 'nota'; p.textContent = linea; d.appendChild(p) })
      tras.parentNode.insertBefore(d, tras.nextSibling)
    }
    // Desde Linux (13-12-2026): la AppImage va primero y destacada en cada bloque de descarga; Windows y la Store
    // siguen debajo. Soporte no: ya tiene su selector Windows / Linux.
    function primeroLinux(win) {
      var grupo = win.closest('.acciones') || win
      var sitio = grupo.parentNode
      var lin = sitio.querySelector('a.linux')
      var cajaLin, nota
      if (lin) {
        cajaLin = lin.closest('.acciones')
        nota = cajaLin.nextElementSibling
      } else {
        cajaLin = document.createElement('div')
        cajaLin.className = 'acciones'
        lin = cajaLin.appendChild(document.createElement('a'))
        lin.className = 'boton fantasma linux'
        lin.style.setProperty('--c', '#f6c344')
        lin.href = APPIMAGE
        lin.textContent = T.linux
      }
      sitio.insertBefore(cajaLin, grupo)
      if (nota && nota.classList.contains('nota')) sitio.insertBefore(nota, grupo)
      cajaLin.style.marginTop = '0'
      grupo.style.marginTop = '18px'
      lin.classList.replace('fantasma', 'neon')
      win.classList.replace('neon', 'fantasma')
      win.classList.add('directa') // para que siga midiendo lo mismo que los demás
    }
    if (ES_LINUX && LINUX && !document.querySelector('.selector-so'))
      Array.prototype.forEach.call(document.querySelectorAll('main a.boton.neon[href$="Arlequin-GameHub-Setup.exe"]'), primeroLinux)
    var botones = function (sel) { return Array.prototype.filter.call(document.querySelectorAll(sel), function (a) { return !a.closest('header') }) }
    botones('a.tienda-ms').forEach(function (a) { detalle(a, TIENDA_MS[0], TIENDA_MS[1]) })
    botones('a.linux').forEach(function (a) {
      if (LINUX) { instalar(a); return detalle(a, LINUX[0], LINUX[1], LINUX[2]) }
      // Sin AppImage: fuera el botón y su nota.
      var caja = a.closest('.acciones') || a
      var nota = caja.nextElementSibling
      if (nota && nota.classList.contains('nota')) nota.remove()
      caja.remove()
    })
    // La última versión publicada (numeración tipo AMD: 26.10.beta8, 26.10.1…).
    // Sin el enlace de dentro de la frase de Soporte: la versión la partía en dos.
    var directas = Array.prototype.filter.call(botones('a[href$="Arlequin-GameHub-Setup.exe"]'), function (a) { return !a.closest('.paso') })
    if (document.querySelector('.version') || directas.length) {
      var conDatos = function (version, fecha, bytes) {
        document.querySelectorAll('.version').forEach(function (e) { e.textContent = version })
        directas.forEach(function (a) { detalle(a, version, fecha, bytes) })
      }
      // Desde el 03-11-2026 el instalador está en esta web (Cloudflare): manda DIRECTA.
      conDatos(DIRECTA[0], DIRECTA[1], DIRECTA[2])
    }
  }
  // Soporte: elegir Windows o Linux (13-12-2026). Manda la dirección (#linux, #windows); si no, el sistema del visitante.
  function sistema() {
    var caja = document.querySelector('.selector-so')
    if (!caja) return
    var main = caja.closest('main')
    var pon = function (so) {
      main.classList.remove('so-win', 'so-lin')
      main.classList.add('so-' + so)
      Array.prototype.forEach.call(caja.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-elige') === so ? 'true' : 'false')
      })
    }
    var deLaDireccion = function () { return location.hash === '#linux' ? 'lin' : location.hash === '#windows' ? 'win' : null }
    caja.hidden = false
    pon(deLaDireccion() || (ES_LINUX ? 'lin' : 'win'))
    caja.addEventListener('click', function (e) {
      var b = e.target.closest('button')
      if (!b) return
      pon(b.getAttribute('data-elige'))
      history.replaceState(null, '', b.getAttribute('data-elige') === 'lin' ? '#linux' : '#windows')
    })
    window.addEventListener('hashchange', function () { var so = deLaDireccion(); if (so) pon(so) })
  }
  // Las capturas se amplían al pulsarlas (y se cierran con otro clic, Esc o «atrás»).
  function zoom() {
    var cierra = null // quita la captura ampliada, si la hay
    // En el móvil, «atrás» cierra la imagen en vez de irse a la página anterior: al abrirla se apunta un paso en el historial.
    window.addEventListener('popstate', function () { if (cierra) cierra() })
    document.querySelectorAll('.captura img').forEach(function (img) {
      // También con teclado: la captura se puede enfocar y se abre con Intro o Espacio.
      img.tabIndex = 0
      img.setAttribute('role', 'button')
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); img.click() }
      })
      img.addEventListener('click', function () {
        if (cierra) return
        var capa = document.createElement('div')
        capa.className = 'zoom'
        capa.innerHTML = '<img alt="">'
        // El foco pasa a la imagen ampliada (y vuelve a la captura al cerrarla).
        capa.tabIndex = -1
        capa.style.outline = 'none'
        capa.setAttribute('role', 'dialog')
        capa.setAttribute('aria-modal', 'true')
        capa.setAttribute('aria-label', img.alt)
        capa.firstChild.src = img.currentSrc || img.src
        capa.firstChild.alt = img.alt
        // Si la captura tiene su clip en marcha, se amplía el vídeo (por donde iba), no la foto parada.
        var clip = img.parentNode.querySelector('video.visto')
        if (clip && clip.videoWidth) {
          var v = document.createElement('video')
          v.muted = v.loop = v.autoplay = true
          v.setAttribute('muted', '')
          v.setAttribute('playsinline', '')
          v.setAttribute('aria-label', img.alt)
          var desde = clip.currentTime
          v.addEventListener('loadedmetadata', function () { v.currentTime = desde })
          v.src = clip.src
          // Se abre al momento con el pequeño y, en cuanto llega el grande, sigue con él por donde iba.
          if (clip.dataset.grande) {
            clip.enGrande = clip.enGrande || fetch(clip.dataset.grande)
              .then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob() })
              .then(function (b) { return URL.createObjectURL(b) })
            clip.enGrande.then(function (url) { if (v.isConnected) { desde = v.currentTime; v.src = url } })
              .catch(function () { clip.enGrande = null /* se queda el pequeño */ })
          }
          var forma = clip.videoWidth / clip.videoHeight
          v.style.width = 'min(calc(100vw - 40px), calc((100vh - 40px) * ' + forma + '))'
          // En el móvil, `vh` cuenta también las barras del navegador y el vídeo se cortaba: `dvh` donde exista.
          v.style.width = 'min(calc(100vw - 40px), calc((100dvh - 40px) * ' + forma + '))'
          v.style.aspectRatio = forma
          capa.replaceChild(v, capa.firstChild)
        }
        cierra = function () {
          cierra = null
          document.removeEventListener('fullscreenchange', fuera)
          if (document.fullscreenElement === capa) document.exitFullscreen().catch(function () {})
          capa.remove(); document.removeEventListener('keydown', tecla); img.focus({ preventScroll: true })
        }
        // Al salir de la pantalla completa (con «atrás» o el gesto del móvil) se cierra también la captura.
        function fuera() { if (!document.fullscreenElement) salir() }
        function salir() {
          if (!cierra) return
          cierra()
          if (history.state && history.state.zoomWeb) history.back()
        }
        function tecla(e) {
          if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); salir() }
          else if (e.key === 'Tab') e.preventDefault() // dentro no hay nada más que enfocar
        }
        capa.addEventListener('click', salir)
        document.body.appendChild(capa)
        capa.focus({ preventScroll: true })
        // Tras esta pulsación: el Intro que la abre no la cierra.
        setTimeout(function () { if (cierra) document.addEventListener('keydown', tecla) }, 0)
        // Con el dedo (móvil, tableta): a pantalla completa y, si la captura es apaisada, girada en horizontal.
        // Donde no se pueda (iPhone), se queda en la capa de siempre.
        if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && capa.requestFullscreen) {
          document.addEventListener('fullscreenchange', fuera)
          var apaisada = img.naturalWidth > img.naturalHeight
          capa.requestFullscreen({ navigationUI: 'hide' }).then(function () {
            if (apaisada && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {})
          }).catch(function () {})
        }
        // Con el menú ☰ abierto, su paso del historial pasa a ser el de la imagen.
        if (history.state && history.state.menuWeb) history.replaceState({ zoomWeb: 1 }, '')
        else if (!(history.state && history.state.zoomWeb)) history.pushState({ zoomWeb: 1 }, '')
      })
    })
  }
  // Clips cortos en bucle (13-12-2026): sobre la captura de `.captura[data-clip]` va su vídeo sin sonido, el del mismo
  // idioma (img/clips/<clip>-<idioma>.mp4; con data-clip-unico, uno para todos). La captura sigue debajo: es lo que se ve mientras carga, si falla, con
  // «reducir movimiento» o con ahorro de datos, y lo que se amplía al pulsar. Solo se descarga y se mueve a la vista.
  // Se baja entero y se pone como blob: la web no sirve los vídeos por trozos y Safari (iPhone) los necesita así.
  // Idiomas que aún no tienen los suyos: enseñan los de inglés, como sus capturas (al grabarlos, quitarlos de aquí).
  var SIN_CLIPS = ['id']
  function clips() {
    var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)')
    if ((quieto && quieto.matches) || (navigator.connection && navigator.connection.saveData) || !window.IntersectionObserver || !window.fetch) return
    Array.prototype.forEach.call(document.querySelectorAll('.captura[data-clip]'), function (caja) {
      var v = document.createElement('video')
      var aLaVista = false
      var bajada = null
      function mover() {
        if (!aLaVista) return v.pause()
        var p = v.play()
        if (p) p.catch(function () { /* el navegador no deja: se queda la captura */ })
      }
      v.muted = true
      v.loop = true
      v.preload = 'none'
      v.setAttribute('muted', '')
      v.setAttribute('playsinline', '')
      v.setAttribute('aria-hidden', 'true')
      v.addEventListener('playing', function () { v.classList.add('visto') })
      new IntersectionObserver(function (vistas) {
        aLaVista = vistas[vistas.length - 1].isIntersecting
        if (aLaVista && !bajada) {
          var carpeta = SIN_CLIPS.indexOf(este[0]) < 0 ? este[1].slice(0, -1) : 'en'
          var ruta = raiz + 'img/clips/' + caja.getAttribute('data-clip') + (carpeta && !caja.hasAttribute('data-clip-unico') ? '-' + carpeta : '')
          // La versión en 2K (<clip>-grande.mp4) solo se baja al ampliar; los de uno para todos ya van grandes.
          if (!caja.hasAttribute('data-clip-unico')) v.dataset.grande = ruta + '-grande.mp4'
          bajada = fetch(ruta + '.mp4')
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob() })
            .then(function (b) { v.src = URL.createObjectURL(b); mover() })
            .catch(function () { /* sin vídeo: se queda la captura */ })
        } else if (v.src) mover()
      }, { threshold: 0.25 }).observe(caja)
      caja.appendChild(v)
    })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', clips)
  else clips()
  // Cifras de la portada (10-11-2026): las publica Control Hub con cada BD en bd/cifras.json. Sin el archivo, no sale.
  var CIFRAS = {
    es: ['Instalaciones totales de Arlequin {n}', 'Instalaciones nuevas últimos 30 días {n}', 'Usuarios activos últimos 30 días {n}', '{n} h jugadas usando Arlequin', '{n} juegos en la base de datos'],
    en: ['Total Arlequin installs {n}', 'New installs in the last 30 days {n}', 'Active users in the last 30 days {n}', '{n} h played using Arlequin', '{n} games in the database'],
    'zh-CN': ['Arlequin 总安装量 {n}', '最近 30 天新增安装 {n}', '最近 30 天活跃用户 {n}', '使用 Arlequin 游玩了 {n} 小时', '数据库中有 {n} 款游戏'],
    ru: ['Всего установок Arlequin {n}', 'Новых установок за 30 дней {n}', 'Активных пользователей за 30 дней {n}', '{n} ч игры с Arlequin', '{n} игр в базе данных'],
    'pt-BR': ['Instalações totais do Arlequin {n}', 'Novas instalações nos últimos 30 dias {n}', 'Usuários ativos nos últimos 30 dias {n}', '{n} h jogadas usando o Arlequin', '{n} jogos no banco de dados'],
    de: ['Arlequin-Installationen gesamt {n}', 'Neue Installationen der letzten 30 Tage {n}', 'Aktive Nutzer der letzten 30 Tage {n}', '{n} Std. gespielt mit Arlequin', '{n} Spiele in der Datenbank'],
    fr: ['Installations totales d’Arlequin {n}', 'Nouvelles installations ces 30 derniers jours {n}', 'Utilisateurs actifs ces 30 derniers jours {n}', '{n} h de jeu avec Arlequin', '{n} jeux dans la base de données'],
    it: ['Installazioni totali di Arlequin {n}', 'Nuove installazioni ultimi 30 giorni {n}', 'Utenti attivi ultimi 30 giorni {n}', '{n} ore giocate usando Arlequin', '{n} giochi nel database'],
    ja: ['Arlequin 総インストール数 {n}', '直近30日の新規インストール {n}', '直近30日のアクティブユーザー {n}', 'Arlequin を使って {n} 時間プレイ', 'データベースに {n} 本のゲーム'],
    pl: ['Łączna liczba instalacji Arlequin {n}', 'Nowe instalacje z ostatnich 30 dni {n}', 'Aktywni użytkownicy z ostatnich 30 dni {n}', '{n} godz. gry z Arlequinem', '{n} gier w bazie danych'],
    ar: ['إجمالي عمليات تثبيت Arlequin {n}', 'عمليات تثبيت جديدة في آخر 30 يومًا {n}', 'المستخدمون النشطون في آخر 30 يومًا {n}', '{n} ساعة لعب باستخدام Arlequin', '{n} لعبة في قاعدة البيانات'],
    ca: ['Instal·lacions totals d’Arlequin {n}', 'Instal·lacions noves els últims 30 dies {n}', 'Usuaris actius els últims 30 dies {n}', '{n} h jugades amb Arlequin', '{n} jocs a la base de dades'],
    tr: ['Toplam Arlequin kurulumu {n}', 'Son 30 günde yeni kurulum {n}', 'Son 30 günde aktif kullanıcı {n}', 'Arlequin ile {n} saat oynandı', 'Veri tabanında {n} oyun'],
    ko: ['Arlequin 총 설치 수 {n}', '최근 30일 신규 설치 {n}', '최근 30일 활성 사용자 {n}', 'Arlequin으로 {n}시간 플레이', '데이터베이스에 게임 {n}개'],
    uk: ['Усього встановлень Arlequin {n}', 'Нових встановлень за 30 днів {n}', 'Активних користувачів за 30 днів {n}', '{n} год гри з Arlequin', '{n} ігор у базі даних'],
    hi: ['Arlequin के कुल इंस्टॉल {n}', 'पिछले 30 दिनों में नए इंस्टॉल {n}', 'पिछले 30 दिनों में सक्रिय यूज़र {n}', 'Arlequin के साथ {n} घंटे खेले गए', 'डेटाबेस में {n} गेम'],
    th: ['ติดตั้ง Arlequin ทั้งหมด {n} ครั้ง', 'ติดตั้งใหม่ใน 30 วันล่าสุด {n} ครั้ง', 'ผู้ใช้งานใน 30 วันล่าสุด {n} คน', 'เล่นผ่าน Arlequin แล้ว {n} ชม.', '{n} เกมในฐานข้อมูล'],
    id: ['Total instalasi Arlequin {n}', 'Instalasi baru dalam 30 hari terakhir {n}', 'Pengguna aktif dalam 30 hari terakhir {n}', '{n} jam bermain dengan Arlequin', '{n} game di basis data'],
    vi: ['Tổng số lượt cài Arlequin {n}', 'Lượt cài mới trong 30 ngày qua {n}', 'Người dùng hoạt động trong 30 ngày qua {n}', 'Đã chơi {n} giờ cùng Arlequin', '{n} game trong cơ sở dữ liệu'],
  }
  function cifras() {
    var caja = document.querySelector('[data-cifras]')
    if (!caja || !window.fetch) return
    var T = CIFRAS[lang] || CIFRAS.en
    // Al día (11-11-2026): Control Hub las deja en Supabase (`publico`, clave «cifras», solo lectura con la llave
    // pública) cada vez que importa. Si Supabase no contesta, las de la última BD publicada (bd/cifras.json).
    // Sin respuesta en 8 s se deja de esperar (y se usa la reserva).
    var plazo = function (o) { if (window.AbortSignal && AbortSignal.timeout) o.signal = AbortSignal.timeout(8000); return o }
    var archivo = function () { return fetch(raiz + 'bd/cifras.json', plazo({ cache: 'no-cache' })).then(function (r) { if (!r.ok) throw r; return r.json() }) }
    fetch('https://pkspmnhyllchgyfctmzt.supabase.co/rest/v1/publico?select=datos&clave=eq.cifras', plazo({ headers: { apikey: 'sb_publishable_XVN-ErEgZIgKVh6Ct1nYfg_9bSEyMXu' } }))
      .then(function (r) { if (!r.ok) throw r; return r.json() })
      .then(function (l) { if (!l[0] || !l[0].datos || !l[0].datos.usuarios) throw 0; return l[0].datos })
      .catch(archivo).then(function (c) {
      function num(n) { return Number(n).toLocaleString(lang) }
      function txt(i, n) { return T[i].replace('{n}', '<b>' + num(n) + '</b>') }
      var trozos = []
      // Arriba las instalaciones; debajo, horas y juegos. En el móvil, cada cifra de arriba va en su fila (estilo.css).
      function parte(i, n) { return '<span class="parte">' + txt(i, n) + '</span>' }
      if (c.usuarios) trozos.push(['var(--azul)', '', '<span class="parte">👥 ' + txt(0, c.usuarios) + '</span>' + (c.nuevas_30 ? '<span class="punto"> · </span>' + parte(1, c.nuevas_30) : '') + (c.usuarios_30 ? '<span class="punto"> · </span>' + parte(2, c.usuarios_30) : ''), true])
      if (c.horas) trozos.push(['var(--naranja)', '⏱️', txt(3, c.horas)])
      if (c.juegos) trozos.push(['var(--verde)', '🎮', txt(4, c.juegos)])
      if (!trozos.length) return
      caja.innerHTML = trozos.map(function (t) { return '<span class="cifra" style="--c: ' + t[0] + '">' + (t[1] ? t[1] + ' ' : '') + t[2] + '</span>' + (t[3] ? '<span class="salto"></span>' : '') }).join('')
      caja.hidden = false
    }).catch(function () { /* sin cifras: no sale nada */ })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cifras)
  else cifras()
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', zoom)
  else zoom()
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sistema)
  else sistema()
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pie)
  else pie()
})()
