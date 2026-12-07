// Projects shown on the home page and in the case studies. Facts only: every
// figure below was checked on the deployed app or its repository (Dec 2026).
import type { L10n } from "./site"

export type Shot = { src: string; alt: L10n; device: "desktop" | "mobile" }
export type CaseProject = {
  slug: string
  name: string
  year: string
  theme: { from: string; to: string; accent: string; ink: "light" | "dark" }
  liveUrl: string
  launch?: string // waiting screen for free servers that sleep
  video?: string // base name of the recorded demo in /public/videos (desktop + mobile)
  githubUrl: string // empty for a private client repository
  privateAccessUrl?: string // invitation-only area: replaces any source-code button
  liveLabel?: "experience" // "Live experience" instead of "Live demo"
  categories?: L10n[]
  stack: string[]
  shots: Shot[]
  tagline: L10n
  summary: L10n
  context: L10n
  problem: L10n
  solution: L10n
  features: L10n[]
  architecture: { label: string; detail: L10n }[]
  challenges: L10n[]
  quality: L10n
  limits: L10n
  ai: L10n
}

const alt = (en: string, fr: string, he: string, ru: string): L10n => ({ en, fr, he, ru })

export const projects: CaseProject[] = [
  {
    slug: "elysium",
    name: "ELYSIUM — The Hollywood Hills Estate",
    year: "2026",
    theme: { from: "#080A0C", to: "#1A1610", accent: "#C5A878", ink: "light" },
    liveUrl: "https://elysium-luxury-estate.onrender.com",
    launch: "elysium",
    video: "elysium",
    githubUrl: "", // private repository
    privateAccessUrl: "https://elysium-luxury-estate.onrender.com/access",
    liveLabel: "experience",
    categories: [
      alt("Full Stack Engineering", "Ingénierie full stack", "הנדסת Full Stack", "Full Stack-разработка"),
      alt("Creative Development", "Développement créatif", "פיתוח קריאייטיב", "Креативная разработка"),
      alt("Artificial Intelligence", "Intelligence artificielle", "בינה מלאכותית", "Искусственный интеллект"),
      alt("Interactive 3D", "3D interactive", "תלת־ממד אינטראקטיבי", "Интерактивное 3D"),
      alt("Real Estate Technology", "Technologie immobilière", "טכנולוגיית נדל״ן", "Технологии недвижимости"),
      alt("UX/UI Design", "Design UX/UI", "עיצוב UX/UI", "UX/UI-дизайн"),
    ],
    stack: ["Next.js 15", "TypeScript", "Three.js", "React Three Fiber", "GSAP ScrollTrigger", "Zustand", "Tailwind CSS 4", "Vitest", "Playwright"],
    shots: [
      { src: "/projects/elysium-estate.jpg", device: "desktop", alt: alt("The ELYSIUM residence at golden hour, rendered in real time", "La résidence ELYSIUM à l'heure dorée, rendue en temps réel", "בית ELYSIUM בשעת הזהב, ברינדור בזמן אמת", "Резиденция ELYSIUM в золотой час, рендер в реальном времени") },
      { src: "/projects/elysium-lounge.jpg", device: "desktop", alt: alt("The Grand Lounge in Night mode, with the glass wall facing Los Angeles", "Le grand salon en mode Nuit, avec la baie vitrée face à Los Angeles", "הסלון הגדול במצב לילה, עם קיר הזכוכית מול לוס אנג׳לס", "Большая гостиная в ночном режиме со стеклянной стеной на Лос-Анджелес") },
      { src: "/projects/elysium-aquarium.jpg", device: "desktop", alt: alt("The glass bridge over the aquarium at the entrance", "Le pont de verre au-dessus de l'aquarium de l'entrée", "גשר הזכוכית מעל האקווריום בכניסה", "Стеклянный мост над аквариумом у входа") },
      { src: "/projects/elysium-motor-court.jpg", device: "desktop", alt: alt("The motor court, the fountain and the garage with its concept cars", "La cour d'arrivée, la fontaine et le garage avec ses voitures concept", "חצר ההגעה, המזרקה והמוסך עם מכוניות הקונספט", "Подъездной двор, фонтан и гараж с концепт-карами") },
      { src: "/projects/elysium-mobile.jpg", device: "mobile", alt: alt("Mobile view of the royal closet", "Vue mobile du dressing royal", "תצוגת נייד של חדר הארונות המלכותי", "Мобильный вид королевской гардеробной") },
    ],
    tagline: alt("Immersive Luxury Architecture & Intelligent Living", "Architecture de luxe immersive et vie intelligente", "אדריכלות יוקרה סוחפת וחיים חכמים", "Иммерсивная архитектура роскоши и умная жизнь"),
    summary: alt(
      "An exclusive digital real estate experience combining cinematic scroll-driven exploration, futuristic architectural visualization, luxury lifestyle design, interactive smart home technology and an intelligent private concierge.",
      "Une expérience immobilière numérique exclusive qui réunit une exploration cinématique pilotée par le scroll, une visualisation architecturale futuriste, un design de vie de luxe, une maison connectée interactive et un concierge privé intelligent.",
      "חוויית נדל״ן דיגיטלית בלעדית שמשלבת סיור קולנועי שמונע בגלילה, הדמיה אדריכלית עתידנית, עיצוב לייף־סטייל יוקרתי, טכנולוגיית בית חכם אינטראקטיבית וקונסיירז׳ פרטי חכם.",
      "Эксклюзивный цифровой опыт в сфере недвижимости: кинематографичная прогулка по скроллу, футуристическая архитектурная визуализация, люксовый лайфстайл-дизайн, интерактивный умный дом и умный личный консьерж."),
    context: alt(
      "A personal 2026 project: a fictional estate in the Hollywood Hills, built to combine real-time 3D, scroll storytelling and a secure private area in one Next.js application.",
      "Un projet personnel de 2026 : un domaine fictif dans les Hollywood Hills, conçu pour réunir 3D temps réel, narration au scroll et espace privé sécurisé dans une seule application Next.js.",
      "פרויקט אישי מ-2026: אחוזה בדיונית בגבעות הוליווד, שנבנתה כדי לשלב תלת־ממד בזמן אמת, סיפור בגלילה ואזור פרטי מאובטח באפליקציית Next.js אחת.",
      "Личный проект 2026 года: вымышленное поместье на Голливудских холмах, где 3D в реальном времени, история по скроллу и защищённая закрытая зона объединены в одном приложении Next.js."),
    problem: alt(
      "Luxury listings mostly show photo galleries and videos that cannot be explored, and the same house rarely looks consistent from one image to the next.",
      "Les annonces de luxe montrent surtout des galeries de photos et des vidéos qu'on ne peut pas explorer, et la même maison change souvent d'une image à l'autre.",
      "מודעות יוקרה מציגות בעיקר גלריות תמונות וסרטונים שאי אפשר לחקור, ולעתים קרובות אותו בית נראה שונה מתמונה לתמונה.",
      "Объявления о люксовой недвижимости обычно показывают галереи фото и видео, которые нельзя исследовать, а один и тот же дом часто выглядит по-разному на разных снимках."),
    solution: alt(
      "One procedural 3D model of the whole estate, rendered with Three.js: an 18-stop scroll tour, a guided mode and free exploration, a smart home that changes the light, curtains, water and screens, and an invitation code checked on the server for the private dossier.",
      "Un seul modèle 3D procédural de tout le domaine, rendu avec Three.js : une visite au scroll en 18 étapes, un mode guidé et l'exploration libre, une maison connectée qui change la lumière, les rideaux, l'eau et les écrans, et un code d'invitation vérifié sur le serveur pour le dossier privé.",
      "מודל תלת־ממדי פרוצדורלי אחד של כל האחוזה, ברינדור Three.js: סיור גלילה ב-18 תחנות, מצב מודרך וחקירה חופשית, בית חכם שמשנה תאורה, וילונות, מים ומסכים, וקוד הזמנה שנבדק בשרת עבור התיק הפרטי.",
      "Одна процедурная 3D-модель всего поместья на Three.js: тур по скроллу из 18 остановок, режим с гидом и свободное исследование, умный дом, меняющий свет, шторы, воду и экраны, и код приглашения, проверяемый на сервере, для закрытого досье."),
    features: [
      alt("Reversible 18-stop scroll tour, guided mode and free exploration", "Visite au scroll réversible en 18 étapes, mode guidé et exploration libre", "סיור גלילה הפיך ב-18 תחנות, מצב מודרך וחקירה חופשית", "Обратимый тур по скроллу из 18 остановок, режим с гидом и свободный осмотр"),
      alt("Smart home: 10 modes from Sunrise to All Lights Off, 7 light zones, curtains, fireplaces, outdoor cinema", "Maison connectée : 10 modes du Lever du soleil à Tout éteindre, 7 zones de lumière, rideaux, cheminées, cinéma extérieur", "בית חכם: 10 מצבים מזריחה ועד כיבוי מלא, 7 אזורי תאורה, וילונות, קמינים וקולנוע חוץ", "Умный дом: 10 режимов от «Рассвета» до «Всё выключить», 7 зон света, шторы, камины, уличный кинотеатр"),
      alt("AURA concierge in English and French: rule-based and fully in the browser", "Concierge AURA en anglais et en français : à base de règles, entièrement dans le navigateur", "קונסיירז׳ AURA באנגלית ובצרפתית: מבוסס כללים ופועל כולו בדפדפן", "Консьерж AURA на английском и французском: на правилах, полностью в браузере"),
      alt("Clickable watch island, couture, original street art, Designer Oil Barrels and 16 concept cars", "Îlot de montres, couture, street art original, Designer Oil Barrels et 16 voitures concept, tous cliquables", "אי שעונים, אופנה עילית, אמנות רחוב מקורית, חביות מעוצבות ו-16 מכוניות קונספט — הכול לחיץ", "Остров с часами, кутюр, оригинальный стрит-арт, дизайнерские бочки и 16 концепт-каров — всё кликабельно"),
      alt("Interactive plan on 4 levels and a dossier with a financing calculator", "Plan interactif sur 4 niveaux et dossier avec calculateur de financement", "תוכנית אינטראקטיבית ב-4 קומות ותיק נכס עם מחשבון מימון", "Интерактивный план на 4 уровнях и досье с калькулятором финансирования"),
      alt("Private access by invitation code: scrypt hash, signed HttpOnly session, rate limiting", "Accès privé par code d'invitation : hash scrypt, session HttpOnly signée, limitation des tentatives", "גישה פרטית בקוד הזמנה: גיבוב scrypt, סשן HttpOnly חתום והגבלת ניסיונות", "Закрытый доступ по коду приглашения: хеш scrypt, подписанная HttpOnly-сессия, ограничение попыток"),
    ],
    architecture: [
      { label: "Next.js 15 App Router", detail: alt("Pages, API routes and middleware on one free Render web service", "Pages, routes API et middleware sur un seul service web Render gratuit", "דפים, נתיבי API ו-middleware בשירות Render חינמי אחד", "Страницы, API-маршруты и middleware в одном бесплатном веб-сервисе Render") },
      { label: "React Three Fiber", detail: alt("Procedural geometry and canvas textures; instancing for cars, trees, city and shelves", "Géométrie procédurale et textures canvas ; instancing pour les voitures, arbres, la ville et les étagères", "גאומטריה פרוצדורלית וטקסטורות canvas; Instancing למכוניות, עצים, העיר והמדפים", "Процедурная геометрия и canvas-текстуры; инстансинг для машин, деревьев, города и полок") },
      { label: "GSAP + Zustand", detail: alt("ScrollTrigger drives a pure, tested camera path; stores drive the smart home", "ScrollTrigger pilote un trajet caméra pur et testé ; les stores pilotent la maison connectée", "ScrollTrigger מניע מסלול מצלמה טהור ונבדק; ה-stores מניעים את הבית החכם", "ScrollTrigger ведёт чистую протестированную траекторию камеры; сторы управляют умным домом") },
    ],
    challenges: [
      alt("One coherent house: every room, image and video comes from the same model, so views never contradict each other.", "Une maison cohérente : chaque pièce, image et vidéo vient du même modèle, donc les vues ne se contredisent jamais.", "בית אחד עקבי: כל חדר, תמונה וסרטון מגיעים מאותו מודל, ולכן התצוגות לעולם לא סותרות זו את זו.", "Один цельный дом: каждая комната, изображение и видео — из одной модели, поэтому виды никогда не противоречат друг другу."),
      alt("Running on a laptop: three quality levels, instancing and an automatic downgrade under 30 fps.", "Tourner sur un portable : trois niveaux de qualité, de l'instancing et une baisse automatique sous 30 fps.", "לרוץ על מחשב נייד: שלוש רמות איכות, Instancing והורדת איכות אוטומטית מתחת ל-30 fps.", "Работа на ноутбуке: три уровня качества, инстансинг и автоматическое снижение качества ниже 30 fps."),
      alt("A private area in a public 3D app: the code is checked on the server and only the dossier and renders are protected — the 3D code itself stays public.", "Un espace privé dans une app 3D publique : le code est vérifié sur le serveur et seuls le dossier et les rendus sont protégés — le code 3D reste public.", "אזור פרטי באפליקציית תלת־ממד ציבורית: הקוד נבדק בשרת ורק התיק והרינדורים מוגנים — קוד התלת־ממד עצמו נשאר ציבורי.", "Закрытая зона в публичном 3D-приложении: код проверяется на сервере, защищены только досье и рендеры — сам 3D-код остаётся публичным."),
    ],
    quality: alt("35 unit tests and 19 Playwright tests (desktop and mobile emulation) in CI; strict TypeScript and ESLint.", "35 tests unitaires et 19 tests Playwright (bureau et émulation mobile) en CI ; TypeScript strict et ESLint.", "35 בדיקות יחידה ו-19 בדיקות Playwright (דסקטופ והדמיית נייד) ב-CI; TypeScript קפדני ו-ESLint.", "35 модульных и 19 тестов Playwright (десктоп и эмуляция мобильного) в CI; строгий TypeScript и ESLint."),
    limits: alt(
      "A fictional estate, not for sale; the figures are design targets. AURA is rule-based, with no language model. The Presidential Suite and the Grand Lounge are modelled; the other suites and lounges are on the plan only. Free server: the first visit can take up to a minute.",
      "Un domaine fictif, pas à vendre ; les chiffres sont des objectifs de conception. AURA fonctionne avec des règles, sans modèle de langage. La suite présidentielle et le grand salon sont modélisés ; les autres suites et salons figurent seulement sur le plan. Serveur gratuit : la première visite peut prendre jusqu'à une minute.",
      "אחוזה בדיונית שאינה למכירה; המספרים הם יעדי תכנון. AURA מבוססת כללים, בלי מודל שפה. הסוויטה הנשיאותית והסלון הגדול ממודלים; שאר הסוויטות והטרקלינים מופיעים רק בתוכנית. שרת חינמי: הביקור הראשון עשוי לקחת עד דקה.",
      "Вымышленное поместье, не продаётся; цифры — проектные ориентиры. AURA работает на правилах, без языковой модели. Президентский люкс и Большая гостиная смоделированы; остальные люксы и гостиные есть только на плане. Бесплатный сервер: первый визит может занять до минуты."),
    ai: alt("Built with an AI coding assistant from my brief; I reviewed the result, the tests and the security model.", "Réalisé avec un assistant de code IA à partir de mon cahier des charges ; j'ai relu le résultat, les tests et le modèle de sécurité.", "נבנה בעזרת עוזר קוד AI לפי האפיון שלי; בדקתי את התוצאה, הבדיקות ומודל האבטחה.", "Сделано с ИИ-ассистентом по моему техзаданию; я проверил результат, тесты и модель безопасности."),
  },
  {
    slug: "futuristcards",
    name: "FuturistCards",
    year: "2024 → 2026",
    theme: { from: "#0E1116", to: "#1F2A37", accent: "#8FB3FF", ink: "light" },
    liveUrl: "https://futuristcards-web.onrender.com",
    githubUrl: "https://github.com/shay-acoca/FuturistCards",
    video: "futuristcards",
    stack: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "Node.js", "Express", "MongoDB", "JWT", "Playwright"],
    shots: [
      { src: "/projects/futuristcards-landing.jpg", device: "desktop", alt: alt("FuturistCards landing page with floating 3D cards", "Page d'accueil de FuturistCards avec des cartes 3D flottantes", "דף הבית של FuturistCards עם כרטיסים תלת־ממדיים", "Главная страница FuturistCards с парящими 3D-карточками") },
      { src: "/projects/futuristcards-studio.jpg", device: "desktop", alt: alt("The card studio with six templates", "Le studio de cartes et ses six modèles", "סטודיו הכרטיסים עם שש תבניות", "Студия карточек с шестью шаблонами") },
      { src: "/projects/futuristcards-public-card.jpg", device: "desktop", alt: alt("A published card with QR code and contact export", "Une carte publiée avec QR code et export du contact", "כרטיס מפורסם עם קוד QR וייצוא איש קשר", "Опубликованная карточка с QR-кодом и экспортом контакта") },
      { src: "/projects/futuristcards-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("Digital business cards that float off the screen.", "Des cartes de visite numériques qui sortent de l'écran.", "כרטיסי ביקור דיגיטליים שמרחפים מעל המסך.", "Цифровые визитки, которые словно парят над экраном."),
    summary: alt(
      "A full-stack SaaS to design a 3D business card in a live studio, publish it as a mini-site, share it by link or QR code and let people save the contact in one tap.",
      "Un SaaS full stack pour créer une carte de visite 3D dans un studio en direct, la publier en mini-site, la partager par lien ou QR code et permettre d'enregistrer le contact en un geste.",
      "SaaS מלא לעיצוב כרטיס ביקור תלת־ממדי בסטודיו חי, פרסומו כמיני־אתר, שיתוף בקישור או בקוד QR ושמירת איש הקשר בלחיצה אחת.",
      "Full-stack SaaS: 3D-визитка в живой студии, публикация как мини-сайта, ссылка или QR-код и сохранение контакта в одно касание."),
    context: alt(
      "Started as a HackerU project (cards with accounts, roles and favourites), then rebuilt from the ground up in 2026 as version 2.",
      "Né comme projet HackerU (cartes avec comptes, rôles et favoris), puis entièrement reconstruit en 2026 en version 2.",
      "התחיל כפרויקט ב-HackerU (כרטיסים עם חשבונות, הרשאות ומועדפים) ונבנה מחדש מהיסוד ב-2026 כגרסה 2.",
      "Начинался как проект HackerU (карточки с аккаунтами, ролями и избранным) и в 2026 году был полностью переписан как версия 2."),
    problem: alt(
      "Paper cards get lost and most digital cards look like forms. The app also had to stay usable on free hosting, where the API sleeps.",
      "Les cartes papier se perdent et la plupart des cartes numériques ressemblent à des formulaires. L'app devait aussi rester utilisable sur un hébergement gratuit où l'API se met en veille.",
      "כרטיסי נייר הולכים לאיבוד ורוב הכרטיסים הדיגיטליים נראים כמו טפסים. בנוסף, האפליקציה הייתה צריכה לעבוד באחסון חינמי שבו ה-API נרדם.",
      "Бумажные визитки теряются, а цифровые похожи на анкеты. К тому же приложение должно работать на бесплатном хостинге, где API засыпает."),
    solution: alt(
      "A studio with live preview and container-query card faces, a hardened Express API, and private demo sandboxes that expire after 24 hours. When the database is down, drafts fall back to the device.",
      "Un studio avec aperçu en direct et faces de carte en container queries, une API Express sécurisée, et des bacs à sable de démo privés qui expirent après 24 heures. Si la base est indisponible, les brouillons restent sur l'appareil.",
      "סטודיו עם תצוגה חיה וכרטיסים מבוססי container queries, ‏API מאובטח ב-Express וארגזי חול פרטיים לדמו שנמחקים אחרי 24 שעות. כשמסד הנתונים לא זמין, הטיוטות נשמרות במכשיר.",
      "Студия с живым превью и карточками на container queries, защищённый API на Express и приватные демо-песочницы, удаляемые через 24 часа. Если база недоступна, черновики остаются на устройстве."),
    features: [
      alt("Live studio: 6 templates, identity, contact, style", "Studio en direct : 6 modèles, identité, contact, style", "סטודיו חי: 6 תבניות, זהות, פרטי קשר, עיצוב", "Живая студия: 6 шаблонов, профиль, контакты, стиль"),
      alt("Public card page, QR code, vCard and image export", "Page publique, QR code, vCard et export en image", "דף כרטיס ציבורי, קוד QR, ‏vCard וייצוא לתמונה", "Публичная страница, QR-код, vCard и экспорт в изображение"),
      alt("Accounts with JWT, dashboard of my cards", "Comptes avec JWT, tableau de bord de mes cartes", "חשבונות עם JWT ולוח בקרה של הכרטיסים שלי", "Аккаунты с JWT и панель моих карточек"),
      alt("One-click demo, no sign-up, deleted after 24 h", "Démo en un clic, sans inscription, supprimée après 24 h", "דמו בלחיצה אחת, בלי הרשמה, נמחק אחרי 24 שעות", "Демо в один клик без регистрации, удаляется через 24 ч"),
      alt("English, French and Hebrew with RTL", "Anglais, français et hébreu avec RTL", "אנגלית, צרפתית ועברית עם RTL", "Английский, французский и иврит с RTL"),
    ],
    architecture: [
      { label: "React 19 + Vite", detail: alt("Static site on Render; Zustand stores; studio and public card", "Site statique sur Render ; stores Zustand ; studio et carte publique", "אתר סטטי ב-Render; ‏Zustand; סטודיו וכרטיס ציבורי", "Статический сайт на Render; Zustand; студия и публичная карточка") },
      { label: "Express API", detail: alt("Joi validation, JWT HS256, Helmet, rate limits, operator sanitising", "Validation Joi, JWT HS256, Helmet, limites de débit, nettoyage des opérateurs", "ולידציה ב-Joi, ‏JWT HS256, ‏Helmet, הגבלת קצב וניקוי אופרטורים", "Валидация Joi, JWT HS256, Helmet, лимиты запросов, очистка операторов") },
      { label: "MongoDB Atlas", detail: alt("Mongoose 8; TTL indexes expire demo data", "Mongoose 8 ; index TTL pour expirer les données de démo", "Mongoose 8; אינדקסי TTL למחיקת נתוני דמו", "Mongoose 8; TTL-индексы удаляют демо-данные") },
    ],
    challenges: [
      alt("Card faces that scale perfectly at any size: container-query units (cqw).", "Des faces de carte parfaitement proportionnées à toute taille : unités container query (cqw).", "כרטיסים שנראים מושלם בכל גודל: יחידות container query ‏(cqw).", "Карточки, идеально масштабируемые при любом размере: единицы container query (cqw)."),
      alt("A cold API never blocks the studio: offline detection and local drafts.", "Une API en veille ne bloque jamais le studio : détection hors ligne et brouillons locaux.", "API רדום אף פעם לא חוסם את הסטודיו: זיהוי מצב לא מקוון וטיוטות מקומיות.", "Спящий API не блокирует студию: определение офлайна и локальные черновики."),
    ],
    quality: alt("47 API tests, 20 unit tests and 21 Playwright tests with a mocked API, run in CI.", "47 tests d'API, 20 tests unitaires et 21 tests Playwright avec API simulée, exécutés en CI.", "47 בדיקות API, ‏20 בדיקות יחידה ו-21 בדיקות Playwright עם API מדומה, ב-CI.", "47 тестов API, 20 модульных и 21 тест Playwright с имитацией API в CI."),
    limits: alt("Free hosting: the API can take up to a minute to wake. No paid plans or payments.", "Hébergement gratuit : l'API peut mettre jusqu'à une minute à se réveiller. Pas d'offres payantes ni de paiement.", "אחסון חינמי: ה-API עשוי להתעורר תוך עד דקה. אין מסלולים בתשלום ואין תשלומים.", "Бесплатный хостинг: API может просыпаться до минуты. Нет платных тарифов и оплаты."),
    ai: alt("Version 2 was rebuilt with an AI coding assistant; I directed the architecture, reviewed the code and tested every flow.", "La version 2 a été reconstruite avec un assistant de code IA ; j'ai dirigé l'architecture, relu le code et testé chaque parcours.", "גרסה 2 נבנתה מחדש בעזרת עוזר קוד AI; אני הגדרתי את הארכיטקטורה, סקרתי את הקוד ובדקתי כל תהליך.", "Версия 2 переписана с ИИ-ассистентом; архитектуру определял я, код проверял и каждый сценарий тестировал сам."),
  },
  {
    slug: "flavors-of-israel",
    name: "Flavors of Israel",
    year: "2024 → 2026",
    theme: { from: "#1B1410", to: "#392920", accent: "#D4BE96", ink: "light" },
    liveUrl: "https://flavors-of-israel.onrender.com",
    githubUrl: "https://github.com/shay-acoca/restaurant_app",
    video: "flavors",
    stack: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "Leaflet", "Node.js", "Express", "MongoDB", "OpenStreetMap", "Playwright"],
    shots: [
      { src: "/projects/flavors-home.jpg", device: "desktop", alt: alt("Flavors of Israel home with the Flavors AI search", "Accueil de Flavors of Israel avec la recherche Flavors AI", "דף הבית של Flavors of Israel עם חיפוש Flavors AI", "Главная Flavors of Israel с поиском Flavors AI") },
      { src: "/projects/flavors-restaurants.jpg", device: "desktop", alt: alt("Interactive map with clustered restaurants and filters", "Carte interactive avec restaurants regroupés et filtres", "מפה אינטראקטיבית עם מסעדות מקובצות ומסננים", "Интерактивная карта с кластерами ресторанов и фильтрами") },
      { src: "/projects/flavors-assistant.jpg", device: "desktop", alt: alt("Flavors AI explaining what it understood", "Flavors AI explique ce qu'il a compris", "Flavors AI מסביר מה הוא הבין", "Flavors AI объясняет, что он понял") },
      { src: "/projects/flavors-restaurant.jpg", device: "desktop", alt: alt("Restaurant page with sources and the booking demo", "Fiche restaurant avec sources et réservation de démo", "דף מסעדה עם מקורות והדמו של ההזמנה", "Страница ресторана с источниками и демо-бронированием") },
      { src: "/projects/flavors-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("103 real restaurants, one honest guide.", "103 vrais restaurants, un guide honnête.", "‏103 מסעדות אמיתיות, מדריך אחד הוגן.", "103 настоящих ресторана, один честный гид."),
    summary: alt(
      "A restaurant discovery platform built on open data: 103 restaurants in 9 Israeli cities, an interactive map, a rule-based assistant, budget and evening planners, a comparator and a booking demo.",
      "Une plateforme de découverte de restaurants fondée sur des données ouvertes : 103 restaurants dans 9 villes d'Israël, carte interactive, assistant à base de règles, budget, planificateur de soirée, comparateur et réservation de démo.",
      "פלטפורמה לגילוי מסעדות המבוססת על נתונים פתוחים: ‏103 מסעדות ב-9 ערים, מפה אינטראקטיבית, עוזר מבוסס כללים, תכנון תקציב וערב, השוואה ודמו של הזמנה.",
      "Платформа для поиска ресторанов на открытых данных: 103 ресторана в 9 городах Израиля, интерактивная карта, ассистент на правилах, бюджет, планировщик вечера, сравнение и демо-бронирование."),
    context: alt(
      "A HackerU CRUD app turned into V3 in 2026. V2 mixed real places with invented scores and prices; V3 replaces all of it with sourced data.",
      "Une app CRUD de HackerU devenue V3 en 2026. La V2 mélangeait de vrais lieux avec des notes et des prix inventés ; la V3 remplace tout par des données sourcées.",
      "אפליקציית CRUD מ-HackerU שהפכה ב-2026 לגרסה 3. גרסה 2 ערבבה מקומות אמיתיים עם ציונים ומחירים מומצאים; גרסה 3 מחליפה הכול בנתונים עם מקור.",
      "CRUD-приложение HackerU, ставшее V3 в 2026 году. V2 смешивала реальные места с выдуманными оценками и ценами; V3 заменила всё данными с источниками."),
    problem: alt(
      "Choosing where to eat means juggling maps, kashrut and budget — and most demo apps quietly invent their data.",
      "Choisir où manger oblige à jongler entre cartes, cacheroute et budget — et la plupart des apps de démo inventent discrètement leurs données.",
      "לבחור איפה לאכול פירושו ללהטט בין מפות, כשרות ותקציב — ורוב אפליקציות הדמו ממציאות את הנתונים שלהן בשקט.",
      "Выбор ресторана — это карты, кашрут и бюджет, а большинство демо-приложений молча выдумывают данные."),
    solution: alt(
      "An OpenStreetMap pipeline in GitHub Actions (Overpass, website checks, Wikimedia Commons photos) builds a versioned catalog. Unknown stays 'to confirm'; budget bands are labelled as estimates.",
      "Un pipeline OpenStreetMap dans GitHub Actions (Overpass, vérification des sites, photos Wikimedia Commons) produit un catalogue versionné. L'inconnu reste « à confirmer » ; les budgets sont présentés comme des estimations.",
      "צינור נתונים מ-OpenStreetMap ב-GitHub Actions ‏(Overpass, בדיקת אתרים, תמונות מוויקישיתוף) בונה קטלוג עם גרסאות. מה שלא ידוע נשאר ״לברר״, והתקציב מסומן כהערכה.",
      "Конвейер OpenStreetMap в GitHub Actions (Overpass, проверка сайтов, фото с Викисклада) собирает версионированный каталог. Неизвестное помечено «уточнить», бюджет — как оценка."),
    features: [
      alt("103 restaurants + 35 cafés, each with source and date", "103 restaurants + 35 cafés, chacun avec source et date", "‏103 מסעדות ו-35 בתי קפה, לכל אחד מקור ותאריך", "103 ресторана и 35 кафе, у каждого источник и дата"),
      alt("Leaflet map with clustering and route links", "Carte Leaflet avec regroupement et itinéraires", "מפת Leaflet עם קיבוץ וקישורי ניווט", "Карта Leaflet с кластерами и маршрутами"),
      alt("Flavors AI: plain-language requests, explained matches", "Flavors AI : demandes en langage naturel, résultats expliqués", "Flavors AI: בקשות בשפה חופשית והתאמות מוסברות", "Flavors AI: запросы обычным языком, объяснённые результаты"),
      alt("Kashrut, budget band and feature filters in the URL", "Filtres cacheroute, budget et équipements dans l'URL", "מסנני כשרות, תקציב ומאפיינים ב-URL", "Фильтры кашрута, бюджета и удобств в URL"),
      alt("Evening planner, comparator, 7-step booking demo", "Planificateur de soirée, comparateur, réservation de démo en 7 étapes", "תכנון ערב, השוואה ודמו הזמנה ב-7 שלבים", "Планировщик вечера, сравнение, демо-бронирование в 7 шагов"),
    ],
    architecture: [
      { label: "Data pipeline", detail: alt("Overpass → website checks → Commons photos → versioned JSON + audit report", "Overpass → vérification des sites → photos Commons → JSON versionné + rapport d'audit", "Overpass ← בדיקת אתרים ← תמונות Commons ← JSON עם גרסה ודוח ביקורת", "Overpass → проверка сайтов → фото Commons → версионированный JSON и отчёт") },
      { label: "React 19 + Vite", detail: alt("Static site with route shells, sitemap and offline catalog", "Site statique avec pages pré-générées, sitemap et catalogue hors ligne", "אתר סטטי עם דפים מוכנים מראש, מפת אתר וקטלוג לא מקוון", "Статический сайт с готовыми страницами, sitemap и офлайн-каталогом") },
      { label: "Express API", detail: alt("/api/v3 read-only catalog without database; MongoDB for accounts", "/api/v3 : catalogue en lecture seule sans base ; MongoDB pour les comptes", "‏/api/v3 קטלוג לקריאה בלבד בלי מסד נתונים; ‏MongoDB לחשבונות", "/api/v3 — каталог только для чтения без БД; MongoDB для аккаунтов") },
    ],
    challenges: [
      alt("Public Overpass servers often fail: per-city caching and mirror rotation.", "Les serveurs Overpass publics échouent souvent : cache par ville et rotation des miroirs.", "שרתי Overpass ציבוריים נופלים לעיתים: מטמון לכל עיר והחלפת שרתי מראה.", "Публичные серверы Overpass часто падают: кэш по городам и смена зеркал."),
      alt("An explainable recommender: contradictions exclude, unknowns are flagged, nothing is scored falsely.", "Un moteur explicable : les contradictions excluent, l'inconnu est signalé, aucun faux score.", "מנוע המלצות שקוף: סתירות פוסלות, מה שלא ידוע מסומן, ואין ציונים מזויפים.", "Объяснимые рекомендации: противоречия исключают, неизвестное отмечено, никаких фальшивых оценок."),
    ],
    quality: alt("32 Vitest tests, API tests in Jest, Playwright journeys on desktop and mobile, a data audit with 0 issues.", "32 tests Vitest, tests d'API Jest, parcours Playwright sur desktop et mobile, audit de données sans anomalie.", "‏32 בדיקות Vitest, בדיקות API ב-Jest, תרחישי Playwright במחשב ובנייד וביקורת נתונים ללא תקלות.", "32 теста Vitest, тесты API на Jest, сценарии Playwright для десктопа и мобильных, аудит данных без ошибок."),
    limits: alt("OpenStreetMap data may be out of date; kashrut is unknown for over half the places; no live booking or menus.", "Les données OpenStreetMap peuvent dater ; la cacheroute est inconnue pour plus de la moitié des lieux ; pas de réservation ni de menus en direct.", "נתוני OpenStreetMap עלולים להיות לא עדכניים; הכשרות לא ידועה ביותר ממחצית המקומות; אין הזמנה או תפריטים בזמן אמת.", "Данные OpenStreetMap могут устареть; кашрут неизвестен более чем у половины мест; нет живого бронирования и меню."),
    ai: alt("Built with an AI coding assistant under my direction; Flavors AI itself is deterministic rules, not a language model.", "Construit avec un assistant de code IA sous ma direction ; Flavors AI lui-même repose sur des règles, pas sur un modèle de langage.", "נבנה בעזרת עוזר קוד AI בהכוונתי; ‏Flavors AI עצמו מבוסס כללים ולא מודל שפה.", "Создан с ИИ-ассистентом под моим руководством; сам Flavors AI работает на правилах, а не на языковой модели."),
  },
  {
    slug: "fitwell",
    name: "FitWell",
    year: "2024 → 2026",
    theme: { from: "#0B0F14", to: "#1A2230", accent: "#FACC15", ink: "light" },
    liveUrl: "https://app-fitwell.onrender.com",
    launch: "fitwell",
    githubUrl: "https://github.com/shay-acoca/App-Fitwell",
    video: "fitwell",
    stack: ["Python", "Django 4.2", "Django REST Framework", "SimpleJWT", "PostgreSQL", "Neon", "Tailwind CSS", "GitHub Actions"],
    shots: [
      { src: "/projects/fitwell-home.jpg", device: "desktop", alt: alt("FitWell home page", "Page d'accueil de FitWell", "דף הבית של FitWell", "Главная страница FitWell") },
      { src: "/projects/fitwell-dashboard.jpg", device: "desktop", alt: alt("FitWell dashboard in demo mode", "Tableau de bord FitWell en mode démo", "לוח הבקרה של FitWell במצב דמו", "Панель FitWell в демо-режиме") },
      { src: "/projects/fitwell-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("Move better. Eat well. Live stronger.", "Bouger mieux. Bien manger. Vivre plus fort.", "לזוז טוב יותר. לאכול נכון. לחיות חזק יותר.", "Двигайся лучше. Ешь правильно. Живи сильнее."),
    summary: alt(
      "A Django fitness and wellness platform: programs, a studio, nutrition, a shop and a personal dashboard, in English and French.",
      "Une plateforme Django de sport et de bien-être : programmes, studio, nutrition, boutique et tableau de bord personnel, en anglais et en français.",
      "פלטפורמת כושר ובריאות ב-Django: תוכניות אימון, סטודיו, תזונה, חנות ולוח בקרה אישי, באנגלית ובצרפתית.",
      "Платформа фитнеса и здоровья на Django: программы, студия, питание, магазин и личная панель на английском и французском."),
    context: alt("A HackerU Python project, hardened and redeployed in 2026.", "Un projet Python de HackerU, sécurisé et redéployé en 2026.", "פרויקט Python מ-HackerU שאובטח ונפרס מחדש ב-2026.", "Python-проект HackerU, защищённый и заново развёрнутый в 2026 году."),
    problem: alt("A public demo used a shared account with a published password, and the free database was about to expire.", "La démo publique utilisait un compte partagé au mot de passe publié, et la base gratuite allait expirer.", "הדמו הציבורי השתמש בחשבון משותף עם סיסמה שפורסמה, ומסד הנתונים החינמי עמד לפוג.", "Публичное демо использовало общий аккаунт с опубликованным паролем, а бесплатная база вот-вот истекала."),
    solution: alt("One-click private demo accounts deleted after 24 h, published passwords locked at build, and a data move to Neon PostgreSQL (free, no expiry).", "Comptes de démo privés en un clic supprimés après 24 h, mots de passe publiés verrouillés au build, et migration des données vers Neon PostgreSQL (gratuit, sans expiration).", "חשבונות דמו פרטיים בלחיצה שנמחקים אחרי 24 שעות, נעילת סיסמאות שפורסמו בזמן הבנייה והעברת הנתונים ל-Neon PostgreSQL (חינמי, ללא תפוגה).", "Приватные демо-аккаунты в один клик с удалением через 24 ч, блокировка опубликованных паролей при сборке и перенос данных в Neon PostgreSQL (бесплатно, без срока)."),
    features: [
      alt("Programs, studio sessions and exercises", "Programmes, séances studio et exercices", "תוכניות, אימוני סטודיו ותרגילים", "Программы, тренировки и упражнения"),
      alt("Nutrition and recipes, shop and cart", "Nutrition et recettes, boutique et panier", "תזונה ומתכונים, חנות ועגלה", "Питание и рецепты, магазин и корзина"),
      alt("Personal dashboard: daily log, history, badges", "Tableau de bord : journal quotidien, historique, badges", "לוח בקרה אישי: יומן יומי, היסטוריה ותגים", "Личная панель: дневник, история, значки"),
      alt("Private one-click demo, deleted after 24 h", "Démo privée en un clic, supprimée après 24 h", "דמו פרטי בלחיצה אחת, נמחק אחרי 24 שעות", "Приватное демо в один клик, удаляется через 24 ч"),
      alt("English and French (Django i18n)", "Anglais et français (i18n Django)", "אנגלית וצרפתית (i18n של Django)", "Английский и французский (i18n Django)"),
    ],
    architecture: [
      { label: "Django 4.2", detail: alt("Server-rendered templates, DRF API, SimpleJWT", "Templates rendus côté serveur, API DRF, SimpleJWT", "תבניות מרונדרות בשרת, ‏API ב-DRF, ‏SimpleJWT", "Серверные шаблоны, API на DRF, SimpleJWT") },
      { label: "PostgreSQL · Neon", detail: alt("Moved from an expiring Render database with dumpdata/loaddata", "Migrée depuis une base Render expirante avec dumpdata/loaddata", "הועבר ממסד נתונים של Render שעמד לפוג באמצעות dumpdata/loaddata", "Перенесено с истекающей БД Render через dumpdata/loaddata") },
      { label: "Render", detail: alt("Free web service; build runs migrations, seeds and security checks", "Service web gratuit ; le build lance migrations, données et contrôles de sécurité", "שירות ווב חינמי; הבנייה מריצה מיגרציות, נתוני פתיחה ובדיקות אבטחה", "Бесплатный веб-сервис; сборка запускает миграции, данные и проверки безопасности") },
    ],
    challenges: [
      alt("Moving live data between databases without downtime, rehearsed locally first.", "Déplacer des données en production d'une base à l'autre sans interruption, après une répétition en local.", "העברת נתונים חיים בין מסדי נתונים בלי השבתה, אחרי חזרה מקומית.", "Перенос живых данных между базами без простоя, с предварительной репетицией."),
      alt("Making a public demo safe: no shared password, rate-limited, self-cleaning.", "Rendre une démo publique sûre : pas de mot de passe partagé, débit limité, nettoyage automatique.", "להפוך דמו ציבורי לבטוח: בלי סיסמה משותפת, עם הגבלת קצב וניקוי עצמי.", "Безопасное публичное демо: без общего пароля, с лимитом запросов и самоочисткой."),
    ],
    quality: alt("73 automated tests run in GitHub Actions (Python 3.11).", "73 tests automatisés exécutés dans GitHub Actions (Python 3.11).", "‏73 בדיקות אוטומטיות שרצות ב-GitHub Actions ‏(Python 3.11).", "73 автотеста в GitHub Actions (Python 3.11)."),
    limits: alt("Free hosting: the server sleeps and wakes in up to a minute. The design refresh is still to come.", "Hébergement gratuit : le serveur se met en veille et se réveille en une minute au plus. La refonte visuelle reste à faire.", "אחסון חינמי: השרת נרדם ומתעורר תוך עד דקה. רענון העיצוב עוד לפנינו.", "Бесплатный хостинг: сервер засыпает и просыпается до минуты. Обновление дизайна впереди."),
    ai: alt("Security fixes and the database move were done with an AI coding assistant; I reviewed and validated each step.", "Les correctifs de sécurité et la migration de la base ont été faits avec un assistant de code IA ; j'ai relu et validé chaque étape.", "תיקוני האבטחה והעברת מסד הנתונים נעשו בעזרת עוזר קוד AI; אני סקרתי ואישרתי כל שלב.", "Исправления безопасности и перенос базы сделаны с ИИ-ассистентом; каждый шаг я проверил и утвердил."),
  },
  {
    slug: "opticglass",
    name: "OpticGlass",
    year: "2024 → 2026",
    theme: { from: "#0A0A0A", to: "#1C1A14", accent: "#D4AF37", ink: "light" },
    liveUrl: "https://opticglass-web.onrender.com",
    githubUrl: "https://github.com/shay-acoca/OpticGlass",
    video: "opticglass",
    stack: ["React 18", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose"],
    shots: [
      { src: "/projects/opticglass-home.jpg", device: "desktop", alt: alt("OpticGlass home with the spring collection", "Accueil OpticGlass avec la collection de printemps", "דף הבית של OpticGlass עם קולקציית האביב", "Главная OpticGlass с весенней коллекцией") },
      { src: "/projects/opticglass-glasses.jpg", device: "desktop", alt: alt("OpticGlass optical collection", "Collection optique OpticGlass", "קולקציית המשקפיים של OpticGlass", "Коллекция оправ OpticGlass") },
      { src: "/projects/opticglass-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("The art of vision, as an online store.", "L'art de la vision, en boutique en ligne.", "אמנות הראייה, כחנות אונליין.", "Искусство видеть — в интернет-магазине."),
    summary: alt("A premium eyewear e-commerce site: catalog of 70 products and brands, product pages, cart, orders and an admin area.", "Un site e-commerce de lunettes haut de gamme : catalogue de 70 produits et marques, fiches produit, panier, commandes et espace d'administration.", "אתר מסחר אלקטרוני למשקפיים: קטלוג של 70 מוצרים ומותגים, דפי מוצר, עגלה, הזמנות ואזור ניהול.", "Премиальный интернет-магазин очков: каталог из 70 товаров и брендов, карточки товаров, корзина, заказы и админка."),
    context: alt("A HackerU full-stack project, reconnected to a free database and redeployed on Render in 2026.", "Un projet full stack de HackerU, reconnecté à une base gratuite et redéployé sur Render en 2026.", "פרויקט Full Stack מ-HackerU שחובר למסד נתונים חינמי ונפרס מחדש ב-Render ב-2026.", "Full-stack-проект HackerU, в 2026 году подключённый к бесплатной БД и заново развёрнутый на Render."),
    problem: alt("The catalog never loaded on a new database, and 35 products pointed to missing photos.", "Le catalogue ne se chargeait jamais sur une base neuve, et 35 produits pointaient vers des photos absentes.", "הקטלוג לא נטען אף פעם במסד נתונים חדש, ו-35 מוצרים הפנו לתמונות חסרות.", "Каталог не загружался в новую базу, а у 35 товаров не было фотографий."),
    solution: alt("Catalog loading on start (letting MongoDB assign ids), photo paths synced in place, and static route pages so deep links answer 200.", "Chargement du catalogue au démarrage (ids attribués par MongoDB), chemins des photos corrigés, et pages statiques par route pour des liens directs en 200.", "טעינת הקטלוג בהפעלה (המזהים ניתנים ע״י MongoDB), תיקון נתיבי התמונות ודפים סטטיים לכל נתיב כך שקישורים ישירים עובדים.", "Загрузка каталога при старте (id назначает MongoDB), исправленные пути к фото и статические страницы маршрутов для прямых ссылок."),
    features: [
      alt("Collections, sunglasses and brands", "Collections, solaires et marques", "קולקציות, משקפי שמש ומותגים", "Коллекции, солнцезащитные очки и бренды"),
      alt("Product pages and cart", "Fiches produit et panier", "דפי מוצר ועגלה", "Карточки товаров и корзина"),
      alt("Accounts, orders and admin products page", "Comptes, commandes et gestion des produits", "חשבונות, הזמנות וניהול מוצרים", "Аккаунты, заказы и управление товарами"),
      alt("Light and dark themes", "Thèmes clair et sombre", "ערכות נושא בהירה וכהה", "Светлая и тёмная темы"),
    ],
    architecture: [
      { label: "React 18 + Vite", detail: alt("Static site on Render with local catalog fallback", "Site statique sur Render avec catalogue local de secours", "אתר סטטי ב-Render עם קטלוג מקומי כגיבוי", "Статический сайт на Render с локальным резервным каталогом") },
      { label: "Express API", detail: alt("ES modules, Mongoose models, catalog loaded on start", "Modules ES, modèles Mongoose, catalogue chargé au démarrage", "מודולי ES, מודלים של Mongoose, טעינת קטלוג בהפעלה", "ES-модули, модели Mongoose, каталог загружается при старте") },
      { label: "MongoDB Atlas", detail: alt("Free M0 cluster", "Cluster gratuit M0", "אשכול M0 חינמי", "Бесплатный кластер M0") },
    ],
    challenges: [
      alt("Seed scripts would have created admins with published passwords: replaced by a catalog-only loader.", "Les scripts de seed auraient créé des admins aux mots de passe publiés : remplacés par un chargeur de catalogue seul.", "סקריפטי הזריעה היו יוצרים מנהלים עם סיסמאות שפורסמו: הוחלפו בטוען קטלוג בלבד.", "Сид-скрипты создали бы админов с опубликованными паролями — заменены загрузчиком только каталога."),
    ],
    quality: alt("Build checked in CI; each fix verified on the live site.", "Build vérifié en CI ; chaque correctif vérifié sur le site en ligne.", "הבנייה נבדקת ב-CI; כל תיקון אומת באתר החי.", "Сборка проверяется в CI; каждое исправление проверено на живом сайте."),
    limits: alt("Products and brands are a demo catalog: no real store or payment.", "Les produits et marques forment un catalogue de démonstration : pas de vraie boutique ni de paiement.", "המוצרים והמותגים הם קטלוג דמו: אין חנות אמיתית ואין תשלום.", "Товары и бренды — демо-каталог: нет реального магазина и оплаты."),
    ai: alt("2026 fixes were made with an AI coding assistant and reviewed by me.", "Les correctifs de 2026 ont été faits avec un assistant de code IA et relus par moi.", "התיקונים של 2026 נעשו בעזרת עוזר קוד AI ונבדקו על ידי.", "Исправления 2026 года сделаны с ИИ-ассистентом и проверены мной."),
  },
  {
    slug: "aureus",
    name: "Aureus",
    year: "2026",
    theme: { from: "#0B0C0E", to: "#1C1914", accent: "#C9A962", ink: "light" },
    liveUrl: "https://aureus-market-intelligence.onrender.com",
    githubUrl: "", // private repository: source code on request
    video: "aureus",
    stack: ["React 19", "TypeScript", "Vite", "Lightweight Charts", "Vitest", "Pine Script v6"],
    shots: [
      { src: "/projects/aureus-chart.jpg", device: "desktop", alt: alt("Aureus XAUUSD chart with EMA 20/50, structure breaks, levels and the ATR pane", "Graphique XAUUSD d'Aureus avec EMA 20/50, cassures de structure, niveaux et ATR", "גרף XAUUSD של Aureus עם EMA 20/50, שבירות מבנה, רמות ו-ATR", "График XAUUSD в Aureus с EMA 20/50, сломами структуры, уровнями и ATR") },
      { src: "/projects/aureus-event.jpg", device: "desktop", alt: alt("A scenario release selected in the economic calendar, with swing labels", "Une annonce du scénario sélectionnée dans le calendrier économique, avec les swings", "הודעה כלכלית מהתרחיש שנבחרה בלוח, עם תוויות הסווינגים", "Выбранная публикация сценария в экономическом календаре с метками свингов") },
      { src: "/projects/aureus-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("Reading a gold chart, rule by rule.", "Lire un graphique de l'or, règle par règle.", "לקרוא גרף זהב, כלל אחר כלל.", "Читать график золота — правило за правилом."),
    summary: alt(
      "An educational XAUUSD dashboard: candlesticks, EMA 20/50, ATR, swing points, BOS and CHoCH, support and resistance, and a scenario economic calendar. Synthetic data, no trading.",
      "Un tableau de bord pédagogique sur XAUUSD : chandeliers, EMA 20/50, ATR, sommets et creux, BOS et CHoCH, supports et résistances, et un calendrier économique de scénario. Données synthétiques, aucun trading.",
      "לוח לימודי ל-XAUUSD: נרות, ‏EMA 20/50, ‏ATR, נקודות סווינג, ‏BOS ו-CHoCH, תמיכה והתנגדות ולוח כלכלי של תרחיש. נתונים סינתטיים, בלי מסחר.",
      "Учебная панель по XAUUSD: свечи, EMA 20/50, ATR, свинги, BOS и CHoCH, поддержка и сопротивление, экономический календарь сценария. Синтетические данные, без торговли."),
    context: alt(
      "A personal project from 2026, to work on time series and financial charts with logic that is tested bar by bar.",
      "Un projet personnel de 2026, pour travailler sur des séries temporelles et des graphiques financiers avec une logique testée bougie par bougie.",
      "פרויקט אישי מ-2026, לעבודה עם סדרות זמן וגרפים פיננסיים עם לוגיקה שנבדקת נר אחר נר.",
      "Личный проект 2026 года: временные ряды и финансовые графики с логикой, проверенной свеча за свечой."),
    problem: alt(
      "Chart-reading rules such as swings and breaks of structure are often explained loosely and drawn after the fact. I wanted them precise, testable and free of hindsight.",
      "Les règles de lecture d'un graphique, comme les swings et les cassures de structure, sont souvent expliquées de façon floue et tracées après coup. Je les voulais précises, testables et sans biais rétrospectif.",
      "כללי קריאת גרף כמו סווינגים ושבירות מבנה מוסברים לעתים קרובות באופן מעורפל ומשורטטים בדיעבד. רציתי אותם מדויקים, בדיקים וללא ראייה לאחור.",
      "Правила чтения графика — свинги, сломы структуры — часто объясняют расплывчато и рисуют задним числом. Я хотел сделать их точными, проверяемыми и без заглядывания в будущее."),
    solution: alt(
      "Pure TypeScript functions for each indicator, a replay mode that recomputes everything on the bars shown so far, and the same rules as an original Pine Script v6 indicator.",
      "Des fonctions TypeScript pures pour chaque indicateur, un mode replay qui recalcule tout sur les bougies déjà affichées, et les mêmes règles dans un indicateur Pine Script v6 original.",
      "פונקציות TypeScript טהורות לכל אינדיקטור, מצב Replay שמחשב הכול מחדש על הנרות שהוצגו עד כה, ואותם כללים באינדיקטור Pine Script v6 מקורי.",
      "Чистые функции TypeScript для каждого индикатора, режим повтора, пересчитывающий всё по уже показанным свечам, и те же правила в оригинальном индикаторе Pine Script v6."),
    features: [
      alt("EMA 20/50, ATR 14 pane and volatility percentile", "EMA 20/50, panneau ATR 14 et percentile de volatilité", "‏EMA 20/50, חלונית ATR 14 ואחוזון תנודתיות", "EMA 20/50, панель ATR 14 и перцентиль волатильности"),
      alt("Swings (HH/LH/HL/LL), BOS and CHoCH, support and resistance", "Swings (HH/LH/HL/LL), BOS et CHoCH, supports et résistances", "סווינגים (HH/LH/HL/LL), ‏BOS ו-CHoCH, תמיכה והתנגדות", "Свинги (HH/LH/HL/LL), BOS и CHoCH, поддержка и сопротивление"),
      alt("Scenario economic calendar, reaction measured against ATR", "Calendrier économique de scénario, réaction mesurée par rapport à l'ATR", "לוח כלכלי של תרחיש, תגובה שנמדדת מול ה-ATR", "Экономический календарь сценария, реакция в долях ATR"),
      alt("Bar-by-bar replay and a plain-language market read", "Replay bougie par bougie et lecture du marché en langage simple", "‏Replay נר אחר נר וקריאת שוק בשפה פשוטה", "Повтор по свечам и описание рынка простым языком"),
      alt("Original Pine Script v6 indicator", "Indicateur Pine Script v6 original", "אינדיקטור Pine Script v6 מקורי", "Оригинальный индикатор на Pine Script v6"),
    ],
    architecture: [
      { label: "React 19 + Vite", detail: alt("Static site on Render; everything is computed in the browser", "Site statique sur Render ; tout est calculé dans le navigateur", "אתר סטטי ב-Render; כל החישובים בדפדפן", "Статический сайт на Render; все расчёты в браузере") },
      { label: "TypeScript logic", detail: alt("Pure functions: ema, atr, pivots, marketStructure, keyLevels", "Fonctions pures : ema, atr, pivots, marketStructure, keyLevels", "פונקציות טהורות: ema, atr, pivots, marketStructure, keyLevels", "Чистые функции: ema, atr, pivots, marketStructure, keyLevels") },
      { label: "Lightweight Charts 5", detail: alt("Candles, line series, ATR pane, markers and price lines", "Chandeliers, séries de lignes, panneau ATR, marqueurs et lignes de prix", "נרות, סדרות קו, חלונית ATR, סמנים וקווי מחיר", "Свечи, линии, панель ATR, маркеры и ценовые линии") },
    ],
    challenges: [
      alt("No hindsight: a swing only exists 3 bars after it forms, and a test checks that a replay gives the same history.", "Pas de biais rétrospectif : un swing n'existe que 3 bougies après sa formation, et un test vérifie que le replay donne la même histoire.", "בלי ראייה לאחור: סווינג קיים רק 3 נרות אחרי שנוצר, ובדיקה מוודאת שה-Replay נותן את אותה היסטוריה.", "Без заглядывания вперёд: свинг появляется только через 3 свечи, а тест проверяет, что повтор даёт ту же историю."),
      alt("Believable synthetic data: a seeded random walk with trend segments and extra volatility after releases.", "Des données synthétiques crédibles : une marche aléatoire à graine fixe, avec des phases de tendance et plus de volatilité après les annonces.", "נתונים סינתטיים אמינים: הילוך מקרי עם זרע קבוע, קטעי מגמה ותנודתיות גבוהה יותר אחרי הודעות.", "Правдоподобные синтетические данные: случайное блуждание с фиксированным зерном, трендовыми участками и ростом волатильности после публикаций."),
    ],
    quality: alt("16 unit tests, type-check and build in CI; layout checked from 320 to 2560 px.", "16 tests unitaires, vérification des types et build en CI ; mise en page vérifiée de 320 à 2560 px.", "‏16 בדיקות יחידה, בדיקת טיפוסים ובנייה ב-CI; הפריסה נבדקה מ-320 עד 2560 פיקסלים.", "16 модульных тестов, проверка типов и сборка в CI; вёрстка проверена от 320 до 2560 px."),
    limits: alt("Synthetic prices and scenario releases, not real market data. No broker, no orders, no signals.", "Prix synthétiques et annonces de scénario, pas de vraies données de marché. Aucun broker, aucun ordre, aucun signal.", "מחירים סינתטיים והודעות של תרחיש, לא נתוני שוק אמיתיים. בלי ברוקר, בלי פקודות, בלי איתותים.", "Синтетические цены и публикации сценария, а не реальные рыночные данные. Без брокера, ордеров и сигналов."),
    ai: alt("Built with an AI coding assistant; I chose the rules and reviewed the logic and the tests.", "Réalisé avec un assistant de code IA ; j'ai choisi les règles et relu la logique et les tests.", "נבנה בעזרת עוזר קוד AI; אני בחרתי את הכללים ובדקתי את הלוגיקה והבדיקות.", "Сделано с ИИ-ассистентом; правила выбирал я и проверял логику и тесты."),
  },
]
