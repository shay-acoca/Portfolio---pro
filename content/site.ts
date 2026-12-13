// Single source of truth for the person behind the portfolio. Every fact here
// comes from the CV (public/Shay_Acoca_CV_*.pdf) and public profiles: nothing invented.
// To update the portfolio, edit this file and content/projects.ts only.

export type Lang = "en" | "fr" | "he" | "ru"
export type L10n = Record<Lang, string>

export const LANGS: { code: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", dir: "ltr" },
  { code: "fr", label: "FR", dir: "ltr" },
  { code: "he", label: "עב", dir: "rtl" },
  { code: "ru", label: "RU", dir: "ltr" },
]

export const profile = {
  name: "Shay Acoca",
  email: "shayacoca20@gmail.com",
  location: { en: "Jerusalem, Israel", fr: "Jérusalem, Israël", he: "ירושלים, ישראל", ru: "Иерусалим, Израиль" } as L10n,
  role: {
    en: "Full Stack Developer · Frontend & Backend · HackerU Graduate",
    fr: "Développeur Full Stack · Frontend et Backend · Diplômé de HackerU",
    he: "מפתח Full Stack · ‏Frontend ו-Backend · בוגר HackerU",
    ru: "Full Stack-разработчик · Frontend и Backend · Выпускник HackerU",
  } as L10n,
  links: {
    github: "https://github.com/shay-acoca",
    linkedin: "https://www.linkedin.com/in/shay-acoca-046311302/",
  },
  // Only the CV files that exist. Add a language by dropping its PDF in /public.
  cv: [
    { lang: "en" as Lang, label: "English", file: "/Shay_Acoca_CV_EN.pdf", preview: "/cv-preview-en.jpg" },
    { lang: "he" as Lang, label: "עברית", file: "/Shay_Acoca_CV_HE.pdf", preview: "/cv-preview-he.jpg" },
    { lang: "fr" as Lang, label: "Français", file: "/Shay_Acoca_CV_FR.pdf", preview: "/cv-preview-fr.jpg" },
  ],
  // General cover letters (one page, same three languages as the CVs).
  letters: [
    { lang: "en" as Lang, label: "English", file: "/Shay_Acoca_Cover_Letter_EN.pdf" },
    { lang: "he" as Lang, label: "עברית", file: "/Shay_Acoca_Cover_Letter_HE.pdf" },
    { lang: "fr" as Lang, label: "Français", file: "/Shay_Acoca_Cover_Letter_FR.pdf" },
  ],
  spoken: [
    { en: "French — native", fr: "Français — langue maternelle", he: "צרפתית — שפת אם", ru: "Французский — родной" },
    { en: "Hebrew — professional", fr: "Hébreu — professionnel", he: "עברית — מקצועית", ru: "Иврит — профессиональный" },
    { en: "English — professional", fr: "Anglais — professionnel", he: "אנגלית — מקצועית", ru: "Английский — профессиональный" },
  ] as L10n[],
}

// Timeline, from the CV. Dates exactly as written there.
export const journey: { period: string; title: L10n; place: L10n; text: L10n }[] = [
  {
    period: "2019 – 2022",
    title: { en: "Military service", fr: "Service militaire", he: "שירות צבאי", ru: "Военная служба" },
    place: { en: "IDF — Givati Brigade", fr: "Tsahal — brigade Givati", he: "צה״ל — חטיבת גבעתי", ru: "ЦАХАЛ — бригада Гивати" },
    text: {
      en: "Full military service in a structured, demanding environment: discipline, teamwork, reliability under pressure.",
      fr: "Service militaire complet dans un cadre structuré et exigeant : discipline, travail d'équipe, fiabilité sous pression.",
      he: "שירות צבאי מלא בסביבה מובנית ותובענית: משמעת, עבודת צוות ואמינות תחת לחץ.",
      ru: "Полная военная служба в строгой и требовательной среде: дисциплина, командная работа, надёжность под давлением.",
    },
  },
  {
    period: "2024",
    title: { en: "Digital marketing & content creation", fr: "Marketing digital et création de contenu", he: "שיווק דיגיטלי ויצירת תוכן", ru: "Цифровой маркетинг и создание контента" },
    place: { en: "Habetzefer, Tel Aviv", fr: "Habetzefer, Tel-Aviv", he: "הבצפר, תל אביב", ru: "Habetzefer, Тель-Авив" },
    text: {
      en: "Training in digital marketing and content creation: branding, landing pages, SEO and UX writing.",
      fr: "Formation au marketing digital et à la création de contenu : branding, landing pages, SEO et UX writing.",
      he: "הכשרה בשיווק דיגיטלי ויצירת תוכן: מיתוג, דפי נחיתה, SEO וכתיבת UX.",
      ru: "Обучение цифровому маркетингу и созданию контента: брендинг, лендинги, SEO и UX-тексты.",
    },
  },
  {
    period: "2024 – 2026",
    title: { en: "Full Stack Development", fr: "Développement Full Stack", he: "פיתוח Full Stack", ru: "Full Stack-разработка" },
    place: { en: "HackerU", fr: "HackerU", he: "HackerU", ru: "HackerU" },
    text: {
      en: "React, Node.js, Express, MongoDB, Python and Django. FuturistCards and the first versions of my projects started here.",
      fr: "React, Node.js, Express, MongoDB, Python et Django. FuturistCards et les premières versions de mes projets sont nés ici.",
      he: "React, ‏Node.js, ‏Express, ‏MongoDB, ‏Python ו-Django. כאן נולדו FuturistCards והגרסאות הראשונות של הפרויקטים שלי.",
      ru: "React, Node.js, Express, MongoDB, Python и Django. Здесь появились FuturistCards и первые версии моих проектов.",
    },
  },
  {
    period: "2024 – " + "present",
    title: { en: "Full Stack Developer — personal projects", fr: "Développeur Full Stack — projets personnels", he: "מפתח Full Stack — פרויקטים אישיים", ru: "Full Stack-разработчик — личные проекты" },
    place: { en: "Portfolio & web creation", fr: "Portfolio et création web", he: "תיק עבודות ובניית אתרים", ru: "Портфолио и веб-разработка" },
    text: {
      en: "Seven deployed applications: REST APIs, JWT auth, real-time 3D, tests, CI, free cloud hosting. FuturistCards began as my HackerU final project; the others followed, and in 2026 I added tests, security fixes and CI across all of them.",
      fr: "Sept applications déployées : API REST, authentification JWT, 3D temps réel, tests, CI, hébergement cloud gratuit. FuturistCards a commencé comme mon projet final chez HackerU ; les autres ont suivi, et en 2026 j'ai ajouté tests, correctifs de sécurité et CI à chacun.",
      he: "שבע אפליקציות פרוסות: ממשקי REST, אימות JWT, תלת־ממד בזמן אמת, בדיקות, CI ואחסון ענן חינמי. FuturistCards התחיל כפרויקט הגמר שלי ב-HackerU; האחרים הגיעו אחריו, וב-2026 הוספתי לכולם בדיקות, תיקוני אבטחה ו-CI.",
      ru: "Семь развёрнутых приложений: REST API, JWT-аутентификация, 3D в реальном времени, тесты, CI, бесплатный облачный хостинг. FuturistCards начинался как мой выпускной проект в HackerU; остальные появились позже, а в 2026 году я добавил во все тесты, исправления безопасности и CI.",
    },
  },
]

export const skills: { key: string; title: L10n; items: string[]; note: L10n; wide?: boolean }[] = [
  { key: "frontend", wide: true, title: { en: "Frontend", fr: "Frontend", he: "צד לקוח", ru: "Фронтенд" }, items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    note: { en: "Every project ships a responsive React UI; this portfolio is Next.js + TypeScript.", fr: "Chaque projet a une interface React responsive ; ce portfolio est en Next.js + TypeScript.", he: "לכל פרויקט ממשק React רספונסיבי; תיק העבודות הזה בנוי ב-Next.js ו-TypeScript.", ru: "В каждом проекте адаптивный интерфейс на React; это портфолио — Next.js + TypeScript." } },
  { key: "backend", title: { en: "Backend", fr: "Backend", he: "צד שרת", ru: "Бэкенд" }, items: ["Node.js", "Express", "Python", "Django", "REST API"],
    note: { en: "Express APIs (FuturistCards, Flavors, OpticGlass) and a Django app (FitWell).", fr: "API Express (FuturistCards, Flavors, OpticGlass) et une app Django (FitWell).", he: "ממשקי Express ‏(FuturistCards, ‏Flavors, ‏OpticGlass) ואפליקציית Django ‏(FitWell).", ru: "API на Express (FuturistCards, Flavors, OpticGlass) и приложение на Django (FitWell)." } },
  { key: "data", title: { en: "Databases", fr: "Bases de données", he: "מסדי נתונים", ru: "Базы данных" }, items: ["MongoDB", "PostgreSQL"],
    note: { en: "MongoDB Atlas with Mongoose; PostgreSQL on Neon for FitWell.", fr: "MongoDB Atlas avec Mongoose ; PostgreSQL sur Neon pour FitWell.", he: "MongoDB Atlas עם Mongoose; ‏PostgreSQL ב-Neon עבור FitWell.", ru: "MongoDB Atlas с Mongoose; PostgreSQL на Neon для FitWell." } },
  { key: "engineering", wide: true, title: { en: "Engineering", fr: "Ingénierie", he: "הנדסה", ru: "Инженерия" }, items: ["Git", "GitHub", "Architecture", "Automated tests", "CI/CD", "Deployment", "App security"],
    note: { en: "Vitest, Jest and Playwright suites, GitHub Actions CI, JWT and rate limits, free hosting on Render.", fr: "Tests Vitest, Jest et Playwright, CI GitHub Actions, JWT et limites de débit, hébergement gratuit sur Render.", he: "בדיקות Vitest, ‏Jest ו-Playwright, ‏CI ב-GitHub Actions, ‏JWT והגבלת קצב, אחסון חינמי ב-Render.", ru: "Тесты Vitest, Jest и Playwright, CI в GitHub Actions, JWT и ограничение запросов, бесплатный хостинг на Render." } },
  { key: "design", title: { en: "Design", fr: "Design", he: "עיצוב", ru: "Дизайн" }, items: ["UI/UX", "Responsive", "Design systems", "Motion"],
    note: { en: "A background in web design and marketing shapes how my products look and read.", fr: "Mon parcours en web design et marketing guide l'apparence et le ton de mes produits.", he: "הרקע שלי בעיצוב אתרים ובשיווק משפיע על המראה והשפה של המוצרים שלי.", ru: "Опыт в веб-дизайне и маркетинге определяет внешний вид и тон моих продуктов." } },
  { key: "tools", title: { en: "Tools", fr: "Outils", he: "כלים", ru: "Инструменты" }, items: ["Git & GitHub", "npm · pip", "ESLint · Prettier", "Swagger / OpenAPI", "Figma", "AI coding assistants"],
    note: { en: "My daily toolkit. AI coding assistants help me write and test code faster; I review, debug and test every change myself.", fr: "Mes outils de tous les jours. Les assistants de code IA m'aident à écrire et tester plus vite ; je relis, débogue et teste moi-même chaque changement.", he: "ארגז הכלים היומיומי שלי. כלי AI לפיתוח עוזרים לי לכתוב ולבדוק קוד מהר יותר; אני סוקר, מדבג ובודק בעצמי כל שינוי.", ru: "Мои повседневные инструменты. ИИ-ассистенты помогают быстрее писать и тестировать код; каждое изменение я сам проверяю, отлаживаю и тестирую." } },
]
