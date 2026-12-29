/* ApazPlayer — Shared 11-language client-side i18n for platform subpages.
 * Shares localStorage key 'apaz-lang' with index.html so switching language
 * anywhere persists seamlessly across the entire site.
 */
(function () {
  var KEY = 'apaz-lang';
  var SUPPORTED = ['fr', 'en', 'es', 'pt', 'de', 'it', 'nl', 'pl', 'tr', 'ar', 'ja', 'zh', 'ru'];
  var NAMES = {
    fr: 'FR', en: 'EN', es: 'ES', pt: 'PT', de: 'DE',
    it: 'IT', nl: 'NL', ar: 'AR', ja: 'JA', zh: 'ZH', ru: 'RU'
  };

  function getStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  function detectLang() {
    var s = getStored();
    if (s && SUPPORTED.indexOf(s) > -1) return s;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(c) > -1) return c;
    }
    return 'en';
  }

  var NAV = {
    fr: { home: 'Accueil', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Revendeurs', portal: 'Portail Client', support: 'Support', privacy: 'Confidentialité', dl: 'Télécharger', dlPs5: 'Télécharger PS5', dlAnd: 'Télécharger APK', dlWin: 'Télécharger Windows', dlMac: 'Télécharger Mac', dlLin: 'Télécharger Linux', foot: 'Donnez des ailes à vos ambitions. Lecteur multimédia sombre et moderne pour PS5, Android TV, Windows, Samsung Tizen et LG webOS.', disc: 'Avertissement : ApazPlayer est exclusivement un lecteur logiciel. Il n’héberge, ne fournit ni ne vend aucune chaîne TV, contenu ou abonnement. Les utilisateurs ajoutent leurs propres playlists M3U ou Xtream légales.' },
    en: { home: 'Home', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Resellers', portal: 'Client Portal', support: 'Support', privacy: 'Privacy', dl: 'Download', dlPs5: 'Download PS5', dlAnd: 'Download APK', dlWin: 'Download Windows', dlMac: 'Download Mac', dlLin: 'Download Linux', foot: 'Give your ambitions wings. Modern dark media player for PS5, Android TV, Windows, Samsung Tizen & LG webOS.', disc: 'Disclaimer: ApazPlayer is exclusively a software media player. It does not host, provide, or sell any TV channels, media content, or subscriptions. Users bring their own legal M3U or Xtream playlists.' },
    es: { home: 'Inicio', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Revendedores', portal: 'Portal Cliente', support: 'Soporte', privacy: 'Privacidad', dl: 'Descargar', dlPs5: 'Descargar PS5', dlAnd: 'Descargar APK', dlWin: 'Descargar Windows', dlMac: 'Descargar Mac', dlLin: 'Descargar Linux', foot: 'Dale alas a tus ambiciones. Reproductor multimedia oscuro y moderno para PS5, Android TV, Windows, Samsung Tizen y LG webOS.', disc: 'Aviso: ApazPlayer es exclusivamente un reproductor multimedia. No aloja, proporciona ni vende canales, contenidos ni suscripciones. Los usuarios añaden sus propias listas M3U o Xtream legales.' },
    pt: { home: 'Início', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Revendedores', portal: 'Portal do Cliente', support: 'Suporte', privacy: 'Privacidade', dl: 'Baixar', dlPs5: 'Baixar PS5', dlAnd: 'Baixar APK', dlWin: 'Baixar Windows', dlMac: 'Baixar Mac', dlLin: 'Baixar Linux', foot: 'Dê asas às suas ambições. Reprodutor de mídia escuro e moderno para PS5, Android TV, Windows, Samsung Tizen e LG webOS.', disc: 'Aviso: ApazPlayer é exclusivamente um reprodutor de mídia. Não hospeda, fornece nem vende canais, conteúdos ou assinaturas. Os usuários adicionam suas próprias listas M3U ou Xtream legais.' },
    de: { home: 'Start', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Händler', portal: 'Kundenportal', support: 'Support', privacy: 'Datenschutz', dl: 'Download', dlPs5: 'PS5 laden', dlAnd: 'APK laden', dlWin: 'Windows laden', dlMac: 'Mac laden', dlLin: 'Linux laden', foot: 'Verleihen Sie Ihren Ambitionen Flügel. Moderner dunkler Mediaplayer für PS5, Android TV, Windows, Samsung Tizen & LG webOS.', disc: 'Hinweis: ApazPlayer ist ausschließlich ein Software-Mediaplayer. Er hostet, bietet oder verkauft keine TV-Sender, Inhalte oder Abonnements. Nutzer fügen ihre eigenen legalen M3U- oder Xtream-Listen hinzu.' },
    it: { home: 'Home', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Rivenditori', portal: 'Portale Clienti', support: 'Supporto', privacy: 'Privacy', dl: 'Scarica', dlPs5: 'Scarica PS5', dlAnd: 'Scarica APK', dlWin: 'Scarica Windows', dlMac: 'Scarica Mac', dlLin: 'Scarica Linux', foot: 'Dai le ali alle tue ambizioni. Lettore multimediale scuro e moderno per PS5, Android TV, Windows, Samsung Tizen e LG webOS.', disc: 'Avviso: ApazPlayer è esclusivamente un lettore multimediale software. Non ospita, fornisce né vende canali TV, contenuti o abbonamenti. Gli utenti aggiungono le proprie playlist M3U o Xtream legali.' },
    nl: { home: 'Home', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Resellers', portal: 'Klantportaal', support: 'Support', privacy: 'Privacy', dl: 'Download', dlPs5: 'PS5 downloaden', dlAnd: 'APK downloaden', dlWin: 'Windows downloaden', dlMac: 'Mac downloaden', dlLin: 'Linux downloaden', foot: 'Geef je ambities vleugels. Moderne donkere mediaspeler voor PS5, Android TV, Windows, Samsung Tizen & LG webOS.', disc: 'Disclaimer: ApazPlayer is uitsluitend een mediaspeler-software. Het host, levert of verkoopt geen tv-zenders, inhoud of abonnementen. Gebruikers voegen hun eigen legale M3U- of Xtream-lijsten toe.' },
    ar: { home: 'الرئيسية', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'الموزعون', portal: 'بوابة العميل', support: 'الدعم', privacy: 'الخصوصية', dl: 'تحميل', dlPs5: 'تحميل PS5', dlAnd: 'تحميل APK', dlWin: 'تحميل Windows', dlMac: 'تحميل Mac', dlLin: 'تحميل Linux', foot: 'امنح طموحاتك أجنحة. مشغل وسائط داكن وحديث لـ PS5 و Android TV و Windows و Samsung Tizen و LG webOS.', disc: 'تنويه: ApazPlayer هو برنامج مشغل وسائط فقط. لا يستضيف ولا يوفر ولا يبيع أي قنوات أو محتوى أو اشتراكات. يضيف المستخدمون قوائم M3U أو Xtream القانونية الخاصة بهم.' },
    ja: { home: 'ホーム', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: '販売店', portal: '顧客ポータル', support: 'サポート', privacy: 'プライバシー', dl: 'ダウンロード', dlPs5: 'PS5版', dlAnd: 'APK版', dlWin: 'Windows版', dlMac: 'Mac版', dlLin: 'Linux版', foot: 'PS5・Android TV・Windows・Samsung Tizen・LG webOS向けのモダンなダークメディアプレーヤー。', disc: '免責事項：ApazPlayerはソフトウェアメディアプレーヤー専用です。チャンネルやコンテンツ、サブスクリプションの提供・販売は一切行いません。' },
    zh: { home: '首页', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: '经销商', portal: '客户门户', support: '支持', privacy: '隐私', dl: '下载', dlPs5: '下载 PS5', dlAnd: '下载 APK', dlWin: '下载 Windows', dlMac: '下载 Mac', dlLin: '下载 Linux', foot: '适用于 PS5、Android TV、Windows、Samsung Tizen 和 LG webOS 的现代深色媒体播放器。', disc: '免责声明：ApazPlayer 仅为媒体播放器软件，不托管、提供或销售任何电视频道、内容或订阅。用户自行添加合法的 M3U 或 Xtream 播放列表。' },
    ru: { home: 'Главная', ps5: 'PS5', android: 'Android TV', win: 'Windows', tv: 'Smart TV', resellers: 'Реселлеры', portal: 'Портал клиента', support: 'Поддержка', privacy: 'Конфиденциальность', dl: 'Скачать', dlPs5: 'Скачать PS5', dlAnd: 'Скачать APK', dlWin: 'Скачать Windows', dlMac: 'Скачать Mac', dlLin: 'Скачать Linux', foot: 'Современный тёмный медиаплеер для PS5, Android TV, Windows, Samsung Tizen и LG webOS.', disc: 'Отказ от ответственности: ApazPlayer — это исключительно программный медиаплеер. Он не размещает, не предоставляет и не продаёт каналы, контент или подписки.' }
  };

  // Full translations for the key platform pages (exact copy by page slug)
  var PAGES = {
    ps5: {
      fr: {
        eyebrow: 'PS5 Homebrew · Disponible sur ProsperoStore · FW 4.xx → 14.42',
        h1: 'Le lecteur multimédia natif 4K pour <span class="grad-text">PS5 Jailbreak</span>',
        lead: 'Rendu OpenGL 4K 60fps natif, vraie sortie <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> et navigation DualSense fluide. Installez <strong>PPSA88127</strong> en 1 clic via <strong>ProsperoStore</strong>, scannez un QR code depuis votre téléphone et profitez de <strong>8 thèmes complets</strong>.',
        cta: ['Installer via ProsperoStore', 'Télécharger le build PS5 (.zip)', 'Portail d’activation QR'],
        chips: ['Disponible sur ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 thèmes complets', 'Pastille de mise à jour', '13 langues (dont RTL)'],
        s1k: 'Pensé pour la DualSense', s1h: 'Pourquoi les joueurs PS5 choisissent ApazPlayer', s1p: 'Conçu pour le grand écran du salon — zéro bidouille navigateur, zéro menu lent, zéro saisie pénible à la manette.',
        cards1: [
          ['4K HDR10, HLG & DV5 natifs', 'Moteur OpenGL 60fps avec bascule HDR10/HLG native, conversion GPU Dolby Vision Profile 5 et repli automatique en tone mapping SDR.'],
          ['8 thèmes complets & QR instantané', 'Alternez entre <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> et <strong>Aurore</strong> sur toute l’app, et ajoutez vos playlists M3U/Xtream en quelques secondes.'],
          ['Confidentialité AES-256 & 13 langues', 'Vos playlists restent locales et chiffrées. Support complet de 13 langues (dont arabe & hébreu RTL), EPG, catch-up, Multiview et pastille discrète de mise à jour.']
        ],
        callH: 'Prêt à équiper votre PS5 ?', callP: 'Profitez de 72h d’essai gratuit (+14 jours offerts dans l’Espace Membre) sans carte bancaire. Aussi disponible sur Android TV, Windows, Samsung Tizen et LG webOS.'
      },
      es: {
        eyebrow: 'PS5 Homebrew · Destacado en ProsperoStore · FW 4.xx → 14.42',
        h1: 'El reproductor nativo 4K para <span class="grad-text">PS5 con Jailbreak</span>',
        lead: 'Motor OpenGL nativo 4K 60fps, salida real <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> y navegación DualSense fluida. Instala <strong>PPSA88127</strong> en 1 clic con <strong>ProsperoStore</strong>, escanea un QR desde tu móvil y personaliza la app con <strong>8 temas completos</strong>.',
        cta: ['Instalar vía ProsperoStore', 'Descargar PS5 (.zip)', 'Portal de activación QR'],
        chips: ['En ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 temas completos', 'Aviso de actualización', '13 idiomas (incl. RTL)'],
        s1k: 'Diseñado para DualSense', s1h: 'Por qué los usuarios de PS5 eligen ApazPlayer', s1p: 'Creado para pantallas grandes: sin trucos de navegador, sin menús lentos y sin escribir URLs con el mando.',
        cards1: [
          ['4K HDR10, HLG y DV5 nativos', 'Motor OpenGL 60fps con cambio HDR10/HLG nativo, conversión GPU Dolby Vision Profile 5 y respaldo automático SDR.'],
          ['8 temas completos y QR instantáneo', 'Cambia entre <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> y <strong>Aurore</strong> en toda la app y añade listas M3U/Xtream en segundos.'],
          ['Privacidad AES-256 y 13 idiomas', 'Listas locales cifradas. 13 idiomas (árabe y hebreo RTL), EPG, catch-up, Multiview e indicador discreto de actualizaciones.']
        ],
        callH: '¿Listo para mejorar tu PS5?', callP: 'Prueba gratis de 72h (+14 días extra en el Área de Miembros) sin tarjeta. También en Android TV, Windows, Samsung Tizen y LG webOS.'
      },
      pt: {
        eyebrow: 'PS5 Homebrew · Em destaque na ProsperoStore · FW 4.xx → 14.42',
        h1: 'O player nativo 4K para <span class="grad-text">PS5 Jailbreak</span>',
        lead: 'Renderização OpenGL nativa 4K 60fps, saída real <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> e navegação DualSense fluida. Instale <strong>PPSA88127</strong> em 1 clique via <strong>ProsperoStore</strong>, escaneie o QR no celular e escolha entre <strong>8 temas completos</strong>.',
        cta: ['Instalar via ProsperoStore', 'Baixar PS5 (.zip)', 'Portal de ativação QR'],
        chips: ['Na ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 temas completos', 'Indicador de update', '13 idiomas (incl. RTL)'],
        s1k: 'Feito para DualSense', s1h: 'Por que usuários de PS5 escolhem o ApazPlayer', s1p: 'Criado para a TV da sala — sem menus lentos, sem navegador improvisado e sem digitar URLs no controle.',
        cards1: [
          ['4K HDR10, HLG e DV5 nativos', 'Motor OpenGL 60fps com alternância HDR10/HLG nativa, conversão GPU Dolby Vision Profile 5 e fallback SDR automático.'],
          ['8 temas completos e QR instantâneo', 'Alterne entre <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> e <strong>Aurore</strong> e envie listas M3U/Xtream em segundos.'],
          ['Privacidade AES-256 e 13 idiomas', 'Listas salvas localmente com criptografia. 13 idiomas (árabe e hebraico RTL), EPG, catch-up, Multiview e aviso discreto de atualização.']
        ],
        callH: 'Pronto para turbinar seu PS5?', callP: 'Teste grátis de 72h (+14 dias grátis na Área do Membro) sem cartão. Também em Android TV, Windows, Samsung Tizen e LG webOS.'
      },
      de: {
        eyebrow: 'PS5 Homebrew · Auf ProsperoStore · FW 4.xx → 14.42',
        h1: 'Der native 4K-Mediaplayer für <span class="grad-text">Jailbroken PS5</span>',
        lead: 'Native 4K-60fps-OpenGL-Engine, echte <strong>HDR10 / HLG / Dolby Vision Profile 5</strong>-Ausgabe und DualSense-Navigation. Installiere <strong>PPSA88127</strong> per 1-Klick über <strong>ProsperoStore</strong> und wähle aus <strong>5 kompletten Themes</strong>.',
        cta: ['Über ProsperoStore installieren', 'PS5-Build (.zip)', 'QR-Aktivierungsportal'],
        chips: ['Auf ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 App-Themes', 'Update-Anzeige', '13 Sprachen (inkl. RTL)'],
        s1k: 'Gemacht für DualSense', s1h: 'Warum PS5-Nutzer zu ApazPlayer wechseln', s1p: 'Für große Wohnzimmer-TVs gebaut — keine Browser-Hacks, keine trägen Menüs, kein Tippen mit dem Controller.',
        cards1: [
          ['Natives 4K HDR10, HLG & DV5', '60fps-OpenGL-Engine mit nativem HDR10/HLG-Wechsel, GPU-Dolby-Vision-Profile-5-Konvertierung und SDR-Fallback.'],
          ['5 Themes & sofortiges QR-Setup', 'Wechsle zwischen <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> und <strong>Aurore</strong> und lade M3U/Xtream per QR-Code.'],
          ['AES-256 & 13 Sprachen', 'Lokal verschlüsselte Listen, 13 Sprachen (inkl. Arabisch/Hebräisch RTL), EPG, Catch-up, Multiview und dezenter Update-Hinweis.']
        ],
        callH: 'Bereit für dein PS5-Upgrade?', callP: '72h kostenlos testen (+14 Gratis-Tage im Mitgliederbereich) ohne Kreditkarte. Auch für Android TV, Windows, Samsung Tizen & LG webOS.'
      },
      it: {
        eyebrow: 'PS5 Homebrew · Su ProsperoStore · FW 4.xx → 14.42',
        h1: 'Il lettore nativo 4K per <span class="grad-text">PS5 Jailbreak</span>',
        lead: 'Motore OpenGL nativo 4K 60fps, vera uscita <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> e controlli DualSense fluidi. Installa <strong>PPSA88127</strong> in 1 clic da <strong>ProsperoStore</strong> e scegli tra <strong>8 temi completi</strong>.',
        cta: ['Installa da ProsperoStore', 'Scarica build PS5 (.zip)', 'Portale attivazione QR'],
        chips: ['Su ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 temi completi', 'Badge aggiornamenti', '13 lingue (RTL incl.)'],
        s1k: 'Creato per DualSense', s1h: 'Perché gli utenti PS5 scelgono ApazPlayer', s1p: 'Progettato per il salotto: zero menu lenti, zero browser adattati, zero digitazione scomoda col controller.',
        cards1: [
          ['4K HDR10, HLG e DV5 nativi', 'OpenGL 60fps con cambio HDR10/HLG nativo, conversione GPU Dolby Vision Profile 5 e fallback SDR automatico.'],
          ['8 temi completi e QR istantaneo', 'Passa tra <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> e <strong>Aurore</strong> e aggiungi playlist M3U/Xtream in pochi secondi.'],
          ['Privacy AES-256 e 13 lingue', 'Playlist locali crittografate, 13 lingue (arabo ed ebraico RTL), EPG, catch-up, Multiview e avviso aggiornamenti discreto.']
        ],
        callH: 'Pronto per aggiornare la tua PS5?', callP: 'Prova gratuita 72h (+14 giorni omaggio nell’Area Membri) senza carta. Disponibile anche su Android TV, Windows, Samsung Tizen e LG webOS.'
      },
      nl: {
        eyebrow: 'PS5 Homebrew · Op ProsperoStore · FW 4.xx → 14.42',
        h1: 'De native 4K-mediaspeler voor <span class="grad-text">Jailbroken PS5</span>',
        lead: 'Native 4K 60fps OpenGL-engine, echte <strong>HDR10 / HLG / Dolby Vision Profile 5</strong>-weergave en DualSense-bediening. Installeer <strong>PPSA88127</strong> met 1 klik via <strong>ProsperoStore</strong> en kies uit <strong>8 volledige thema’s</strong>.',
        cta: ['Installeren via ProsperoStore', 'PS5-build (.zip)', 'QR-activatieportaal'],
        chips: ['Op ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '8 volledige thema’s', 'Update-indicator', '13 talen (incl. RTL)'],
        s1k: 'Gebouwd voor DualSense', s1h: 'Waarom PS5-gebruikers voor ApazPlayer kiezen', s1p: 'Ontworpen voor grote tv’s in de woonkamer: geen trage menu’s en geen typen met de controller.',
        cards1: [
          ['Native 4K HDR10, HLG & DV5', '60fps OpenGL-engine met native HDR10/HLG-wissel, GPU Dolby Vision Profile 5-conversie en SDR-fallback.'],
          ['5 thema’s & directe QR-setup', 'Wissel tussen <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> en <strong>Aurore</strong> en voeg M3U/Xtream via QR toe.'],
          ['AES-256 & 13 talen', 'Lokaal versleutelde lijsten, 13 talen (incl. Arabisch/Hebreeuws RTL), EPG, catch-up, Multiview en update-badge.']
        ],
        callH: 'Klaar om je PS5 te upgraden?', callP: '72 uur gratis proberen (+14 gratis dagen in de Ledenzone) zonder creditcard. Ook op Android TV, Windows, Samsung Tizen & LG webOS.'
      },
      ar: {
        eyebrow: 'PS5 Homebrew · متوفر على ProsperoStore · FW 4.xx → 14.42',
        h1: 'مشغل الوسائط الأصلي 4K لجهاز <span class="grad-text">PS5 المعدّل</span>',
        lead: 'محرك OpenGL أصلي بدقة 4K و60 إطاراً، دعم حقيقي لـ <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> وتحكم سلس بـ DualSense. ثبّت <strong>PPSA88127</strong> بنقرة واحدة عبر <strong>ProsperoStore</strong> واستمتع بـ <strong>5 ثيمات كاملة</strong>.',
        cta: ['التثبيت عبر ProsperoStore', 'تحميل نسخة PS5 (.zip)', 'بوابة التفعيل بـ QR'],
        chips: ['متوفر على ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '5 ثيمات كاملة', 'مؤشر التحديثات', '11 لغة (مع RTL)'],
        s1k: 'مصمم لـ DualSense', s1h: 'لماذا يختار مستخدمو PS5 تطبيق ApazPlayer', s1p: 'مصمم لشاشة غرفة المعيشة الكبيرة — بدون قوائم بطيئة أو كتابة متعبة بيد التحكم.',
        cards1: [
          ['دعم أصلي 4K HDR10 و HLG و DV5', 'محرك OpenGL بـ 60 إطاراً مع تبديل HDR10/HLG تلقائي وتحويل Dolby Vision Profile 5 ووضع SDR احتياطي.'],
          ['5 ثيمات كاملة وإعداد QR فوري', 'بدّل بين <strong>Vice Sunset</strong> و <strong>Tropical</strong> و <strong>Zen Forêt</strong> و <strong>Chill Lo-Fi</strong> و <strong>Aurore</strong> وأضف قوائم M3U/Xtream بالمسح فقط.'],
          ['تشفير AES-256 و11 لغة', 'تبقى قوائمك مشفرة محلياً. دعم كامل للعربية والعبرية (RTL)، دليل EPG، الاسترجاع، العرض المتعدد ومؤشر التحديثات.']
        ],
        callH: 'جاهز لترقية جهاز PS5؟', callP: 'تجربة مجانية 72 ساعة (+ 14 يوماً مجانياً إضافياً في منطقة الأعضاء) بدون بطاقة بنكية. متوفر أيضاً على Android TV و Windows و Samsung Tizen و LG webOS.'
      },
      ja: {
        eyebrow: 'PS5 Homebrew · ProsperoStore掲載 · FW 4.xx → 14.42',
        h1: '<span class="grad-text">PS5</span>向けネイティブ4Kメディアプレーヤー',
        lead: 'ネイティブ4K 60fps OpenGL描画、<strong>HDR10 / HLG / Dolby Vision Profile 5</strong>対応、DualSense操作に最適化。<strong>ProsperoStore</strong>から1クリックでインストールし、<strong>5つのフルテーマ</strong>を楽しめます。',
        cta: ['ProsperoStoreでインストール', 'PS5版ダウンロード (.zip)', 'QRアクティベーション'],
        chips: ['ProsperoStore掲載', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '5フルテーマ', '更新インジケーター', '11言語対応'],
        s1k: 'DualSense最適化', s1h: 'PS5ユーザーがApazPlayerを選ぶ理由', s1p: '大画面リビングTV向けに設計。遅いメニューも面倒な文字入力もありません。',
        cards1: [
          ['4K HDR10 / HLG / DV5ネイティブ', '60fps OpenGLエンジン、HDR10/HLG自動切替、Dolby Vision Profile 5 GPU変換、SDRフォールバック対応。'],
          ['5つのフルテーマ & QR簡単設定', '<strong>Vice Sunset</strong>・<strong>Tropical</strong>・<strong>Zen Forêt</strong>・<strong>Chill Lo-Fi</strong>・<strong>Aurore</strong>を切替可能。QRコードでM3U/Xtreamを即追加。'],
          ['AES-256保護 & 11言語', 'プレイリストはローカル暗号化保存。EPG、見逃し再生、マルチビュー、11言語（RTL含む）、控えめな更新表示に対応。']
        ],
        callH: 'PS5をアップグレードしませんか？', callP: 'クレジットカード不要で72時間無料トライアル（＋メンバーエリアで14日間無料）。Android TV・Windows・Samsung Tizen・LG webOSにも対応。'
      },
      zh: {
        eyebrow: 'PS5 自制系统 · ProsperoStore 推荐 · FW 4.xx → 14.42',
        h1: '专为 <span class="grad-text">PS5</span> 打造的原生 4K 播放器',
        lead: '原生 4K 60fps OpenGL 渲染，支持 <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> 输出与 DualSense 流畅导航。通过 <strong>ProsperoStore</strong> 一键安装 <strong>PPSA88127</strong>，并自由切换 <strong>5 套完整主题</strong>。',
        cta: ['通过 ProsperoStore 安装', '下载 PS5 安装包 (.zip)', 'QR 激活门户'],
        chips: ['ProsperoStore 推荐', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '5 套完整主题', '内置更新提示', '11 种语言（含 RTL）'],
        s1k: '为 DualSense 而生', s1h: '为什么 PS5 用户选择 ApazPlayer', s1p: '专为客厅大屏打造——告别卡顿菜单与繁琐的手柄输入。',
        cards1: [
          ['原生 4K HDR10、HLG 与 DV5', '60fps OpenGL 引擎，支持原生 HDR10/HLG 切换、GPU 杜比视界 Profile 5 转换与 SDR 自动回退。'],
          ['5 套完整主题与扫码秒配', '支持 <strong>Vice Sunset</strong>、<strong>Tropical</strong>、<strong>Zen Forêt</strong>、<strong>Chill Lo-Fi</strong> 与 <strong>Aurore</strong> 全局主题，扫码即可添加 M3U/Xtream。'],
          ['AES-256 加密与 11 种语言', '播放列表本地加密保存，支持 11 种语言（含阿拉伯语/希伯来语 RTL）、EPG、回看、多画面及更新提示胶囊。']
        ],
        callH: '准备好升级你的 PS5 了吗？', callP: '免信用卡享 72 小时免费试用（会员区再送 14 天）。同时支持 Android TV、Windows、Samsung Tizen 与 LG webOS。'
      },
      ru: {
        eyebrow: 'PS5 Homebrew · В ProsperoStore · FW 4.xx → 14.42',
        h1: 'Нативный 4K-плеер для <span class="grad-text">PS5 Homebrew</span>',
        lead: 'Нативный рендер OpenGL 4K 60fps, поддержка <strong>HDR10 / HLG / Dolby Vision Profile 5</strong> и управление DualSense. Установите <strong>PPSA88127</strong> в 1 клик через <strong>ProsperoStore</strong> и выберите одну из <strong>5 полных тем</strong>.',
        cta: ['Установить через ProsperoStore', 'Скачать PS5 (.zip)', 'Портал активации QR'],
        chips: ['В ProsperoStore', 'FW 4.xx – 14.42', '4K HDR10 / HLG / DV5', '5 полных тем', 'Индикатор обновлений', '11 языков (вкл. RTL)'],
        s1k: 'Создан для DualSense', s1h: 'Почему владельцы PS5 выбирают ApazPlayer', s1p: 'Разработан для больших ТВ в гостиной — без медленных меню и неудобного ввода с геймпада.',
        cards1: [
          ['Нативный 4K HDR10, HLG и DV5', 'Движок OpenGL 60fps с нативным переключением HDR10/HLG, GPU-конвертацией Dolby Vision Profile 5 и откатом в SDR.'],
          ['5 тем оформления и быстрый QR', 'Переключайте <strong>Vice Sunset</strong>, <strong>Tropical</strong>, <strong>Zen Forêt</strong>, <strong>Chill Lo-Fi</strong> и <strong>Aurore</strong> и добавляйте M3U/Xtream по QR-коду.'],
          ['Шифрование AES-256 и 11 языков', 'Плейлисты хранятся локально и зашифрованно. 11 языков (вкл. RTL), EPG, архив, мультивью и аккуратный индикатор обновлений.']
        ],
        callH: 'Готовы обновить свою PS5?', callP: '72 часа бесплатно (+14 дней в личном кабинете) без карты. Также доступно на Android TV, Windows, Samsung Tizen и LG webOS.'
      }
    }
  };

  function applyCommon(lang) {
    var t = NAV[lang] || NAV.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    document.querySelectorAll('.nav a.l').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h === '/ps5') a.textContent = t.ps5;
      else if (h === '/android-tv') a.textContent = t.android;
      else if (h === '/windows') a.textContent = t.win;
      else if (h === '/smart-tv') a.textContent = t.tv;
      else if (h === '/resellers') a.textContent = t.resellers;
    });
    var navBtn = document.querySelector('.nav .btn-primary');
    if (navBtn) {
      var nh = navBtn.getAttribute('href') || '';
      if (nh.indexOf('target=ps5') > -1) navBtn.textContent = t.dlPs5;
      else if (nh.indexOf('target=android') > -1) navBtn.textContent = t.dlAnd;
      else if (nh.indexOf('target=windows') > -1) navBtn.textContent = t.dlWin;
      else if (nh.indexOf('target=mac') > -1) navBtn.textContent = t.dlMac;
      else if (nh.indexOf('target=linux') > -1) navBtn.textContent = t.dlLin;
      else navBtn.textContent = t.dl;
    }
    var footP = document.querySelector('footer .foot p');
    if (footP) footP.textContent = t.foot;
    document.querySelectorAll('footer nav a').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h === '/') a.textContent = t.home;
      else if (h === '/ps5') a.textContent = t.ps5;
      else if (h === '/android-tv') a.textContent = t.android;
      else if (h === '/windows') a.textContent = t.win;
      else if (h === '/smart-tv') a.textContent = t.tv;
      else if (h === '/resellers') a.textContent = t.resellers;
      else if (h.indexOf('panel.apazplayer.com') > -1) a.textContent = t.portal;
      else if (h === '/support') a.textContent = t.support;
      else if (h === '/privacy') a.textContent = t.privacy;
    });
    var disc = document.querySelector('.disclaimer');
    if (disc) disc.textContent = t.disc;
  }

  function applyPage(lang) {
    var slug = location.pathname.replace(/\/+$/, '').split('/').pop().replace(/\.html$/, '');
    var dict = PAGES[slug] && PAGES[slug][lang];
    if (!dict) return;

    var eb = document.querySelector('.hero .eyebrow');
    if (eb && dict.eyebrow) eb.textContent = dict.eyebrow;
    var h1 = document.querySelector('.hero h1');
    if (h1 && dict.h1) h1.innerHTML = dict.h1;
    var lead = document.querySelector('.hero .lead');
    if (lead && dict.lead) lead.innerHTML = dict.lead;

    if (dict.cta) {
      var ctas = document.querySelectorAll('.hero .cta a');
      dict.cta.forEach(function (txt, idx) { if (ctas[idx]) ctas[idx].textContent = txt; });
    }
    if (dict.chips) {
      var chips = document.querySelectorAll('.hero .chips .chip');
      dict.chips.forEach(function (txt, idx) { if (chips[idx]) chips[idx].textContent = txt; });
    }
    var secs = document.querySelectorAll('main > section');
    if (secs[0]) {
      var k = secs[0].querySelector('.kicker'); if (k && dict.s1k) k.textContent = dict.s1k;
      var h2 = secs[0].querySelector('h2'); if (h2 && dict.s1h) h2.textContent = dict.s1h;
      var sub = secs[0].querySelector('.sec-sub'); if (sub && dict.s1p) sub.textContent = dict.s1p;
      if (dict.cards1) {
        var cs = secs[0].querySelectorAll('.card');
        dict.cards1.forEach(function (pair, i) {
          if (!cs[i]) return;
          var ch = cs[i].querySelector('h3'); if (ch) ch.textContent = pair[0];
          var cp = cs[i].querySelector('p'); if (cp) cp.innerHTML = pair[1];
        });
      }
    }
    var co = document.querySelector('.callout');
    if (co) {
      var coh = co.querySelector('h2'); if (coh && dict.callH) coh.textContent = dict.callH;
      var cop = co.querySelector('p'); if (cop && dict.callP) cop.textContent = dict.callP;
    }
  }

  function applyAll(lang) {
    applyCommon(lang);
    applyPage(lang);
    var sel = document.getElementById('subpageLang');
    if (sel && sel.value !== lang) sel.value = lang;
  }

  function injectSelector(initial) {
    var navIn = document.querySelector('.nav-in');
    if (!navIn || document.getElementById('subpageLang')) return;
    var sel = document.createElement('select');
    sel.id = 'subpageLang';
    sel.className = 'lang-sub';
    sel.setAttribute('aria-label', 'Language');
    SUPPORTED.forEach(function (code) {
      var opt = document.createElement('option');
      opt.value = code;
      opt.textContent = NAMES[code];
      sel.appendChild(opt);
    });
    sel.value = initial;
    sel.addEventListener('change', function () {
      var next = sel.value;
      saveLang(next);
      // Reload back to English base if switching away from a localized page to English
      if (next === 'en') {
        location.reload();
        return;
      }
      applyAll(next);
    });
    var btn = navIn.querySelector('.btn-primary');
    if (btn) navIn.insertBefore(sel, btn);
    else navIn.appendChild(sel);
  }

  var initial = detectLang();
  injectSelector(initial);
  if (initial !== 'en') applyAll(initial);
})();
