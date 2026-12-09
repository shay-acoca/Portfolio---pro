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
  /** Shorter texts for the home card so every card keeps the same size; the case study keeps the full texts. */
  card?: { name: string; tagline: L10n; summary: L10n; features: L10n[] }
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
      { src: "/projects/opticglass-home.jpg", device: "desktop", alt: alt("OpticGlass home page", "Accueil d'OpticGlass", "דף הבית של OpticGlass", "Главная OpticGlass") },
      { src: "/projects/opticglass-glasses.jpg", device: "desktop", alt: alt("OpticGlass collection with its filters", "Collection OpticGlass et ses filtres", "קולקציית OpticGlass עם המסננים", "Коллекция OpticGlass с фильтрами") },
      { src: "/projects/opticglass-mobile.jpg", device: "mobile", alt: alt("Mobile view", "Vue mobile", "תצוגת נייד", "Мобильная версия") },
    ],
    tagline: alt("The art of vision, as an online store.", "L'art de la vision, en boutique en ligne.", "אמנות הראייה, כחנות אונליין.", "Искусство видеть — в интернет-магазине."),
    summary: alt("A demo luxury eyewear shop: 29 real frames (Ray-Ban, Persol, Prada, Gucci…) in credited free-licence photos, a 3D scroll journey and ring, a lens tint studio and a demo checkout priced by the server.", "Une boutique de lunettes de luxe en démo : 29 vraies montures (Ray-Ban, Persol, Prada, Gucci…) en photos libres créditées, un parcours et un anneau 3D au scroll, un studio de teintes et une commande démo calculée par le serveur.", "חנות משקפי יוקרה לדוגמה: 29 מסגרות אמיתיות (Ray-Ban, Persol, Prada, Gucci…) בתמונות ברישיון חופשי עם קרדיט, מסע וטבעת תלת־ממדיים בגלילה, סטודיו גוונים והזמנת דמו שהשרת מתמחר.", "Демо-магазин премиальных очков: 29 настоящих оправ (Ray-Ban, Persol, Prada, Gucci…) на свободных фото с указанием авторов, 3D-путешествие и кольцо при прокрутке, студия оттенков и демо-заказ с расчётом цены на сервере."),
    context: alt("A HackerU full-stack project, reconnected to a free database, redesigned and redeployed on Render in 2026.", "Un projet full stack de HackerU, reconnecté à une base gratuite, repensé et redéployé sur Render en 2026.", "פרויקט Full Stack מ-HackerU שחובר למסד נתונים חינמי, עוצב מחדש ונפרס מחדש ב-Render ב-2026.", "Full-stack-проект HackerU, в 2026 году подключённый к бесплатной БД, переработанный и заново развёрнутый на Render."),
    problem: alt("The filters were ignored when the API answered, POST /orders trusted the price sent by the browser, and the site showed invented reviews, ratings and a real brand's product photos.", "Les filtres étaient ignorés quand l'API répondait, POST /orders acceptait le prix envoyé par le navigateur, et le site affichait de faux avis, des notes inventées et les photos produit d'une vraie marque.", "המסננים לא פעלו כשה-API ענה, POST /orders קיבל את המחיר שנשלח מהדפדפן, והאתר הציג ביקורות ודירוגים מומצאים ותמונות מוצר של מותג אמיתי.", "Фильтры не работали, когда API отвечал, POST /orders принимал цену из браузера, а на сайте были выдуманные отзывы и оценки и фото товаров реального бренда."),
    solution: alt("One catalogue filtered on real data (counts, state in the URL, bottom sheet on phones); orders priced and stock reserved by the API, tested on MongoDB; real frames in freely licensed photos, each credited, with no affiliation claimed; every invented claim removed.", "Un catalogue filtré sur les vraies données (comptes, état dans l'URL, tiroir sur mobile) ; commandes tarifées et stock réservé par l'API, testés sur MongoDB ; vraies montures en photos libres, chacune créditée, sans affiliation revendiquée ; toutes les affirmations inventées retirées.", "קטלוג אחד שמסונן לפי הנתונים האמיתיים (ספירות, מצב בכתובת, מגירה בנייד); ה-API מתמחר הזמנות ושומר מלאי, עם בדיקות על MongoDB; מסגרות אמיתיות בתמונות ברישיון חופשי עם קרדיט, בלי טענת שיוך; כל טענה מומצאת הוסרה.", "Единый каталог с фильтрами по реальным данным (счётчики, состояние в URL, нижняя панель на телефоне); цену и резерв склада считает API, с тестами на MongoDB; настоящие оправы на свободных фото с указанием авторов, без заявлений о партнёрстве; все выдуманные утверждения удалены."),
    features: [
      alt("Filters: type, brand, shape, gender, material, colour, price, search", "Filtres : type, marque, forme, genre, matière, couleur, prix, recherche", "מסננים: סוג, מותג, צורה, מגדר, חומר, צבע, מחיר, חיפוש", "Фильтры: тип, бренд, форма, пол, материал, цвет, цена, поиск"),
      alt("3D scroll: into the lens, then a ring of the photographed frames; tint studio (9 tints, 6 settings)", "Scroll 3D : dans le verre, puis un anneau des montures photographiées ; studio de teintes (9 teintes, 6 décors)", "גלילה בתלת־ממד: אל תוך העדשה ואז טבעת של המסגרות המצולמות; סטודיו גוונים (9 גוונים, 6 סביבות)", "3D-прокрутка: внутрь линзы, затем кольцо из сфотографированных оправ; студия оттенков (9 оттенков, 6 сцен)"),
      alt("Demo checkout without a card, priced by the server; order cancellation", "Commande démo sans carte, tarifée par le serveur ; annulation", "הזמנת דמו ללא כרטיס אשראי, שהשרת מתמחר; ביטול הזמנה", "Демо-заказ без карты, цену считает сервер; отмена заказа"),
      alt("Accounts, favourites and admin dashboard", "Comptes, favoris et tableau de bord admin", "חשבונות, מועדפים ולוח ניהול", "Аккаунты, избранное и админ-панель"),
    ],
    architecture: [
      { label: "React 18 + Vite", detail: alt("Static site on Render; filters computed in the browser and kept in the URL", "Site statique sur Render ; filtres calculés dans le navigateur et gardés dans l'URL", "אתר סטטי ב-Render; המסננים מחושבים בדפדפן ונשמרים בכתובת", "Статический сайт на Render; фильтры считаются в браузере и хранятся в URL") },
      { label: "Express API", detail: alt("Server-side pricing, atomic stock, client input stripped of MongoDB operators", "Prix calculés côté serveur, stock atomique, opérateurs MongoDB retirés des entrées", "תמחור בצד השרת, מלאי אטומי, אופרטורים של MongoDB מוסרים מהקלט", "Цены на сервере, атомарный склад, операторы MongoDB удаляются из ввода") },
      { label: "MongoDB Atlas", detail: alt("Free M0 cluster", "Cluster gratuit M0", "אשכול M0 חינמי", "Бесплатный кластер M0") },
    ],
    challenges: [
      alt("Seed scripts would have created admins with published passwords: replaced by a catalog-only loader.", "Les scripts de seed auraient créé des admins aux mots de passe publiés : remplacés par un chargeur de catalogue seul.", "סקריפטי הזריעה היו יוצרים מנהלים עם סיסמאות שפורסמו: הוחלפו בטוען קטלוג בלבד.", "Сид-скрипты создали бы админов с опубликованными паролями — заменены загрузчиком только каталога."),
      alt("Stock is reserved with atomic updates and released if any line of the order fails.", "Le stock est réservé par mises à jour atomiques et rendu si une ligne de la commande échoue.", "המלאי נשמר בעדכונים אטומיים ומשוחרר אם שורה אחת בהזמנה נכשלת.", "Склад резервируется атомарными обновлениями и возвращается, если хоть одна строка заказа не прошла."),
    ],
    quality: alt("CI: build, pricing unit tests and API integration tests on MongoDB; 16 Playwright tests for filters, honest content and a 375 px screen.", "CI : build, tests unitaires des prix et tests d'intégration de l'API sur MongoDB ; 16 tests Playwright (filtres, contenu honnête, écran de 375 px).", "CI: בנייה, בדיקות יחידה לתמחור ובדיקות אינטגרציה של ה-API על MongoDB; 16 בדיקות Playwright (מסננים, תוכן אמין, מסך 375px).", "CI: сборка, юнит-тесты цен и интеграционные тесты API на MongoDB; 16 тестов Playwright (фильтры, честный контент, экран 375 px)."),
    limits: alt("Brand names only identify the photographed frames: no affiliation, demo prices, demo orders; nothing is sold or shipped.", "Les noms de marque identifient seulement les montures photographiées : aucune affiliation, prix et commandes démo ; rien n'est vendu ni expédié.", "שמות המותגים רק מזהים את המסגרות המצולמות: אין שיוך, מחירים והזמנות דמו; שום דבר לא נמכר או נשלח.", "Названия брендов лишь обозначают сфотографированные оправы: без партнёрства, демо-цены и демо-заказы; ничего не продаётся и не доставляется."),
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
  {
    slug: "elysium",
    name: "ELYSIUM — Immersive Real Estate Platform",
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
      alt("Real Estate Technology", "Technologie immobilière", "טכנולוגיית נדל״ן", "Технологии недвижимости"),
      alt("Creative Development", "Développement créatif", "פיתוח קריאייטיב", "Креативная разработка"),
      alt("Immersive Web Experience", "Expérience web immersive", "חוויית רשת סוחפת", "Иммерсивный веб-опыт"),
      alt("UX/UI Design", "Design UX/UI", "עיצוב UX/UI", "UX/UI-дизайн"),
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "GSAP ScrollTrigger", "Zustand", "Tailwind CSS 4", "sharp (WebP/AVIF)", "Vitest", "Playwright"],
    shots: [
      { src: "/projects/elysium-estate.jpg", device: "desktop", alt: alt("ELYSIUM home page: the film opens on the estate, its price and its figures", "Page d'accueil d'ELYSIUM : le film s'ouvre sur le domaine, son prix et ses chiffres", "דף הבית של ELYSIUM: הסרט נפתח על האחוזה, המחיר והנתונים", "Главная страница ELYSIUM: фильм открывается видом поместья, его ценой и показателями") },
      { src: "/projects/elysium-aquarium.jpg", device: "desktop", alt: alt("Immersive tour: the glass bridge over the aquarium", "Visite immersive : le pont de verre au-dessus de l'aquarium", "סיור סוחף: גשר הזכוכית מעל האקווריום", "Иммерсивный тур: стеклянный мост над аквариумом") },
      { src: "/projects/elysium-office.jpg", device: "desktop", alt: alt("The founder's office, with real captures of my projects mapped onto the screens", "Le bureau du fondateur, avec les vraies captures de mes projets projetées sur les écrans", "משרד המייסד, עם צילומי מסך אמיתיים של הפרויקטים שלי ממופים על המסכים", "Кабинет основателя: настоящие скриншоты моих проектов на экранах") },
      { src: "/projects/elysium-lounge.jpg", device: "desktop", alt: alt("Immersive tour: the grand salon facing downtown Los Angeles", "Visite immersive : le grand salon face au centre de Los Angeles", "סיור סוחף: הסלון הגדול מול מרכז לוס אנג׳לס", "Иммерсивный тур: большая гостиная с видом на центр Лос-Анджелеса") },
      { src: "/projects/elysium-film.jpg", device: "desktop", alt: alt("The scroll-driven film: through the main door into the entrance hall", "Le film au scroll : à travers la porte principale jusqu'au hall", "הסרט שמונע בגלילה: דרך הדלת הראשית אל אולם הכניסה", "Фильм по скроллу: через главную дверь в холл") },
      { src: "/projects/elysium-platform.jpg", device: "desktop", alt: alt("Property page: financing simulator with the repayment chart", "Fiche du bien : simulateur de financement avec le graphique de remboursement", "דף הנכס: סימולטור מימון עם גרף ההחזרים", "Страница объекта: симулятор финансирования с графиком погашения") },
      { src: "/projects/elysium-mobile.jpg", device: "mobile", alt: alt("The home page on a phone", "La page d'accueil sur téléphone", "דף הבית בטלפון", "Главная страница на телефоне") },
    ],
    card: {
      name: "ELYSIUM",
      tagline: alt("A luxury estate, explored like a film", "Une propriété de luxe, explorée comme un film", "אחוזת יוקרה שנחקרת כמו סרט", "Роскошное поместье, которое смотришь как фильм"),
      summary: alt(
        "An immersive real estate platform: a scroll-driven film through the house, a 19-scene tour, a searchable catalogue, a financing simulator and AURA, a concierge in four languages.",
        "Une plateforme immobilière immersive : un film au scroll à travers la maison, une visite en 19 scènes, un catalogue avec recherche, un simulateur de financement et AURA, un concierge en quatre langues.",
        "פלטפורמת נדל״ן סוחפת: סרט בגלילה דרך הבית, סיור ב-19 סצנות, קטלוג עם חיפוש, סימולטור מימון ו-AURA, קונסיירז׳ בארבע שפות.",
        "Иммерсивная платформа недвижимости: фильм по дому при прокрутке, тур из 19 сцен, каталог с поиском, симулятор финансирования и AURA — консьерж на четырёх языках."
      ),
      features: [
        alt("Scroll-driven film through the house's real openings", "Film au scroll à travers les vraies ouvertures de la maison", "סרט בגלילה דרך הפתחים האמיתיים של הבית", "Фильм при прокрутке через настоящие проёмы дома"),
        alt("Immersive 19-scene tour with cinematic transitions", "Visite immersive en 19 scènes avec transitions de cinéma", "סיור סוחף ב-19 סצנות עם מעברים קולנועיים", "Тур из 19 сцен с кинематографичными переходами"),
        alt("Catalogue with filters, favourites and Smart Property Match", "Catalogue avec filtres, favoris et Smart Property Match", "קטלוג עם מסננים, מועדפים ו-Smart Property Match", "Каталог с фильтрами, избранным и Smart Property Match"),
        alt("Financing simulator in USD, EUR and ILS", "Simulateur de financement en USD, EUR et ILS", "סימולטור מימון בדולר, ביורו ובשקל", "Симулятор финансирования в USD, EUR и ILS"),
      ],
    },
    tagline: alt("Cinematic property experiences, catalogue, financing and concierge", "Expériences immobilières cinématiques, catalogue, financement et concierge", "חוויות נדל״ן קולנועיות, קטלוג, מימון וקונסיירז׳", "Кинематографичные презентации недвижимости, каталог, финансирование и консьерж"),
    summary: alt(
      "A bespoke real estate platform transforming architectural photography into cinematic, interactive property experiences, combining immersive scroll-driven exploration, intelligent concierge services, smart-home simulation and professional real estate management tools.",
      "Une plateforme immobilière sur mesure qui transforme l'imagerie architecturale en expériences immobilières cinématiques et interactives : exploration immersive pilotée par le scroll, services de concierge intelligent, simulation de maison connectée et outils immobiliers professionnels.",
      "פלטפורמת נדל״ן בהתאמה אישית שהופכת הדמיות אדריכליות לחוויות נכס קולנועיות ואינטראקטיביות: סיור סוחף שמונע בגלילה, שירותי קונסיירז׳ חכם, סימולציית בית חכם וכלי נדל״ן מקצועיים.",
      "Индивидуальная платформа недвижимости, превращающая архитектурные изображения в кинематографичные интерактивные презентации объектов: иммерсивный тур по скроллу, умный консьерж, симуляция умного дома и профессиональные инструменты для недвижимости."),
    context: alt(
      "A personal 2026 project: show how an agency could present an exceptional property online, with a real platform around the visit. The property, ELYSIUM in the Hollywood Hills, is a concept, and every image is an AI concept render.",
      "Un projet personnel de 2026 : montrer comment une agence pourrait présenter un bien d'exception en ligne, avec une vraie plateforme autour de la visite. La propriété, ELYSIUM dans les Hollywood Hills, est un concept, et toutes les images sont des rendus conceptuels IA.",
      "פרויקט אישי מ-2026: להראות איך סוכנות יכולה להציג נכס יוצא דופן ברשת, עם פלטפורמה אמיתית סביב הסיור. הנכס, ELYSIUM בגבעות הוליווד, הוא קונספט, וכל התמונות הן הדמיות קונספט של AI.",
      "Личный проект 2026 года: показать, как агентство могло бы представить исключительный объект онлайн, с настоящей платформой вокруг тура. Объект ELYSIUM на Голливудских холмах — концепт, а все изображения — концепт-рендеры ИИ."),
    problem: alt(
      "Luxury listings mostly show a photo grid and a video: the visitor cannot move through the house, compare properties, simulate the financing or book a viewing in the same place.",
      "Les annonces de luxe montrent surtout une grille de photos et une vidéo : le visiteur ne peut ni parcourir la maison, ni comparer les biens, ni simuler le financement, ni réserver une visite au même endroit.",
      "מודעות יוקרה מציגות בעיקר רשת תמונות וסרטון: המבקר לא יכול לעבור בבית, להשוות נכסים, לחשב מימון או לקבוע ביקור באותו מקום.",
      "Объявления о люксовой недвижимости обычно ограничиваются сеткой фото и видео: посетитель не может пройти по дому, сравнить объекты, рассчитать финансирование или записаться на просмотр в одном месте."),
    solution: alt(
      "A Next.js platform around a scroll-driven tour of 19 scenes in five chapters (10 public, the rest behind an invitation code checked on the server). Each scene has its own camera move and transition; water, fires, screens and lights react only inside masks drawn on each render. Around it: a catalogue with filters and favourites, property pages with gallery, interactive plan, financing simulator and comparison, a viewing request with time slots, and the AURA concierge on every page.",
      "Une plateforme Next.js autour d'une visite au scroll de 19 scènes en cinq chapitres (10 publiques, les autres derrière un code d'invitation vérifié sur le serveur). Chaque scène a son mouvement de caméra et sa transition ; eau, feux, écrans et lumières réagissent seulement dans des masques tracés sur chaque rendu. Autour : un catalogue avec filtres et favoris, des fiches avec galerie, plan interactif, simulateur de financement et comparatif, une demande de visite avec créneaux, et le concierge AURA sur chaque page.",
      "פלטפורמת Next.js סביב סיור בגלילה של 19 סצנות בחמישה פרקים (10 ציבוריות, השאר מאחורי קוד הזמנה שנבדק בשרת). לכל סצנה תנועת מצלמה ומעבר משלה; מים, אש, מסכים ואורות מגיבים רק בתוך מסכות שצוירו על כל הדמיה. מסביב: קטלוג עם מסננים ומועדפים, דפי נכס עם גלריה, תוכנית אינטראקטיבית, סימולטור מימון והשוואה, בקשת ביקור עם משבצות זמן וקונסיירז׳ AURA בכל דף.",
      "Платформа на Next.js вокруг тура по скроллу из 19 сцен в пяти главах (10 публичных, остальные — по коду приглашения с проверкой на сервере). У каждой сцены своё движение камеры и переход; вода, огонь, экраны и свет реагируют только внутри масок, нарисованных на каждом рендере. Вокруг — каталог с фильтрами и избранным, страницы объектов с галереей, интерактивным планом, симулятором финансирования и сравнением, запись на просмотр по слотам и консьерж AURA на каждой странице."),
    features: [
      alt("Cinematic home page: the wordmark is revealed, then a scroll-driven film walks through the house's real openings (door, gallery, glass wall) without warping the renders; guided tour with AURA subtitles in four languages", "Accueil cinématographique : le logo se révèle, puis un film piloté par le scroll traverse les vraies ouvertures de la maison (porte, galerie, baie vitrée) sans déformer les rendus ; visite guidée sous-titrée par AURA en quatre langues", "דף בית קולנועי: הלוגו נחשף, ואז סרט שמונע בגלילה עובר דרך הפתחים האמיתיים של הבית (דלת, גלריה, קיר זכוכית) בלי לעוות את ההדמיות; סיור מודרך עם כתוביות של AURA בארבע שפות", "Кинематографичная главная: логотип проявляется, затем фильм по скроллу проходит через настоящие проёмы дома (дверь, галерея, стеклянная стена), не искажая рендеры; тур с субтитрами AURA на четырёх языках"),
      alt("Immersive tour: 19 scenes, forward and back, with fade, wipe, iris, push-through and zoom transitions and a 2.5D layer", "Visite immersive : 19 scènes, dans les deux sens, avec transitions en fondu, volet, iris, traversée et zoom, et un plan 2.5D", "סיור סוחף: 19 סצנות, קדימה ואחורה, עם מעברי fade, ‏wipe, ‏iris, מעבר-דרך וזום ושכבת 2.5D", "Иммерсивный тур: 19 сцен вперёд и назад, переходы fade, wipe, iris, «проход» и zoom, слой 2.5D"),
      alt("Catalogue with quick search, sale or rent, price, area, rooms, pool, garage, terrace, garden and amenity filters, sorting, favourites and recently viewed; Smart Property Match ranks it against a buyer's criteria", "Catalogue avec recherche rapide, vente ou location, filtres de prix, surface, pièces, piscine, garage, terrasse, jardin et équipements, tri, favoris et biens consultés ; Smart Property Match le classe selon les critères d'un acheteur", "קטלוג עם חיפוש מהיר, מכירה או השכרה, מסננים של מחיר, שטח, חדרים, בריכה, חניה, מרפסת, גינה ושירותים, מיון, מועדפים ונכסים שנצפו; Smart Property Match מדרג אותו לפי קריטריונים של קונה", "Каталог с быстрым поиском, продажей или арендой, фильтрами цены, площади, комнат, бассейна, гаража, террасы, сада и удобств, сортировкой, избранным и недавно просмотренными; Smart Property Match ранжирует его по критериям покупателя"),
      alt("Financing simulator: fees, charges, upkeep, repayment chart, USD, EUR and ILS at dated ECB rates", "Simulateur de financement : frais, charges, entretien, graphique de remboursement, USD, EUR et ILS aux taux BCE datés", "סימולטור מימון: עמלות, הוצאות, תחזוקה, גרף החזרים, דולר, אירו ושקל לפי שערי ECB מתוארכים", "Симулятор финансирования: сборы, расходы, содержание, график погашения, USD, EUR и ILS по датированным курсам ЕЦБ"),
      alt("Founder's office: real captures of my projects on the screens, with an Explore my work panel", "Bureau du fondateur : vraies captures de mes projets sur les écrans, avec un panneau Explore my work", "משרד המייסד: צילומי מסך אמיתיים של הפרויקטים שלי על המסכים, עם לוח Explore my work", "Кабинет основателя: настоящие скриншоты моих проектов на экранах и панель Explore my work"),
      alt("Smart home: 10 modes; only the controls present in the current view, effects inside checked masks", "Maison connectée : 10 modes ; seulement les commandes présentes dans la vue, effets dans des masques vérifiés", "בית חכם: 10 מצבים; רק הפקדים שקיימים בתצוגה, אפקטים בתוך מסכות שנבדקו", "Умный дом: 10 режимов; только элементы управления текущего вида, эффекты внутри проверенных масок"),
      alt("AURA concierge (EN/FR/HE/RU) on the catalogue data: budget search, comparison, rooms, viewing request, optional voice", "Concierge AURA (EN/FR/HE/RU) sur les données du catalogue : recherche par budget, comparatif, pièces, demande de visite, voix en option", "קונסיירז׳ AURA (אנגלית/צרפתית) על נתוני הקטלוג: חיפוש לפי תקציב, השוואה, חדרים, בקשת ביקור, קול אופציונלי", "Консьерж AURA (EN/FR/HE/RU) на данных каталога: поиск по бюджету, сравнение, комнаты, запись на просмотр, голос по желанию"),
      alt("Viewing request with time slots and server validation; an agency connects its booking system through a webhook", "Demande de visite avec créneaux et validation serveur ; une agence branche son système de réservation par webhook", "בקשת ביקור עם משבצות זמן ואימות בשרת; סוכנות מחברת את מערכת ההזמנות שלה דרך webhook", "Запись на просмотр со слотами и серверной проверкой; агентство подключает свою систему бронирования через вебхук"),
      alt("Invitation-only client space: scrypt hash, signed HttpOnly session, rate limiting, private images served only to a session", "Espace client sur invitation : hash scrypt, session HttpOnly signée, limitation des tentatives, images privées servies seulement à une session", "אזור לקוחות בהזמנה: גיבוב scrypt, סשן HttpOnly חתום, הגבלת ניסיונות, תמונות פרטיות רק לסשן", "Клиентская зона по приглашению: хеш scrypt, подписанная HttpOnly-сессия, ограничение попыток, закрытые изображения только для сессии"),
    ],
    architecture: [
      { label: "Next.js 15 App Router", detail: alt("Pages, API routes (viewing, exchange rates, private media) and middleware on one free Render web service", "Pages, routes API (visites, taux de change, médias privés) et middleware sur un seul service web Render gratuit", "דפים, נתיבי API (ביקורים, שערי מטבע, מדיה פרטית) ו-middleware בשירות Render חינמי אחד", "Страницы, API-маршруты (просмотры, курсы валют, закрытые медиа) и middleware в одном бесплатном веб-сервисе Render") },
      { label: "Typed catalogue", detail: alt("A property is one typed entry plus its images; filters, comparison and AURA read the same data", "Un bien est une entrée typée plus ses images ; filtres, comparatif et AURA lisent les mêmes données", "נכס הוא רשומה מוקלדת אחת ועוד התמונות שלו; המסננים, ההשוואה ו-AURA קוראים את אותם נתונים", "Объект — одна типизированная запись и его изображения; фильтры, сравнение и AURA читают одни и те же данные") },
      { label: "GSAP + Zustand", detail: alt("ScrollTrigger maps the scroll to scenes with a pure, tested function; stores drive the smart home and favourites", "ScrollTrigger relie le scroll aux scènes par une fonction pure et testée ; les stores pilotent la maison connectée et les favoris", "ScrollTrigger ממפה את הגלילה לסצנות בפונקציה טהורה ונבדקת; ה-stores מניעים את הבית החכם והמועדפים", "ScrollTrigger связывает скролл со сценами чистой протестированной функцией; сторы управляют умным домом и избранным") },
      { label: "Media pipeline", detail: alt("A central manifest and sharp: WebP and AVIF without upscaling; private renders outside the public folder", "Un manifeste central et sharp : WebP et AVIF sans agrandissement ; rendus privés hors du dossier public", "מניפסט מרכזי ו-sharp: ‏WebP ו-AVIF בלי הגדלה; הדמיות פרטיות מחוץ לתיקייה הציבורית", "Центральный манифест и sharp: WebP и AVIF без увеличения; закрытые рендеры вне публичной папки") },
      { label: "SVG and CSS effects", detail: alt("Animated displacement of the render's own pixels inside masks; screen content mapped with a matrix3d homography", "Déplacement animé des pixels du rendu dans des masques ; contenu d'écran projeté par homographie matrix3d", "הזזה מונפשת של פיקסלי ההדמיה בתוך מסכות; תוכן מסך ממופה בהומוגרפיית matrix3d", "Анимированное смещение пикселей рендера внутри масок; содержимое экранов через гомографию matrix3d") },
    ],
    challenges: [
      alt("Separate renders, one house: one composition per room, alternatives in the gallery, no day/night switch faked from two images with different framing.", "Des rendus séparés, une seule maison : une composition par pièce, les variantes dans la galerie, aucun passage jour/nuit simulé avec deux images de cadrages différents.", "הדמיות נפרדות, בית אחד: קומפוזיציה אחת לכל חדר, החלופות בגלריה, ובלי מעבר יום/לילה מזויף משתי תמונות עם מסגור שונה.", "Отдельные рендеры — один дом: одна композиция на комнату, варианты в галерее, без поддельной смены дня и ночи из двух снимков с разным кадрированием."),
      alt("Effects that stay believable: every water, fire, screen and light zone was placed on the render and checked on screenshots; nothing darkens the whole picture.", "Des effets crédibles : chaque zone d'eau, de feu, d'écran et de lumière a été placée sur le rendu et vérifiée sur capture ; rien n'assombrit toute l'image.", "אפקטים אמינים: כל אזור מים, אש, מסך ואור הוצב על ההדמיה ונבדק בצילומי מסך; שום דבר לא מחשיך את כל התמונה.", "Правдоподобные эффекты: каждая зона воды, огня, экрана и света размещена на рендере и проверена на скриншотах; ничто не затемняет всё изображение."),
      alt("Phones and laptops: images at three widths, two scenes in the page at a time with the next two preloaded, animated water off on touch screens, reduced motion respected.", "Téléphones et portables : images en trois largeurs, deux scènes dans la page à la fois et les deux suivantes préchargées, eau animée coupée sur écran tactile, mouvement réduit respecté.", "טלפונים ומחשבים ניידים: תמונות בשלושה רוחבים, שתי סצנות בדף בכל רגע ושתיים הבאות בטעינה מוקדמת, מים מונפשים כבויים במסכי מגע, ותנועה מופחתת נשמרת.", "Телефоны и ноутбуки: изображения в трёх ширинах, две сцены на странице и две следующие в предзагрузке, анимированная вода отключена на сенсорных экранах, учитывается уменьшенное движение."),
    ],
    quality: alt("74 unit tests and 48 Playwright tests (desktop and mobile emulation); strict TypeScript and ESLint; every scene and every frame of the film checked on screenshots.", "74 tests unitaires et 48 tests Playwright (bureau et émulation mobile) ; TypeScript strict et ESLint ; chaque scène et chaque image du film vérifiées sur capture.", "74 בדיקות יחידה ו-48 בדיקות Playwright (דסקטופ והדמיית נייד); TypeScript קפדני ו-ESLint; כל סצנה וכל פריים בסרט נבדקו בצילום מסך.", "74 модульных и 48 тестов Playwright (десктоп и эмуляция мобильного); строгий TypeScript и ESLint; каждая сцена и каждый кадр фильма проверены на скриншотах."),
    limits: alt(
      "Concept and demonstration properties, not for sale; prices and figures are design targets. Every image is an AI concept render, not a photograph, and the tour is an image-based 2.5D experience, not a free 3D walk-through. AURA is rule-based, with no language model. Viewing requests are confirmed on screen but not sent. Some spaces (kitchen, spa, helipad…) have no render yet. Free server: the first visit can take up to a minute.",
      "Propriétés concept et de démonstration, pas à vendre ; prix et chiffres sont des objectifs de conception. Chaque image est un rendu conceptuel IA, pas une photographie, et la visite est une expérience 2.5D à partir d'images, pas une déambulation 3D libre. AURA fonctionne avec des règles, sans modèle de langage. Les demandes de visite sont confirmées à l'écran mais pas envoyées. Certains espaces (cuisine, spa, héliport…) n'ont pas encore de rendu. Serveur gratuit : la première visite peut prendre jusqu'à une minute.",
      "נכסי קונספט והדגמה שאינם למכירה; המחירים והנתונים הם יעדי תכנון. כל תמונה היא הדמיית קונספט של AI ולא תצלום, והסיור הוא חוויית 2.5D מבוססת תמונות ולא הליכה חופשית בתלת־ממד. AURA מבוססת כללים, בלי מודל שפה. בקשות ביקור מאושרות על המסך אבל לא נשלחות. לחלק מהחללים (מטבח, ספא, מנחת…) אין עדיין הדמיה. שרת חינמי: הביקור הראשון עשוי לקחת עד דקה.",
      "Концептуальные и демонстрационные объекты, не продаются; цены и показатели — проектные ориентиры. Каждое изображение — концепт-рендер ИИ, а не фотография, а тур — 2.5D-опыт на основе изображений, а не свободная 3D-прогулка. AURA работает на правилах, без языковой модели. Заявки на просмотр подтверждаются на экране, но не отправляются. У некоторых пространств (кухня, спа, вертолётная площадка…) пока нет рендера. Бесплатный сервер: первый визит может занять до минуты."),
    ai: alt("Built with an AI coding assistant from my brief; I reviewed the result, the tests and the security model.", "Réalisé avec un assistant de code IA à partir de mon cahier des charges ; j'ai relu le résultat, les tests et le modèle de sécurité.", "נבנה בעזרת עוזר קוד AI לפי האפיון שלי; בדקתי את התוצאה, הבדיקות ומודל האבטחה.", "Сделано с ИИ-ассистентом по моему техзаданию; я проверил результат, тесты и модель безопасности."),
  },
  {
    slug: "voltroute",
    name: "VOLTROUTE AI — Electric Mobility for Israel",
    year: "2026",
    theme: { from: "#080A0C", to: "#15191E", accent: "#3984FF", ink: "light" },
    liveUrl: "https://voltroute-ai-qnvj.onrender.com",
    githubUrl: "", // private repository: available upon request
    video: "voltroute",
    categories: [
      alt("Front-end Engineering", "Ingénierie front-end", "הנדסת Front-end", "Фронтенд-разработка"),
      alt("Real-time 3D", "3D temps réel", "תלת־ממד בזמן אמת", "3D в реальном времени"),
      alt("Creative Development", "Développement créatif", "פיתוח קריאייטיב", "Креативная разработка"),
      alt("Electric Mobility", "Mobilité électrique", "ניידות חשמלית", "Электромобильность"),
      alt("UX/UI Design", "Design UX/UI", "עיצוב UX/UI", "UX/UI-дизайн"),
    ],
    stack: ["React 19", "TypeScript", "Vite", "three.js", "glTF + meshopt", "Web Audio", "React Router", "MapLibre GL", "Tailwind CSS 4", "OpenStreetMap", "Vitest", "Playwright"],
    shots: [
      { src: "/projects/voltroute-film.jpg", device: "desktop", alt: alt("Home page: the scroll-driven film opens on the VOLTROUTE GT concept", "Page d'accueil : le film piloté par le scroll s'ouvre sur le concept VOLTROUTE GT", "דף הבית: הסרט שמונע בגלילה נפתח על קונספט VOLTROUTE GT", "Главная: фильм, управляемый прокруткой, открывается концептом VOLTROUTE GT") },
      { src: "/projects/voltroute-wind.jpg", device: "desktop", alt: alt("Designed to perform: in the wind tunnel the wind rises behind the car while the air streaks past", "Designed to perform : dans la soufflerie, le vent monte derrière la voiture et l'air file autour", "Designed to perform: במנהרת הרוח מהירות הרוח עולה מאחורי הרכב והאוויר חולף סביבו", "Designed to perform: в аэротрубе скорость ветра растёт за машиной, а воздух обтекает её") },
      { src: "/projects/voltroute-xray.jpg", device: "desktop", alt: alt("Beyond the surface: a laser sheet turns the body into an X-ray and names the systems inside", "Beyond the surface : une nappe laser passe la carrosserie aux rayons X et nomme les systèmes à l'intérieur", "Beyond the surface: יריעת לייזר הופכת את המרכב לצילום רנטגן ומסמנת את המערכות שבפנים", "Beyond the surface: лазерная плоскость превращает кузов в рентген и подписывает системы внутри") },
      { src: "/projects/voltroute-explode.jpg", device: "desktop", alt: alt("Engineered from within: the exploded view, every part labelled", "Engineered from within : la vue éclatée, chaque pièce annotée", "Engineered from within: התצוגה המפורקת, כל חלק עם תווית", "Engineered from within: разнесённый вид, каждая деталь подписана") },
      { src: "/projects/voltroute-battery.jpg", device: "desktop", alt: alt("The heart of electric power: the 1,090 cells of the battery pack, demo data labelled", "The heart of electric power : les 1 090 cellules du pack batterie, données de démo signalées", "The heart of electric power: ‏1,090 התאים של מארז הסוללה, נתוני ההדגמה מסומנים", "The heart of electric power: 1 090 элементов батарейного блока, демо-данные отмечены") },
      { src: "/projects/voltroute-charging.jpg", device: "desktop", alt: alt("Power up: the cable is connected and the energy flows into the battery", "Power up : le câble est branché et l'énergie remplit la batterie", "Power up: הכבל מחובר והאנרגיה זורמת לסוללה", "Power up: кабель подключён, и энергия поступает в батарею") },
      { src: "/projects/voltroute-map.jpg", device: "desktop", alt: alt("Charging map tilted in 3D with the stations around Tel Aviv", "Carte de recharge inclinée en 3D avec les bornes autour de Tel-Aviv", "מפת הטעינה בהטיה תלת־ממדית עם העמדות סביב תל אביב", "Карта зарядки в 3D-наклоне со станциями вокруг Тель-Авива") },
      { src: "/projects/voltroute-anatomy.jpg", device: "desktop", alt: alt("Electric Anatomy: the body lifts off to show the drive units on the platform", "Electric Anatomy : la carrosserie se soulève pour montrer les moteurs sur la plateforme", "Electric Anatomy: המרכב מתרומם וחושף את יחידות ההנעה על הפלטפורמה", "Electric Anatomy: кузов поднимается и открывает приводы на платформе") },
      { src: "/projects/voltroute-mobile.jpg", device: "mobile", alt: alt("The film on a phone, framed for portrait screens", "Le film sur téléphone, cadré pour les écrans verticaux", "הסרט בטלפון, ממוסגר למסכים לאורך", "Фильм на телефоне, кадрирование под вертикальный экран") },
    ],
    card: {
      name: "VOLTROUTE AI",
      tagline: alt("The right charger for your car, anywhere in Israel", "La bonne borne pour votre voiture, partout en Israël", "העמדה הנכונה לרכב שלך, בכל הארץ", "Нужная зарядка для вашей машины по всему Израилю"),
      summary: alt(
        "An electric mobility app for Israel that opens with a scroll-driven 3D film: chargers ranked for your car, trip planning, home charging, battery guides and a local assistant.",
        "Une application de mobilité électrique pour Israël qui s'ouvre sur un film 3D au scroll : bornes classées selon votre voiture, trajets, recharge à domicile, guides batterie et assistant local.",
        "אפליקציית ניידות חשמלית לישראל שנפתחת בסרט תלת־ממד בגלילה: עמדות מדורגות לפי הרכב, תכנון נסיעות, טעינה ביתית, מדריכי סוללה ועוזר מקומי.",
        "Приложение электромобильности для Израиля, которое открывается 3D-фильмом при прокрутке: станции под вашу машину, поездки, домашняя зарядка, гиды по батарее и локальный ассистент."
      ),
      features: [
        alt("Scroll-driven 3D film: wind tunnel, X-ray, charging, sound", "Film 3D au scroll : soufflerie, rayons X, recharge, son", "סרט תלת־ממד בגלילה: מנהרת רוח, רנטגן, טעינה, צליל", "3D-фильм при прокрутке: аэротруба, рентген, зарядка, звук"),
        alt("OpenStreetMap chargers on a tilted 3D map", "Bornes OpenStreetMap sur une carte inclinée en 3D", "עמדות OpenStreetMap על מפה מוטה בתלת־ממד", "Станции OpenStreetMap на наклонной 3D-карте"),
        alt("Chargers ranked by reach, speed and known price", "Bornes classées par accessibilité, vitesse et prix connu", "עמדות מדורגות לפי הגעה, מהירות ומחיר ידוע", "Станции по достижимости, скорости и известной цене"),
        alt("Route planner with charging stops and battery chart", "Trajets avec arrêts de recharge et courbe de batterie", "מתכנן מסלול עם עצירות טעינה וגרף סוללה", "Маршруты с остановками на зарядку и графиком батареи"),
      ],
    },
    tagline: alt("Find a charger that really fits your car, anywhere in Israel", "Trouver une borne vraiment compatible avec sa voiture, partout en Israël", "למצוא עמדת טעינה שבאמת מתאימה לרכב שלך, בכל הארץ", "Найти зарядку, которая действительно подходит вашей машине, по всему Израилю"),
    summary: alt(
      "An electric mobility web app for Israel that opens with a ten-scene 3D film driven by the scroll, then gets to work: OpenStreetMap chargers ranked for your car and battery level, trip planning with charging stops, a home-charging studio with a photo visualizer, battery and maintenance guides, and a local assistant.",
      "Une application web de mobilité électrique pour Israël qui s'ouvre sur un film 3D en dix scènes piloté par le scroll, puis passe au concret : bornes OpenStreetMap classées selon votre voiture et votre niveau de batterie, trajets avec arrêts de recharge, studio de recharge à domicile avec visualiseur photo, guides batterie et entretien, et un assistant local.",
      "אפליקציית ווב לניידות חשמלית בישראל שנפתחת בסרט תלת־ממד של עשר סצנות שמונע בגלילה, ואז עוברת לעבודה: עמדות טעינה מ-OpenStreetMap מדורגות לפי הרכב ורמת הסוללה, תכנון נסיעות עם עצירות טעינה, סטודיו לטעינה ביתית עם הדמיה על תמונה, מדריכי סוללה ותחזוקה ועוזר מקומי.",
      "Веб-приложение электромобильности для Израиля, которое открывается 3D-фильмом из десяти сцен, управляемым прокруткой, а затем переходит к делу: станции из OpenStreetMap, отсортированные под вашу машину и заряд батареи, поездки с остановками на зарядку, студия домашней зарядки с визуализацией на фото, гиды по батарее и обслуживанию и локальный ассистент."
    ),
    context: alt(
      "A personal 2026 project: an electric car owner in Israel should not have to cross-check several apps to know where to charge, how long it takes and what it costs.",
      "Un projet personnel de 2026 : un conducteur de voiture électrique en Israël ne devrait pas devoir croiser plusieurs applications pour savoir où recharger, combien de temps et à quel prix.",
      "פרויקט אישי מ-2026: בעל רכב חשמלי בישראל לא צריך להצליב כמה אפליקציות כדי לדעת איפה לטעון, כמה זמן זה לוקח וכמה זה עולה.",
      "Личный проект 2026 года: владельцу электромобиля в Израиле не нужно сверять несколько приложений, чтобы понять, где заряжаться, сколько это займёт и сколько стоит."
    ),
    problem: alt(
      "Charger maps list sockets, not answers: they do not say whether your car reaches the station with a safe reserve, how fast it will really charge there, or what a trip to Eilat requires.",
      "Les cartes de bornes listent des prises, pas des réponses : elles ne disent pas si votre voiture atteint la borne avec une réserve sûre, à quelle vitesse elle y chargera vraiment, ni ce qu'exige un trajet jusqu'à Eilat.",
      "מפות עמדות טעינה מציגות שקעים, לא תשובות: הן לא אומרות אם הרכב יגיע לעמדה עם רזרבה בטוחה, באיזו מהירות הוא באמת ייטען שם, או מה דורשת נסיעה לאילת.",
      "Карты зарядок показывают разъёмы, а не ответы: они не говорят, доедет ли машина до станции с безопасным запасом, как быстро она там зарядится и что нужно для поездки в Эйлат."
    ),
    solution: alt(
      "A React 19 and Vite single-page app with no backend: a three.js film on the home page that introduces the product, a weekly OpenStreetMap snapshot of the stations, 22 vehicle versions checked against EV Database, and tested calculators that rank chargers by reachability with a 10% reserve, usable power and estimated cost, plan road trips and size a home charger. Personal data stays in the browser.",
      "Une application monopage React 19 et Vite sans backend : un film three.js en page d'accueil qui présente le produit, un instantané hebdomadaire des bornes OpenStreetMap, 22 versions de véhicules vérifiées sur EV Database et des calculateurs testés qui classent les bornes selon l'accessibilité avec 10 % de réserve, la puissance utilisable et le coût estimé, planifient les trajets et dimensionnent une borne à domicile. Les données personnelles restent dans le navigateur.",
      "אפליקציית עמוד יחיד ב-React 19 ו-Vite בלי שרת: סרט three.js בדף הבית שמציג את המוצר, תמונת מצב שבועית של העמדות מ-OpenStreetMap, ‏22 גרסאות רכב שנבדקו מול EV Database ומחשבונים בדוקים שמדרגים עמדות לפי הגעה עם רזרבה של 10%, הספק שמיש ועלות משוערת, מתכננים נסיעות ומתאימים מטען ביתי. הנתונים האישיים נשארים בדפדפן.",
      "Одностраничное приложение на React 19 и Vite без бэкенда: фильм на three.js на главной, который представляет продукт, еженедельный снимок станций из OpenStreetMap, 22 версии автомобилей, сверенные с EV Database, и протестированные калькуляторы, которые ранжируют станции по достижимости с запасом 10%, доступной мощности и примерной стоимости, планируют поездки и подбирают домашнюю зарядку. Личные данные остаются в браузере."
    ),
    features: [
      alt("A ten-scene film driven by the scroll, frame by frame and in both directions: a detailed concept car (glTF) in real-time three.js, airflow lines, an X-ray laser sheet, an exploded view with every part labelled, 1,090 battery cells, a night drive with a live HUD, the real route Tel Aviv → Rosh Pina with the Karmiel charger the app picks, then the charge itself; a wind tunnel where the wind rises behind the car, sound synthesised in the browser and a press-and-hold launch; on Electric Anatomy, drag the car and click a system to open its chapter", "Un film en dix scènes piloté par le scroll, image par image et dans les deux sens : une voiture concept détaillée (glTF) en three.js temps réel, des filets d'air, une nappe laser à rayons X, une vue éclatée où chaque pièce est annotée, 1 090 cellules de batterie, une conduite de nuit avec un HUD en direct, le vrai trajet Tel-Aviv → Rosh Pina avec la borne de Karmiel choisie par l'application, puis la recharge ; une soufflerie où le vent monte derrière la voiture, un son synthétisé dans le navigateur et un départ arrêté à appui long ; sur Electric Anatomy, on fait tourner la voiture et on clique sur un système pour ouvrir son chapitre", "סרט של עשר סצנות שמונע בגלילה, פריים אחר פריים ובשני הכיוונים: רכב קונספט מפורט (glTF) ב-three.js בזמן אמת, קווי זרימת אוויר, יריעת לייזר של רנטגן, תצוגה מפורקת עם תווית לכל חלק, ‏1,090 תאי סוללה, נסיעת לילה עם HUD חי, המסלול האמיתי תל אביב ← ראש פינה עם עמדת הטעינה בכרמיאל שהאפליקציה בוחרת, ואז הטעינה עצמה; מנהרת רוח שבה הרוח מתחזקת מאחורי הרכב, צליל שמסונתז בדפדפן והאצה בלחיצה ארוכה; בעמוד Electric Anatomy מסובבים את הרכב ולוחצים על מערכת כדי לפתוח את הפרק שלה", "Фильм из десяти сцен, управляемый прокруткой, кадр за кадром и в обе стороны: детализированный концепт-кар (glTF) в three.js в реальном времени, линии воздушного потока, рентгеновская лазерная плоскость, разнесённый вид с подписью каждой детали, 1 090 элементов батареи, ночная поездка с живым HUD, реальный маршрут Тель-Авив → Рош-Пина со станцией в Кармиэле, которую выбирает приложение, и сама зарядка; аэротруба, где ветер растёт за машиной, звук, синтезированный в браузере, и разгон по долгому нажатию; на странице Electric Anatomy машину можно вращать и нажимать на систему, чтобы открыть её главу"),
      alt("Charging map: OpenStreetMap stations with clustering, search, DC, power, operator and favourite filters, and Waze, Google Maps and Apple Maps links", "Carte de recharge : bornes OpenStreetMap regroupées, recherche, filtres DC, puissance, opérateur et favoris, liens Waze, Google Maps et Apple Maps", "מפת טעינה: עמדות OpenStreetMap מקובצות, חיפוש, מסנני DC, הספק, מפעיל ומועדפים, וקישורים ל-Waze, ‏Google Maps ו-Apple Maps", "Карта зарядки: станции OpenStreetMap с кластерами, поиском, фильтрами DC, мощности, оператора и избранного и ссылками на Waze, Google Maps и Apple Maps"),
      alt("Find My Charger: car and battery level in, stations ranked nearest, fastest compatible, lowest known price or best match out, with battery on arrival, time and cost to 80% and the reason for each pick", "Find My Charger : voiture et niveau de batterie en entrée, bornes classées par proximité, compatibilité la plus rapide, prix connu le plus bas ou meilleur choix, avec batterie à l'arrivée, temps et coût jusqu'à 80 % et la raison de chaque choix", "Find My Charger: מזינים רכב ורמת סוללה ומקבלים עמדות לפי הקרובה, התואמת המהירה, המחיר הידוע הנמוך או ההתאמה הטובה, עם סוללה בהגעה, זמן ועלות עד 80% והסיבה לכל בחירה", "Find My Charger: на входе машина и заряд, на выходе станции по близости, самой быстрой совместимой зарядке, самой низкой известной цене или лучшему выбору, с зарядом по прибытии, временем и стоимостью до 80% и причиной выбора"),
      alt("Route Planner: road route, consumption from speed, temperature, A/C and elevation, charging stops and an interactive battery chart; assumptions listed, never a guarantee", "Planificateur de trajet : itinéraire routier, consommation selon vitesse, température, climatisation et dénivelé, arrêts de recharge et graphique interactif de la batterie ; hypothèses affichées, jamais une garantie", "מתכנן מסלול: מסלול כביש, צריכה לפי מהירות, טמפרטורה, מיזוג והפרשי גובה, עצירות טעינה וגרף סוללה אינטראקטיבי; ההנחות מוצגות, ללא הבטחה", "Планировщик маршрута: дорога, расход с учётом скорости, температуры, кондиционера и перепада высот, остановки на зарядку и интерактивный график батареи; допущения показаны, без гарантий"),
      alt("Home Charging Studio: nine parking situations, a recommender that picks the smallest sufficient power, charger comparison and a visualizer that places a charger on your own photo, processed locally", "Studio de recharge à domicile : neuf lieux de stationnement, un conseiller qui choisit la plus petite puissance suffisante, un comparatif de bornes et un visualiseur qui place une borne sur votre propre photo, traitée localement", "סטודיו לטעינה ביתית: תשעה מקומות חניה, ממליץ שבוחר את ההספק הקטן המספיק, השוואת מטענים והדמיה שממקמת מטען על התמונה שלכם, בעיבוד מקומי", "Студия домашней зарядки: девять мест парковки, советник, выбирающий минимальную достаточную мощность, сравнение зарядных устройств и визуализация зарядки на вашем фото, обработанном локально"),
      alt("Battery and vehicle health: LFP or NMC guidance, charging history, an energy optimizer and 13 components classed as routine care, inspection or professional work, with no high-voltage procedure", "Batterie et santé du véhicule : conseils LFP ou NMC, historique de recharge, optimiseur d'énergie et 13 composants classés entretien courant, contrôle ou intervention professionnelle, sans aucune procédure haute tension", "סוללה ובריאות הרכב: הנחיות ל-LFP או NMC, היסטוריית טעינה, מייעל אנרגיה ו-13 רכיבים המסווגים לטיפול שוטף, בדיקה או טיפול מקצועי, ללא שום הליך מתח גבוה", "Батарея и состояние машины: советы для LFP или NMC, история зарядок, оптимизатор энергии и 13 узлов с разделением на уход, проверку и работу специалиста, без процедур с высоким напряжением"),
      alt("Volt AI: a local assistant in English, French and Hebrew that answers from the stations, the catalogue and the calculators and links to the right page", "Volt AI : un assistant local en anglais, français et hébreu qui répond à partir des bornes, du catalogue et des calculateurs et renvoie vers la bonne page", "Volt AI: עוזר מקומי באנגלית, צרפתית ועברית שעונה מתוך העמדות, הקטלוג והמחשבונים ומפנה לעמוד הנכון", "Volt AI: локальный ассистент на английском, французском и иврите, отвечающий по данным станций, каталога и калькуляторов со ссылкой на нужную страницу"),
      alt("Interface in English, Hebrew, French, Russian and Arabic, right to left for Hebrew and Arabic; an 8-step guided demo tour", "Interface en anglais, hébreu, français, russe et arabe, de droite à gauche pour l'hébreu et l'arabe ; une visite guidée de démonstration en 8 étapes", "ממשק באנגלית, עברית, צרפתית, רוסית וערבית, מימין לשמאל בעברית ובערבית; סיור הדגמה מודרך ב-8 שלבים", "Интерфейс на английском, иврите, французском, русском и арабском, справа налево для иврита и арабского; демонстрационный тур из 8 шагов"),
    ],
    architecture: [
      { label: "React 19 + Vite", detail: alt("Single-page app on a free Render static site that never sleeps, React Router with an SPA rewrite", "Application monopage sur un site statique Render gratuit qui ne se met jamais en veille, React Router avec réécriture SPA", "אפליקציית עמוד יחיד באתר סטטי חינמי ב-Render שלא נרדם, React Router עם הפניית SPA", "Одностраничное приложение на бесплатном статическом сайте Render без засыпания, React Router с SPA-перезаписью") },
      { label: "three.js", detail: alt("A glTF concept car and a platform modelled in code; one scroll timeline of pure, tested functions drives camera, lights and effects; stills without WebGL", "Une voiture concept glTF et une plateforme modélisée en code ; une timeline de scroll en fonctions pures testées pilote caméra, lumières et effets ; images fixes sans WebGL", "רכב קונספט ב-glTF ופלטפורמה שמודלה בקוד; ציר זמן אחד של גלילה, מפונקציות טהורות עם בדיקות, מניע מצלמה, תאורה ואפקטים; תמונות סטטיות כשאין WebGL", "Концепт-кар в glTF и платформа, смоделированная в коде; шкала прокрутки из чистых протестированных функций управляет камерой, светом и эффектами; без WebGL — статичные кадры") },
      { label: "MapLibre GL", detail: alt("Vector map on free OpenFreeMap tiles, tilted in 3D with buildings in relief, clustered stations, list and map kept in sync", "Carte vectorielle sur les tuiles gratuites OpenFreeMap, inclinée en 3D avec les bâtiments en relief, bornes regroupées, liste et carte synchronisées", "מפה וקטורית על אריחי OpenFreeMap החינמיים, בהטיה תלת־ממדית עם בניינים בתבליט, עמדות מקובצות, רשימה ומפה מסונכרנות", "Векторная карта на бесплатных тайлах OpenFreeMap с 3D-наклоном и объёмными зданиями, кластеры станций, список и карта синхронизированы") },
      { label: "Station pipeline", detail: alt("A Node script and a weekly GitHub Action turn OpenStreetMap data (Overpass, Geofabrik as fallback) into a JSON snapshot, under the ODbL licence", "Un script Node et une GitHub Action hebdomadaire transforment les données OpenStreetMap (Overpass, Geofabrik en secours) en instantané JSON, sous licence ODbL", "סקריפט Node ו-GitHub Action שבועי הופכים נתוני OpenStreetMap ‏(Overpass, ו-Geofabrik כגיבוי) לתמונת מצב JSON, ברישיון ODbL", "Скрипт Node и еженедельный GitHub Action превращают данные OpenStreetMap (Overpass, Geofabrik как запасной вариант) в JSON-снимок по лицензии ODbL") },
      { label: "Pure calculators", detail: alt("Compatibility, reachability, charge time, cost and trip consumption are pure TypeScript functions covered by unit tests", "Compatibilité, accessibilité, temps de charge, coût et consommation du trajet sont des fonctions TypeScript pures couvertes par des tests unitaires", "תאימות, הגעה, זמן טעינה, עלות וצריכת נסיעה הן פונקציות TypeScript טהורות עם בדיקות יחידה", "Совместимость, достижимость, время зарядки, стоимость и расход в поездке — чистые функции TypeScript с модульными тестами") },
      { label: "Local-first data", detail: alt("Garage, charging log and favourites in the browser: no account, no API key", "Garage, journal de recharge et favoris dans le navigateur : pas de compte, pas de clé d'API", "מוסך, יומן טעינות ומועדפים בדפדפן: בלי חשבון ובלי מפתח API", "Гараж, журнал зарядок и избранное в браузере: без аккаунта и без API-ключа") },
    ],
    challenges: [
      alt("A film that rewinds: every value on screen is a pure function of the scroll position, so scrolling back plays the film backwards, and its continuity is covered by unit tests.", "Un film qui se rembobine : chaque valeur à l'écran est une fonction pure de la position du scroll, donc remonter rejoue le film à l'envers, et sa continuité est couverte par des tests unitaires.", "סרט שמתגלגל לאחור: כל ערך על המסך הוא פונקציה טהורה של מיקום הגלילה, ולכן גלילה למעלה מריצה את הסרט אחורה, והרציפות שלו מכוסה בבדיקות יחידה.", "Фильм, который перематывается: каждое значение на экране — чистая функция позиции прокрутки, поэтому прокрутка назад проигрывает фильм в обратную сторону, а его непрерывность покрыта модульными тестами."),
      alt("Real-time 3D on every device: a pixel budget and dynamic resolution hold the frame rate before any drop in quality, the car model was simplified to 1.9 MB, and a lite mode and stills cover slower devices.", "De la 3D temps réel sur tous les appareils : un budget de pixels et une résolution dynamique tiennent la cadence avant toute baisse de qualité, le modèle de voiture a été allégé à 1,9 Mo, et un mode allégé et des images fixes couvrent les appareils plus lents.", "תלת־ממד בזמן אמת בכל מכשיר: תקציב פיקסלים ורזולוציה דינמית שומרים על קצב הפריימים לפני כל ירידה באיכות, מודל הרכב הוקטן ל-1.9MB, ומצב קל ותמונות סטטיות מכסים מכשירים איטיים יותר.", "3D в реальном времени на любом устройстве: бюджет пикселей и динамическое разрешение держат частоту кадров до любого снижения качества, модель машины облегчена до 1,9 МБ, а облегчённый режим и статичные кадры выручают на медленных устройствах."),
      alt("Honest data: OpenStreetMap does not know whether a charger is free, so the app says \"availability unknown\" instead of inventing a status.", "Des données honnêtes : OpenStreetMap ne sait pas si une borne est libre, donc l'application affiche « disponibilité inconnue » au lieu d'inventer un statut.", "נתונים כנים: OpenStreetMap לא יודע אם עמדה פנויה, ולכן האפליקציה מציגה \"זמינות לא ידועה\" במקום להמציא סטטוס.", "Честные данные: OpenStreetMap не знает, свободна ли станция, поэтому приложение пишет «доступность неизвестна», а не придумывает статус."),
      alt("Vehicle figures: one entry per version and period, each checked against its EV Database sheet, nothing mixed between versions.", "Les chiffres des véhicules : une entrée par version et par période, chacune vérifiée sur sa fiche EV Database, sans mélange entre versions.", "נתוני רכב: רשומה אחת לכל גרסה ותקופה, כל אחת נבדקה מול הדף שלה ב-EV Database, בלי ערבוב בין גרסאות.", "Данные об автомобилях: одна запись на версию и период, каждая сверена со своей карточкой EV Database, без смешения версий."),
      alt("Safe by design: battery health is never estimated, and safety questions get emergency guidance, never a diagnosis.", "Sûr par conception : la santé de la batterie n'est jamais estimée, et les questions de sécurité reçoivent des consignes d'urgence, jamais un diagnostic.", "בטוח מהיסוד: בריאות הסוללה אף פעם לא מוערכת, ושאלות בטיחות מקבלות הנחיות חירום ולא אבחנה.", "Безопасность в основе: состояние батареи никогда не оценивается, а на вопросы безопасности даются экстренные указания, а не диагноз."),
    ],
    quality: alt("42 unit tests (calculators, the film timeline and 3D camera keys) and 28 Playwright tests (desktop and mobile emulation, 3D rendered with software WebGL) in CI; strict TypeScript and oxlint; every scene checked on screenshots.", "42 tests unitaires (calculateurs, timeline du film et images-clés de la caméra 3D) et 28 tests Playwright (émulation ordinateur et mobile, 3D rendue en WebGL logiciel) en CI ; TypeScript strict et oxlint ; chaque scène vérifiée sur capture.", "42 בדיקות יחידה (מחשבונים, ציר הזמן של הסרט ונקודות מפתח של מצלמת התלת־ממד) ו-28 בדיקות Playwright (הדמיית מחשב ונייד, תלת־ממד ב-WebGL תוכנתי) ב-CI; ‏TypeScript במצב strict ו-oxlint; כל סצנה נבדקה בצילום מסך.", "42 модульных теста (калькуляторы, шкала фильма и ключевые кадры 3D-камеры) и 28 тестов Playwright (эмуляция компьютера и телефона, 3D через программный WebGL) в CI; строгий TypeScript и oxlint; каждая сцена проверена на скриншотах."),
    limits: alt(
      "Station coverage is whatever OpenStreetMap has mapped: not every Israeli station is there, prices are rarely known and live availability never is. Vehicle data covers European versions; the Israeli importer's sheet prevails. No link to real cars: the battery level is entered by the user. Not affiliated with any manufacturer or network. The film car is a concept based on a CC BY 4.0 model (credited on screen) and its figures are demo data; the 3D runs in real time, so its smoothness depends on the device.",
      "La couverture des bornes dépend de ce qu'OpenStreetMap a cartographié : toutes les bornes d'Israël n'y sont pas, les prix sont rarement connus et la disponibilité en direct jamais. Les données véhicules portent sur les versions européennes ; la fiche de l'importateur israélien prévaut. Aucun lien avec de vraies voitures : le niveau de batterie est saisi par l'utilisateur. Aucune affiliation à un constructeur ou à un réseau. La voiture du film est un concept basé sur un modèle CC BY 4.0 (crédité à l'écran) et ses chiffres sont des données de démo ; la 3D tourne en temps réel, sa fluidité dépend donc de l'appareil.",
      "הכיסוי של העמדות תלוי במה שמופה ב-OpenStreetMap: לא כל העמדות בישראל שם, מחירים ידועים לעיתים רחוקות וזמינות בזמן אמת אף פעם. נתוני הרכב מתייחסים לגרסאות אירופיות; דף היבואן בישראל קובע. אין חיבור לרכבים אמיתיים: רמת הסוללה מוזנת ידנית. ללא קשר ליצרן או לרשת טעינה. רכב הסרט הוא קונספט שמבוסס על מודל ברישיון CC BY 4.0 (עם קרדיט על המסך) והנתונים שלו הם נתוני הדגמה; התלת־ממד רץ בזמן אמת, ולכן החלקות שלו תלויה במכשיר.",
      "Покрытие станций зависит от того, что нанесено в OpenStreetMap: там есть не все станции Израиля, цены известны редко, а доступность в реальном времени — никогда. Данные об автомобилях относятся к европейским версиям; приоритет у данных израильского импортёра. Связи с реальными машинами нет: заряд вводит пользователь. Не связано ни с одним производителем или сетью. Машина в фильме — концепт на основе модели под лицензией CC BY 4.0 (автор указан на экране), её характеристики — демо-данные; 3D работает в реальном времени, поэтому плавность зависит от устройства."
    ),
    ai: alt("Built with an AI coding assistant from my brief; I reviewed the result, the data sources and the tests.", "Réalisé avec un assistant de code IA à partir de mon cahier des charges ; j'ai relu le résultat, les sources de données et les tests.", "נבנה בעזרת עוזר קוד מבוסס AI לפי האפיון שלי; בדקתי את התוצאה, מקורות הנתונים והבדיקות.", "Сделано с ИИ-ассистентом по моему техническому заданию; я проверил результат, источники данных и тесты."),
  },
]
