// Interface strings in four languages. Content lives in site.ts and projects.ts.
import type { Lang } from "./site"

const en = {
  skip: "Skip to content",
  nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", journey: "Journey", cv: "CV", contact: "Contact", menu: "Menu", close: "Close", language: "Language" },
  hero: {
    eyebrow: "Portfolio · 2026",
    title: "Building digital experiences with precision, intelligence and purpose.",
    subtitle: "Full Stack Developer based in Jerusalem, creating modern, scalable and thoughtfully designed digital products.",
    projects: "Discover my projects", cv: "Download my CV", contact: "Contact me", github: "GitHub",
    stats: [["7", "deployed applications"], ["4", "languages on this site"], ["100+", "automated tests"]],
  },
  about: {
    eyebrow: "01 · About", title: "A developer with a product eye.",
    p1: "I am a Full Stack Developer based in Jerusalem. I trained in full-stack development at HackerU, after studying digital marketing and content creation, and I build web applications end to end: interface, API, database, tests and deployment.",
    p2: "I care about clean interfaces, honest data and software that keeps working on modest infrastructure. I test what I build, review every change before it goes live, and can explain each part of my code.",
    p3: "I am looking for a Full Stack or Frontend role in an Israeli tech team, where I can contribute to real products and keep growing.",
    location: "Location", languages: "Languages", focus: "Focus", focusValue: "Full stack web · APIs and databases · product UX",
  },
  skills: { eyebrow: "02 · Skills", title: "What I build with.", subtitle: "Technologies I use in the projects below — no invented percentages." },
  work: {
    eyebrow: "03 · Projects", title: "Selected work.", subtitle: "Seven deployed applications. Real screenshots, real links, honest limits.",
    live: "Live demo", experience: "Live experience", requestAccess: "Request private access", code: "Source code", private: "Private repository — available upon request", caseStudy: "Case study", features: "Highlights", stack: "Stack", wakes: "Free server: may take up to a minute to wake.", demo: "Recorded demo", pause: "Pause the demo video", play: "Play the demo video",
  },
  journey: { eyebrow: "04 · Journey", title: "The path so far.", present: "present" },
  cv: { eyebrow: "05 · CV", title: "My CV, ready to read.", subtitle: "One page, kept up to date. Available in the languages below.", download: "Download", open: "Open", print: "Printable version", back: "Back to the portfolio", letter: "Cover letter" },
  contact: {
    eyebrow: "06 · Contact", title: "Let's build something.", subtitle: "Open to Full Stack and Frontend opportunities in Israel. The fastest way to reach me is a message on LinkedIn.",
    email: "Message me on LinkedIn", copy: "Copy address", copied: "Copied", location: "Based in",
  },
  footer: { built: "Designed and built by Shay Acoca with Next.js, TypeScript and Tailwind CSS.", top: "Back to top" },
  cs: {
    back: "All projects", overview: "Overview", context: "Context", problem: "Problem", solution: "Solution", features: "Features", architecture: "Architecture",
    challenges: "Technical challenges", quality: "Tests and quality", limits: "Limitations", ai: "AI assistance", next: "Next project", screens: "Screens", demo: "View the demo", code: "Explore the code", arch: "See the architecture",
  },
}

type Dict = typeof en

const fr: Dict = {
  skip: "Aller au contenu",
  nav: { home: "Accueil", about: "À propos", skills: "Compétences", projects: "Projets", journey: "Parcours", cv: "CV", contact: "Contact", menu: "Menu", close: "Fermer", language: "Langue" },
  hero: {
    eyebrow: "Portfolio · 2026",
    title: "Je crée des expériences numériques avec précision, intelligence et sens.",
    subtitle: "Développeur Full Stack basé à Jérusalem : je crée des produits numériques modernes, évolutifs et soigneusement conçus.",
    projects: "Découvrir mes projets", cv: "Télécharger mon CV", contact: "Me contacter", github: "GitHub",
    stats: [["7", "applications déployées"], ["4", "langues sur ce site"], ["100+", "tests automatisés"]],
  },
  about: {
    eyebrow: "01 · À propos", title: "Un développeur avec un regard produit.",
    p1: "Je suis développeur Full Stack à Jérusalem. Formé au développement full stack chez HackerU, après des études de marketing digital et de création de contenu, je construis des applications web de bout en bout : interface, API, base de données, tests et déploiement.",
    p2: "J'accorde de l'importance aux interfaces soignées, aux données honnêtes et aux logiciels qui tiennent sur une infrastructure modeste. Je teste ce que je construis, je relis chaque changement avant sa mise en ligne et je peux expliquer chaque partie de mon code.",
    p3: "Je cherche un poste Full Stack ou Frontend dans une équipe tech en Israël, pour contribuer à de vrais produits et continuer à progresser.",
    location: "Localisation", languages: "Langues", focus: "Domaines", focusValue: "Web full stack · API et bases de données · UX produit",
  },
  skills: { eyebrow: "02 · Compétences", title: "Avec quoi je construis.", subtitle: "Les technologies utilisées dans les projets ci-dessous, sans pourcentages inventés." },
  work: {
    eyebrow: "03 · Projets", title: "Réalisations.", subtitle: "Sept applications déployées. Vraies captures, vrais liens, limites assumées.",
    live: "Voir la démo", experience: "Vivre l'expérience", requestAccess: "Demander un accès privé", code: "Code source", private: "Dépôt privé — disponible sur demande", caseStudy: "Étude de cas", features: "Points forts", stack: "Technologies", wakes: "Serveur gratuit : jusqu'à une minute pour se réveiller.", demo: "Démo enregistrée", pause: "Mettre la vidéo en pause", play: "Lire la vidéo de démonstration",
  },
  journey: { eyebrow: "04 · Parcours", title: "Le chemin parcouru.", present: "aujourd'hui" },
  cv: { eyebrow: "05 · CV", title: "Mon CV, prêt à lire.", subtitle: "Une page, tenue à jour. Disponible dans les langues ci-dessous.", download: "Télécharger", open: "Ouvrir", print: "Version imprimable", back: "Retour au portfolio", letter: "Lettre de motivation" },
  contact: {
    eyebrow: "06 · Contact", title: "Construisons quelque chose.", subtitle: "Ouvert aux postes Full Stack et Frontend en Israël. Le plus rapide pour me joindre : un message sur LinkedIn.",
    email: "M'écrire sur LinkedIn", copy: "Copier l'adresse", copied: "Copiée", location: "Basé à",
  },
  footer: { built: "Conçu et développé par Shay Acoca avec Next.js, TypeScript et Tailwind CSS.", top: "Haut de page" },
  cs: {
    back: "Tous les projets", overview: "Présentation", context: "Contexte", problem: "Problématique", solution: "Solution", features: "Fonctionnalités", architecture: "Architecture",
    challenges: "Défis techniques", quality: "Tests et qualité", limits: "Limites", ai: "Assistance IA", next: "Projet suivant", screens: "Écrans", demo: "Voir la démonstration", code: "Explorer le code source", arch: "Découvrir l'architecture",
  },
}

const he: Dict = {
  skip: "דילוג לתוכן",
  nav: { home: "בית", about: "אודות", skills: "כישורים", projects: "פרויקטים", journey: "מסלול", cv: "קורות חיים", contact: "צור קשר", menu: "תפריט", close: "סגירה", language: "שפה" },
  hero: {
    eyebrow: "תיק עבודות · 2026",
    title: "בונה חוויות דיגיטליות בדיוק, בתבונה ובמטרה.",
    subtitle: "מפתח Full Stack מירושלים, בונה מוצרים דיגיטליים מודרניים, סקיילביליים ומעוצבים בקפידה.",
    projects: "לפרויקטים שלי", cv: "להורדת קורות החיים", contact: "צרו קשר", github: "GitHub",
    stats: [["7", "אפליקציות פרוסות"], ["4", "שפות באתר"], ["100+", "בדיקות אוטומטיות"]],
  },
  about: {
    eyebrow: "01 · אודות", title: "מפתח עם חשיבה מוצרית.",
    p1: "אני מפתח Full Stack מירושלים. למדתי פיתוח Full Stack ב-HackerU, אחרי לימודי שיווק דיגיטלי ויצירת תוכן, ואני בונה אפליקציות ווב מקצה לקצה: ממשק, ‏API, מסד נתונים, בדיקות ופריסה.",
    p2: "חשובים לי ממשקים נקיים, נתונים אמינים ותוכנה שעובדת היטב גם על תשתית צנועה. אני בודק את מה שאני בונה, סוקר כל שינוי לפני שהוא עולה לאוויר, ויכול להסביר כל חלק בקוד שלי.",
    p3: "אני מחפש תפקיד Full Stack או Frontend בצוות הייטק בישראל, כדי לתרום למוצרים אמיתיים ולהמשיך להתפתח.",
    location: "מיקום", languages: "שפות", focus: "תחומים", focusValue: "פיתוח ווב Full Stack · ‏API ובסיסי נתונים · חוויית משתמש",
  },
  skills: { eyebrow: "02 · כישורים", title: "עם מה אני בונה.", subtitle: "הטכנולוגיות שבהן השתמשתי בפרויקטים למטה, בלי אחוזים מומצאים." },
  work: {
    eyebrow: "03 · פרויקטים", title: "עבודות נבחרות.", subtitle: "שבע אפליקציות פרוסות. צילומי מסך אמיתיים, קישורים אמיתיים ומגבלות כנות.",
    live: "לדמו החי", experience: "לחוויה החיה", requestAccess: "בקשת גישה פרטית", code: "קוד מקור", private: "מאגר פרטי — זמין לפי בקשה", caseStudy: "חקר מקרה", features: "עיקרי הדברים", stack: "טכנולוגיות", wakes: "שרת חינמי: עשוי לקחת עד דקה להתעורר.", demo: "הדגמה מוקלטת", pause: "השהיית סרטון ההדגמה", play: "הפעלת סרטון ההדגמה",
  },
  journey: { eyebrow: "04 · מסלול", title: "הדרך עד כה.", present: "היום" },
  cv: { eyebrow: "05 · קורות חיים", title: "קורות החיים שלי.", subtitle: "עמוד אחד, מעודכן. זמין בשפות הבאות.", download: "הורדה", open: "פתיחה", print: "גרסה להדפסה", back: "חזרה לתיק העבודות", letter: "מכתב מקדים" },
  contact: {
    eyebrow: "06 · צור קשר", title: "בואו נבנה משהו.", subtitle: "פתוח להזדמנויות Full Stack ו-Frontend בישראל. הדרך המהירה ביותר אליי היא הודעה ב-LinkedIn.",
    email: "לשליחת הודעה ב-LinkedIn", copy: "העתקת הכתובת", copied: "הועתק", location: "מבוסס ב",
  },
  footer: { built: "עוצב ונבנה על ידי שי אקוקה עם Next.js, ‏TypeScript ו-Tailwind CSS.", top: "לראש הדף" },
  cs: {
    back: "כל הפרויקטים", overview: "סקירה", context: "רקע", problem: "הבעיה", solution: "הפתרון", features: "יכולות", architecture: "ארכיטקטורה",
    challenges: "אתגרים טכניים", quality: "בדיקות ואיכות", limits: "מגבלות", ai: "סיוע AI", next: "לפרויקט הבא", screens: "מסכים", demo: "לצפייה בדמו", code: "לקוד המקור", arch: "לארכיטקטורה",
  },
}

const ru: Dict = {
  skip: "Перейти к содержанию",
  nav: { home: "Главная", about: "Обо мне", skills: "Навыки", projects: "Проекты", journey: "Путь", cv: "Резюме", contact: "Контакты", menu: "Меню", close: "Закрыть", language: "Язык" },
  hero: {
    eyebrow: "Портфолио · 2026",
    title: "Создаю цифровые продукты точно, продуманно и со смыслом.",
    subtitle: "Full Stack-разработчик из Иерусалима. Создаю современные, масштабируемые и продуманные цифровые продукты.",
    projects: "Мои проекты", cv: "Скачать резюме", contact: "Связаться", github: "GitHub",
    stats: [["7", "развёрнутых приложений"], ["4", "языка на сайте"], ["100+", "автотестов"]],
  },
  about: {
    eyebrow: "01 · Обо мне", title: "Разработчик с продуктовым мышлением.",
    p1: "Я Full Stack-разработчик из Иерусалима. Учился full-stack-разработке в HackerU, а до этого — цифровому маркетингу и созданию контента. Делаю веб-приложения целиком: интерфейс, API, базу данных, тесты и развёртывание.",
    p2: "Для меня важны чистые интерфейсы, честные данные и программы, которые надёжно работают на скромной инфраструктуре. Я тестирую то, что создаю, проверяю каждое изменение перед публикацией и могу объяснить каждую часть своего кода.",
    p3: "Ищу позицию Full Stack или Frontend в израильской технологической команде, чтобы работать над настоящими продуктами и расти.",
    location: "Город", languages: "Языки", focus: "Направления", focusValue: "Full stack веб · API и базы данных · продуктовый UX",
  },
  skills: { eyebrow: "02 · Навыки", title: "Чем я пользуюсь.", subtitle: "Технологии из проектов ниже — без выдуманных процентов." },
  work: {
    eyebrow: "03 · Проекты", title: "Избранные работы.", subtitle: "Семь развёрнутых приложений. Настоящие скриншоты, рабочие ссылки, честные ограничения.",
    live: "Открыть демо", experience: "Открыть 3D-тур", requestAccess: "Запросить закрытый доступ", code: "Исходный код", private: "Закрытый репозиторий — по запросу", caseStudy: "Кейс", features: "Главное", stack: "Технологии", wakes: "Бесплатный сервер: пробуждение может занять до минуты.", demo: "Запись демо", pause: "Поставить видео на паузу", play: "Воспроизвести демо-видео",
  },
  journey: { eyebrow: "04 · Путь", title: "Пройденный путь.", present: "сейчас" },
  cv: { eyebrow: "05 · Резюме", title: "Моё резюме.", subtitle: "Одна страница, всегда актуальна. Доступна на языках ниже.", download: "Скачать", open: "Открыть", print: "Версия для печати", back: "Назад к портфолио", letter: "Сопроводительное письмо" },
  contact: {
    eyebrow: "06 · Контакты", title: "Давайте создадим что-то вместе.", subtitle: "Открыт к позициям Full Stack и Frontend в Израиле. Быстрее всего — написать в LinkedIn.",
    email: "Написать в LinkedIn", copy: "Скопировать адрес", copied: "Скопировано", location: "Живу в",
  },
  footer: { built: "Дизайн и разработка — Шай Акока, Next.js, TypeScript и Tailwind CSS.", top: "Наверх" },
  cs: {
    back: "Все проекты", overview: "Обзор", context: "Контекст", problem: "Задача", solution: "Решение", features: "Возможности", architecture: "Архитектура",
    challenges: "Технические сложности", quality: "Тесты и качество", limits: "Ограничения", ai: "Помощь ИИ", next: "Следующий проект", screens: "Экраны", demo: "Открыть демо", code: "Смотреть код", arch: "Архитектура",
  },
}

export const ui: Record<Lang, Dict> = { en, fr, he, ru }
export type UI = Dict
