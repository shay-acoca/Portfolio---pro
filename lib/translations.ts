export type Language = "en" | "fr" | "he" | "ru"

const base = {
  en: {
    // Navbar
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      resume: "Resume",
      contact: "Contact"
    },
    // Hero
    hero: {
      title: "Shay Acoca",
      subtitle: "Full Stack Developer",
      shortPhrase: "I build modern, responsive and user-focused web applications with React, Next.js, Node.js and MongoDB.",
      secondaryPhrase: "Based in Jerusalem, I combine full stack development, web design and digital marketing to create clean digital products that are functional, scalable and business-oriented.",
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
      contactMe: "Contact Me"
    },
    // About
    about: {
      title: "About Me",
      text: "I am a Full Stack Developer based in Jerusalem, Israel, with a background in digital marketing, web design and content creation.\n\nI build modern web applications using React, Next.js, Node.js, Express, MongoDB and Django. My work focuses on clean interfaces, responsive layouts, structured backend logic and practical user experiences.\n\nBefore focusing on development, I studied digital marketing and content creation, which helps me understand how digital products should look, communicate and support business goals.\n\nI am currently looking for developer opportunities where I can contribute to real projects, improve my technical skills and grow inside a professional team.",
      shortText: "Full Stack Developer based in Jerusalem, with a background in digital marketing and web design. I build responsive web applications using React, Next.js, Node.js, MongoDB and Django, with a strong focus on clean UI, practical features and business value."
    },
    // Value Proposition
    valueProp: {
      title: "What I Bring",
      card1Title: "Full Stack Development",
      card1Text: "I build complete web applications from frontend interfaces to backend APIs, authentication, database structure and deployment.",
      card2Title: "Product & UX Mindset",
      card2Text: "My background in marketing and design helps me create digital experiences that are clear, useful and aligned with user needs.",
      card3Title: "Real Project Experience",
      card3Text: "I have built and deployed projects including e-commerce platforms, dashboards, APIs, authentication systems and responsive interfaces.",
      card4Title: "Fast Learning & Ownership",
      card4Text: "I am motivated, disciplined and used to learning quickly, solving problems and improving my work through real practice."
    },
    // Projects
    projects: {
      title: "Selected Projects",
      subtitle: "A selection of web applications and digital products built with modern frontend and backend technologies.",
      techStack: "Tech Stack",
      features: "Features",
      liveDemo: "View site",
      github: "Source code",
      screenshot: "Screenshot",
      privateCode: "Private code · client project",
      freeHosting: "Free hosting: the first visit can take up to a minute."
    },
    launch: {
      eyebrow: "Starting the demo",
      waking: "This project runs on a free server that sleeps when nobody uses it. It is starting again, which usually takes 30 to 60 seconds.",
      ready: "The server is up.",
      opening: "Opening…",
      openNow: "Open now",
      back: "Back to portfolio",
      why: "Free hosting keeps the demo online at no cost. Once awake, it stays fast for the next 15 minutes."
    },
    // Other Projects
    otherProjects: {
      title: "Other Projects",
      description: "Projects I'm currently working on to improve my skills and explore new technologies.",
      list: [
        "E-commerce interfaces with product pages and admin logic",
        "Backend APIs with database structure and secure routes",
        "Tools and programs to improve my development workflow",
        "Frontend projects with animations, responsive design and polished user experience"
      ],
      conclusion: "These ongoing projects show my motivation to keep learning and improve by building real features."
    },
    // Skills
    skills: {
      title: "Technical Skills",
      subtitle: "Technologies and tools I use to build modern web applications.",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Tools & Deployment",
      digital: "Digital & Product"
    },
    // Experience
    experience: {
      title: "Experience"
    },
    // Education
    education: {
      title: "Education"
    },
    // Languages
    languages: {
      title: "Languages"
    },
    // Contact
    contact: {
      title: "Let's Work Together",
      text: "I am open to developer opportunities, startup projects, collaborations and roles where I can contribute to modern web products.",
      secondaryText: "If you are looking for someone who can build clean web interfaces, connect frontend and backend logic, and understand the business side of digital products, feel free to contact me.",
      getInTouch: "Get in touch",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      emailMe: "Email Me",
      linkedin: "LinkedIn",
      github: "GitHub",
      downloadResume: "Download Resume"
    },
    // Footer
    footer: {
      text: "Shay Acoca",
      subtitle: "Full Stack Developer based in Jerusalem, Israel.",
      copyright: `© ${new Date().getFullYear()} Shay Acoca. All rights reserved.`
    },
    // Resume
    resume: {
      title: "Shay Acoca — Full Stack Developer",
      subtitle: "Shay Acoca — Full Stack Developer",
      about: "Full Stack Developer based in Jerusalem, with a background in digital marketing, web design and content creation.\nI build modern web applications using React, Next.js, Node.js, Express, MongoDB and Django. My work focuses on clean interfaces, responsive layouts, structured backend logic and practical user experiences.",
      shortSummary: "Full Stack Developer based in Jerusalem, with a background in digital marketing and web design. I build responsive web applications using React, Next.js, Node.js, MongoDB and Django, with a strong focus on clean UI, practical features and business value.",
      experience: "Experience",
      skills: "Skills",
      techStack: "Tech Stack",
      projects: "Projects",
      contact: "Contact",
      print: "Print",
      liveDemo: "Live Demo",
      github: "GitHub",
      basedIn: "Based in Jerusalem, Israel · Open to Full Stack, Frontend and startup opportunities"
    }
  },
  fr: {
    // Navbar
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Expérience",
      resume: "CV",
      contact: "Contact"
    },
    // Hero
    hero: {
      title: "Shay Acoca",
      subtitle: "Développeur Full Stack",
      shortPhrase: "Je crée des applications web modernes, responsives et centrées sur l'utilisateur avec React, Next.js, Node.js et MongoDB.",
      secondaryPhrase: "Basé à Jérusalem, je combine le développement full stack, le design web et le marketing digital pour créer des produits digitaux propres qui sont fonctionnels, évolutifs et orientés business.",
      viewProjects: "Voir mes projets",
      downloadResume: "Télécharger le CV",
      contactMe: "Me contacter"
    },
    // About
    about: {
      title: "À propos de moi",
      text: "Je suis un développeur Full Stack basé à Jérusalem, Israël, avec un parcours en marketing digital, design web et création de contenu.\n\nJe construis des applications web modernes en utilisant React, Next.js, Node.js, Express, MongoDB et Django. Mon travail se concentre sur des interfaces propres, des layouts responsives, une logique backend structurée et des expériences utilisateur pratiques.\n\nAvant de me concentrer sur le développement, j'ai étudié le marketing digital et la création de contenu, ce qui m'aide à comprendre comment les produits digitaux doivent être présentés, communiquer et soutenir les objectifs business.\n\nJe suis actuellement à la recherche d'opportunités de développeur où je peux contribuer à des projets réels, améliorer mes compétences techniques et grandir au sein d'une équipe professionnelle.",
      shortText: "Développeur Full Stack basé à Jérusalem, avec un parcours en marketing digital et design web. Je construis des applications web responsives en utilisant React, Next.js, Node.js, MongoDB et Django, avec un fort focus sur une UI propre, des fonctionnalités pratiques et de la valeur business."
    },
    // Value Proposition
    valueProp: {
      title: "Ce que j'apporte",
      card1Title: "Développement Full Stack",
      card1Text: "Je construis des applications web complètes des interfaces frontend aux APIs backend, authentification, structure de base de données et déploiement.",
      card2Title: "Vision Produit & UX",
      card2Text: "Mon parcours en marketing et design m'aide à créer des expériences digitales qui sont claires, utiles et alignées avec les besoins utilisateurs.",
      card3Title: "Expérience de Projets Réels",
      card3Text: "J'ai construit et déployé des projets incluant des plateformes e-commerce, dashboards, APIs, systèmes d'authentification et interfaces responsives.",
      card4Title: "Apprentissage Rapide & Prise en Charge",
      card4Text: "Je suis motivé, discipliné et habitué à apprendre rapidement, résoudre des problèmes et améliorer mon travail à travers la pratique réelle."
    },
    // Projects
    projects: {
      title: "Projets Sélectionnés",
      subtitle: "Une sélection d'applications web et produits digitaux construits avec des technologies frontend et backend modernes.",
      techStack: "Stack technique",
      features: "Fonctionnalités",
      liveDemo: "Voir le site",
      github: "Code source",
      screenshot: "Capture",
      privateCode: "Code privé · projet client",
      freeHosting: "Hébergement gratuit : la première visite peut prendre jusqu'à une minute."
    },
    launch: {
      eyebrow: "Démarrage de la démo",
      waking: "Ce projet tourne sur un serveur gratuit qui se met en veille quand personne ne l'utilise. Il redémarre, ce qui prend en général 30 à 60 secondes.",
      ready: "Le serveur est prêt.",
      opening: "Ouverture…",
      openNow: "Ouvrir maintenant",
      back: "Retour au portfolio",
      why: "L'hébergement gratuit garde la démo en ligne sans frais. Une fois réveillée, elle reste rapide pendant 15 minutes."
    },
    // Other Projects
    otherProjects: {
      title: "Autres Projets",
      description: "Projets sur lesquels je travaille actuellement pour améliorer mes compétences et explorer de nouvelles technologies.",
      list: [
        "Interfaces e-commerce avec pages produits et logique admin",
        "APIs backend avec structure de base de données et routes sécurisées",
        "Outils et programmes pour améliorer mon workflow de développement",
        "Projets frontend avec animations, responsive design et expérience utilisateur travaillée"
      ],
      conclusion: "Ces projets en cours montrent ma motivation à continuer d'apprendre et à progresser en construisant des fonctionnalités concrètes."
    },
    // Skills
    skills: {
      title: "Compétences Techniques",
      subtitle: "Technologies et outils que j'utilise pour construire des applications web modernes.",
      frontend: "Frontend",
      backend: "Backend",
      tools: "Outils & Déploiement",
      digital: "Digital & Produit"
    },
    // Experience
    experience: {
      title: "Expérience"
    },
    // Education
    education: {
      title: "Formation"
    },
    // Languages
    languages: {
      title: "Langues"
    },
    // Contact
    contact: {
      title: "Travaillons ensemble",
      text: "Je suis ouvert aux opportunités de développeur, projets startup, collaborations et rôles où je peux contribuer à des produits web modernes.",
      secondaryText: "Si vous cherchez quelqu'un capable de construire des interfaces web propres, connecter la logique frontend et backend, et comprendre le côté business des produits digitaux, n'hésitez pas à me contacter.",
      getInTouch: "Contactez-moi",
      name: "Nom",
      email: "Email",
      message: "Message",
      send: "Envoyer le message",
      emailMe: "Envoyer un email",
      linkedin: "LinkedIn",
      github: "GitHub",
      downloadResume: "Télécharger le CV"
    },
    // Footer
    footer: {
      text: "Shay Acoca",
      subtitle: "Développeur Full Stack basé à Jérusalem, Israël.",
      copyright: `© ${new Date().getFullYear()} Shay Acoca. Tous droits réservés.`
    },
    // Resume
    resume: {
      title: "Shay Acoca — Développeur Full Stack",
      subtitle: "Shay Acoca — Développeur Full Stack",
      about: "Développeur Full Stack basé à Jérusalem, avec un parcours en marketing digital, design web et création de contenu.\nJe construis des applications web modernes en utilisant React, Next.js, Node.js, Express, MongoDB et Django. Mon travail se concentre sur des interfaces propres, des layouts responsives, une logique backend structurée et des expériences utilisateur pratiques.",
      shortSummary: "Développeur Full Stack basé à Jérusalem, avec un parcours en marketing digital et design web. Je construis des applications web responsives en utilisant React, Next.js, Node.js, MongoDB et Django, avec un fort focus sur une UI propre, des fonctionnalités pratiques et de la valeur business.",
      experience: "Expérience",
      skills: "Compétences",
      techStack: "Stack technique",
      projects: "Projets",
      contact: "Contact",
      print: "Imprimer",
      liveDemo: "Démo en ligne",
      github: "GitHub",
      basedIn: "Basé à Jérusalem, Israël · Ouvert aux opportunités Full Stack, Frontend et startup"
    }
  },
}

// Hebrew and Russian reuse the English base for the legacy pages, with their
// own strings where those pages show text (the waiting screen).
export const translations = {
  ...base,
  he: {
    ...base.en,
    launch: {
      eyebrow: "מפעילים את הדמו",
      waking: "הפרויקט רץ על שרת חינמי שנרדם כשאף אחד לא משתמש בו. הוא מתעורר עכשיו, בדרך כלל תוך 30 עד 60 שניות.",
      ready: "השרת מוכן.",
      opening: "פותח…",
      openNow: "לפתוח עכשיו",
      back: "חזרה לתיק העבודות",
      why: "האחסון החינמי שומר על הדמו באוויר בלי עלות. אחרי שהוא מתעורר, הוא נשאר מהיר במשך 15 דקות.",
    },
  },
  ru: {
    ...base.en,
    launch: {
      eyebrow: "Запуск демо",
      waking: "Проект работает на бесплатном сервере, который засыпает без посетителей. Сейчас он просыпается — обычно это 30–60 секунд.",
      ready: "Сервер готов.",
      opening: "Открываем…",
      openNow: "Открыть сейчас",
      back: "Назад в портфолио",
      why: "Бесплатный хостинг держит демо онлайн без затрат. После пробуждения он работает быстро ещё 15 минут.",
    },
  },
}

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split(".")
  let value: any = translations[lang]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}
