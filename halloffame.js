// Hall of Fame de BenchHub y BenchLab en la web: lee bd/hall.json (o, si falta, la BD pública con sql.js) igual que
// GameHub: BenchHub (tabla bench_runs: la mejor prueba limpia de cada PC en cada pestaña, best_*; sin ids) y BenchLab
// (tabla lab_runs: el mejor total de cada PC), los dos con Total/Procesador/RAM/Gráfica. Lo de versiones anteriores
// (old_version = 1, con sus puntos de entonces) va aparte, en «Versiones antiguas». Filtros: tipo de equipo
// (Todos, Sobremesa, Portátiles; Todos por defecto), marca y modelo de procesador y de gráfica.
// Los textos de cada idioma, abajo en TEXTOS (la página dice el suyo en <html lang>).
(function () {
  var TEXTOS = {
    es: {
      cargando: 'Cargando los resultados de la comunidad…', error: 'No se han podido cargar los resultados. Prueba a recargar la página.',
      vacio: 'Aún no hay pruebas publicadas.', nadie: 'Nadie con estos filtros.',
      pestanas: { total: 'Total', cpu: 'Procesador', ram: 'RAM', gpu: 'Gráfica' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: la prueba rápida de procesador, RAM y gráfica. Sale la mejor prueba de cada PC en cada parte.',
      labInfo: 'BenchHub: sale el mejor total de cada PC.',
      antiguas: 'Versiones antiguas', antiguasInfo: 'Pruebas hechas con versiones anteriores, con sus puntos de entonces: no se comparan con las de ahora.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Procesador y RAM') + ' v' + a, g && 'Gráfica v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Procesador ' + c + ' · RAM ' + r + ' · Gráfica ' + g },
      tipos: { todos: 'Todos', sobremesa: 'Sobremesa', portatil: 'Portátiles' },
      marcaCpu: 'Marca del procesador', modeloCpu: 'Modelo del procesador', marcaGpu: 'Marca de la gráfica', modeloGpu: 'Modelo de la gráfica',
      todas: 'Todas', todos: 'Todos', quitar: 'Quitar filtros', anonimo: 'Anónimo', creador: 'Creador de Arlequin GameHub',
      portatil: 'Portátil', sistema: 'Sistema', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PCs' },
      conApodo: 'Con apodo', sinOc: 'Sin OC', ventiladores: 'Ventiladores', apodoInfo: 'Con apodo: solo quien se ha puesto apodo. Todos: también los anónimos.',
      actualizado: function (f) { return 'Actualizado el ' + f },
    },
    en: {
      cargando: 'Loading the community results…', error: "The results couldn't be loaded. Try reloading the page.",
      vacio: 'No tests published yet.', nadie: 'Nobody with these filters.',
      pestanas: { total: 'Total', cpu: 'Processor', ram: 'RAM', gpu: 'Graphics' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: the quick processor, RAM and graphics test. Each PC shows its best test in each part.',
      labInfo: 'BenchHub: each PC shows its best total.',
      antiguas: 'Older versions', antiguasInfo: 'Tests run with earlier versions, with their original scores: not comparable with current ones.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Processor and RAM') + ' v' + a, g && 'Graphics v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Processor ' + c + ' · RAM ' + r + ' · Graphics ' + g },
      tipos: { todos: 'All', sobremesa: 'Desktops', portatil: 'Laptops' },
      marcaCpu: 'Processor brand', modeloCpu: 'Processor model', marcaGpu: 'Graphics brand', modeloGpu: 'Graphics model',
      todas: 'All', todos: 'All', quitar: 'Clear filters', anonimo: 'Anonymous', creador: 'Creator of Arlequin GameHub',
      portatil: 'Laptop', sistema: 'System', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PCs' },
      conApodo: 'With nickname', sinOc: 'No OC', ventiladores: 'Fans', apodoInfo: 'With nickname: only people who set a nickname. All: anonymous ones too.',
      actualizado: function (f) { return 'Updated on ' + f },
    },
    'zh-CN': {
      cargando: '正在加载社区结果…', error: '无法加载结果。请尝试刷新页面。',
      vacio: '还没有发布的测试。', nadie: '没有符合这些筛选条件的结果。',
      pestanas: { total: '总分', cpu: '处理器', ram: '内存', gpu: '显卡' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub：处理器、内存和显卡的快速测试。显示每台电脑在每个部分的最佳测试。',
      labInfo: 'BenchHub：显示每台电脑的最佳总分。',
      antiguas: '旧版本', antiguasInfo: '使用旧版测试完成的结果，保留当时的分数：不与当前分数比较。',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : '处理器和内存') + ' v' + a, g && '显卡 v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return '处理器 ' + c + ' · 内存 ' + r + ' · 显卡 ' + g },
      tipos: { todos: '全部', sobremesa: '台式机', portatil: '笔记本' },
      marcaCpu: '处理器品牌', modeloCpu: '处理器型号', marcaGpu: '显卡品牌', modeloGpu: '显卡型号',
      todas: '全部', todos: '全部', quitar: '清除筛选', anonimo: '匿名', creador: 'Arlequin GameHub 创作者',
      portatil: '笔记本', sistema: '系统', puestos: function (n) { return n + ' 台电脑' },
      conApodo: '有昵称', sinOc: '无超频', ventiladores: '风扇', apodoInfo: '有昵称：只显示设置了昵称的人。全部：也显示匿名者。',
      actualizado: function (f) { return '更新于 ' + f },
    },
    ru: {
      cargando: 'Загружаем результаты сообщества…', error: 'Не удалось загрузить результаты. Попробуйте обновить страницу.',
      vacio: 'Опубликованных тестов пока нет.', nadie: 'Никого с такими фильтрами.',
      pestanas: { total: 'Итого', cpu: 'Процессор', ram: 'ОЗУ', gpu: 'Видеокарта' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: быстрый тест процессора, ОЗУ и видеокарты. Показан лучший тест каждого ПК в каждой части.',
      labInfo: 'BenchHub: показан лучший итог каждого ПК.',
      antiguas: 'Старые версии', antiguasInfo: 'Тесты на прежних версиях, с тогдашними очками: не сравниваются с нынешними.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Процессор и ОЗУ') + ' v' + a, g && 'Видеокарта v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Процессор ' + c + ' · ОЗУ ' + r + ' · Видеокарта ' + g },
      tipos: { todos: 'Все', sobremesa: 'Настольные', portatil: 'Ноутбуки' },
      marcaCpu: 'Бренд процессора', modeloCpu: 'Модель процессора', marcaGpu: 'Бренд видеокарты', modeloGpu: 'Модель видеокарты',
      todas: 'Все', todos: 'Все', quitar: 'Сбросить фильтры', anonimo: 'Аноним', creador: 'Создатель Arlequin GameHub',
      portatil: 'Ноутбук', sistema: 'Система', puestos: function (n) { return n + ' ПК' },
      conApodo: 'С ником', sinOc: 'Без разгона', ventiladores: 'Вентиляторы', apodoInfo: 'С ником: только те, кто указал ник. Все: и анонимы тоже.',
      actualizado: function (f) { return 'Обновлено ' + f },
    },
    'pt-BR': {
      cargando: 'Carregando os resultados da comunidade…', error: 'Não foi possível carregar os resultados. Tente recarregar a página.',
      vacio: 'Ainda não há testes publicados.', nadie: 'Ninguém com esses filtros.',
      pestanas: { total: 'Total', cpu: 'Processador', ram: 'RAM', gpu: 'Placa de vídeo' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: o teste rápido de processador, RAM e placa de vídeo. Aparece o melhor teste de cada PC em cada parte.',
      labInfo: 'BenchHub: aparece o melhor total de cada PC.',
      antiguas: 'Versões antigas', antiguasInfo: 'Testes feitos com versões anteriores, com os pontos da época: não se comparam com os de agora.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Processador e RAM') + ' v' + a, g && 'Placa de vídeo v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Processador ' + c + ' · RAM ' + r + ' · Placa de vídeo ' + g },
      tipos: { todos: 'Todos', sobremesa: 'Desktops', portatil: 'Notebooks' },
      marcaCpu: 'Marca do processador', modeloCpu: 'Modelo do processador', marcaGpu: 'Marca da placa de vídeo', modeloGpu: 'Modelo da placa de vídeo',
      todas: 'Todas', todos: 'Todos', quitar: 'Limpar filtros', anonimo: 'Anônimo', creador: 'Criador do Arlequin GameHub',
      portatil: 'Notebook', sistema: 'Sistema', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PCs' },
      conApodo: 'Com apelido', sinOc: 'Sem OC', ventiladores: 'Ventiladores', apodoInfo: 'Com apelido: só quem colocou apelido. Todos: também os anônimos.',
      actualizado: function (f) { return 'Atualizado em ' + f },
    },
    de: {
      cargando: 'Ergebnisse der Community werden geladen…', error: 'Die Ergebnisse konnten nicht geladen werden. Lade die Seite neu.',
      vacio: 'Noch keine veröffentlichten Tests.', nadie: 'Niemand mit diesen Filtern.',
      pestanas: { total: 'Gesamt', cpu: 'Prozessor', ram: 'RAM', gpu: 'Grafikkarte' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: der schnelle Test für Prozessor, RAM und Grafikkarte. Jeder PC zeigt seinen besten Test in jedem Teil.',
      labInfo: 'BenchHub: Jeder PC zeigt sein bestes Gesamtergebnis.',
      antiguas: 'Ältere Versionen', antiguasInfo: 'Tests mit früheren Versionen, mit ihren damaligen Punkten: nicht mit den aktuellen vergleichbar.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Prozessor und RAM') + ' v' + a, g && 'Grafikkarte v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Prozessor ' + c + ' · RAM ' + r + ' · Grafikkarte ' + g },
      tipos: { todos: 'Alle', sobremesa: 'Desktops', portatil: 'Laptops' },
      marcaCpu: 'Prozessormarke', modeloCpu: 'Prozessormodell', marcaGpu: 'Grafikkartenmarke', modeloGpu: 'Grafikkartenmodell',
      todas: 'Alle', todos: 'Alle', quitar: 'Filter zurücksetzen', anonimo: 'Anonym', creador: 'Ersteller von Arlequin GameHub',
      portatil: 'Laptop', sistema: 'System', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PCs' },
      conApodo: 'Mit Spitzname', sinOc: 'Ohne OC', ventiladores: 'Lüfter', apodoInfo: 'Mit Spitzname: nur wer einen Spitznamen hat. Alle: auch die Anonymen.',
      actualizado: function (f) { return 'Aktualisiert am ' + f },
    },
    fr: {
      cargando: 'Chargement des résultats de la communauté…', error: 'Impossible de charger les résultats. Essaie de recharger la page.',
      vacio: 'Aucun test publié pour l’instant.', nadie: 'Personne avec ces filtres.',
      pestanas: { total: 'Total', cpu: 'Processeur', ram: 'RAM', gpu: 'Carte graphique' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub : le test rapide de processeur, RAM et carte graphique. Chaque PC affiche son meilleur test dans chaque partie.',
      labInfo: 'BenchHub : chaque PC affiche son meilleur total.',
      antiguas: 'Anciennes versions', antiguasInfo: 'Tests faits avec des versions précédentes, avec leurs points de l’époque : ils ne se comparent pas aux actuels.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Processeur et RAM') + ' v' + a, g && 'Carte graphique v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Processeur ' + c + ' · RAM ' + r + ' · Carte graphique ' + g },
      tipos: { todos: 'Tous', sobremesa: 'Ordinateurs de bureau', portatil: 'Portables' },
      marcaCpu: 'Marque du processeur', modeloCpu: 'Modèle du processeur', marcaGpu: 'Marque de la carte graphique', modeloGpu: 'Modèle de la carte graphique',
      todas: 'Toutes', todos: 'Tous', quitar: 'Effacer les filtres', anonimo: 'Anonyme', creador: 'Créateur d’Arlequin GameHub',
      portatil: 'Portable', sistema: 'Système', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PC' },
      conApodo: 'Avec pseudo', sinOc: 'Sans OC', ventiladores: 'Ventilateurs', apodoInfo: 'Avec pseudo : seulement ceux qui ont un pseudo. Tous : les anonymes aussi.',
      actualizado: function (f) { return 'Mis à jour le ' + f },
    },
    it: {
      cargando: 'Caricamento dei risultati della community…', error: 'Impossibile caricare i risultati. Prova a ricaricare la pagina.',
      vacio: 'Ancora nessun test pubblicato.', nadie: 'Nessuno con questi filtri.',
      pestanas: { total: 'Totale', cpu: 'Processore', ram: 'RAM', gpu: 'Scheda video' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: il test veloce di processore, RAM e scheda video. Ogni PC mostra il suo miglior test in ogni parte.',
      labInfo: 'BenchHub: ogni PC mostra il suo miglior totale.',
      antiguas: 'Versioni precedenti', antiguasInfo: 'Test fatti con versioni precedenti, con i punti di allora: non si confrontano con quelli attuali.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Processore e RAM') + ' v' + a, g && 'Scheda video v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Processore ' + c + ' · RAM ' + r + ' · Scheda video ' + g },
      tipos: { todos: 'Tutti', sobremesa: 'Desktop', portatil: 'Portatili' },
      marcaCpu: 'Marca del processore', modeloCpu: 'Modello del processore', marcaGpu: 'Marca della scheda video', modeloGpu: 'Modello della scheda video',
      todas: 'Tutte', todos: 'Tutti', quitar: 'Togli i filtri', anonimo: 'Anonimo', creador: 'Creatore di Arlequin GameHub',
      portatil: 'Portatile', sistema: 'Sistema', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PC' },
      conApodo: 'Con nickname', sinOc: 'Senza OC', ventiladores: 'Ventole', apodoInfo: 'Con nickname: solo chi ha messo un nickname. Tutti: anche gli anonimi.',
      actualizado: function (f) { return 'Aggiornato il ' + f },
    },
    ja: {
      cargando: 'コミュニティの結果を読み込んでいます…', error: '結果を読み込めませんでした。ページを再読み込みしてください。',
      vacio: '公開されたテストはまだありません。', nadie: 'この条件に合う人はいません。',
      pestanas: { total: '合計', cpu: 'プロセッサー', ram: 'RAM', gpu: 'グラフィックス' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub：プロセッサー、RAM、グラフィックスのクイックテスト。各 PC の各部門のベストテストを表示します。',
      labInfo: 'BenchHub：各 PC のベスト合計を表示します。',
      antiguas: '旧バージョン', antiguasInfo: '以前のバージョンで行ったテストで、当時のスコアのままです。現在のものとは比較できません。',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'プロセッサーと RAM') + ' v' + a, g && 'グラフィックス v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'プロセッサー ' + c + ' · RAM ' + r + ' · グラフィックス ' + g },
      tipos: { todos: 'すべて', sobremesa: 'デスクトップ', portatil: 'ノートPC' },
      marcaCpu: 'プロセッサーのメーカー', modeloCpu: 'プロセッサーのモデル', marcaGpu: 'グラフィックスのメーカー', modeloGpu: 'グラフィックスのモデル',
      todas: 'すべて', todos: 'すべて', quitar: 'フィルターを解除', anonimo: '匿名', creador: 'Arlequin GameHub の作者',
      portatil: 'ノートPC', sistema: 'システム', puestos: function (n) { return n + ' 台の PC' },
      conApodo: 'ニックネームあり', sinOc: 'OCなし', ventiladores: 'ファン', apodoInfo: 'ニックネームあり：ニックネームを設定した人だけ。すべて：匿名の人も表示。',
      actualizado: function (f) { return f + ' 更新' },
    },
    pl: {
      cargando: 'Wczytywanie wyników społeczności…', error: 'Nie udało się wczytać wyników. Spróbuj odświeżyć stronę.',
      vacio: 'Nie ma jeszcze opublikowanych testów.', nadie: 'Nikt nie pasuje do tych filtrów.',
      pestanas: { total: 'Razem', cpu: 'Procesor', ram: 'RAM', gpu: 'Grafika' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: szybki test procesora, RAM i grafiki. Każdy komputer pokazuje swój najlepszy test w każdej części.',
      labInfo: 'BenchHub: każdy komputer pokazuje swój najlepszy wynik łączny.',
      antiguas: 'Stare wersje', antiguasInfo: 'Testy z wcześniejszych wersji, z ówczesnymi punktami: nie porównuje się ich z obecnymi.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Procesor i RAM') + ' v' + a, g && 'Grafika v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Procesor ' + c + ' · RAM ' + r + ' · Grafika ' + g },
      tipos: { todos: 'Wszystkie', sobremesa: 'Stacjonarne', portatil: 'Laptopy' },
      marcaCpu: 'Marka procesora', modeloCpu: 'Model procesora', marcaGpu: 'Marka grafiki', modeloGpu: 'Model grafiki',
      todas: 'Wszystkie', todos: 'Wszystkie', quitar: 'Wyczyść filtry', anonimo: 'Anonim', creador: 'Twórca Arlequin GameHub',
      portatil: 'Laptop', sistema: 'System', puestos: function (n) { return n === 1 ? '1 komputer' : n + (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' komputery' : ' komputerów') },
      conApodo: 'Z pseudonimem', sinOc: 'Bez OC', ventiladores: 'Wentylatory', apodoInfo: 'Z pseudonimem: tylko osoby, które ustawiły pseudonim. Wszystkie: także anonimowe.',
      actualizado: function (f) { return 'Zaktualizowano ' + f },
    },
    ar: {
      cargando: 'جارٍ تحميل نتائج المجتمع…', error: 'تعذّر تحميل النتائج. جرّب إعادة تحميل الصفحة.',
      vacio: 'لا توجد اختبارات منشورة بعد.', nadie: 'لا أحد بهذه الفلاتر.',
      pestanas: { total: 'الإجمالي', cpu: 'المعالج', ram: 'RAM', gpu: 'الرسوميات' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: اختبار سريع للمعالج وذاكرة RAM والرسوميات. يعرض كل حاسوب أفضل اختبار له في كل جزء.',
      labInfo: 'BenchHub: يعرض كل حاسوب أفضل إجمالي له.',
      antiguas: 'إصدارات أقدم', antiguasInfo: 'اختبارات أُجريت بإصدارات سابقة وبنقاطها الأصلية: لا يمكن مقارنتها بالحالية.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'المعالج وRAM') + ' v' + a, g && 'الرسوميات' + ' v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'المعالج ' + c + ' · RAM ' + r + ' · الرسوميات ' + g },
      tipos: { todos: 'الكل', sobremesa: 'المكتبية', portatil: 'المحمولة' },
      marcaCpu: 'ماركة المعالج', modeloCpu: 'طراز المعالج', marcaGpu: 'ماركة الرسوميات', modeloGpu: 'طراز الرسوميات',
      todas: 'الكل', todos: 'الكل', quitar: 'مسح الفلاتر', anonimo: 'مجهول', creador: 'مبتكر Arlequin GameHub',
      portatil: 'محمول', sistema: 'النظام', puestos: function (n) { return n === 1 ? 'حاسوب واحد' : n === 2 ? 'حاسوبان' : n <= 10 ? n + ' حواسيب' : n + ' حاسوبًا' },
      conApodo: 'باسم مستعار', sinOc: 'بدون OC', ventiladores: 'المراوح', apodoInfo: 'باسم مستعار: فقط من حدّدوا اسمًا مستعارًا. الكل: يشمل المجهولين أيضًا.',
      actualizado: function (f) { return 'آخر تحديث: ' + f },
    },
    ca: {
      cargando: 'S’estan carregant els resultats de la comunitat…', error: 'No s’han pogut carregar els resultats. Prova de recarregar la pàgina.',
      vacio: 'Encara no hi ha proves publicades.', nadie: 'Ningú amb aquests filtres.',
      pestanas: { total: 'Total', cpu: 'Processador', ram: 'RAM', gpu: 'Gràfics' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: la prova ràpida del processador, la RAM i els gràfics. Cada PC mostra la seva millor prova de cada part.',
      labInfo: 'BenchHub: cada PC mostra el seu millor total.',
      antiguas: 'Versions antigues', antiguasInfo: 'Proves fetes amb versions anteriors, amb les puntuacions d’aleshores: no es poden comparar amb les actuals.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Processador i RAM') + ' v' + a, g && 'Gràfics' + ' v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Processador ' + c + ' · RAM ' + r + ' · Gràfics ' + g },
      tipos: { todos: 'Tots', sobremesa: 'De sobretaula', portatil: 'Portàtils' },
      marcaCpu: 'Marca del processador', modeloCpu: 'Model del processador', marcaGpu: 'Marca dels gràfics', modeloGpu: 'Model dels gràfics',
      todas: 'Tots', todos: 'Tots', quitar: 'Esborra els filtres', anonimo: 'Anònim', creador: 'Creador d’Arlequin GameHub',
      portatil: 'Portàtil', sistema: 'Sistema', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PC' },
      conApodo: 'Amb sobrenom', sinOc: 'Sense OC', ventiladores: 'Ventiladors', apodoInfo: 'Amb sobrenom: només qui n’ha posat un. Tots: també els anònims.',
      actualizado: function (f) { return 'Actualitzat el ' + f },
    },
    tr: {
      cargando: 'Topluluk sonuçları yükleniyor…', error: 'Sonuçlar yüklenemedi. Sayfayı yenilemeyi dene.',
      vacio: 'Henüz yayımlanmış test yok.', nadie: 'Bu filtrelerle kimse yok.',
      pestanas: { total: 'Toplam', cpu: 'İşlemci', ram: 'RAM', gpu: 'Grafik' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: işlemci, RAM ve grafik için hızlı test. Her bilgisayar her bölümdeki en iyi testini gösterir.',
      labInfo: 'BenchHub: her bilgisayar en iyi toplamını gösterir.',
      antiguas: 'Eski sürümler', antiguasInfo: 'Önceki sürümlerle yapılan, o günkü puanlarıyla testler: güncel olanlarla karşılaştırılamaz.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'İşlemci ve RAM') + ' v' + a, g && 'Grafik' + ' v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'İşlemci ' + c + ' · RAM ' + r + ' · Grafik ' + g },
      tipos: { todos: 'Tümü', sobremesa: 'Masaüstü', portatil: 'Dizüstü' },
      marcaCpu: 'İşlemci markası', modeloCpu: 'İşlemci modeli', marcaGpu: 'Grafik kartı markası', modeloGpu: 'Grafik kartı modeli',
      todas: 'Tümü', todos: 'Tümü', quitar: 'Filtreleri temizle', anonimo: 'Anonim', creador: 'Arlequin GameHub’ın yaratıcısı',
      portatil: 'Dizüstü', sistema: 'Sistem', puestos: function (n) { return n + ' PC' },
      conApodo: 'Takma adlı', sinOc: 'OC yok', ventiladores: 'Fanlar', apodoInfo: 'Takma adlı: yalnızca takma ad belirleyenler. Tümü: anonim olanlar da.',
      actualizado: function (f) { return f + ' tarihinde güncellendi' },
    },
    ko: {
      cargando: '커뮤니티 결과를 불러오는 중…', error: '결과를 불러오지 못했어요. 페이지를 새로고침해 보세요.',
      vacio: '아직 게시된 테스트가 없어요.', nadie: '이 필터에 해당하는 사람이 없어요.',
      pestanas: { total: '합계', cpu: '프로세서', ram: 'RAM', gpu: '그래픽' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: 프로세서, RAM, 그래픽을 빠르게 테스트해요. 각 PC는 부문별 최고 테스트를 보여줘요.',
      labInfo: 'BenchHub: 각 PC는 자신의 최고 합계를 보여줘요.',
      antiguas: '이전 버전', antiguasInfo: '이전 버전으로 실행한 테스트이며 당시 점수 그대로예요. 현재 점수와는 비교할 수 없어요.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : '프로세서 및 RAM') + ' v' + a, g && '그래픽' + ' v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return '프로세서 ' + c + ' · RAM ' + r + ' · 그래픽 ' + g },
      tipos: { todos: '전체', sobremesa: '데스크톱', portatil: '노트북' },
      marcaCpu: '프로세서 브랜드', modeloCpu: '프로세서 모델', marcaGpu: '그래픽 브랜드', modeloGpu: '그래픽 모델',
      todas: '전체', todos: '전체', quitar: '필터 지우기', anonimo: '익명', creador: 'Arlequin GameHub 제작자',
      portatil: '노트북', sistema: '시스템', puestos: function (n) { return 'PC ' + n + '대' },
      conApodo: '닉네임 있음', sinOc: 'OC 없음', ventiladores: '팬', apodoInfo: '닉네임 있음: 닉네임을 정한 사람만. 전체: 익명도 포함해요.',
      actualizado: function (f) { return f + ' 업데이트' },
    },
    uk: {
      cargando: 'Завантажуємо результати спільноти…', error: 'Не вдалося завантажити результати. Спробуйте оновити сторінку.',
      vacio: 'Тестів ще не опубліковано.', nadie: 'За цими фільтрами нікого немає.',
      pestanas: { total: 'Загалом', cpu: 'Процесор', ram: 'RAM', gpu: 'Графіка' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: швидкий тест процесора, RAM і графіки. Кожен ПК показує свій найкращий тест у кожній частині.',
      labInfo: 'BenchHub: кожен ПК показує свій найкращий загальний результат.',
      antiguas: 'Старіші версії', antiguasInfo: 'Тести, пройдені в попередніх версіях, зі своїми початковими балами: їх не можна порівнювати з поточними.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Процесор і RAM') + ' v' + a, g && 'Графіка v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Процесор ' + c + ' · RAM ' + r + ' · Графіка ' + g },
      tipos: { todos: 'Усі', sobremesa: 'Стаціонарні', portatil: 'Ноутбуки' },
      marcaCpu: 'Виробник процесора', modeloCpu: 'Модель процесора', marcaGpu: 'Виробник графіки', modeloGpu: 'Модель графіки',
      todas: 'Усі', todos: 'Усі', quitar: 'Скинути фільтри', anonimo: 'Анонім', creador: 'Автор Arlequin GameHub',
      portatil: 'Ноутбук', sistema: 'Система', puestos: function (n) { return n === 1 ? '1 ПК' : n + ' ПК' },
      conApodo: 'З нікнеймом', sinOc: 'Без OC', ventiladores: 'Вентилятори', apodoInfo: 'З нікнеймом: лише ті, хто його вказав. Усі: разом з анонімними.',
      actualizado: function (f) { return 'Оновлено ' + f },
    },
    hi: {
      cargando: 'कम्युनिटी के नतीजे लोड हो रहे हैं…', error: 'नतीजे लोड नहीं हो सके। पेज को दोबारा लोड करके देखें।',
      vacio: 'अभी तक कोई टेस्ट प्रकाशित नहीं हुआ है।', nadie: 'इन फ़िल्टर के साथ कोई नहीं है।',
      pestanas: { total: 'कुल', cpu: 'प्रोसेसर', ram: 'RAM', gpu: 'ग्राफ़िक्स' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: प्रोसेसर, RAM और ग्राफ़िक्स का तेज़ टेस्ट। हर PC का हर हिस्से में सबसे अच्छा टेस्ट दिखता है।',
      labInfo: 'BenchHub: हर PC का सबसे अच्छा कुल स्कोर दिखता है।',
      antiguas: 'पुराने वर्शन', antiguasInfo: 'पिछले वर्शन से किए गए टेस्ट, उस समय के स्कोर के साथ: इनकी तुलना मौजूदा स्कोर से नहीं की जा सकती।',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'प्रोसेसर और RAM') + ' v' + a, g && 'ग्राफ़िक्स v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'प्रोसेसर ' + c + ' · RAM ' + r + ' · ग्राफ़िक्स ' + g },
      tipos: { todos: 'सभी', sobremesa: 'डेस्कटॉप', portatil: 'लैपटॉप' },
      marcaCpu: 'प्रोसेसर का ब्रांड', modeloCpu: 'प्रोसेसर का मॉडल', marcaGpu: 'ग्राफ़िक्स का ब्रांड', modeloGpu: 'ग्राफ़िक्स का मॉडल',
      todas: 'सभी', todos: 'सभी', quitar: 'फ़िल्टर हटाएँ', anonimo: 'गुमनाम', creador: 'Arlequin GameHub के निर्माता',
      portatil: 'लैपटॉप', sistema: 'सिस्टम', puestos: function (n) { return n + ' PC' },
      conApodo: 'निकनेम वाले', sinOc: 'बिना OC', ventiladores: 'पंखे', apodoInfo: 'निकनेम वाले: सिर्फ़ वे लोग जिन्होंने निकनेम रखा है। सभी: गुमनाम लोग भी।',
      actualizado: function (f) { return f + ' को अपडेट किया गया' },
    },
    th: {
      cargando: 'กำลังโหลดผลจากชุมชน…', error: 'โหลดผลไม่ได้ ลองรีโหลดหน้าดู',
      vacio: 'ยังไม่มีการทดสอบที่เผยแพร่', nadie: 'ไม่มีใครตรงกับตัวกรองนี้',
      pestanas: { total: 'รวม', cpu: 'โปรเซสเซอร์', ram: 'แรม', gpu: 'กราฟิก' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: การทดสอบโปรเซสเซอร์ แรม และกราฟิกแบบเร็ว แต่ละพีซีแสดงผลที่ดีที่สุดของแต่ละส่วน',
      labInfo: 'BenchHub: แต่ละพีซีแสดงคะแนนรวมที่ดีที่สุด',
      antiguas: 'เวอร์ชันเก่า', antiguasInfo: 'การทดสอบด้วยเวอร์ชันก่อนหน้า พร้อมคะแนนของตอนนั้น: เทียบกับคะแนนปัจจุบันไม่ได้',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'โปรเซสเซอร์และแรม') + ' v' + a, g && 'กราฟิก v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'โปรเซสเซอร์ ' + c + ' · แรม ' + r + ' · กราฟิก ' + g },
      tipos: { todos: 'ทั้งหมด', sobremesa: 'เดสก์ท็อป', portatil: 'โน้ตบุ๊ก' },
      marcaCpu: 'ยี่ห้อโปรเซสเซอร์', modeloCpu: 'รุ่นโปรเซสเซอร์', marcaGpu: 'ยี่ห้อกราฟิก', modeloGpu: 'รุ่นกราฟิก',
      todas: 'ทั้งหมด', todos: 'ทั้งหมด', quitar: 'ล้างตัวกรอง', anonimo: 'ไม่ระบุชื่อ', creador: 'ผู้สร้าง Arlequin GameHub',
      portatil: 'โน้ตบุ๊ก', sistema: 'ระบบ', puestos: function (n) { return n + ' เครื่อง' },
      conApodo: 'มีชื่อเล่น', sinOc: 'ไม่ OC', ventiladores: 'พัดลม', apodoInfo: 'มีชื่อเล่น: เฉพาะคนที่ตั้งชื่อเล่น ทั้งหมด: รวมคนไม่ระบุชื่อด้วย',
      actualizado: function (f) { return 'อัปเดตเมื่อ ' + f },
    },
    id: {
      cargando: 'Memuat hasil komunitas…', error: "Hasil tidak dapat dimuat. Coba muat ulang halaman.",
      vacio: 'Belum ada tes yang dipublikasikan.', nadie: 'Tidak ada yang cocok dengan filter ini.',
      pestanas: { total: 'Total', cpu: 'Prosesor', ram: 'RAM', gpu: 'Grafis' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: tes cepat prosesor, RAM, dan grafis. Setiap PC menampilkan tes terbaiknya di tiap bagian.',
      labInfo: 'BenchHub: setiap PC menampilkan total terbaiknya.',
      antiguas: 'Versi lama', antiguasInfo: 'Tes yang dijalankan dengan versi sebelumnya, dengan skor aslinya: tidak sebanding dengan yang sekarang.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Prosesor dan RAM') + ' v' + a, g && 'Grafis v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Prosesor ' + c + ' · RAM ' + r + ' · Grafis ' + g },
      tipos: { todos: 'Semua', sobremesa: 'Desktop', portatil: 'Laptop' },
      marcaCpu: 'Merek prosesor', modeloCpu: 'Model prosesor', marcaGpu: 'Merek grafis', modeloGpu: 'Model grafis',
      todas: 'Semua', todos: 'Semua', quitar: 'Hapus filter', anonimo: 'Anonim', creador: 'Pembuat Arlequin GameHub',
      portatil: 'Laptop', sistema: 'Sistem', puestos: function (n) { return n === 1 ? '1 PC' : n + ' PC' },
      conApodo: 'Dengan nama panggilan', sinOc: 'Tanpa OC', ventiladores: 'Kipas', apodoInfo: 'Dengan nama panggilan: hanya orang yang mengatur nama panggilan. Semua: yang anonim juga.',
      actualizado: function (f) { return 'Diperbarui pada ' + f },
    },
    vi: {
      cargando: 'Đang tải kết quả của cộng đồng…', error: 'Không tải được kết quả. Hãy thử tải lại trang.',
      vacio: 'Chưa có bài thử nào được công bố.', nadie: 'Không có gì khớp với các bộ lọc này.',
      pestanas: { total: 'Tổng', cpu: 'Bộ xử lý', ram: 'RAM', gpu: 'Đồ họa' },
      modos: { hub: 'BenchHub', lab: 'BenchHub' },
      hubInfo: 'BenchHub: bài thử nhanh bộ xử lý, RAM và đồ họa. Mỗi máy hiện bài thử tốt nhất ở từng phần.',
      labInfo: 'BenchHub: mỗi máy hiện tổng điểm tốt nhất.',
      antiguas: 'Phiên bản cũ', antiguasInfo: 'Các bài thử chạy bằng phiên bản trước, với điểm gốc của chúng: không so được với các bài hiện tại.',
      version: function (a, g, lab) { return [a && (lab ? 'BenchHub' : 'Bộ xử lý và RAM') + ' v' + a, g && 'Đồ họa v' + g].filter(Boolean).join(' · ') },
      partes: function (c, r, g) { return 'Bộ xử lý ' + c + ' · RAM ' + r + ' · Đồ họa ' + g },
      tipos: { todos: 'Tất cả', sobremesa: 'Máy bàn', portatil: 'Laptop' },
      marcaCpu: 'Hãng bộ xử lý', modeloCpu: 'Mẫu bộ xử lý', marcaGpu: 'Hãng đồ họa', modeloGpu: 'Mẫu đồ họa',
      todas: 'Tất cả', todos: 'Tất cả', quitar: 'Xóa bộ lọc', anonimo: 'Ẩn danh', creador: 'Người tạo ra Arlequin GameHub',
      portatil: 'Laptop', sistema: 'Hệ thống', puestos: function (n) { return n + ' máy' },
      conApodo: 'Có biệt danh', sinOc: 'Không OC', ventiladores: 'Quạt', apodoInfo: 'Có biệt danh: chỉ những người đã đặt biệt danh. Tất cả: cả người ẩn danh.',
      actualizado: function (f) { return 'Cập nhật ngày ' + f },
    },
  }
  var lang = document.documentElement.lang
  var T = TEXTOS[lang] || TEXTOS.en
  var raiz = lang === 'es' ? '' : '../'
  var SQLJS = raiz + 'sqljs/' // sql.js 1.13.0 propio (sin CDN, 17-11-2026)

  // ---- AimHub (24-10-2026, pedido por el dueño) ----
  // Su ranking no va en la BD pública: lo publica Control Hub en Supabase (tabla `publico`, clave `aimhub`) después de
  // revisar cada partida, y se lee igual que lo lee GameHub, con la llave pública (solo deja leer lo público). Por modo y
  // duración: las 50 mejores (`top`, con su configuración) y todos los valores (`valores`). Se baja al abrir la pestaña.
  var AIM = {
    es: {
      titulo: 'Los que mejor apuntan de la comunidad',
      lema: 'Las mejores partidas de <b>AimHub</b> (Hubs → AimHub en GameHub): la mejor de cada jugador en cada modo y duración, revisadas antes de salir.',
      beta: 'beta', modos: { rejilla: 'Rejilla', flick: 'Flick', micro: 'Microajustes', orden: 'Orden', seguimiento: 'Seguimiento', reaccion: 'Reacción' },
      info: 'Con cada partida sale con qué se jugó: juego y sensibilidad, DPI, FOV y Hz de la pantalla. Reacción: la media de 5 rondas (menos es mejor).',
      nadie: 'Aún no hay nadie en este modo.', precision: 'precisión', porDiana: 'por diana', enDiana: 'en la diana', mejor: 'mejor', vertical: 'vertical',
      jugadores: function (n) { return n === 1 ? '1 jugador' : n + ' jugadores' },
    },
    en: {
      titulo: 'The best aimers in the community',
      lema: 'The best <b>AimHub</b> runs (Hubs → AimHub in GameHub): each player’s best in every mode and length, checked before they go up.',
      beta: 'beta', modos: { rejilla: 'Grid', flick: 'Flick', micro: 'Micro-adjust', orden: 'Order', seguimiento: 'Tracking', reaccion: 'Reaction' },
      info: 'Each run shows what it was played with: game and sensitivity, DPI, FOV and screen Hz. Reaction: the average of 5 rounds (lower is better).',
      nadie: 'Nobody in this mode yet.', precision: 'accuracy', porDiana: 'per target', enDiana: 'on target', mejor: 'best', vertical: 'vertical',
      jugadores: function (n) { return n === 1 ? '1 player' : n + ' players' },
    },
    'zh-CN': {
      titulo: '社区里枪法最好的玩家',
      lema: '<b>AimHub</b> 的最佳成绩（GameHub 中的 Hubs → AimHub）：每位玩家在每个模式和时长下的最好成绩，发布前经过审核。',
      beta: '测试版', modos: { rejilla: '网格', flick: '甩枪', micro: '微调', orden: '顺序', seguimiento: '跟枪', reaccion: '反应' },
      info: '每局成绩都会显示所用设置：游戏和灵敏度、DPI、FOV 和屏幕刷新率。反应：5 轮的平均值（越低越好）。',
      nadie: '这个模式还没有人。', precision: '命中率', porDiana: '每个靶子', enDiana: '在靶上', mejor: '最佳', vertical: '垂直',
      jugadores: function (n) { return n + ' 名玩家' },
    },
    ru: {
      titulo: 'Самые меткие в сообществе',
      lema: 'Лучшие игры в <b>AimHub</b> (Hubs → AimHub в GameHub): лучшая игра каждого игрока в каждом режиме и длительности, проверенная перед публикацией.',
      beta: 'бета', modos: { rejilla: 'Сетка', flick: 'Флик', micro: 'Микрокоррекция', orden: 'Порядок', seguimiento: 'Слежение', reaccion: 'Реакция' },
      info: 'У каждой игры видно, с чем она сыграна: игра и чувствительность, DPI, FOV и частота экрана. Реакция: среднее за 5 раундов (меньше — лучше).',
      nadie: 'В этом режиме пока никого нет.', precision: 'точность', porDiana: 'на мишень', enDiana: 'на мишени', mejor: 'лучшее', vertical: 'по вертикали',
      jugadores: function (n) { return 'Игроков: ' + n },
    },
    'pt-BR': {
      titulo: 'Quem mira melhor na comunidade',
      lema: 'As melhores partidas do <b>AimHub</b> (Hubs → AimHub no GameHub): a melhor de cada jogador em cada modo e duração, revisadas antes de sair.',
      beta: 'beta', modos: { rejilla: 'Grade', flick: 'Flick', micro: 'Microajustes', orden: 'Ordem', seguimiento: 'Rastreamento', reaccion: 'Reação' },
      info: 'Cada partida mostra com o que foi jogada: jogo e sensibilidade, DPI, FOV e Hz da tela. Reação: a média de 5 rodadas (menos é melhor).',
      nadie: 'Ainda não há ninguém neste modo.', precision: 'precisão', porDiana: 'por alvo', enDiana: 'no alvo', mejor: 'melhor', vertical: 'vertical',
      jugadores: function (n) { return n === 1 ? '1 jogador' : n + ' jogadores' },
    },
    de: {
      titulo: 'Die besten Schützen der Community',
      lema: 'Die besten Runden in <b>AimHub</b> (Hubs → AimHub in GameHub): die beste Runde jedes Spielers in jedem Modus und jeder Dauer, vor der Veröffentlichung geprüft.',
      beta: 'Beta', modos: { rejilla: 'Raster', flick: 'Flick', micro: 'Feinjustierung', orden: 'Reihenfolge', seguimiento: 'Tracking', reaccion: 'Reaktion' },
      info: 'Bei jeder Runde steht, womit sie gespielt wurde: Spiel und Empfindlichkeit, DPI, FOV und Hz des Bildschirms. Reaktion: der Schnitt aus 5 Runden (weniger ist besser).',
      nadie: 'In diesem Modus ist noch niemand.', precision: 'Genauigkeit', porDiana: 'pro Ziel', enDiana: 'im Ziel', mejor: 'Bestwert', vertical: 'vertikal',
      jugadores: function (n) { return n === 1 ? '1 Spieler' : n + ' Spieler' },
    },
    fr: {
      titulo: 'Les meilleurs viseurs de la communauté',
      lema: 'Les meilleures parties d’<b>AimHub</b> (Hubs → AimHub dans GameHub) : la meilleure de chaque joueur dans chaque mode et durée, vérifiées avant d’être publiées.',
      beta: 'bêta', modos: { rejilla: 'Grille', flick: 'Flick', micro: 'Micro-ajustements', orden: 'Ordre', seguimiento: 'Suivi', reaccion: 'Réaction' },
      info: 'Chaque partie indique avec quoi elle a été jouée : jeu et sensibilité, DPI, FOV et Hz de l’écran. Réaction : la moyenne de 5 manches (moins, c’est mieux).',
      nadie: 'Personne dans ce mode pour l’instant.', precision: 'précision', porDiana: 'par cible', enDiana: 'sur la cible', mejor: 'meilleur', vertical: 'vertical',
      jugadores: function (n) { return n === 1 ? '1 joueur' : n + ' joueurs' },
    },
    it: {
      titulo: 'I migliori a mirare della community',
      lema: 'Le migliori partite di <b>AimHub</b> (Hubs → AimHub in GameHub): la migliore di ogni giocatore in ogni modalità e durata, controllate prima di uscire.',
      beta: 'beta', modos: { rejilla: 'Griglia', flick: 'Flick', micro: 'Microregolazioni', orden: 'Ordine', seguimiento: 'Tracciamento', reaccion: 'Reazione' },
      info: 'Ogni partita mostra con cosa è stata giocata: gioco e sensibilità, DPI, FOV e Hz dello schermo. Reazione: la media di 5 round (meno è meglio).',
      nadie: 'Ancora nessuno in questa modalità.', precision: 'precisione', porDiana: 'per bersaglio', enDiana: 'sul bersaglio', mejor: 'migliore', vertical: 'verticale',
      jugadores: function (n) { return n === 1 ? '1 giocatore' : n + ' giocatori' },
    },
    ja: {
      titulo: 'コミュニティのエイム上位',
      lema: '<b>AimHub</b> のベスト記録（GameHub の Hubs → AimHub）：各モード・各時間での各プレイヤーのベスト。公開前に確認しています。',
      beta: 'ベータ', modos: { rejilla: 'グリッド', flick: 'フリック', micro: 'マイクロ調整', orden: '並び順', seguimiento: 'トラッキング', reaccion: '反応' },
      info: '各記録には、ゲームと感度、DPI、FOV、画面の Hz など、使った設定が表示されます。反応：5 ラウンドの平均（低いほど良い）。',
      nadie: 'このモードにはまだ誰もいません。', precision: '精度', porDiana: '／ターゲット', enDiana: 'ターゲット上', mejor: 'ベスト', vertical: '垂直',
      jugadores: function (n) { return n + ' 人のプレイヤー' },
    },
    pl: {
      titulo: 'Najlepiej celujący w społeczności',
      lema: 'Najlepsze rozgrywki w <b>AimHub</b> (Hubs → AimHub w GameHub): najlepsza każdego gracza w każdym trybie i czasie, sprawdzane przed publikacją.',
      beta: 'beta', modos: { rejilla: 'Siatka', flick: 'Flick', micro: 'Mikrokorekty', orden: 'Kolejność', seguimiento: 'Śledzenie', reaccion: 'Reakcja' },
      info: 'Przy każdej rozgrywce widać, na czym grano: gra i czułość, DPI, FOV i Hz ekranu. Reakcja: średnia z 5 rund (mniej znaczy lepiej).',
      nadie: 'W tym trybie jeszcze nikogo nie ma.', precision: 'celności', porDiana: 'na cel', enDiana: 'na celu', mejor: 'najlepszy', vertical: 'pionowo',
      jugadores: function (n) { return n === 1 ? '1 gracz' : n + (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' gracze' : ' graczy') },
    },
    ar: {
      titulo: 'أفضل المصوّبين في المجتمع',
      lema: 'أفضل جولات <b>AimHub</b> (Hubs ← AimHub في GameHub): أفضل نتيجة لكل لاعب في كل وضع ومدة، وتُراجَع قبل نشرها.',
      beta: 'beta', modos: { rejilla: 'الشبكة', flick: 'Flick', micro: 'ضبط دقيق', orden: 'الترتيب', seguimiento: 'التتبّع', reaccion: 'ردّ الفعل' },
      info: 'تعرض كل جولة ما لُعبت به: اللعبة والحساسية وDPI وFOV وتردد الشاشة. ردّ الفعل: متوسط 5 جولات (الأقل أفضل).',
      nadie: 'لا أحد في هذا الوضع بعد.', precision: 'الدقة', porDiana: 'لكل هدف', enDiana: 'على الهدف', mejor: 'الأفضل', vertical: 'عمودي',
      jugadores: function (n) { return n === 1 ? 'لاعب واحد' : n === 2 ? 'لاعبان' : n <= 10 ? n + ' لاعبين' : n + ' لاعبًا' },
    },
    ca: {
      titulo: 'Els millors apuntadors de la comunitat',
      lema: 'Les millors partides d’<b>AimHub</b> (Hubs → AimHub a GameHub): la millor de cada jugador en cada mode i durada, revisades abans de pujar-les.',
      beta: 'beta', modos: { rejilla: 'Graella', flick: 'Flick', micro: 'Microajust', orden: 'Ordre', seguimiento: 'Seguiment', reaccion: 'Reacció' },
      info: 'Cada partida mostra amb què es va jugar: joc i sensibilitat, DPI, FOV i Hz de la pantalla. Reacció: la mitjana de 5 rondes (com més baix, millor).',
      nadie: 'Encara no hi ha ningú en aquest mode.', precision: 'precisió', porDiana: 'per diana', enDiana: 'a la diana', mejor: 'millor', vertical: 'vertical',
      jugadores: function (n) { return n === 1 ? '1 jugador' : n + ' jugadors' },
    },
    tr: {
      titulo: 'Topluluğun en iyi nişancıları',
      lema: 'En iyi <b>AimHub</b> denemeleri (GameHub’da Hubs → AimHub): her oyuncunun her mod ve sürede en iyisi, yayımlanmadan önce kontrol edilir.',
      beta: 'beta', modos: { rejilla: 'Izgara', flick: 'Flick', micro: 'Mikro ayar', orden: 'Sıra', seguimiento: 'Takip', reaccion: 'Tepki' },
      info: 'Her deneme neyle oynandığını gösterir: oyun ve hassasiyet, DPI, FOV ve ekran Hz. Tepki: 5 turun ortalaması (düşük olan daha iyi).',
      nadie: 'Bu modda henüz kimse yok.', precision: 'isabet', porDiana: 'hedef başına', enDiana: 'hedefte', mejor: 'en iyi', vertical: 'dikey',
      jugadores: function (n) { return n + ' oyuncu' },
    },
    ko: {
      titulo: '커뮤니티 최고의 에이머',
      lema: '최고의 <b>AimHub</b> 기록(GameHub의 Hubs → AimHub): 모든 모드와 시간별로 각 플레이어의 최고 기록이며, 올리기 전에 검증해요.',
      beta: 'beta', modos: { rejilla: '그리드', flick: 'Flick', micro: '미세 조정', orden: '순서', seguimiento: '트래킹', reaccion: '반응' },
      info: '각 기록에는 플레이에 사용한 설정이 표시돼요: 게임과 감도, DPI, FOV, 화면 Hz. 반응: 5라운드 평균(낮을수록 좋아요).',
      nadie: '이 모드에는 아직 아무도 없어요.', precision: '정확도', porDiana: '표적당', enDiana: '표적 적중', mejor: '최고', vertical: '세로',
      jugadores: function (n) { return n + '명' },
    },
    uk: {
      titulo: 'Найкращі стрільці спільноти',
      lema: 'Найкращі заходи <b>AimHub</b> (Hubs → AimHub у GameHub): найкращий результат кожного гравця в кожному режимі й тривалості, перевірений перед публікацією.',
      beta: 'beta', modos: { rejilla: 'Сітка', flick: 'Flick', micro: 'Мікрокорекція', orden: 'Порядок', seguimiento: 'Стеження', reaccion: 'Реакція' },
      info: 'Кожен захід показує, з чим його пройдено: гру й чутливість, DPI, FOV і частоту екрана (Гц). Реакція: середнє з 5 раундів (чим менше, тим краще).',
      nadie: 'У цьому режимі ще нікого немає.', precision: 'точність', porDiana: 'на ціль', enDiana: 'у ціль', mejor: 'найкращий', vertical: 'вертикаль',
      jugadores: function (n) { return 'Гравців: ' + n },
    },
    hi: {
      titulo: 'कम्युनिटी के सबसे अच्छे निशानेबाज़',
      lema: '<b>AimHub</b> के सबसे अच्छे रन (GameHub में Hubs → AimHub): हर मोड और अवधि में हर खिलाड़ी का सबसे अच्छा रन, प्रकाशित होने से पहले जाँचा गया।',
      beta: 'beta', modos: { rejilla: 'ग्रिड', flick: 'Flick', micro: 'माइक्रो-एडजस्ट', orden: 'क्रम', seguimiento: 'ट्रैकिंग', reaccion: 'रिएक्शन' },
      info: 'हर रन के साथ दिखता है कि उसे किस सेटअप पर खेला गया: गेम और सेंसिटिविटी, DPI, FOV और स्क्रीन के Hz। रिएक्शन: 5 राउंड का औसत (कम होना बेहतर है)।',
      nadie: 'इस मोड में अभी कोई नहीं है।', precision: 'सटीकता', porDiana: 'प्रति टारगेट', enDiana: 'टारगेट पर', mejor: 'सर्वश्रेष्ठ', vertical: 'वर्टिकल',
      jugadores: function (n) { return n + ' खिलाड़ी' },
    },
    th: {
      titulo: 'คนเล็งแม่นที่สุดในชุมชน',
      lema: 'ผลที่ดีที่สุดของ <b>AimHub</b> (Hubs → AimHub ใน GameHub): ผลดีที่สุดของผู้เล่นแต่ละคนในทุกโหมดและความยาว ตรวจก่อนขึ้นตาราง',
      beta: 'beta', modos: { rejilla: 'Grid', flick: 'Flick', micro: 'ปรับเล็งละเอียด', orden: 'ตามลำดับ', seguimiento: 'Tracking', reaccion: 'ปฏิกิริยา' },
      info: 'แต่ละรอบบอกว่าเล่นด้วยอะไร: เกมและความไว, DPI, FOV และ Hz ของจอ ปฏิกิริยา: ค่าเฉลี่ย 5 รอบ (ยิ่งน้อยยิ่งดี)',
      nadie: 'ยังไม่มีใครในโหมดนี้', precision: 'ความแม่นยำ', porDiana: 'ต่อเป้า', enDiana: 'อยู่บนเป้า', mejor: 'ดีที่สุด', vertical: 'แนวตั้ง',
      jugadores: function (n) { return n + ' คน' },
    },
    id: {
      titulo: 'Pembidik terbaik di komunitas',
      lema: 'Latihan <b>AimHub</b> terbaik (Hubs → AimHub di GameHub): yang terbaik tiap pemain di setiap mode dan durasi, diperiksa sebelum dipublikasikan.',
      beta: 'beta', modos: { rejilla: 'Grid', flick: 'Flick', micro: 'Micro-adjust', orden: 'Urutan', seguimiento: 'Tracking', reaccion: 'Reaksi' },
      info: 'Setiap latihan menunjukkan apa yang dipakai: game dan sensitivitas, DPI, FOV, dan Hz layar. Reaksi: rata-rata 5 ronde (makin rendah makin baik).',
      nadie: 'Belum ada siapa pun di mode ini.', precision: 'akurasi', porDiana: 'per target', enDiana: 'di target', mejor: 'terbaik', vertical: 'vertikal',
      jugadores: function (n) { return n + ' pemain' },
    },
    vi: {
      titulo: 'Những tay ngắm giỏi nhất cộng đồng',
      lema: 'Những lượt chơi <b>AimHub</b> tốt nhất (Hubs → AimHub trong GameHub): lượt tốt nhất của mỗi người chơi ở từng chế độ và thời lượng, được xem xét trước khi công bố.',
      beta: 'beta', modos: { rejilla: 'Lưới', flick: 'Flick', micro: 'Vi chỉnh', orden: 'Theo thứ tự', seguimiento: 'Tracking', reaccion: 'Phản xạ' },
      info: 'Mỗi lượt cho biết đã chơi với những gì: game và độ nhạy, DPI, FOV và Hz của màn hình. Phản xạ: trung bình của 5 vòng (càng thấp càng tốt).',
      nadie: 'Chưa có ai ở chế độ này.', precision: 'chính xác', porDiana: 'mỗi mục tiêu', enDiana: 'trên mục tiêu', mejor: 'tốt nhất', vertical: 'dọc',
      jugadores: function (n) { return n + ' người chơi' },
    },
  }
  var A = AIM[lang] || AIM.en
  var AIM_URL = 'https://pkspmnhyllchgyfctmzt.supabase.co/rest/v1/publico?clave=eq.aimhub&select=datos'
  var LLAVE_PUBLICA = 'sb_publishable_XVN-ErEgZIgKVh6Ct1nYfg_9bSEyMXu'
  // Los colores y el orden de GameHub (AimHub.jsx); el Calentamiento no tiene ranking.
  var AIM_MODOS = [{ id: 'rejilla', color: '#ff9000' }, { id: 'flick', color: '#ff3b3b' }, { id: 'micro', color: '#3d9bff' },
    { id: 'orden', color: '#2ee6a0' }, { id: 'seguimiento', color: '#1de9d0' }, { id: 'reaccion', color: '#ffd23f' }]
  // El nombre de cada juego de AimHub (JUEGOS de src/aimhub.js en GameHub) y su unidad, si tiene.
  var JUEGOS = { cs2: 'Counter-Strike 2', valorant: 'VALORANT', apex: 'Apex Legends', overwatch2: 'Overwatch 2', fortnite: 'Fortnite %',
    cod: 'Call of Duty', r6: 'Rainbow Six Siege', thefinals: 'THE FINALS', marvelrivals: 'Marvel Rivals', deadlock: 'Deadlock', tf2: 'Team Fortress 2',
    titanfall2: 'Titanfall 2', destiny2: 'Destiny 2', rust: 'Rust', tarkov: 'Escape from Tarkov', csgo: 'CS:GO', cs16: 'Counter-Strike 1.6',
    halflife: 'Half-Life', l4d2: 'Left 4 Dead 2', portal2: 'Portal 2', gmod: "Garry's Mod", doometernal: 'DOOM Eternal', quake: 'Quake Champions',
    quakelive: 'Quake Live', kovaaks: "KovaaK's" }
  var aim // undefined: sin pedir · null: no se pudo · si no, el documento
  function pedirAim() {
    aim = false
    fetch(AIM_URL, plazo({ headers: { apikey: LLAVE_PUBLICA }, cache: 'no-cache' })).then(function (r) { if (!r.ok) throw r; return r.json() })
      .then(function (l) { aim = (l[0] && l[0].datos) || { categorias: {} } }).catch(function () { aim = null }).then(pintar)
  }

  // Como en GameHub: la columna de cada pestaña y su color.
  // (En BenchLab no hay best_*: cada PC sale con su mejor total, ordenado por la parte elegida.)
  var PESTANAS = [
    { id: 'total', marca: 'best_total', valor: 'total', color: '#ffd23f' },
    { id: 'cpu', marca: 'best_cpu', valor: 'cpu_score', color: '#ff9000' },
    { id: 'ram', marca: 'best_ram', valor: 'ram_score', color: '#3d9bff' },
    { id: 'gpu', marca: 'best_gpu', valor: 'gpu_score', color: '#2ee6a0' },
    // DirectX 12 (desde la 26.11.2.beta5): solo sale si alguna prueba lo lleva. `dx12` se calcula al cargar (puntosDx12).
    { id: 'dx12', marca: 'best_dx12', valor: 'dx12', color: '#4fc3ff' },
  ]
  // Los puntos de DirectX 12, como `puntosDx12` de BenchHub.jsx de GameHub (y `puntuar` de lab.rs): los FPS de la escena
  // por DirectX 12 frente a las referencias de Vulkan (`REF_GPU_RES`). Si cambian allí, aquí también.
  var REF_FPS = { '1080p': 295.5, '1440p': 223.0, '4k': 137.3 }
  function puntosDx12(data) {
    var d = {}; try { d = (typeof data === 'string' ? JSON.parse(data) : data) || {} } catch (e) { return null }
    var v = Object.keys(REF_FPS).map(function (id) { return Number(d['dx12.' + id + '.fps']) / REF_FPS[id] })
    return v.every(function (x) { return x > 0 }) ? Math.round(1000 * Math.exp(v.reduce(function (s, x) { return s + Math.log(x) }, 0) / v.length)) : null
  }
  // Desde la 26.10.4 BenchHub es una sola prueba (la que era BenchLab): solo su Hall of Fame.
  var MODOS = [{ id: 'lab', color: '#b06bff' }]
  // Las pruebas de versiones anteriores (old_version = 1) van aparte, por versión.
  function claveVersion(f) { return (f.lab_version != null ? f.lab_version : f.cpu_version != null ? f.cpu_version : '') + '|' + (f.gpu_version != null ? f.gpu_version : '') }
  var MARCAS = { AMD: '#ff3b3b', NVIDIA: '#76b900', Intel: '#3d9bff' }
  // Los procesadores de AMD, en su naranja (Ryzen); sus gráficas siguen en rojo (Radeon).
  var MARCAS_CPU = Object.assign({}, MARCAS, { AMD: '#ff8a00' })
  // «AMD Ryzen 7 9800X3D» → «Ryzen 7 9800X3D»; «NVIDIA GeForce RTX 4070» → «RTX 4070» (como GameHub).
  function corto(n) {
    return String(n || '').replace(/\((R|TM)\)|®|™/gi, '').replace(/\b(AMD|NVIDIA|Intel|GeForce|Radeon|Core)\b/g, '')
      .replace(/\b\d+(st|nd|rd|th) Gen\b/gi, '').replace(/\s+/g, ' ').trim() || '—'
  }
  // Solo «linux» o «windows» (va en una clase del HTML: nada que venga tal cual de la BD).
  function sistemaDe(f) { return f.os === 'linux' ? 'linux' : 'windows' }
  // «Ventiladores 80 %» si se pasó con los de la placa a un % fijo (ajuste «Ventiladores de la placa»; «auto» no sale).
  function ventiladoresDe(f) {
    var v = null; try { (typeof f.settings === 'string' ? JSON.parse(f.settings) : f.settings || []).forEach(function (a) { if (a[0] === 'Ventiladores de la placa') v = a[1] }) } catch (e) { /* nada */ }
    return v && v !== 'auto' ? v : null
  }
  // Linux: con qué Proton se pasó la prueba de DirectX 12 (ajuste «Proton (DirectX 12)», desde la 26.12.0.beta2).
  // «GE-Proton10-34» o «Proton 9.0» tal cual; si el nombre no dice «Proton», se le pone delante.
  function protonDe(f) {
    if (sistemaDe(f) !== 'linux') return null
    var v = null; try { (typeof f.settings === 'string' ? JSON.parse(f.settings) : f.settings || []).forEach(function (a) { if (a[0] === 'Proton (DirectX 12)') v = String(a[1] || '').trim() }) } catch (e) { /* nada */ }
    return v ? (/proton/i.test(v) ? v : 'Proton ' + v) : null
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  var num = new Intl.NumberFormat(lang)

  var caja = document.getElementById('hall')
  var filas = []
  var errorBench = false
  var lab = []
  var estado = { seccion: 'bench', aimModo: 'rejilla', aimDur: 60, aimBolas: 16, modo: 'lab', pestana: 'total', antigua: '', apodo: 'con', conOc: 'todos', sistema: 'todos', tipo: 'todos', marcaCpu: '', modeloCpu: '', marcaGpu: '', modeloGpu: '' }
  try { var g = JSON.parse(sessionStorage.getItem('hall') || 'null'); if (g) estado = Object.assign(estado, g) } catch (e) { /* sin almacenamiento */ }

  // Sin respuesta en 15 s se deja de esperar y se enseña el error (no «Cargando…» para siempre).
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

  caja.innerHTML = '<p class="hall-aviso">' + T.cargando + '</p>'
  cargarDatos().then(function (datos) {
    var m = datos.m
    try { filas = objetos(datos.tabla('bench_runs')) } catch (e) { filas = [] }
    try {
      lab = objetos(datos.tabla('lab_runs'))
      lab.forEach(function (f) { f.dx12 = puntosDx12(f.data) })
    } catch (e) { lab = [] }
    datos.cerrar()
    var f = String(m.published_at || '').slice(0, 10)
    if (f) document.getElementById('hall-fecha').textContent = T.actualizado(new Date(f + 'T12:00:00Z').toLocaleDateString(lang))
    pintar()
  }).catch(function () {
    errorBench = true
    // Si el fallo venía de pintar (una fila rara), que no se quede en «Cargando…»: el aviso de error, sin la lista.
    try { pintar() } catch (e) { caja.innerHTML = '<p class="hall-aviso">' + T.error + '</p>' }
  })

  function guardar() { try { sessionStorage.setItem('hall', JSON.stringify(estado)) } catch (e) { /* nada */ } }
  function unicos(l) { return l.filter(function (x, i) { return x && l.indexOf(x) === i }).sort(function (a, b) { return corto(a).localeCompare(corto(b), lang, { numeric: true }) }) }
  function opciones(valores, elegido, todos, nombre) {
    return '<option value="">' + todos + '</option>' + valores.map(function (v) {
      return '<option value="' + esc(v) + '"' + (v === elegido ? ' selected' : '') + '>' + esc(nombre ? nombre(v) : v) + '</option>'
    }).join('')
  }

  // Arriba, BenchHub (los PCs) o AimHub (la puntería); el título y el texto de la página cambian con la pestaña.
  var cabeza = document.querySelector('.cabeza-pagina h1'), lema = document.querySelector('.cabeza-pagina .lema')
  var original = [cabeza.innerHTML, lema.innerHTML]
  function secciones() {
    var enAim = estado.seccion === 'aim'
    cabeza.innerHTML = enAim ? A.titulo : original[0]
    lema.innerHTML = enAim ? A.lema : original[1]
    return '<div class="hall-pestanas hall-modos">' + [['bench', 'BenchHub', '#b06bff'], ['aim', 'AimHub', '#ff5fb8']].map(function (x) {
      return '<button type="button" data-seccion="' + x[0] + '" style="--c:' + x[2] + '"' + (x[0] === estado.seccion ? ' class="activa"' : '') + '>' + x[1] + '</button>'
    }).join('') + '</div>'
  }
  function enlazarSecciones() {
    caja.querySelectorAll('[data-seccion]').forEach(function (b) { b.onclick = function () { estado.seccion = b.getAttribute('data-seccion'); guardar(); pintar() } })
  }

  function pintar() {
    if (estado.seccion === 'aim') {
      try { return pintarAim() } catch (e) { caja.innerHTML = secciones() + '<p class="hall-aviso">' + T.error + '</p>'; enlazarSecciones(); return }
    }
    if (!filas.length && !lab.length) { caja.innerHTML = secciones() + '<p class="hall-aviso">' + (errorBench ? T.error : T.vacio) + '</p>'; enlazarSecciones(); return }
    estado.modo = 'lab'
    if (estado.pestana === 'lab') estado.pestana = 'total'
    var enLab = estado.modo === 'lab'
    var p = PESTANAS.filter(function (x) { return x.id === estado.pestana })[0] || PESTANAS[0]
    var color = enLab && p.id === 'total' ? '#b06bff' : p.color
    var todas = enLab ? lab : filas
    var versiones = todas.filter(function (f) { return f.old_version }).map(claveVersion).filter(function (v, i, l) { return l.indexOf(v) === i })
    if (estado.antigua && versiones.indexOf(estado.antigua) < 0) estado.antigua = ''
    // Windows y Linux del mismo PC son dos entradas (`os`; sin él, de antes del 02-11-2026, Windows).
    var ocDe = function (f) { if (f._oc === undefined) f._oc = window.FABRICA ? window.FABRICA.ocDeFila(f) : null; return f._oc }
    var porTipo = function (f) { return (estado.apodo === 'todos' || String(f.nickname || '').trim()) &&
      (estado.conOc === 'todos' || !f.cpu_model || !ocDe(f) || ocDe(f).hay === (estado.conOc === 'con')) && (estado.sistema === 'todos' || sistemaDe(f) === estado.sistema) && (estado.tipo === 'todos' || (estado.tipo === 'portatil') === !!f.laptop) }
    var deLaPestana = todas.filter(function (f) { return estado.antigua ? f.old_version && claveVersion(f) === estado.antigua : !f.old_version })
      .filter(function (f) { return (enLab || f[p.marca]) && f[p.valor] != null && porTipo(f) })
    // Los modelos que se ofrecen son los de la marca elegida (si hay).
    var marcasCpu = unicos(deLaPestana.map(function (f) { return f.cpu_brand }))
    var marcasGpu = unicos(deLaPestana.map(function (f) { return f.gpu_brand }))
    var modelosCpu = unicos(deLaPestana.filter(function (f) { return !estado.marcaCpu || f.cpu_brand === estado.marcaCpu }).map(function (f) { return f.cpu_model }))
    var modelosGpu = unicos(deLaPestana.filter(function (f) { return !estado.marcaGpu || f.gpu_brand === estado.marcaGpu }).map(function (f) { return f.gpu_model }))
    if (estado.modeloCpu && modelosCpu.indexOf(estado.modeloCpu) < 0) estado.modeloCpu = ''
    if (estado.modeloGpu && modelosGpu.indexOf(estado.modeloGpu) < 0) estado.modeloGpu = ''
    var lista = deLaPestana.filter(function (f) {
      return (!estado.marcaCpu || f.cpu_brand === estado.marcaCpu) && (!estado.modeloCpu || f.cpu_model === estado.modeloCpu) &&
        (!estado.marcaGpu || f.gpu_brand === estado.marcaGpu) && (!estado.modeloGpu || f.gpu_model === estado.modeloGpu)
    }).sort(function (a, b) { return b[p.valor] - a[p.valor] })
    var filtrando = estado.marcaCpu || estado.modeloCpu || estado.marcaGpu || estado.modeloGpu

    var html = secciones()
    html += MODOS.length < 2 ? '' : '<div class="hall-pestanas hall-modos">' + MODOS.map(function (x) {
      return '<button type="button" data-modo="' + x.id + '" style="--c:' + x.color + '"' + (x.id === estado.modo ? ' class="activa"' : '') + '>' + T.modos[x.id] + '</button>'
    }).join('') + '</div>'
    html += '<div class="hall-pestanas" role="tablist">' + PESTANAS.filter(function (x) { return x.id !== 'dx12' || x.id === p.id || lab.some(function (f) { return !f.old_version && f.dx12 != null }) }).map(function (x) {
      var c = enLab && x.id === 'total' ? '#b06bff' : x.color
      return '<button type="button" role="tab" data-pestana="' + x.id + '" style="--c:' + c + '"' + (x.id === p.id ? ' class="activa" aria-selected="true"' : ' aria-selected="false"') + '>' + (T.pestanas[x.id] || 'DirectX 12') + '</button>'
    }).join('') +
      (versiones.length ? '<button type="button" class="hall-antiguas' + (estado.antigua ? ' activa' : '') + '" data-antiguas>' + T.antiguas + '</button>' : '') + '</div>'
    html += '<p class="hall-info">' + (enLab ? T.labInfo : T.hubInfo) + '</p>'
    if (estado.antigua) {
      html += '<p class="hall-info">' + T.antiguasInfo + '</p><div class="hall-tipos hall-versiones">' + versiones.map(function (v) {
        var x = v.split('|')
        return '<button type="button" data-version="' + esc(v) + '"' + (v === estado.antigua ? ' class="activo"' : '') + '>' + esc(T.version(x[0], x[1], enLab)) + '</button>'
      }).join('') + '</div>'
    }
    html += '<div class="cristal hall-filtros">' +
      '<div class="hall-tipos" title="' + esc(T.apodoInfo) + '">' + [['con', T.conApodo], ['todos', T.todos]].map(function (x) {
        return '<button type="button" data-apodo="' + x[0] + '"' + (x[0] === estado.apodo ? ' class="activo"' : '') + '>' + x[1] + '</button>'
      }).join('') + '</div>' +
      '<div class="hall-tipos">' + [['todos', T.todos], ['sin', T.sinOc], ['con', 'OC']].map(function (x) {
        return '<button type="button" data-oc="' + x[0] + '"' + (x[0] === estado.conOc ? ' class="activo"' : '') + '>' + x[1] + '</button>'
      }).join('') + '</div>' +
      '<div class="hall-tipos">' + [['todos', T.todos], ['windows', 'Windows'], ['linux', 'Linux']].map(function (x) {
        return '<button type="button" data-sistema="' + x[0] + '"' + (x[0] === estado.sistema ? ' class="activo"' : '') + '>' + x[1] + '</button>'
      }).join('') + '</div>' +
      '<div class="hall-tipos">' + ['todos', 'sobremesa', 'portatil'].map(function (t) {
        return '<button type="button" data-tipo="' + t + '"' + (t === estado.tipo ? ' class="activo"' : '') + '>' + T.tipos[t] + '</button>'
      }).join('') + '</div>' +
      '<label>' + T.marcaCpu + '<select data-filtro="marcaCpu">' + opciones(marcasCpu, estado.marcaCpu, T.todas) + '</select></label>' +
      '<label>' + T.modeloCpu + '<select data-filtro="modeloCpu">' + opciones(modelosCpu, estado.modeloCpu, T.todos, corto) + '</select></label>' +
      '<label>' + T.marcaGpu + '<select data-filtro="marcaGpu">' + opciones(marcasGpu, estado.marcaGpu, T.todas) + '</select></label>' +
      '<label>' + T.modeloGpu + '<select data-filtro="modeloGpu">' + opciones(modelosGpu, estado.modeloGpu, T.todos, corto) + '</select></label>' +
      (filtrando ? '<button type="button" class="hall-quitar" data-quitar>✕ ' + T.quitar + '</button>' : '') +
      '</div>'
    html += '<p class="hall-cuenta">' + T.puestos(lista.length) + '</p>'
    if (!lista.length) html += '<p class="hall-aviso">' + T.nadie + '</p>'
    else {
      html += '<ol class="hall-lista">' + lista.map(function (f, i) {
        var puesto = i + 1
        var ram = [f.ram_gb && f.ram_gb + ' GB', f.ram_type && (f.ram_mts ? f.ram_type + '-' + f.ram_mts : f.ram_type), enLab && f.ram_timings && 'CL' + f.ram_timings].filter(Boolean).join(' ')
        var piezas = [
          f.cpu_model && '<span style="color:' + (MARCAS_CPU[f.cpu_brand] || 'inherit') + '">' + esc(corto(f.cpu_model)) + '</span>',
          f.gpu_model && '<span style="color:' + (MARCAS[f.gpu_brand] || 'inherit') + '">' + esc(corto(f.gpu_model)) + '</span>',
          ram && esc(ram),
          f.laptop ? esc(T.portatil) : '',
        ].filter(Boolean).join(' · ')
        return '<li class="cristal' + (f.creator ? ' creador' : '') + '" data-pos="' + esc(f.position) + '" tabindex="0" role="button" aria-haspopup="dialog" title="' + esc(N.ver) + '">' +
          '<span class="puesto' + (puesto <= 3 ? ' podio p' + puesto : '') + '">' + (puesto <= 3 ? '🏆' : puesto) + '</span>' +
          '<span class="quien"><b>' + (f.nickname ? esc(f.nickname) : '<i>' + T.anonimo + '</i>') + '</b>' +
            // El sistema, en color, a la derecha del nombre.
            '<span class="sistema ' + sistemaDe(f) + '">' + (sistemaDe(f) === 'linux' ? 'Linux' : 'Windows') + '</span>' +
            (f.creator ? '<span class="insignia">★ ' + T.creador + '</span>' : '') +
            (ocDe(f) && ocDe(f).hay ? '<span class="insignia" style="color:#ff3d9a">OC</span>' : '') +
            // En la pestaña DirectX 12, el Proton con el que se pasó (solo Linux).
            (p.id === 'dx12' && protonDe(f) ? '<span class="insignia" style="color:#4fc3ff;text-transform:none">' + esc(protonDe(f)) + '</span>' : '') +
            (ventiladoresDe(f) ? '<span class="insignia" style="color:#1de9d0">' + esc(T.ventiladores + ' ' + ventiladoresDe(f)) + '</span>' : '') +
            '<span class="piezas">' + piezas + '</span>' +
            (enLab && f.cpu_score != null ? '<span class="piezas">' + esc(T.partes(num.format(f.cpu_score), num.format(f.ram_score), num.format(f.gpu_score))) + '</span>' : '') +
            '</span>' +
          '<span class="puntos" style="color:' + color + '">' + num.format(Math.round(f[p.valor])) + '</span>' +
          '</li>'
      }).join('') + '</ol>'
    }
    caja.innerHTML = html
    enlazarSecciones()

    // Pulsar una prueba: la ventana con todo lo suyo, para compararla con otras.
    caja.querySelectorAll('[data-pos]').forEach(function (li) {
      var abrirla = function () { var pos = Number(li.getAttribute('data-pos')); var f = todas.filter(function (x) { return x.position === pos })[0]; if (f) abrir(f) }
      li.onclick = abrirla
      li.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirla() } }
    })
    caja.querySelectorAll('[data-pestana]').forEach(function (b) { b.onclick = function () { estado.pestana = b.getAttribute('data-pestana'); guardar(); pintar() } })
    caja.querySelectorAll('[data-modo]').forEach(function (b) { b.onclick = function () { estado.modo = b.getAttribute('data-modo'); estado.antigua = ''; guardar(); pintar() } })
    caja.querySelectorAll('[data-version]').forEach(function (b) { b.onclick = function () { estado.antigua = b.getAttribute('data-version'); guardar(); pintar() } })
    var va = caja.querySelector('[data-antiguas]')
    if (va) va.onclick = function () { estado.antigua = estado.antigua ? '' : versiones[0]; guardar(); pintar() }
    caja.querySelectorAll('[data-tipo]').forEach(function (b) { b.onclick = function () { estado.tipo = b.getAttribute('data-tipo'); guardar(); pintar() } })
    caja.querySelectorAll('[data-sistema]').forEach(function (b) { b.onclick = function () { estado.sistema = b.getAttribute('data-sistema'); guardar(); pintar() } })
    caja.querySelectorAll('[data-apodo]').forEach(function (b) { b.onclick = function () { estado.apodo = b.getAttribute('data-apodo'); guardar(); pintar() } })
    caja.querySelectorAll('[data-oc]').forEach(function (b) { b.onclick = function () { estado.conOc = b.getAttribute('data-oc'); guardar(); pintar() } })
    caja.querySelectorAll('[data-filtro]').forEach(function (s) {
      s.onchange = function () {
        var k = s.getAttribute('data-filtro')
        estado[k] = s.value
        if (k === 'marcaCpu') estado.modeloCpu = ''
        if (k === 'marcaGpu') estado.modeloGpu = ''
        guardar(); pintar()
      }
    })
    var q = caja.querySelector('[data-quitar]')
    if (q) q.onclick = function () { estado.marcaCpu = estado.modeloCpu = estado.marcaGpu = estado.modeloGpu = ''; guardar(); pintar() }
  }
  // AimHub: un modo (y su duración, menos en Reacción) y su ranking, como la pestaña Hall of Fame de AimHub en GameHub.
  function pintarAim() {
    var html = secciones()
    if (aim === undefined) pedirAim()
    var m = AIM_MODOS.filter(function (x) { return x.id === estado.aimModo })[0] || AIM_MODOS[0]
    var menos = m.id === 'reaccion', orden = m.id === 'orden'
    if ([30, 60, 90].indexOf(estado.aimDur) < 0) estado.aimDur = 60
    if ([9, 16, 25].indexOf(estado.aimBolas) < 0) estado.aimBolas = 16
    html += '<div class="hall-pestanas" role="tablist">' + AIM_MODOS.map(function (x) {
      return '<button type="button" role="tab" data-aim-modo="' + x.id + '" style="--c:' + x.color + '"' + (x.id === m.id ? ' class="activa" aria-selected="true"' : ' aria-selected="false"') + '>' + A.modos[x.id] + '</button>'
    }).join('') + '</div>'
    if (!menos) html += '<div class="hall-tipos hall-versiones">' + (orden ? [9, 16, 25] : [30, 60, 90]).map(function (s) {
      var sel = orden ? s === estado.aimBolas : s === estado.aimDur
      return '<button type="button" data-aim-dur="' + s + '"' + (sel ? ' class="activo"' : '') + '>' + (orden ? Math.sqrt(s) + '×' + Math.sqrt(s) : s + ' s') + '</button>'
    }).join('') + '</div>'
    html += '<div class="hall-tipos" title="' + esc(T.apodoInfo) + '">' + [['con', T.conApodo], ['todos', T.todos]].map(function (x) {
      return '<button type="button" data-aim-apodo="' + x[0] + '"' + (x[0] === estado.apodo ? ' class="activo"' : '') + '>' + x[1] + '</button>'
    }).join('') + '</div>'
    html += '<p class="hall-info">' + A.info + '</p>'
    var datos = aim && aim.categorias && aim.categorias[menos ? 'reaccion' : m.id + ':' + (orden ? estado.aimBolas : estado.aimDur)]
    var top = ((datos && datos.top) || []).filter(function (f) { return estado.apodo === 'todos' || String(f.apodo || '').trim() })
    var n1 = function (v, d) { return v == null ? '—' : new Intl.NumberFormat(lang, { maximumFractionDigits: d || 0 }).format(Number(v)) }
    if (aim === undefined || aim === false) html += '<p class="hall-aviso">' + T.cargando + '</p>'
    else if (aim === null) html += '<p class="hall-aviso">' + T.error + '</p>'
    else if (!top.length) html += '<p class="hall-aviso">' + A.nadie + '</p>'
    else {
      html += '<p class="hall-cuenta">' + A.jugadores((datos.valores || top).length) + '</p><ol class="hall-lista">' + top.map(function (f, i) {
        var puesto = i + 1, c = f.config || {}
        var juego = Object.prototype.hasOwnProperty.call(JUEGOS, c.game) ? JUEGOS[c.game] : null
        var sens = juego && c.sens != null ? esc(juego.replace(' %', '')) + ' ' + n1(c.sens, 3) + (juego.slice(-2) === ' %' ? ' %' : '') : c.cm360 != null ? n1(c.cm360, 1) + ' cm/360°' : ''
        var config = [sens, c.dpi && n1(c.dpi) + ' DPI', c.vertical && Math.abs(c.vertical - 1) > 0.001 && A.vertical + ' ' + n1(c.vertical * 100) + ' %',
          c.fov && 'FOV ' + n1(c.fov) + '°', c.hz && n1(c.hz) + ' Hz'].filter(Boolean).join(' · ')
        var extra = menos ? A.mejor + ' ' + n1(f.mejor_ms) + ' ms'
          : m.id === 'seguimiento' ? n1(f.en_diana, 1) + ' % ' + A.enDiana
            : n1(f.precision, 1) + ' % ' + A.precision + ' · ' + n1(f.ms_diana) + ' ms ' + A.porDiana
        return '<li class="cristal' + (f.creador ? ' creador' : '') + '">' +
          '<span class="puesto' + (puesto <= 3 ? ' podio p' + puesto : '') + '">' + (puesto <= 3 ? '🏆' : puesto) + '</span>' +
          '<span class="quien"><b>' + (f.apodo ? esc(f.apodo) : '<i>' + T.anonimo + '</i>') + '</b>' +
            (f.creador ? '<span class="insignia">★ ' + T.creador + '</span>' : '') +
            '<span class="piezas">' + esc(extra) + '</span>' + (config ? '<span class="piezas">' + config + '</span>' : '') + '</span>' +
          '<span class="puntos" style="color:' + m.color + '">' + (orden ? n1(f.valor, 2) + ' s' : menos ? n1(f.valor) + ' ms' : n1(f.valor)) + '</span>' +
          '</li>'
      }).join('') + '</ol>'
    }
    caja.innerHTML = html
    enlazarSecciones()
    caja.querySelectorAll('[data-aim-modo]').forEach(function (b) { b.onclick = function () { estado.aimModo = b.getAttribute('data-aim-modo'); guardar(); pintar() } })
    caja.querySelectorAll('[data-aim-dur]').forEach(function (b) { b.onclick = function () { var v = Number(b.getAttribute('data-aim-dur')); if (estado.aimModo === 'orden') estado.aimBolas = v; else estado.aimDur = v; guardar(); pintar() } })
    caja.querySelectorAll('[data-aim-apodo]').forEach(function (b) { b.onclick = function () { estado.apodo = b.getAttribute('data-aim-apodo'); guardar(); pintar() } })
  }

  // ---- Ver una prueba y compararla con otras (hasta 4), como en GameHub ----

  var NOMBRES = {
    es: {
      ver: 'Ver la prueba y comparar', titulo: 'Pruebas del Hall of Fame', anadir: '+ Añadir otra para comparar', max: 'Como mucho 4 a la vez.',
      buscar: 'Buscar por apodo, procesador o gráfica', quitar: 'Quitar', cerrar: 'Cerrar',
      ayuda: 'En verde, la mejor de cada dato; el % es frente a la primera; en amarillo, lo que no es igual.',
      g: { puntos: 'Puntos', piezas: 'Piezas', cpu: 'Procesador', ram: 'RAM', gpu: 'Gráfica', ajustes: 'Ajustes' },
      f: { total: 'Total', cpu: 'Procesador', ram: 'RAM', gpu: 'Gráfica', nucleos: 'Núcleos / hilos', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'RAM de fábrica',
        portatil: 'Portátil', si: 'Sí', no: 'No', fecha: 'Fecha', version: 'Versión', isa: 'Instrucciones', driver: 'Driver',
        uno: '1 núcleo', todos: 'Todos los núcleos', mhz1: 'MHz con 1 núcleo', mhzN: 'MHz con todos', limite: 'Frenado por calor o energía', temp: 'Temperatura máxima',
        vatios: 'Consumo máximo', lectura: 'Lectura', escritura: 'Escritura', copia: 'Copia', latencia: 'Latencia', cache: 'Latencia a', fps: 'FPS',
        fps1: '1 % más lento', fps01: '0,1 % más lento', mhz: 'MHz', mhzMem: 'MHz de la memoria', consumoPct: 'Consumo (% del máximo)', uso: 'Uso',
        hilo1: '1 hilo', hilosN: 'todos los hilos', hilos: 'hilos', escalado: 'Escalado', nucleo: 'Núcleo', ancho: 'Lectura con' },
      pruebas: { comprimir: 'Comprimir', resumenes: 'Cifrar y resumir', fisica: 'Física', logica: 'Lógica', juego: 'Juego', vectorial: 'Vectorial' },
      datos: { un_nucleo: '1 núcleo (las 5 pruebas)', todos: 'Todos los núcleos (las 5 pruebas)', mhz_1: 'MHz con 1 hilo', entre_nucleos: 'Latencia entre núcleos (media)',
        entre_nucleos_max: 'Latencia entre núcleos (la peor)', entre_nucleos_ccd: 'Latencia entre núcleos del mismo CCD', pts_vatio: 'Puntos por vatio',
        lectura: 'Lectura', escritura: 'Escritura', copia: 'Copia', latencia: 'Latencia (1 GB)', latencia_carga: 'Latencia con carga', l1: 'Caché L1', l2: 'Caché L2', l3: 'Caché L3',
        lectura_1ccd: 'Lectura con un solo CCD', escritura_1ccd: 'Escritura con un solo CCD', copia_1ccd: 'Copia con un solo CCD',
        'vram.lectura': 'VRAM: lectura', 'vram.escritura': 'VRAM: escritura', 'vram.copia': 'VRAM: copia', 'vram.latencia': 'VRAM: latencia', 'vram.errores': 'VRAM: errores',
        tflops: 'Cálculo puro (FP32)', 'pcie.subida': 'PCIe: del PC a la gráfica', 'pcie.bajada': 'PCIe: de la gráfica al PC',
        fps: 'FPS', fps_1: '1 % más lento', fps_01: '0,1 % más lento', fps_vatio: 'FPS por vatio', mhz: 'MHz', temp: 'temperatura máxima', vatios: 'consumo máximo',
        hotspot: 'punto más caliente', vram_temp: 'temperatura de la memoria', voltaje: 'voltaje máximo' },
    },
    en: {
      ver: 'View the test and compare', titulo: 'Hall of Fame tests', anadir: '+ Add another to compare', max: 'At most 4 at a time.',
      buscar: 'Search by nickname, processor or graphics card', quitar: 'Remove', cerrar: 'Close',
      ayuda: 'In green, the best of each figure; the % is against the first one; in yellow, what differs.',
      g: { puntos: 'Points', piezas: 'Parts', cpu: 'Processor', ram: 'RAM', gpu: 'Graphics', ajustes: 'Settings' },
      f: { total: 'Total', cpu: 'Processor', ram: 'RAM', gpu: 'Graphics', nucleos: 'Cores / threads', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'Rated RAM speed',
        portatil: 'Laptop', si: 'Yes', no: 'No', fecha: 'Date', version: 'Version', isa: 'Instructions', driver: 'Driver',
        uno: '1 core', todos: 'All cores', mhz1: 'MHz on 1 core', mhzN: 'MHz on all cores', limite: 'Throttled by heat or power', temp: 'Peak temperature',
        vatios: 'Peak power', lectura: 'Read', escritura: 'Write', copia: 'Copy', latencia: 'Latency', cache: 'Latency at', fps: 'FPS',
        fps1: '1% low', fps01: '0.1% low', mhz: 'MHz', mhzMem: 'Memory MHz', consumoPct: 'Power (% of max)', uso: 'Usage',
        hilo1: '1 thread', hilosN: 'all threads', hilos: 'threads', escalado: 'Scaling', nucleo: 'Core', ancho: 'Read with' },
      pruebas: { comprimir: 'Compression', resumenes: 'Encryption and hashing', fisica: 'Physics', logica: 'Logic', juego: 'Game', vectorial: 'Vector' },
      datos: { un_nucleo: '1 core (all 5 tests)', todos: 'All cores (all 5 tests)', mhz_1: 'MHz on 1 thread', entre_nucleos: 'Core-to-core latency (average)',
        entre_nucleos_max: 'Core-to-core latency (worst)', entre_nucleos_ccd: 'Core-to-core latency within a CCD', pts_vatio: 'Points per watt',
        lectura: 'Read', escritura: 'Write', copia: 'Copy', latencia: 'Latency (1 GB)', latencia_carga: 'Latency under load', l1: 'L1 cache', l2: 'L2 cache', l3: 'L3 cache',
        lectura_1ccd: 'Read on a single CCD', escritura_1ccd: 'Write on a single CCD', copia_1ccd: 'Copy on a single CCD',
        'vram.lectura': 'VRAM: read', 'vram.escritura': 'VRAM: write', 'vram.copia': 'VRAM: copy', 'vram.latencia': 'VRAM: latency', 'vram.errores': 'VRAM: errors',
        tflops: 'Raw compute (FP32)', 'pcie.subida': 'PCIe: PC to graphics', 'pcie.bajada': 'PCIe: graphics to PC',
        fps: 'FPS', fps_1: '1% low', fps_01: '0.1% low', fps_vatio: 'FPS per watt', mhz: 'MHz', temp: 'peak temperature', vatios: 'peak power',
        hotspot: 'hotspot', vram_temp: 'memory temperature', voltaje: 'peak voltage' },
    },
    'zh-CN': {
      ver: '查看测试并比较', titulo: '名人堂测试', anadir: '+ 添加另一个进行比较', max: '最多同时 4 个。',
      buscar: '按昵称、处理器或显卡搜索', quitar: '移除', cerrar: '关闭',
      ayuda: '绿色为每项数据的最佳值；百分比相对于第一个；黄色表示不相同的项。',
      g: { puntos: '分数', piezas: '硬件', cpu: '处理器', ram: '内存', gpu: '显卡', ajustes: '设置' },
      f: { total: '总分', cpu: '处理器', ram: '内存', gpu: '显卡', nucleos: '核心 / 线程', vram: '显存', ramTxt: '内存', fabrica: '内存额定频率',
        portatil: '笔记本', si: '是', no: '否', fecha: '日期', version: '版本', isa: '指令集', driver: '驱动',
        uno: '单核', todos: '全核', mhz1: '单核频率', mhzN: '全核频率', limite: '因温度或功耗降频', temp: '最高温度',
        vatios: '最大功耗', lectura: '读取', escritura: '写入', copia: '复制', latencia: '延迟', cache: '延迟', fps: 'FPS',
        fps1: '1% 低帧', fps01: '0.1% 低帧', mhz: '频率', mhzMem: '显存频率', consumoPct: '功耗（最大值的百分比）', uso: '占用',
        hilo1: '1 线程', hilosN: '全部线程', hilos: '线程', escalado: '扩展', nucleo: '核心', ancho: '读取' },
      pruebas: { comprimir: '压缩', resumenes: '加密和哈希', fisica: '物理', logica: '逻辑', juego: '游戏', vectorial: '向量' },
      datos: { un_nucleo: '单核（全部 5 项）', todos: '全核（全部 5 项）', mhz_1: '单线程频率', entre_nucleos: '核心间延迟（平均）',
        entre_nucleos_max: '核心间延迟（最差）', entre_nucleos_ccd: '同一 CCD 内的核心间延迟', pts_vatio: '每瓦分数',
        lectura: '读取', escritura: '写入', copia: '复制', latencia: '延迟（1 GB）', latencia_carga: '负载下延迟', l1: 'L1 缓存', l2: 'L2 缓存', l3: 'L3 缓存',
        lectura_1ccd: '单 CCD 读取', escritura_1ccd: '单 CCD 写入', copia_1ccd: '单 CCD 复制',
        'vram.lectura': '显存：读取', 'vram.escritura': '显存：写入', 'vram.copia': '显存：复制', 'vram.latencia': '显存：延迟', 'vram.errores': '显存：错误',
        tflops: '纯计算（FP32）', 'pcie.subida': 'PCIe：电脑到显卡', 'pcie.bajada': 'PCIe：显卡到电脑',
        fps: 'FPS', fps_1: '1% 低帧', fps_01: '0.1% 低帧', fps_vatio: '每瓦 FPS', mhz: '频率', temp: '最高温度', vatios: '最大功耗',
        hotspot: '热点温度', vram_temp: '显存温度', voltaje: '最高电压' },
    },
    ja: {
      ver: 'テストを見て比較', titulo: 'Hall of Fame のテスト', anadir: '+ 比較するテストを追加', max: '一度に最大 4 つまで。',
      buscar: 'ニックネーム、プロセッサー、グラフィックスで検索', quitar: '削除', cerrar: '閉じる',
      ayuda: '緑は各項目のベスト、% は 1 つ目との比較、黄色は異なる点です。',
      g: { puntos: 'スコア', piezas: 'パーツ', cpu: 'プロセッサー', ram: 'RAM', gpu: 'グラフィックス', ajustes: '設定' },
      f: { total: '合計', cpu: 'プロセッサー', ram: 'RAM', gpu: 'グラフィックス', nucleos: 'コア / スレッド', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'RAM の定格速度',
        portatil: 'ノートPC', si: 'はい', no: 'いいえ', fecha: '日付', version: 'バージョン', isa: '命令セット', driver: 'ドライバー',
        uno: '1 コア', todos: '全コア', mhz1: '1 コアの MHz', mhzN: '全コアの MHz', limite: '熱または電力で制限', temp: '最高温度',
        vatios: '最大消費電力', lectura: '読み込み', escritura: '書き込み', copia: 'コピー', latencia: 'レイテンシ', cache: 'レイテンシ：', fps: 'FPS',
        fps1: '1% Low', fps01: '0.1% Low', mhz: 'MHz', mhzMem: 'メモリの MHz', consumoPct: '消費電力（最大比 %）', uso: '使用率',
        hilo1: '1 スレッド', hilosN: '全スレッド', hilos: 'スレッド', escalado: 'スケーリング', nucleo: 'コア', ancho: '読み込み：' },
      pruebas: { comprimir: '圧縮', resumenes: '暗号化とハッシュ', fisica: '物理演算', logica: 'ロジック', juego: 'ゲーム', vectorial: 'ベクトル' },
      datos: { un_nucleo: '1 コア（全 5 テスト）', todos: '全コア（全 5 テスト）', mhz_1: '1 スレッドの MHz', entre_nucleos: 'コア間レイテンシ（平均）',
        entre_nucleos_max: 'コア間レイテンシ（最悪）', entre_nucleos_ccd: 'CCD 内のコア間レイテンシ', pts_vatio: 'ワットあたりのスコア',
        lectura: '読み込み', escritura: '書き込み', copia: 'コピー', latencia: 'レイテンシ（1 GB）', latencia_carga: '負荷時のレイテンシ', l1: 'L1 キャッシュ', l2: 'L2 キャッシュ', l3: 'L3 キャッシュ',
        lectura_1ccd: '1 つの CCD での読み込み', escritura_1ccd: '1 つの CCD での書き込み', copia_1ccd: '1 つの CCD でのコピー',
        'vram.lectura': 'VRAM：読み込み', 'vram.escritura': 'VRAM：書き込み', 'vram.copia': 'VRAM：コピー', 'vram.latencia': 'VRAM：レイテンシ', 'vram.errores': 'VRAM：エラー',
        tflops: '演算性能（FP32）', 'pcie.subida': 'PCIe：PC からグラフィックスへ', 'pcie.bajada': 'PCIe：グラフィックスから PC へ',
        fps: 'FPS', fps_1: '1% Low', fps_01: '0.1% Low', fps_vatio: 'ワットあたりの FPS', mhz: 'MHz', temp: '最高温度', vatios: '最大消費電力',
        hotspot: 'ホットスポット', vram_temp: 'メモリ温度', voltaje: '最大電圧' },
    },
    pl: {
      ver: 'Zobacz test i porównaj', titulo: 'Testy z Hall of Fame', anadir: '+ Dodaj kolejny do porównania', max: 'Najwyżej 4 naraz.',
      buscar: 'Szukaj po pseudonimie, procesorze lub grafice', quitar: 'Usuń', cerrar: 'Zamknij',
      ayuda: 'Na zielono najlepszy wynik w każdej pozycji; % względem pierwszego; na żółto to, co się różni.',
      g: { puntos: 'Punkty', piezas: 'Podzespoły', cpu: 'Procesor', ram: 'RAM', gpu: 'Grafika', ajustes: 'Ustawienia' },
      f: { total: 'Razem', cpu: 'Procesor', ram: 'RAM', gpu: 'Grafika', nucleos: 'Rdzenie / wątki', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'Fabryczna prędkość RAM',
        portatil: 'Laptop', si: 'Tak', no: 'Nie', fecha: 'Data', version: 'Wersja', isa: 'Instrukcje', driver: 'Sterownik',
        uno: '1 rdzeń', todos: 'Wszystkie rdzenie', mhz1: 'MHz na 1 rdzeniu', mhzN: 'MHz na wszystkich', limite: 'Ograniczony przez temperaturę lub zasilanie', temp: 'Maks. temperatura',
        vatios: 'Maks. pobór mocy', lectura: 'Odczyt', escritura: 'Zapis', copia: 'Kopiowanie', latencia: 'Opóźnienie', cache: 'Opóźnienie przy', fps: 'FPS',
        fps1: '1% low', fps01: '0,1% low', mhz: 'MHz', mhzMem: 'MHz pamięci', consumoPct: 'Pobór (% maks.)', uso: 'Użycie',
        hilo1: '1 wątek', hilosN: 'wszystkie wątki', hilos: 'wątki', escalado: 'Skalowanie', nucleo: 'Rdzeń', ancho: 'Odczyt z' },
      pruebas: { comprimir: 'Kompresja', resumenes: 'Szyfrowanie i skróty', fisica: 'Fizyka', logica: 'Logika', juego: 'Gra', vectorial: 'Wektorowe' },
      datos: { un_nucleo: '1 rdzeń (wszystkie 5 testów)', todos: 'Wszystkie rdzenie (wszystkie 5 testów)', mhz_1: 'MHz na 1 wątku', entre_nucleos: 'Opóźnienie między rdzeniami (średnie)',
        entre_nucleos_max: 'Opóźnienie między rdzeniami (najgorsze)', entre_nucleos_ccd: 'Opóźnienie między rdzeniami w CCD', pts_vatio: 'Punkty na wat',
        lectura: 'Odczyt', escritura: 'Zapis', copia: 'Kopiowanie', latencia: 'Opóźnienie (1 GB)', latencia_carga: 'Opóźnienie pod obciążeniem', l1: 'Pamięć L1', l2: 'Pamięć L2', l3: 'Pamięć L3',
        lectura_1ccd: 'Odczyt na jednym CCD', escritura_1ccd: 'Zapis na jednym CCD', copia_1ccd: 'Kopiowanie na jednym CCD',
        'vram.lectura': 'VRAM: odczyt', 'vram.escritura': 'VRAM: zapis', 'vram.copia': 'VRAM: kopiowanie', 'vram.latencia': 'VRAM: opóźnienie', 'vram.errores': 'VRAM: błędy',
        tflops: 'Moc obliczeniowa (FP32)', 'pcie.subida': 'PCIe: z PC do grafiki', 'pcie.bajada': 'PCIe: z grafiki do PC',
        fps: 'FPS', fps_1: '1% low', fps_01: '0,1% low', fps_vatio: 'FPS na wat', mhz: 'MHz', temp: 'maks. temperatura', vatios: 'maks. pobór mocy',
        hotspot: 'hotspot', vram_temp: 'temperatura pamięci', voltaje: 'maks. napięcie' },
    },
    hi: {
      ver: 'टेस्ट देखें और तुलना करें', titulo: 'Hall of Fame के टेस्ट', anadir: '+ तुलना के लिए एक और जोड़ें', max: 'एक बार में ज़्यादा से ज़्यादा 4।',
      buscar: 'निकनेम, प्रोसेसर या ग्राफ़िक्स कार्ड से खोजें', quitar: 'हटाएँ', cerrar: 'बंद करें',
      ayuda: 'हरे रंग में हर आँकड़े का सबसे अच्छा मान; % पहले वाले के मुकाबले है; पीले रंग में वह जो अलग है।',
      g: { puntos: 'पॉइंट', piezas: 'पार्ट्स', cpu: 'प्रोसेसर', ram: 'RAM', gpu: 'ग्राफ़िक्स', ajustes: 'सेटिंग्स' },
      f: { total: 'कुल', cpu: 'प्रोसेसर', ram: 'RAM', gpu: 'ग्राफ़िक्स', nucleos: 'कोर / थ्रेड', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'RAM की रेटेड स्पीड',
        portatil: 'लैपटॉप', si: 'हाँ', no: 'नहीं', fecha: 'तारीख', version: 'वर्शन', isa: 'इंस्ट्रक्शन', driver: 'ड्राइवर',
        uno: '1 कोर', todos: 'सभी कोर', mhz1: '1 कोर पर MHz', mhzN: 'सभी कोर पर MHz', limite: 'गर्मी या पावर के कारण धीमा', temp: 'अधिकतम तापमान',
        vatios: 'अधिकतम पावर खपत', lectura: 'रीड', escritura: 'राइट', copia: 'कॉपी', latencia: 'लेटेंसी', cache: 'लेटेंसी, साइज़', fps: 'FPS',
        fps1: '1% low', fps01: '0.1% low', mhz: 'MHz', mhzMem: 'मेमोरी MHz', consumoPct: 'पावर (अधिकतम का %)', uso: 'उपयोग',
        hilo1: '1 थ्रेड', hilosN: 'सभी थ्रेड', hilos: 'थ्रेड', escalado: 'स्केलिंग', nucleo: 'कोर', ancho: 'रीड,' },
      pruebas: { comprimir: 'कंप्रेशन', resumenes: 'एन्क्रिप्शन और हैशिंग', fisica: 'फ़िज़िक्स', logica: 'लॉजिक', juego: 'गेम', vectorial: 'वेक्टर' },
      datos: { un_nucleo: '1 कोर (सभी 5 टेस्ट)', todos: 'सभी कोर (सभी 5 टेस्ट)', mhz_1: '1 थ्रेड पर MHz', entre_nucleos: 'कोर-टू-कोर लेटेंसी (औसत)',
        entre_nucleos_max: 'कोर-टू-कोर लेटेंसी (सबसे खराब)', entre_nucleos_ccd: 'एक CCD के अंदर कोर-टू-कोर लेटेंसी', pts_vatio: 'प्रति वाट पॉइंट',
        lectura: 'रीड', escritura: 'राइट', copia: 'कॉपी', latencia: 'लेटेंसी (1 GB)', latencia_carga: 'लोड में लेटेंसी', l1: 'L1 कैश', l2: 'L2 कैश', l3: 'L3 कैश',
        lectura_1ccd: 'एक ही CCD पर रीड', escritura_1ccd: 'एक ही CCD पर राइट', copia_1ccd: 'एक ही CCD पर कॉपी',
        'vram.lectura': 'VRAM: रीड', 'vram.escritura': 'VRAM: राइट', 'vram.copia': 'VRAM: कॉपी', 'vram.latencia': 'VRAM: लेटेंसी', 'vram.errores': 'VRAM: त्रुटियाँ',
        tflops: 'शुद्ध कंप्यूट (FP32)', 'pcie.subida': 'PCIe: PC से ग्राफ़िक्स कार्ड तक', 'pcie.bajada': 'PCIe: ग्राफ़िक्स कार्ड से PC तक',
        fps: 'FPS', fps_1: '1% low', fps_01: '0.1% low', fps_vatio: 'प्रति वाट FPS', mhz: 'MHz', temp: 'अधिकतम तापमान', vatios: 'अधिकतम पावर खपत',
        hotspot: 'हॉटस्पॉट', vram_temp: 'मेमोरी का तापमान', voltaje: 'अधिकतम वोल्टेज' },
    },
    th: {
      ver: 'ดูการทดสอบและเปรียบเทียบ', titulo: 'การทดสอบใน Hall of Fame', anadir: '+ เพิ่มอีกรายการเพื่อเปรียบเทียบ', max: 'ได้สูงสุดครั้งละ 4',
      buscar: 'ค้นตามชื่อเล่น โปรเซสเซอร์ หรือการ์ดจอ', quitar: 'เอาออก', cerrar: 'ปิด',
      ayuda: 'สีเขียวคือค่าที่ดีที่สุดของแต่ละรายการ % เทียบกับอันแรก สีเหลืองคือสิ่งที่ต่างกัน',
      g: { puntos: 'คะแนน', piezas: 'ชิ้นส่วน', cpu: 'โปรเซสเซอร์', ram: 'แรม', gpu: 'กราฟิก', ajustes: 'การตั้งค่า' },
      f: { total: 'รวม', cpu: 'โปรเซสเซอร์', ram: 'แรม', gpu: 'กราฟิก', nucleos: 'core / thread', vram: 'VRAM', ramTxt: 'แรม', fabrica: 'ความเร็วแรมจากโรงงาน',
        portatil: 'โน้ตบุ๊ก', si: 'ใช่', no: 'ไม่', fecha: 'วันที่', version: 'เวอร์ชัน', isa: 'ชุดคำสั่ง', driver: 'ไดรเวอร์',
        uno: '1 core', todos: 'ทุก core', mhz1: 'MHz เมื่อใช้ 1 core', mhzN: 'MHz เมื่อใช้ทุก core', limite: 'ลดความเร็วเพราะความร้อนหรือพลังงาน', temp: 'อุณหภูมิสูงสุด',
        vatios: 'การกินไฟสูงสุด', lectura: 'อ่าน', escritura: 'เขียน', copia: 'คัดลอก', latencia: 'latency', cache: 'latency ที่', fps: 'FPS',
        fps1: '1% low', fps01: '0.1% low', mhz: 'MHz', mhzMem: 'MHz ของหน่วยความจำ', consumoPct: 'การกินไฟ (% ของสูงสุด)', uso: 'การใช้งาน',
        hilo1: '1 thread', hilosN: 'ทุก thread', hilos: 'thread', escalado: 'การขยายตาม core', nucleo: 'Core', ancho: 'อ่านด้วย' },
      pruebas: { comprimir: 'บีบอัด', resumenes: 'เข้ารหัสและแฮช', fisica: 'ฟิสิกส์', logica: 'ตรรกะ', juego: 'เกม', vectorial: 'เวกเตอร์' },
      datos: { un_nucleo: '1 core (ครบ 5 การทดสอบ)', todos: 'ทุก core (ครบ 5 การทดสอบ)', mhz_1: 'MHz บน 1 thread', entre_nucleos: 'latency ระหว่าง core (เฉลี่ย)',
        entre_nucleos_max: 'latency ระหว่าง core (แย่สุด)', entre_nucleos_ccd: 'latency ระหว่าง core ภายใน CCD', pts_vatio: 'คะแนนต่อวัตต์',
        lectura: 'อ่าน', escritura: 'เขียน', copia: 'คัดลอก', latencia: 'latency (1 GB)', latencia_carga: 'latency ขณะมีโหลด', l1: 'แคช L1', l2: 'แคช L2', l3: 'แคช L3',
        lectura_1ccd: 'อ่านบน CCD เดียว', escritura_1ccd: 'เขียนบน CCD เดียว', copia_1ccd: 'คัดลอกบน CCD เดียว',
        'vram.lectura': 'VRAM: อ่าน', 'vram.escritura': 'VRAM: เขียน', 'vram.copia': 'VRAM: คัดลอก', 'vram.latencia': 'VRAM: latency', 'vram.errores': 'VRAM: ข้อผิดพลาด',
        tflops: 'กำลังคำนวณ (FP32)', 'pcie.subida': 'PCIe: พีซีไปการ์ดจอ', 'pcie.bajada': 'PCIe: การ์ดจอไปพีซี',
        fps: 'FPS', fps_1: '1% low', fps_01: '0.1% low', fps_vatio: 'FPS ต่อวัตต์', mhz: 'MHz', temp: 'อุณหภูมิสูงสุด', vatios: 'การกินไฟสูงสุด',
        hotspot: 'hotspot', vram_temp: 'อุณหภูมิหน่วยความจำ', voltaje: 'แรงดันสูงสุด' },
    },
    id: {
      ver: 'Lihat tes dan bandingkan', titulo: 'Tes Hall of Fame', anadir: '+ Tambah lagi untuk dibandingkan', max: 'Paling banyak 4 sekaligus.',
      buscar: 'Cari berdasarkan nama panggilan, prosesor, atau kartu grafis', quitar: 'Hapus', cerrar: 'Tutup',
      ayuda: 'Warna hijau: yang terbaik dari tiap angka; % dibandingkan dengan yang pertama; warna kuning: yang berbeda.',
      g: { puntos: 'Poin', piezas: 'Komponen', cpu: 'Prosesor', ram: 'RAM', gpu: 'Grafis', ajustes: 'Pengaturan' },
      f: { total: 'Total', cpu: 'Prosesor', ram: 'RAM', gpu: 'Grafis', nucleos: 'Inti / thread', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'Kecepatan RAM bawaan',
        portatil: 'Laptop', si: 'Ya', no: 'Tidak', fecha: 'Tanggal', version: 'Versi', isa: 'Instruksi', driver: 'Driver',
        uno: '1 inti', todos: 'Semua inti', mhz1: 'MHz pada 1 inti', mhzN: 'MHz pada semua inti', limite: 'Dibatasi panas atau daya', temp: 'Suhu puncak',
        vatios: 'Daya puncak', lectura: 'Baca', escritura: 'Tulis', copia: 'Salin', latencia: 'Latensi', cache: 'Latensi pada', fps: 'FPS',
        fps1: '1% low', fps01: '0,1% low', mhz: 'MHz', mhzMem: 'MHz memori', consumoPct: 'Daya (% dari maks)', uso: 'Penggunaan',
        hilo1: '1 thread', hilosN: 'semua thread', hilos: 'thread', escalado: 'Penskalaan', nucleo: 'Inti', ancho: 'Baca dengan' },
      pruebas: { comprimir: 'Kompresi', resumenes: 'Enkripsi dan hashing', fisica: 'Fisika', logica: 'Logika', juego: 'Game', vectorial: 'Vektor' },
      datos: { un_nucleo: '1 inti (semua 5 tes)', todos: 'Semua inti (semua 5 tes)', mhz_1: 'MHz pada 1 thread', entre_nucleos: 'Latensi antarinti (rata-rata)',
        entre_nucleos_max: 'Latensi antarinti (terburuk)', entre_nucleos_ccd: 'Latensi antarinti dalam satu CCD', pts_vatio: 'Poin per watt',
        lectura: 'Baca', escritura: 'Tulis', copia: 'Salin', latencia: 'Latensi (1 GB)', latencia_carga: 'Latensi saat berbeban', l1: 'Cache L1', l2: 'Cache L2', l3: 'Cache L3',
        lectura_1ccd: 'Baca pada satu CCD', escritura_1ccd: 'Tulis pada satu CCD', copia_1ccd: 'Salin pada satu CCD',
        'vram.lectura': 'VRAM: baca', 'vram.escritura': 'VRAM: tulis', 'vram.copia': 'VRAM: salin', 'vram.latencia': 'VRAM: latensi', 'vram.errores': 'VRAM: kesalahan',
        tflops: 'Komputasi mentah (FP32)', 'pcie.subida': 'PCIe: PC ke grafis', 'pcie.bajada': 'PCIe: grafis ke PC',
        fps: 'FPS', fps_1: '1% low', fps_01: '0,1% low', fps_vatio: 'FPS per watt', mhz: 'MHz', temp: 'suhu puncak', vatios: 'daya puncak',
        hotspot: 'hotspot', vram_temp: 'suhu memori', voltaje: 'tegangan puncak' },
    },
    vi: {
      ver: 'Xem các bài thử và so sánh', titulo: 'Bài thử Hall of Fame', anadir: '+ Thêm bài khác để so sánh', max: 'Tối đa 4 bài cùng lúc.',
      buscar: 'Tìm theo biệt danh, bộ xử lý hoặc card đồ họa', quitar: 'Bỏ', cerrar: 'Đóng',
      ayuda: 'Màu xanh lá: giá trị tốt nhất ở mỗi dòng; % so với bài đầu tiên; màu vàng: những gì khác nhau.',
      g: { puntos: 'Điểm', piezas: 'Linh kiện', cpu: 'Bộ xử lý', ram: 'RAM', gpu: 'Đồ họa', ajustes: 'Thiết lập' },
      f: { total: 'Tổng', cpu: 'Bộ xử lý', ram: 'RAM', gpu: 'Đồ họa', nucleos: 'Nhân / luồng', vram: 'VRAM', ramTxt: 'RAM', fabrica: 'RAM mặc định',
        portatil: 'Laptop', si: 'Có', no: 'Không', fecha: 'Ngày', version: 'Phiên bản', isa: 'Tập lệnh', driver: 'Driver',
        uno: '1 nhân', todos: 'Mọi nhân', mhz1: 'MHz với 1 nhân', mhzN: 'MHz với mọi nhân', limite: 'Bị giới hạn bởi nhiệt hoặc điện năng', temp: 'Nhiệt độ cao nhất',
        vatios: 'Điện năng cao nhất', lectura: 'Đọc', escritura: 'Ghi', copia: 'Sao chép', latencia: 'Độ trễ', cache: 'Độ trễ tại', fps: 'FPS',
        fps1: '1% thấp nhất', fps01: '0,1% thấp nhất', mhz: 'MHz', mhzMem: 'MHz bộ nhớ', consumoPct: 'Điện năng (% mức tối đa)', uso: 'Mức dùng',
        hilo1: '1 luồng', hilosN: 'mọi luồng', hilos: 'luồng', escalado: 'Mức mở rộng', nucleo: 'Nhân', ancho: 'Đọc bằng' },
      pruebas: { comprimir: 'Nén', resumenes: 'Mã hóa và băm', fisica: 'Vật lý', logica: 'Logic', juego: 'Game', vectorial: 'Vector' },
      datos: { un_nucleo: '1 nhân (cả 5 bài)', todos: 'Mọi nhân (cả 5 bài)', mhz_1: 'MHz với 1 luồng', entre_nucleos: 'Độ trễ giữa các nhân (trung bình)',
        entre_nucleos_max: 'Độ trễ giữa các nhân (tệ nhất)', entre_nucleos_ccd: 'Độ trễ giữa các nhân trong một CCD', pts_vatio: 'Điểm mỗi watt',
        lectura: 'Đọc', escritura: 'Ghi', copia: 'Sao chép', latencia: 'Độ trễ (1 GB)', latencia_carga: 'Độ trễ khi có tải', l1: 'Bộ nhớ đệm L1', l2: 'Bộ nhớ đệm L2', l3: 'Bộ nhớ đệm L3',
        lectura_1ccd: 'Đọc trên một CCD', escritura_1ccd: 'Ghi trên một CCD', copia_1ccd: 'Sao chép trên một CCD',
        'vram.lectura': 'VRAM: đọc', 'vram.escritura': 'VRAM: ghi', 'vram.copia': 'VRAM: sao chép', 'vram.latencia': 'VRAM: độ trễ', 'vram.errores': 'VRAM: lỗi',
        tflops: 'Tính toán thuần (FP32)', 'pcie.subida': 'PCIe: từ máy đến card', 'pcie.bajada': 'PCIe: từ card về máy',
        fps: 'FPS', fps_1: '1% thấp nhất', fps_01: '0,1% thấp nhất', fps_vatio: 'FPS mỗi watt', mhz: 'MHz', temp: 'nhiệt độ cao nhất', vatios: 'điện năng cao nhất',
        hotspot: 'điểm nóng', vram_temp: 'nhiệt độ bộ nhớ', voltaje: 'điện áp cao nhất' },
    },
  }
  var N = NOMBRES[lang] || NOMBRES.en
  var ISA = { avx512: 'AVX-512', avx2: 'AVX2', sse2: 'SSE2' }
  var RES = { '1080p': '1080p', '1440p': '1440p', '4k': '4K' }
  // Los ajustes que GameHub apunta en español: su nombre en cada idioma (los técnicos, como PPT o FCLK, se quedan).
  var AJ = {
    en: { 'Plan de energía': 'Power plan', 'Integridad de memoria': 'Memory integrity', 'Modo de juego': 'Game Mode', 'Programación de GPU por hardware': 'Hardware-accelerated GPU scheduling',
      'Núcleos / hilos': 'Cores / threads', 'Instrucciones': 'Instructions', 'Capacidad': 'Capacity', 'Módulos': 'Modules', 'RAM de fábrica': 'Rated RAM speed',
      'MHz todos': 'MHz all cores', 'Vcore máx.': 'Max Vcore', 'Temp. máx.': 'Max temp.', 'Consumo máx.': 'Max power', 'Temp. VRM máx.': 'Max VRM temp.',
      'PPT usado': 'PPT used', 'TDC usado': 'TDC used', 'EDC usado': 'EDC used', 'Temp. RAM máx.': 'Max RAM temp.', 'Gráfica MHz': 'GPU MHz',
      'Gráfica frenada por': 'GPU limited by', 'Límite de consumo de la gráfica': 'GPU power limit', 'Gráfica temp. máx.': 'GPU max temp.',
      'Gráfica punto caliente máx.': 'GPU max hotspot', 'Gráfica temp. memoria máx.': 'GPU max memory temp.', 'Gráfica voltaje máx.': 'GPU max voltage',
      'Gráfica consumo máx.': 'GPU max power', 'Gráfica ventilador máx.': 'GPU max fan speed', 'Ventiladores de la placa': 'Motherboard fans' },
    'zh-CN': { 'Plan de energía': '电源计划', 'Integridad de memoria': '内存完整性', 'Modo de juego': '游戏模式', 'Programación de GPU por hardware': '硬件加速 GPU 计划',
      'Núcleos / hilos': '核心 / 线程', 'Instrucciones': '指令集', 'Capacidad': '容量', 'Módulos': '内存条', 'RAM de fábrica': '内存额定频率',
      'MHz todos': '全核频率', 'Vcore máx.': '最高 Vcore', 'Temp. máx.': '最高温度', 'Consumo máx.': '最大功耗', 'Temp. VRM máx.': 'VRM 最高温度',
      'PPT usado': 'PPT 占用', 'TDC usado': 'TDC 占用', 'EDC usado': 'EDC 占用', 'Temp. RAM máx.': '内存最高温度', 'Gráfica MHz': '显卡频率',
      'Gráfica frenada por': '显卡受限于', 'Límite de consumo de la gráfica': '显卡功耗上限', 'Gráfica temp. máx.': '显卡最高温度',
      'Gráfica punto caliente máx.': '显卡最高热点温度', 'Gráfica temp. memoria máx.': '显存最高温度', 'Gráfica voltaje máx.': '显卡最高电压',
      'Gráfica consumo máx.': '显卡最大功耗', 'Gráfica ventilador máx.': '显卡最高风扇转速', 'Ventiladores de la placa': '主板风扇' },
    th: { 'Plan de energía': 'แผนการใช้พลังงาน', 'Integridad de memoria': 'ความสมบูรณ์ของหน่วยความจำ', 'Modo de juego': 'โหมดเกม', 'Programación de GPU por hardware': 'การจัดตาราง GPU ด้วยฮาร์ดแวร์',
      'Núcleos / hilos': 'core / thread', 'Instrucciones': 'ชุดคำสั่ง', 'Capacidad': 'ความจุ', 'Módulos': 'จำนวนแถว', 'RAM de fábrica': 'ความเร็วแรมจากโรงงาน',
      'MHz todos': 'MHz ทุก core', 'Vcore máx.': 'Vcore สูงสุด', 'Temp. máx.': 'อุณหภูมิสูงสุด', 'Consumo máx.': 'กินไฟสูงสุด', 'Temp. VRM máx.': 'อุณหภูมิ VRM สูงสุด',
      'PPT usado': 'PPT ที่ใช้', 'TDC usado': 'TDC ที่ใช้', 'EDC usado': 'EDC ที่ใช้', 'Temp. RAM máx.': 'อุณหภูมิแรมสูงสุด', 'Gráfica MHz': 'MHz ของ GPU',
      'Gráfica frenada por': 'GPU ถูกจำกัดโดย', 'Límite de consumo de la gráfica': 'ขีดจำกัดพลังงาน GPU', 'Gráfica temp. máx.': 'อุณหภูมิ GPU สูงสุด',
      'Gráfica punto caliente máx.': 'hotspot GPU สูงสุด', 'Gráfica temp. memoria máx.': 'อุณหภูมิหน่วยความจำ GPU สูงสุด', 'Gráfica voltaje máx.': 'แรงดัน GPU สูงสุด',
      'Gráfica consumo máx.': 'GPU กินไฟสูงสุด', 'Gráfica ventilador máx.': 'พัดลม GPU สูงสุด', 'Ventiladores de la placa': 'พัดลมเมนบอร์ด' },
    id: { 'Plan de energía': 'Rencana daya', 'Integridad de memoria': 'Integritas memori', 'Modo de juego': 'Game Mode', 'Programación de GPU por hardware': 'Penjadwalan GPU dipercepat perangkat keras',
      'Núcleos / hilos': 'Inti / thread', 'Instrucciones': 'Instruksi', 'Capacidad': 'Kapasitas', 'Módulos': 'Modul', 'RAM de fábrica': 'Kecepatan RAM bawaan',
      'MHz todos': 'MHz semua inti', 'Vcore máx.': 'Vcore maks.', 'Temp. máx.': 'Suhu maks.', 'Consumo máx.': 'Daya maks.', 'Temp. VRM máx.': 'Suhu VRM maks.',
      'PPT usado': 'PPT terpakai', 'TDC usado': 'TDC terpakai', 'EDC usado': 'EDC terpakai', 'Temp. RAM máx.': 'Suhu RAM maks.', 'Gráfica MHz': 'MHz grafis',
      'Gráfica frenada por': 'Grafis dibatasi oleh', 'Límite de consumo de la gráfica': 'Batas daya grafis', 'Gráfica temp. máx.': 'Suhu grafis maks.',
      'Gráfica punto caliente máx.': 'Hotspot grafis maks.', 'Gráfica temp. memoria máx.': 'Suhu memori grafis maks.', 'Gráfica voltaje máx.': 'Tegangan grafis maks.',
      'Gráfica consumo máx.': 'Daya grafis maks.', 'Gráfica ventilador máx.': 'Kecepatan kipas grafis maks.', 'Ventiladores de la placa': 'Kipas motherboard' },
    vi: { 'Plan de energía': 'Gói nguồn điện', 'Integridad de memoria': 'Tính toàn vẹn bộ nhớ', 'Modo de juego': 'Chế độ chơi game', 'Programación de GPU por hardware': 'Lập lịch GPU tăng tốc phần cứng',
      'Núcleos / hilos': 'Nhân / luồng', 'Instrucciones': 'Tập lệnh', 'Capacidad': 'Dung lượng', 'Módulos': 'Số thanh', 'RAM de fábrica': 'RAM mặc định',
      'MHz todos': 'MHz mọi nhân', 'Vcore máx.': 'Vcore tối đa', 'Temp. máx.': 'Nhiệt độ tối đa', 'Consumo máx.': 'Điện năng tối đa', 'Temp. VRM máx.': 'Nhiệt độ VRM tối đa',
      'PPT usado': 'PPT đã dùng', 'TDC usado': 'TDC đã dùng', 'EDC usado': 'EDC đã dùng', 'Temp. RAM máx.': 'Nhiệt độ RAM tối đa', 'Gráfica MHz': 'MHz của GPU',
      'Gráfica frenada por': 'GPU bị giới hạn bởi', 'Límite de consumo de la gráfica': 'Giới hạn điện năng GPU', 'Gráfica temp. máx.': 'Nhiệt độ GPU tối đa',
      'Gráfica punto caliente máx.': 'Điểm nóng GPU tối đa', 'Gráfica temp. memoria máx.': 'Nhiệt độ bộ nhớ GPU tối đa', 'Gráfica voltaje máx.': 'Điện áp GPU tối đa',
      'Gráfica consumo máx.': 'Điện năng GPU tối đa', 'Gráfica ventilador máx.': 'Tốc độ quạt GPU tối đa', 'Ventiladores de la placa': 'Quạt bo mạch chủ' },
  }
  function nombreAjuste(n) { return (AJ[lang] || (lang === 'es' ? {} : AJ.en))[n] || n }
  function json(t) { if (t == null || typeof t !== 'string') return t; try { return JSON.parse(t) } catch (e) { return null } }

  function nombreDato(id, isa) {
    var p = id.split('.'), D = N.datos
    if (p[0] === 'cpu') {
      if (N.pruebas[p[1]]) return N.pruebas[p[1]] + (p[1] === 'vectorial' && isa ? ' (' + (ISA[isa] || isa) + ')' : '') + ' · ' + (p[2] === '1' ? N.f.hilo1 : N.f.hilosN)
      return D[p[1]] || id
    }
    if (p[0] === 'ram') return D[p[1]] || id
    var resto = p.slice(1).join('.')
    if (D[resto] && !RES[p[1]]) return D[resto]
    return (RES[p[1]] || p[1]) + ' · ' + (D[p[2]] || p[2])
  }
  function unidadDe(id) {
    var p = id.split('.')
    if (p[0] === 'cpu') return p[1] === 'vectorial' ? 'GFLOPS' : p[1] === 'mhz_1' ? 'MHz' : p[1].indexOf('entre_nucleos') === 0 ? 'ns' : p[1] === 'pts_vatio' ? 'pts/W' : ''
    if (p[0] === 'ram') return /^(lectura|escritura|copia)/.test(p[1]) ? 'GB/s' : 'ns'
    if (p[1] === 'vram') return p[2] === 'latencia' ? 'ns' : p[2] === 'errores' ? '' : 'GB/s'
    if (p[1] === 'tflops') return 'TFLOPS'
    if (p[1] === 'pcie') return 'GB/s'
    return { fps: 'FPS', fps_1: 'FPS', fps_01: 'FPS', fps_vatio: 'FPS/W', mhz: 'MHz', temp: '°C', hotspot: '°C', vram_temp: '°C', vatios: 'W', voltaje: 'V' }[p[2]] || ''
  }
  // El orden de los datos de BenchLab, como en GameHub (la BD los guarda por orden alfabético).
  var ORDEN = ['cpu.comprimir', 'cpu.resumenes', 'cpu.fisica', 'cpu.logica', 'cpu.juego', 'cpu.vectorial', 'cpu.un_nucleo', 'cpu.todos', 'cpu.mhz_1',
    'cpu.entre_nucleos', 'cpu.pts_vatio', 'ram.lectura', 'ram.escritura', 'ram.copia', 'ram.latencia', 'ram.l1', 'ram.l2', 'ram.l3',
    'gpu.1080p', 'gpu.1440p', 'gpu.4k', 'gpu.vram', 'gpu.tflops', 'gpu.pcie']
  var SUB = ['fps', 'fps_1', 'fps_01', 'fps_vatio', 'mhz', 'temp', 'vatios', 'hotspot', 'vram_temp', 'voltaje']
  function orden(id) {
    var i = -1
    ORDEN.forEach(function (o, k) { if (i < 0 && (id === o || id.indexOf(o + '.') === 0 || id.indexOf(o + '_') === 0)) i = k })
    var p = id.split('.')
    var resto = p[0] === 'gpu' && RES[p[1]] ? SUB.indexOf(p[2]) : (p[2] === 'n' ? 1 : 0) + (/_1ccd|_ccd|_max|_carga/.test(id) ? 0.5 : 0)
    return (i < 0 ? 99 : i) * 100 + (resto < 0 ? 50 : resto)
  }
  function menosMejor(id) { return /latencia|entre_nucleos|hotspot|vram_temp|voltaje|\.temp$|\.vatios$|^ram\.l[123]$|errores|limite|temp_max|watts/.test(id) }
  var GRUPO_AJ = {
    ram: ['Capacidad', 'Módulos', 'RAM de fábrica', 'RAM', 'UCLK:MCLK', 'MCLK', 'UCLK', 'FCLK', 'VSOC', 'tCL-tRCD-tRP-tRAS', 'tRC', 'tRFC', 'tRFC (ns)', 'tRRDS', 'tRRDL', 'tFAW', 'tWTRS', 'tWTRL', 'tWR', 'tRTP', 'tCWL', 'GDM', 'Command Rate', 'Temp. RAM máx.'],
    gpu: ['VRAM', 'Driver', 'PCIe', 'Resizable BAR', 'Límite de consumo de la gráfica', 'Gráfica MHz', 'VRAM MHz', 'Gráfica frenada por'],
  }
  function grupoAjuste(n) { return GRUPO_AJ.ram.indexOf(n) >= 0 ? 'ram' : GRUPO_AJ.gpu.indexOf(n) >= 0 || n.indexOf('Gráfica ') === 0 ? 'gpu' : 'cpu' }

  // Todo lo que se sabe de una fila, en grupos de {k, texto, v (número) o t (texto), u (unidad), menos}.
  function datosDe(f, enLabFila) {
    var g = { puntos: [], piezas: [], cpu: [], ram: [], gpu: [], ajustes: [] }
    var n = function (grupo, k, texto, v, u, menos) { if (v != null && v !== '') g[grupo].push({ k: k, texto: texto, v: Number(v), u: u || '', menos: !!menos }) }
    var t = function (grupo, k, texto, v) { if (v != null && v !== '') g[grupo].push({ k: k, texto: texto, t: String(v) }) }
    n('puntos', 'p.total', N.f.total, f.total); n('puntos', 'p.cpu', N.f.cpu, f.cpu_score); n('puntos', 'p.ram', N.f.ram, f.ram_score); n('puntos', 'p.gpu', N.f.gpu, f.gpu_score)
    t('piezas', 'z.cpu', N.f.cpu, corto(f.cpu_model)); t('piezas', 'z.hilos', N.f.nucleos, f.cpu_cores ? f.cpu_cores + ' / ' + f.cpu_threads : null)
    t('piezas', 'z.gpu', N.f.gpu, corto(f.gpu_model)); t('piezas', 'z.vram', N.f.vram, f.gpu_vram_gb ? Math.round(f.gpu_vram_gb) + ' GB' : null)
    t('piezas', 'z.ram', N.f.ramTxt, [f.ram_gb && f.ram_gb + ' GB', f.ram_type && (f.ram_mts ? f.ram_type + '-' + f.ram_mts : f.ram_type), f.ram_timings && 'CL' + f.ram_timings].filter(Boolean).join(' '))
    t('piezas', 'z.fab', N.f.fabrica, f.ram_rated_mts ? f.ram_rated_mts + ' MT/s' + (f.ram_rated_cl ? ' CL' + f.ram_rated_cl : '') : null)
    t('piezas', 'z.isa', N.f.isa, f.isa ? ISA[f.isa] || f.isa : null)
    t('piezas', 'z.lap', N.f.portatil, f.laptop ? N.f.si : N.f.no)
    t('piezas', 'z.os', T.sistema, sistemaDe(f) === 'linux' ? 'Linux' : 'Windows')
    t('piezas', 'z.fecha', N.f.fecha, f.run_on)
    t('piezas', 'z.ver', N.f.version, enLabFila ? (f.lab_version != null ? 'BenchHub v' + f.lab_version : null) : [f.cpu_version != null && 'CPU v' + f.cpu_version, f.gpu_version != null && 'GPU v' + f.gpu_version].filter(Boolean).join(' · '))
    if (enLabFila) {
      var d = json(f.data) || {}
      Object.keys(d).sort(function (a, b) { return orden(a) - orden(b) }).forEach(function (id) {
        var grupo = id.split('.')[0]
        if (g[grupo]) n(grupo, 'd.' + id, nombreDato(id, f.isa), d[id], unidadDe(id), menosMejor(id))
      })
      var c = json(f.curves) || {}
      ;(c.threads || []).forEach(function (x) { n('cpu', 'th' + x[0], N.f.escalado + ' · ' + (x[0] === 1 ? N.f.hilo1 : x[0] + ' ' + N.f.hilos), x[1]) })
      ;(c.cores || []).forEach(function (x) { n('cpu', 'nu' + x[0], N.f.nucleo + ' #' + x[0], x[1]); n('cpu', 'nm' + x[0], N.f.nucleo + ' #' + x[0] + ' · MHz', x[2], 'MHz') })
      ;(c.bandwidth || []).forEach(function (x) { n('ram', 'bw' + x[0], N.f.ancho + ' ' + (x[0] === 1 ? N.f.hilo1 : x[0] + ' ' + N.f.hilos), x[1], 'GB/s') })
      ;(json(f.settings) || []).forEach(function (a) { t('ajustes', 'a.' + a[0], nombreAjuste(a[0]), a[1]) })
    } else {
      n('cpu', 'c.uno', N.f.uno, f.cpu_single); n('cpu', 'c.todos', N.f.todos, f.cpu_multi)
      ;(json(f.cpu_tests) || []).forEach(function (x) {
        n('cpu', 'c.' + x.id + '.1', (N.pruebas[x.id] || x.id) + ' · ' + N.f.hilo1, x.single)
        n('cpu', 'c.' + x.id + '.n', (N.pruebas[x.id] || x.id) + ' · ' + N.f.hilosN, x.multi)
      })
      n('cpu', 'c.mhz1', N.f.mhz1, f.cpu_mhz_single, 'MHz'); n('cpu', 'c.mhzN', N.f.mhzN, f.cpu_mhz_multi, 'MHz')
      n('cpu', 'c.limite', N.f.limite, f.cpu_limit_pct, '%', true); n('cpu', 'c.temp', N.f.temp, f.cpu_temp_max, '°C', true); n('cpu', 'c.vatios', N.f.vatios, f.cpu_watts_max, 'W', true)
      n('ram', 'r.lect', N.f.lectura, f.ram_read, 'GB/s'); n('ram', 'r.escr', N.f.escritura, f.ram_write, 'GB/s'); n('ram', 'r.copia', N.f.copia, f.ram_copy, 'GB/s')
      n('ram', 'r.lat', N.f.latencia, f.ram_latency, 'ns', true)
      ;(json(f.ram_caches) || []).forEach(function (x) { n('ram', 'r.c' + x.kb, N.f.cache + ' ' + (x.kb >= 1024 ? x.kb / 1024 + ' MB' : x.kb + ' KB'), x.ns, 'ns', true) })
      n('gpu', 'g.fps', N.f.fps, f.gpu_fps, 'FPS'); n('gpu', 'g.fps1', N.f.fps1, f.gpu_fps_1low, 'FPS')
      n('gpu', 'g.mhz', N.f.mhz, f.gpu_mhz, 'MHz'); n('gpu', 'g.mhzm', N.f.mhzMem, f.gpu_mem_mhz, 'MHz')
      n('gpu', 'g.temp', N.f.temp, f.gpu_temp_max, '°C', true); n('gpu', 'g.vatios', N.f.vatios, f.gpu_watts_max, 'W', true)
      n('gpu', 'g.pct', N.f.consumoPct, f.gpu_power_pct, '%', true); n('gpu', 'g.uso', N.f.uso, f.gpu_busy_pct, '%')
      t('gpu', 'g.driver', N.f.driver, f.gpu_driver)
    }
    return g
  }

  var comparando = []
  var eligiendo = false
  var busqueda = ''
  var capa = null, volverA = null
  function abrir(f) { comparando = [f]; eligiendo = false; busqueda = ''; pintarCapa() }
  function cerrar() {
    comparando = []
    if (capa) { capa.remove(); capa = null }
    document.removeEventListener('keydown', teclaCapa)
    // El foco vuelve a la fila desde la que se abrió.
    if (volverA && volverA.focus && document.contains(volverA)) volverA.focus()
    volverA = null
  }
  function teclaCapa(e) { if (e.key === 'Escape') cerrar(); else if (window.tabDentro) window.tabDentro(e, capa) }
  var COLORES = ['#ffd23f', '#1de9d0', '#ff5fb8', '#b06bff']
  function decimales(v) { return Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2 }
  var nf = function (v) { return new Intl.NumberFormat(lang, { maximumFractionDigits: decimales(v) }).format(v) }

  function pintarCapa() {
    if (!comparando.length) return cerrar()
    var enLabC = estado.modo === 'lab'
    var cols = comparando.map(function (f) { return datosDe(f, enLabC) })
    var grupos = ['puntos', 'piezas', 'cpu', 'ram', 'gpu', 'ajustes']
    var colorG = { puntos: '#b06bff', piezas: '#8a93b2', cpu: '#ff9000', ram: '#3d9bff', gpu: '#2ee6a0', ajustes: '#ff5fb8' }
    var plantilla = 'minmax(9rem,1.2fr) repeat(' + cols.length + ', minmax(0,1fr))'
    var h = '<div class="hall-capa-caja cristal" role="dialog" aria-modal="true" aria-label="' + esc(N.titulo) + '">' +
      '<div class="hall-capa-cabeza"><b>' + N.titulo + '</b><button type="button" class="hall-capa-x" data-cerrar aria-label="' + N.cerrar + '">✕</button></div>' +
      '<p class="hall-capa-ayuda">' + N.ayuda + '</p>'
    h += comparando.length < 4 ? '<button type="button" class="hall-capa-anadir" data-anadir>' + N.anadir + '</button>' : '<p class="hall-capa-ayuda">' + N.max + '</p>'
    // Las opciones del buscador: al escribir solo se cambia esta lista (no el cuadro, que cortaría el japonés, el chino o el coreano a medio escribir).
    function listaOpciones() {
      var usadas = comparando.map(function (f) { return f.position })
      var q = busqueda.trim().toLowerCase()
      // Con un sistema elegido (Windows o Linux), solo se compara con los de ese sistema.
      var opciones = (enLabC ? lab : filas).filter(function (f) { return usadas.indexOf(f.position) < 0 && (estado.sistema === 'todos' || sistemaDe(f) === estado.sistema) })
        .filter(function (f) { return !q || ((f.nickname || '') + ' ' + f.cpu_model + ' ' + f.gpu_model).toLowerCase().indexOf(q) >= 0 })
        .sort(function (a, b) { return (b.total || 0) - (a.total || 0) })
      return opciones.map(function (f) {
        return '<button type="button" data-elegir="' + esc(f.position) + '"><b>' + (f.nickname ? esc(f.nickname) : '<i>' + T.anonimo + '</i>') + '</b> <span>' + esc(corto(f.cpu_model)) + ' · ' + esc(corto(f.gpu_model)) +
          (f.old_version ? ' · ' + T.antiguas : '') + '</span><em>' + (f.total != null ? num.format(Math.round(f.total)) : '—') + '</em></button>'
      }).join('')
    }
    if (eligiendo) {
      h += '<div class="hall-capa-elegir"><input type="search" data-buscar aria-label="' + esc(N.buscar) + '" placeholder="' + esc(N.buscar) + '" value="' + esc(busqueda) + '"><div class="hall-capa-opciones">' +
        listaOpciones() + '</div></div>'
    }
    h += '<div class="hall-capa-tabla" tabindex="0"><div class="hall-capa-rejilla" style="grid-template-columns:' + plantilla + '"><span></span>' +
      comparando.map(function (f, i) {
        return '<div class="hall-capa-col" style="--c:' + COLORES[i] + '"><b>' + (f.nickname ? esc(f.nickname) : '<i>' + T.anonimo + '</i>') + '</b>' +
          (comparando.length > 1 ? '<button type="button" data-quitar-col="' + i + '" title="' + N.quitar + '">✕</button>' : '') +
          (f.creator ? '<span class="insignia">★ ' + T.creador + '</span>' : '') + '</div>'
      }).join('')
    grupos.forEach(function (gr) {
      var claves = []
      cols.forEach(function (c) { c[gr].forEach(function (x) { if (claves.indexOf(x.k) < 0) claves.push(x.k) }) })
      if (!claves.length) return
      h += '<p class="hall-capa-grupo" style="color:' + colorG[gr] + '">' + N.g[gr] + '</p>'
      claves.forEach(function (k) {
        var celdas = cols.map(function (c) { return c[gr].filter(function (x) { return x.k === k })[0] })
        var una = celdas.filter(Boolean)[0]
        h += '<span class="hall-capa-nombre" title="' + esc(una.texto) + '">' + esc(una.texto) + '</span>'
        if (una.t != null) {
          var distintos = celdas.map(function (x) { return x ? x.t : '' }).filter(function (v, i, l) { return v && l.indexOf(v) === i }).length > 1
          h += celdas.map(function (x) { return '<span class="hall-capa-v' + (distintos ? ' distinto' : '') + '" title="' + esc(x ? x.t : '') + '">' + (x ? esc(x.t) : '—') + '</span>' }).join('')
        } else {
          var vals = celdas.map(function (x) { return x ? x.v : null })
          var nums = vals.filter(function (v) { return v != null })
          var mejor = nums.length > 1 && nums.some(function (v) { return v !== nums[0] }) ? (una.menos ? Math.min.apply(null, nums) : Math.max.apply(null, nums)) : null
          h += vals.map(function (v, i) {
            if (v == null) return '<span class="hall-capa-v vacio">—</span>'
            var dif = i > 0 && vals[0] ? (v - vals[0]) / vals[0] * 100 : null
            var col = dif == null || Math.abs(dif) < 1.5 ? '' : ((una.menos ? dif < 0 : dif > 0) ? ' sube' : ' baja')
            return '<span class="hall-capa-v' + (v === mejor ? ' mejor' : '') + '">' + nf(v) + (una.u ? ' <small>' + una.u + '</small>' : '') +
              (dif != null && Math.abs(dif) >= 0.05 ? ' <small class="dif' + col + '">' + (dif > 0 ? '+' : '') + nf(dif) + '%</small>' : '') + '</span>'
          }).join('')
        }
      })
    })
    h += '</div></div></div>'
    if (!capa) {
      volverA = document.activeElement
      capa = document.createElement('div')
      capa.className = 'hall-capa'
      document.body.appendChild(capa)
      document.addEventListener('keydown', teclaCapa)
      capa.addEventListener('mousedown', function (e) { if (e.target === capa) cerrar() })
    }
    capa.innerHTML = h
    capa.querySelector('[data-cerrar]').onclick = cerrar
    // También al repintar (añadir o quitar uno): si no, el foco se cae a la página de detrás.
    capa.querySelector('[data-cerrar]').focus()
    var an = capa.querySelector('[data-anadir]')
    if (an) an.onclick = function () { eligiendo = !eligiendo; pintarCapa(); var b = capa.querySelector('[data-buscar]'); if (b) b.focus() }
    var bu = capa.querySelector('[data-buscar]')
    function enlazarOpciones() {
      capa.querySelectorAll('[data-elegir]').forEach(function (b) {
        b.onclick = function () {
          var pos = Number(b.getAttribute('data-elegir'))
          var f = (estado.modo === 'lab' ? lab : filas).filter(function (x) { return x.position === pos })[0]
          if (f) { comparando.push(f); eligiendo = false; busqueda = ''; pintarCapa() }
        }
      })
    }
    if (bu) bu.oninput = function () { busqueda = bu.value; capa.querySelector('.hall-capa-opciones').innerHTML = listaOpciones(); enlazarOpciones() }
    enlazarOpciones()
    capa.querySelectorAll('[data-quitar-col]').forEach(function (b) { b.onclick = function () { comparando.splice(Number(b.getAttribute('data-quitar-col')), 1); pintarCapa() } })
  }
})()
