const TRANSLATIONS = {
  tr: {
    metaTitle: 'Vault — Sıfır Bilgi Şifre Yöneticisi (Mobil & Masaüstü)',
    metaDesc: 'AES-256-CBC + HMAC-SHA256 şifrelemeli, Google Drive AppData senkronizasyonlu, sıfır bilgi mimarili mobil ve masaüstü şifre yöneticisi.',
    navFeatures: 'Özellikler',
    navDesktop: 'Masaüstü',
    navPrivacy: 'Gizlilik',
    navContact: 'İletişim',
    navDownloadDesktop: "Masaüstü'nü İndir",

    heroPill: 'Sıfır-Bilgi (Zero-Knowledge) • Mobil v1.0.6 & Masaüstü v1.0.0',
    heroTitle1: 'Şifreleriniz Yalnızca',
    heroTitle2: 'Sizin Gözleriniz İçin.',
    heroDesc: 'Üçüncü taraf sunuculara elveda deyin. Şifrelerinizi cihazınızda AES-256-CBC + HMAC-SHA256 ile şifreleyin; telefonunuz ve Windows masaüstünüz arasında kendi Google Drive hesabınızla güvenle senkronize edin.',
    heroDownloadBtn: "Vault Masaüstü'nü İndir (Windows)",
    heroFeaturesBtn: 'Özellikleri İncele',
    heroPrivacyBtn: 'Gizlilik İlkeleri',

    demoHeader: '🔒 Cihaz İçi Şifreleme Durumu',
    demoBadge: '● AES-256-CBC + HMAC',
    demoItem1Title: 'Google Hesabı',
    demoItem2Title: 'Kripto Cüzdanı',
    demoStatusActive: 'Aktif',
    demoGenLabel: 'Güvenli Şifre Üretici Simülatörü',
    demoGenBtn: 'Yeni Üret ⚡',
    demoCopyBtn: 'Kopyala',
    demoCopiedBtn: 'Kopyalandı ✓',

    featuresTitle: 'Güvenliğiniz İçin Tavizsiz Mimari',
    featuresSub: 'Mobil (Android/iOS) ve Windows Masaüstü uygulamaları aynı kriptografik temel üzerinde çalışır.',
    f1Title: 'Sıfır Bilgi & PBKDF2-SHA256',
    f1Desc: 'Tüm verileriniz 100.000 iterasyonlu PBKDF2-SHA256 türetmesi, AES-256-CBC ve HMAC-SHA256 doğrulamasıyla cihazınızdan çıkmadan şifrelenir. Ana Şifreniz hiçbir sunucuda saklanmaz.',
    f2Title: 'Kişisel Google Drive Senkronu',
    f2Desc: 'Şifreli kasanız (vault.json) kendi Google Drive hesabınızdaki gizli App Data klasöründe yedeklenir. Dilerseniz Google hesabı bağlamadan yalnızca cihazda da kullanabilirsiniz.',
    f3Title: 'Güvenlik Sağlık Denetimi',
    f3Desc: '0–100 arası canlı kasa güvenlik puanı ile zayıf, tekrar eden veya güçlü şifrelerinizi anında analiz edin ve tek tıkla ilgili kaydı güncelleyin.',
    f4Title: 'Biyometri & Otomatik Doldurma',
    f4Desc: 'Mobilde Parmak İzi / Yüz Tanıma ile açılış, Android Otomatik Doldurma (Autofill) desteği ve son uygulamalar ekranında otomatik ekran karartma koruması.',
    f5Title: 'Şifreli .vault Yedekleme',
    f5Desc: 'Kasanızı Ana Şifrenizle korunan taşınabilir .vault dosyası olarak dışa aktarın ve dilediğiniz zaman mobil veya masaüstü cihazınıza geri yükleyin.',
    f6Title: '20+ Dil & Akıllı Güvenlik',
    f6Desc: 'Mobilde 20+ dil (RTL dahil), Türkçe karakter uyumlu akıllı arama (ı → i), özelleştirilebilir otomatik kilit zamanlayıcısı ve 30 saniyede otomatik pano temizliği.',

    desktopPill: 'WINDOWS MASAÜSTÜ UYGULAMASI • v1.0.0',
    desktopTitle: 'Vault Masaüstü ile Büyük Ekranda Tam Kontrol',
    desktopDesc: 'Electron, React 19 ve TypeScript ile geliştirilen VaultDesktop; mobil uygulamanızla birebir aynı şifreleme ve Google Drive AppData senkronizasyonunu Windows masaüstünüze taşır.',
    d1Title: '3 Sütunlu Masaüstü Çalışma Alanı',
    d1Desc: 'Kenar çubuğu, etiket filtreleme, anlık arama ve zengin kayıt düzenleme paneli ile şifrelerinizi hızla yönetin.',
    d2Title: 'Masaüstü Güvenlik Kalkanı',
    d2Desc: 'Ekran görüntüsü engelleme (Content Protection), otomatik kilit, kilitlemede anahtar önbelleği silme ve 30 sn pano temizliği.',
    d3Title: 'Hızlı Klavye Kısayolları',
    d3Desc: 'Ctrl+K (Ara), Ctrl+N (Yeni Kayıt), Ctrl+L (Kasayı Kilitle) ve Ctrl+Shift+G (Şifre Üretici) ile kesintisiz akış.',
    desktopDownloadSetup: 'Windows Kurulum İndir (.exe)',
    desktopDownloadPortable: 'Taşınabilir Sürümü İndir (Portable)',
    desktopReleaseNote: 'Windows 10/11 (x64) • v1.0.0 • GitHub Releases üzerinden sunulur',

    privacyTitle: 'Gizlilik İlkeleri ve Politikası',
    privacySub: 'Google Play Store & Masaüstü Güvenlik Beyanı — Son Güncelleme: Aralık 2026',
    p1Title: '1. Verilerin Şifrelenmesi',
    p1Desc: 'Kasanıza eklediğiniz tüm şifreler ve notlar AES-256-CBC + HMAC-SHA256 standardı ile cihazınızda şifrelenir. Şifreler cihazdan şifresiz asla çıkmaz.',
    p2Title: '2. Google Drive Senkronizasyonu',
    p2Desc: 'Yedekler Google Drive’ın gizli App Data klasöründe şifreli tutulur. Google veya geliştirici bu verilere erişemez.',
    p3Title: '3. Sıfır Veri Toplama',
    p3Desc: 'Vault hiçbir kişisel veri, kullanım analitiği, reklam veya hata takipçisi toplamaz. Sıfır izleme garantisi sunar.',
    p4Title: '4. İzinler ve İletişim',
    p4Desc: 'Yalnızca internet (Drive sync), opsiyonel biyometri, ekran koruması ve Android Otomatik Doldurma izni kullanılır. İletişim: nacionenkoprulu@gmail.com',

    footerCopy: '© 2026 Vault — Naci Önenköprülü. Tüm hakları saklıdır.',
    footerPrivacy: 'Gizlilik Politikası',
    footerSupport: 'Destek & Geri Bildirim',
    footerDesktop: 'Vault Masaüstü',
  },

  en: {
    metaTitle: 'Vault — Zero-Knowledge Password Manager (Mobile & Desktop)',
    metaDesc: 'Zero-knowledge mobile and desktop password manager with AES-256-CBC + HMAC-SHA256 encryption and private Google Drive AppData sync.',
    navFeatures: 'Features',
    navDesktop: 'Desktop',
    navPrivacy: 'Privacy',
    navContact: 'Contact',
    navDownloadDesktop: 'Download Desktop',

    heroPill: 'Zero-Knowledge • Mobile v1.0.6 & Desktop v1.0.0',
    heroTitle1: 'Your Passwords,',
    heroTitle2: 'For Your Eyes Only.',
    heroDesc: 'Say goodbye to third-party servers. Encrypt your passwords locally with AES-256-CBC + HMAC-SHA256 and sync securely between your phone and Windows desktop via your own Google Drive.',
    heroDownloadBtn: 'Download Vault Desktop (Windows)',
    heroFeaturesBtn: 'Explore Features',
    heroPrivacyBtn: 'Privacy Policy',

    demoHeader: '🔒 On-Device Encryption Status',
    demoBadge: '● AES-256-CBC + HMAC',
    demoItem1Title: 'Google Account',
    demoItem2Title: 'Crypto Wallet',
    demoStatusActive: 'Active',
    demoGenLabel: 'Secure Password Generator Simulator',
    demoGenBtn: 'Generate ⚡',
    demoCopyBtn: 'Copy',
    demoCopiedBtn: 'Copied ✓',

    featuresTitle: 'Uncompromising Security Architecture',
    featuresSub: 'Mobile (Android/iOS) and Windows Desktop apps share the exact same cryptographic foundation.',
    f1Title: 'Zero-Knowledge & PBKDF2-SHA256',
    f1Desc: 'All data is encrypted on-device using 100,000-iteration PBKDF2-SHA256 key derivation, AES-256-CBC, and HMAC-SHA256 authentication. Your Master Password is never stored on any server.',
    f2Title: 'Personal Google Drive Sync',
    f2Desc: 'Your encrypted vault (vault.json) is backed up inside your private, hidden Google Drive App Data folder. You can also use Vault 100% offline on-device without signing in.',
    f3Title: 'Security Health Audit',
    f3Desc: 'Monitor your live 0–100 vault security score, detect weak or reused passwords, and jump directly to affected entries to fix them.',
    f4Title: 'Biometrics & Android Autofill',
    f4Desc: 'Unlock with Fingerprint / Face ID on mobile, use native Android Autofill across apps and browsers, and block screenshots & recent-app previews.',
    f5Title: 'Encrypted .vault Backups',
    f5Desc: 'Export portable .vault backup files encrypted with your Master Password and restore them seamlessly across mobile and desktop.',
    f6Title: '20+ Languages & Smart Controls',
    f6Desc: '20+ languages on mobile (including RTL), Turkish NFD search normalization (ı → i), configurable auto-lock timer, and 30-second clipboard auto-clear.',

    desktopPill: 'WINDOWS DESKTOP APP • v1.0.0',
    desktopTitle: 'Full Control on the Big Screen with Vault Desktop',
    desktopDesc: 'Built with Electron, React 19, and TypeScript, VaultDesktop brings the exact same encryption and Google Drive AppData sync from your phone to Windows.',
    d1Title: '3-Column Desktop Workspace',
    d1Desc: 'Sidebar navigation, tag filtering, instant search, and a rich view/edit panel built for fast desktop workflows.',
    d2Title: 'Desktop Security Shield',
    d2Desc: 'Screen capture protection (Content Protection), auto-lock timer, key cache wipe on lock, and 30s clipboard auto-clear.',
    d3Title: 'Keyboard Shortcuts',
    d3Desc: 'Stay fast with Ctrl+K (Search), Ctrl+N (New Entry), Ctrl+L (Lock Vault), and Ctrl+Shift+G (Password Generator).',
    desktopDownloadSetup: 'Download Windows Installer (.exe)',
    desktopDownloadPortable: 'Download Portable (.exe)',
    desktopReleaseNote: 'Windows 10/11 (x64) • v1.0.0 • Hosted on GitHub Releases',

    privacyTitle: 'Privacy Policy & Principles',
    privacySub: 'Google Play Store & Desktop Security Statement — Last Updated: December 2026',
    p1Title: '1. Data Encryption',
    p1Desc: 'All passwords and notes added to your vault are encrypted on-device with AES-256-CBC + HMAC-SHA256. Unencrypted data never leaves your device.',
    p2Title: '2. Google Drive Synchronization',
    p2Desc: 'Backups are stored encrypted in Google Drive’s hidden App Data folder. Neither Google nor the developer can read your data.',
    p3Title: '3. Zero Data Collection',
    p3Desc: 'Vault collects zero personal data, usage analytics, ads, or crash trackers. Strict zero-tracking guarantee.',
    p4Title: '4. Permissions & Contact',
    p4Desc: 'Only internet (Drive sync), optional biometrics, screen protection, and Android Autofill permissions are used. Contact: nacionenkoprulu@gmail.com',

    footerCopy: '© 2026 Vault — Naci Önenköprülü. All rights reserved.',
    footerPrivacy: 'Privacy Policy',
    footerSupport: 'Support & Feedback',
    footerDesktop: 'Vault Desktop',
  },

  ru: {
    metaTitle: 'Vault — Менеджер паролей с нулевым разглашением (Мобильный и ПК)',
    metaDesc: 'Менеджер паролей для мобильных устройств и Windows с шифрованием AES-256-CBC + HMAC-SHA256 и синхронизацией через Google Drive AppData.',
    navFeatures: 'Функции',
    navDesktop: 'Для ПК',
    navPrivacy: 'Приватность',
    navContact: 'Контакты',
    navDownloadDesktop: 'Скачать для ПК',

    heroPill: 'Zero-Knowledge • Мобильная v1.0.6 и ПК v1.0.0',
    heroTitle1: 'Ваши пароли —',
    heroTitle2: 'Только для ваших глаз.',
    heroDesc: 'Попрощайтесь со сторонними серверами. Шифруйте пароли локально с помощью AES-256-CBC + HMAC-SHA256 и безопасно синхронизируйте между телефоном и Windows через ваш Google Диск.',
    heroDownloadBtn: 'Скачать Vault Desktop (Windows)',
    heroFeaturesBtn: 'Изучить функции',
    heroPrivacyBtn: 'Политика конфиденциальности',

    demoHeader: '🔒 Статус локального шифрования',
    demoBadge: '● AES-256-CBC + HMAC',
    demoItem1Title: 'Аккаунт Google',
    demoItem2Title: 'Криптокошелёк',
    demoStatusActive: 'Активно',
    demoGenLabel: 'Симулятор генератора паролей',
    demoGenBtn: 'Создать ⚡',
    demoCopyBtn: 'Копировать',
    demoCopiedBtn: 'Скопировано ✓',

    featuresTitle: 'Бескомпромиссная архитектура безопасности',
    featuresSub: 'Мобильное приложение (Android/iOS) и версия для Windows используют единую криптографическую основу.',
    f1Title: 'Zero-Knowledge и PBKDF2-SHA256',
    f1Desc: 'Все данные шифруются на устройстве с 100 000 итераций PBKDF2-SHA256, AES-256-CBC и HMAC-SHA256. Мастер-пароль никогда не хранится на серверах.',
    f2Title: 'Синхронизация с Google Диском',
    f2Desc: 'Зашифрованное хранилище (vault.json) сохраняется в скрытой папке App Data вашего Google Диска. Также возможна полностью автономная работа на устройстве.',
    f3Title: 'Аудит безопасности',
    f3Desc: 'Живой рейтинг надёжности хранилища от 0 до 100: находите слабые или повторяющиеся пароли и обновляйте их в один клик.',
    f4Title: 'Биометрия и автозаполнение',
    f4Desc: 'Вход по отпечатку пальца или Face ID, системное автозаполнение Android в приложениях и браузерах, а также защита от скриншотов.',
    f5Title: 'Зашифрованные бэкапы .vault',
    f5Desc: 'Экспортируйте переносимые файлы .vault, защищённые мастер-паролем, и восстанавливайте их на телефоне или компьютере.',
    f6Title: '20+ языков и умная защита',
    f6Desc: 'Более 20 языков (включая RTL), умный поиск, настраиваемый таймер автоблокировки и очистка буфера обмена через 30 секунд.',

    desktopPill: 'ПРИЛОЖЕНИЕ ДЛЯ WINDOWS • v1.0.0',
    desktopTitle: 'Полный контроль на большом экране с Vault Desktop',
    desktopDesc: 'Созданный на Electron, React 19 и TypeScript, VaultDesktop переносит то же шифрование и синхронизацию Google Drive AppData на ваш компьютер Windows.',
    d1Title: '3-колоночное рабочее пространство',
    d1Desc: 'Боковая панель, фильтрация по тегам, мгновенный поиск и удобная панель просмотра и редактирования записей.',
    d2Title: 'Защита экрана и буфера',
    d2Desc: 'Блокировка захвата экрана (Content Protection), автоблокировка, очистка кэша ключей и автоочистка буфера через 30 сек.',
    d3Title: 'Горячие клавиши',
    d3Desc: 'Ctrl+K (Поиск), Ctrl+N (Новая запись), Ctrl+L (Заблокировать), Ctrl+Shift+G (Генератор паролей).',
    desktopDownloadSetup: 'Скачать установщик Windows (.exe)',
    desktopDownloadPortable: 'Скачать Portable-версию (.exe)',
    desktopReleaseNote: 'Windows 10/11 (x64) • v1.0.0 • Распространяется через GitHub Releases',

    privacyTitle: 'Политика конфиденциальности',
    privacySub: 'Заявление о безопасности для Google Play и ПК — Обновлено: декабрь 2026',
    p1Title: '1. Шифрование данных',
    p1Desc: 'Все пароли и заметки шифруются на устройстве по стандарту AES-256-CBC + HMAC-SHA256 и никогда не покидают его в открытом виде.',
    p2Title: '2. Синхронизация Google Диска',
    p2Desc: 'Резервные копии хранятся в скрытой папке App Data вашего Google Диска. Ни Google, ни разработчик не имеют доступа к вашим данным.',
    p3Title: '3. Нулевой сбор данных',
    p3Desc: 'Vault не собирает личные данные, аналитику, рекламу или отчёты об ошибках. Гарантия полного отсутствия слежки.',
    p4Title: '4. Разрешения и контакты',
    p4Desc: 'Используются только интернет (синхронизация Drive), биометрия, защита экрана и автозаполнение Android. Связь: nacionenkoprulu@gmail.com',

    footerCopy: '© 2026 Vault — Naci Önenköprülü. Все права защищены.',
    footerPrivacy: 'Конфиденциальность',
    footerSupport: 'Поддержка и отзывы',
    footerDesktop: 'Vault Desktop',
  },

  zh: {
    metaTitle: 'Vault — 零知识密码管理器（移动端与桌面端）',
    metaDesc: '采用 AES-256-CBC + HMAC-SHA256 本地加密与个人 Google Drive AppData 同步的零知识移动端与桌面端密码管理器。',
    navFeatures: '功能特性',
    navDesktop: '桌面版',
    navPrivacy: '隐私政策',
    navContact: '联系我们',
    navDownloadDesktop: '下载桌面版',

    heroPill: '零知识架构 • 移动版 v1.0.6 & 桌面版 v1.0.0',
    heroTitle1: '您的密码，',
    heroTitle2: '仅属于您自己。',
    heroDesc: '告别第三方服务器。使用 AES-256-CBC + HMAC-SHA256 在本地加密密码，并通过您个人的 Google Drive 在手机和 Windows 桌面端之间安全同步。',
    heroDownloadBtn: '下载 Vault 桌面版 (Windows)',
    heroFeaturesBtn: '探索功能',
    heroPrivacyBtn: '隐私原则',

    demoHeader: '🔒 本地设备加密状态',
    demoBadge: '● AES-256-CBC + HMAC',
    demoItem1Title: 'Google 账号',
    demoItem2Title: '加密钱包',
    demoStatusActive: '已保护',
    demoGenLabel: '安全密码生成器模拟',
    demoGenBtn: '重新生成 ⚡',
    demoCopyBtn: '复制',
    demoCopiedBtn: '已复制 ✓',

    featuresTitle: '毫不妥协的安全架构',
    featuresSub: '移动端（Android/iOS）与 Windows 桌面端基于完全相同的加密核心构建。',
    f1Title: '零知识与 PBKDF2-SHA256',
    f1Desc: '所有数据在离开设备前均通过 100,000 次迭代的 PBKDF2-SHA256、AES-256-CBC 与 HMAC-SHA256 加密。主密码永不上传至任何服务器。',
    f2Title: '个人 Google Drive 同步',
    f2Desc: '加密保险库 (vault.json) 存储在您个人 Google Drive 的隐藏 App Data 文件夹中。您也可以选择完全离线、仅在本地设备使用。',
    f3Title: '安全健康审计',
    f3Desc: '实时 0–100 保险库安全评分，自动检测弱密码与重复密码，并支持一键跳转修改受影响的条目。',
    f4Title: '生物识别与自动填充',
    f4Desc: '支持指纹 / 面容解锁、Android 原生应用与浏览器自动填充（Autofill），以及防截屏和后台模糊保护。',
    f5Title: '.vault 加密备份',
    f5Desc: '导出由主密码保护的便携式 .vault 备份文件，随时在手机或桌面设备间轻松恢复。',
    f6Title: '20+ 语言与智能防护',
    f6Desc: '移动端支持 20 多种语言（含 RTL）、智能搜索、可自定义的自动锁定计时器以及 30 秒剪贴板自动清除。',

    desktopPill: 'WINDOWS 桌面应用 • v1.0.0',
    desktopTitle: '使用 Vault 桌面版在大屏幕上全面掌控',
    desktopDesc: '基于 Electron、React 19 与 TypeScript 构建的 VaultDesktop，将移动端的同款加密技术与 Google Drive AppData 同步带到 Windows 桌面。',
    d1Title: '三栏式桌面工作区',
    d1Desc: '侧边栏导航、标签筛选、即时搜索与直观的详情编辑面板，让密码管理高效流畅。',
    d2Title: '桌面级安全护盾',
    d2Desc: '支持屏幕防录制保护（Content Protection）、自动锁定、锁定时清除密钥缓存以及 30 秒剪贴板自动清空。',
    d3Title: '高效键盘快捷键',
    d3Desc: '支持 Ctrl+K（搜索）、Ctrl+N（新建条目）、Ctrl+L（立即锁定）和 Ctrl+Shift+G（密码生成器）。',
    desktopDownloadSetup: '下载 Windows 安装包 (.exe)',
    desktopDownloadPortable: '下载绿色便携版 (.exe)',
    desktopReleaseNote: 'Windows 10/11 (x64) • v1.0.0 • 通过 GitHub Releases 发布',

    privacyTitle: '隐私政策与安全原则',
    privacySub: 'Google Play 与桌面端安全声明 — 最后更新：2026年12月',
    p1Title: '1. 数据加密',
    p1Desc: '您添加的所有密码和笔记均在本地使用 AES-256-CBC + HMAC-SHA256 加密，明文数据绝不会离开您的设备。',
    p2Title: '2. Google Drive 同步',
    p2Desc: '备份加密存储在 Google Drive 的隐藏 App Data 文件夹中。Google 或开发者均无法读取您的内容。',
    p3Title: '3. 零数据收集',
    p3Desc: 'Vault 不收集任何个人数据、使用分析、广告或崩溃追踪信息，提供真正的零追踪保障。',
    p4Title: '4. 权限与联系',
    p4Desc: '仅使用网络（Drive 同步）、可选生物识别、屏幕保护和 Android 自动填充权限。联系邮箱：nacionenkoprulu@gmail.com',

    footerCopy: '© 2026 Vault — Naci Önenköprülü. 保留所有权利。',
    footerPrivacy: '隐私政策',
    footerSupport: '支持与反馈',
    footerDesktop: 'Vault 桌面版',
  },

  fr: {
    metaTitle: 'Vault — Gestionnaire de mots de passe Zero-Knowledge (Mobile & Bureau)',
    metaDesc: 'Gestionnaire de mots de passe mobile et bureau avec chiffrement AES-256-CBC + HMAC-SHA256 et synchronisation Google Drive AppData.',
    navFeatures: 'Fonctionnalités',
    navDesktop: 'Bureau',
    navPrivacy: 'Confidentialité',
    navContact: 'Contact',
    navDownloadDesktop: 'Télécharger (PC)',

    heroPill: 'Zero-Knowledge • Mobile v1.0.6 & Bureau v1.0.0',
    heroTitle1: 'Vos mots de passe,',
    heroTitle2: 'Uniquement pour vos yeux.',
    heroDesc: 'Dites adieu aux serveurs tiers. Chiffrez vos mots de passe localement avec AES-256-CBC + HMAC-SHA256 et synchronisez-les entre votre téléphone et Windows via votre propre Google Drive.',
    heroDownloadBtn: 'Télécharger Vault Desktop (Windows)',
    heroFeaturesBtn: 'Découvrir les fonctionnalités',
    heroPrivacyBtn: 'Politique de confidentialité',

    demoHeader: '🔒 État du chiffrement local',
    demoBadge: '● AES-256-CBC + HMAC',
    demoItem1Title: 'Compte Google',
    demoItem2Title: 'Portefeuille Crypto',
    demoStatusActive: 'Actif',
    demoGenLabel: 'Simulateur de générateur de mots de passe',
    demoGenBtn: 'Générer ⚡',
    demoCopyBtn: 'Copier',
    demoCopiedBtn: 'Copié ✓',

    featuresTitle: 'Une architecture de sécurité sans compromis',
    featuresSub: 'Les applications Mobile (Android/iOS) et Windows Desktop partagent exactement la même base cryptographique.',
    f1Title: 'Zero-Knowledge & PBKDF2-SHA256',
    f1Desc: 'Toutes vos données sont chiffrées localement avec PBKDF2-SHA256 (100 000 itérations), AES-256-CBC et HMAC-SHA256. Votre mot de passe maître n’est jamais stocké sur aucun serveur.',
    f2Title: 'Synchronisation Google Drive privée',
    f2Desc: 'Votre coffre chiffré (vault.json) est sauvegardé dans le dossier caché App Data de votre Google Drive. Vous pouvez aussi utiliser Vault 100 % hors ligne sur l’appareil.',
    f3Title: 'Audit de sécurité',
    f3Desc: 'Suivez votre score de sécurité de 0 à 100, repérez les mots de passe faibles ou réutilisés et corrigez-les en un clic.',
    f4Title: 'Biométrie & Remplissage automatique',
    f4Desc: 'Déverrouillage par empreinte digitale / Face ID, service de remplissage automatique Android dans les apps et navigateurs, et protection contre les captures d’écran.',
    f5Title: 'Sauvegardes chiffrées .vault',
    f5Desc: 'Exportez des fichiers .vault portables chiffrés avec votre mot de passe maître et restaurez-les sur mobile ou ordinateur.',
    f6Title: '20+ langues & Contrôles intelligents',
    f6Desc: 'Plus de 20 langues sur mobile (RTL inclus), recherche intelligente, verrouillage automatique configurable et effacement du presse-papiers après 30 s.',

    desktopPill: 'APPLICATION WINDOWS • v1.0.0',
    desktopTitle: 'Contrôle total sur grand écran avec Vault Desktop',
    desktopDesc: 'Conçu avec Electron, React 19 et TypeScript, VaultDesktop apporte le même chiffrement et la synchronisation Google Drive AppData sur votre PC Windows.',
    d1Title: 'Espace de travail à 3 colonnes',
    d1Desc: 'Navigation latérale, filtrage par étiquettes, recherche instantanée et panneau de lecture/édition fluide.',
    d2Title: 'Bouclier de sécurité bureau',
    d2Desc: 'Protection contre la capture d’écran (Content Protection), verrouillage auto, purge du cache de clé et effacement du presse-papiers (30 s).',
    d3Title: 'Raccourcis clavier rapides',
    d3Desc: 'Ctrl+K (Rechercher), Ctrl+N (Nouvelle entrée), Ctrl+L (Verrouiller) et Ctrl+Shift+G (Générateur de mots de passe).',
    desktopDownloadSetup: 'Télécharger l’installateur Windows (.exe)',
    desktopDownloadPortable: 'Télécharger la version Portable (.exe)',
    desktopReleaseNote: 'Windows 10/11 (x64) • v1.0.0 • Hébergé sur GitHub Releases',

    privacyTitle: 'Principes et politique de confidentialité',
    privacySub: 'Déclaration de sécurité Google Play & Bureau — Mise à jour : décembre 2026',
    p1Title: '1. Chiffrement des données',
    p1Desc: 'Tous les mots de passe et notes sont chiffrés localement avec AES-256-CBC + HMAC-SHA256. Aucune donnée en clair ne quitte votre appareil.',
    p2Title: '2. Synchronisation Google Drive',
    p2Desc: 'Les sauvegardes restent chiffrées dans le dossier caché App Data de Google Drive. Ni Google ni le développeur ne peuvent y accéder.',
    p3Title: '3. Zéro collecte de données',
    p3Desc: 'Vault ne collecte aucune donnée personnelle, statistique d’utilisation, publicité ou traceur d’erreur. Garantie zéro pistage.',
    p4Title: '4. Autorisations & Contact',
    p4Desc: 'Seules les autorisations Internet (Drive), biométrie optionnelle, protection d’écran et remplissage automatique Android sont utilisées. Contact : nacionenkoprulu@gmail.com',

    footerCopy: '© 2026 Vault — Naci Önenköprülü. Tous droits réservés.',
    footerPrivacy: 'Confidentialité',
    footerSupport: 'Support & Retours',
    footerDesktop: 'Vault Desktop',
  },
};

const LANG_STORAGE_KEY = 'vault_web_lang';

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && TRANSLATIONS[urlLang]) return urlLang;

  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (saved && TRANSLATIONS[saved]) return saved;

  const browser = (navigator.language || 'tr').toLowerCase();
  if (browser.startsWith('tr')) return 'tr';
  if (browser.startsWith('ru')) return 'ru';
  if (browser.startsWith('zh')) return 'zh';
  if (browser.startsWith('fr')) return 'fr';
  return 'en';
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = 'tr';
  const dict = TRANSLATIONS[lang];

  localStorage.setItem(LANG_STORAGE_KEY, lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.title = dict.metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });
  setLanguage(detectInitialLang());
});
