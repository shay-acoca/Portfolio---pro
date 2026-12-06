export interface Project {
  id: number
  title: string
  type: {
    en: string
    fr: string
  }
  description: {
    en: string
    fr: string
  }
  problemSolved: {
    en: string
    fr: string
  }
  role: {
    en: string
    fr: string
  }
  techStack: string[]
  keyFeatures: {
    en: string[]
    fr: string[]
  }
  demonstrates: {
    en: string
    fr: string
  }
  // Empty when the project has no working public deployment: the card then shows GitHub only.
  liveUrl: string
  githubUrl: string
  images: string[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: "FitWell",
    type: {
      en: "Full Stack Fitness & Wellness Platform",
      fr: "Plateforme Full Stack Fitness & Bien-être"
    },
    description: {
      en: "A Django platform that brings workouts, nutrition and motivation into one account: guided onboarding, a rule-based planner, workout logging, progress charts, gamification and a demo shop, in English and French.",
      fr: "Une plateforme Django qui réunit entraînement, nutrition et motivation dans un seul compte : onboarding guidé, planificateur à base de règles, suivi des séances, graphiques de progression, gamification et boutique de démonstration, en anglais et en français."
    },
    problemSolved: {
      en: "Workouts, nutrition and motivation usually live in separate apps. FitWell turns a short onboarding (goal, activity level, body data) into a first plan, then tracks sessions and progress in one place.",
      fr: "Entraînement, nutrition et motivation sont souvent répartis entre plusieurs applications. FitWell transforme un court onboarding (objectif, niveau d'activité, données corporelles) en un premier plan, puis suit les séances et la progression au même endroit."
    },
    role: {
      en: "Full stack development: Django models and server-rendered pages, REST API with JWT, business logic for the planner and gamification, tests and deployment on Render.",
      fr: "Développement full stack : modèles Django et pages rendues côté serveur, API REST avec JWT, logique métier du planificateur et de la gamification, tests et déploiement sur Render."
    },
    techStack: ["Django", "Django REST Framework", "PostgreSQL", "SimpleJWT", "Swagger (drf-yasg)", "Tailwind CSS", "GitHub Actions"],
    keyFeatures: {
      en: [
        "4-step onboarding that generates a first plan",
        "Planner using BMR, TDEE and macros (Mifflin-St Jeor)",
        "Workout logging with sets, volume and XP",
        "Six progress charts and a daily log",
        "XP levels, 20 badges, streaks and leaderboard",
        "Recipes, programs, blog, demo shop and favorites",
        "English and French interface",
        "58 automated tests run on every push"
      ],
      fr: [
        "Onboarding en 4 étapes qui génère un premier plan",
        "Planificateur basé sur BMR, TDEE et macros (Mifflin-St Jeor)",
        "Suivi des séances avec séries, volume et XP",
        "Six graphiques de progression et un journal quotidien",
        "Niveaux d'XP, 20 badges, séries de jours et classement",
        "Recettes, programmes, blog, boutique de démonstration et favoris",
        "Interface en anglais et en français",
        "58 tests automatisés lancés à chaque push"
      ]
    },
    demonstrates: {
      en: "This project shows that I can model a real domain in Django, expose it through a documented REST API with JWT, keep business rules in a service layer and back them with automated tests.",
      fr: "Ce projet montre que je sais modéliser un vrai domaine avec Django, l'exposer via une API REST documentée avec JWT, isoler les règles métier dans une couche de services et les couvrir par des tests automatisés."
    },
    liveUrl: "https://app-fitwell.onrender.com",
    githubUrl: "https://github.com/shay-acoca/App-Fitwell",
    images: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
    ]
  },
  {
    id: 2,
    title: "OpticGlass",
    type: {
      en: "Luxury E-commerce Web Application",
      fr: "Application Web E-commerce de Luxe"
    },
    description: {
      en: "A modern e-commerce platform for premium eyewear, built with a strong focus on visual design, product presentation and user experience.",
      fr: "Une plateforme e-commerce moderne pour lunettes premium, construite avec un fort focus sur le design visuel, la présentation produit et l'expérience utilisateur."
    },
    problemSolved: {
      en: "OpticGlass presents premium products through a clean, responsive interface with product catalog, detail pages and authentication structure.",
      fr: "OpticGlass présente des produits premium à travers une interface propre et responsive avec catalogue produit, pages de détails et structure d'authentification."
    },
    role: {
      en: "Frontend development, backend setup, product UI implementation and e-commerce structure.",
      fr: "Développement frontend, configuration backend, implémentation UI produit et structure e-commerce."
    },
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    keyFeatures: {
      en: [
        "Product catalog",
        "Product detail pages",
        "Authentication structure",
        "Admin-oriented logic",
        "Responsive premium UI",
        "Deployment-ready architecture"
      ],
      fr: [
        "Catalogue produit",
        "Pages de détails produit",
        "Structure d'authentification",
        "Logique orientée admin",
        "UI premium responsive",
        "Architecture prête au déploiement"
      ]
    },
    demonstrates: {
      en: "This project showcases my skills in React, MongoDB, e-commerce structure and responsive design with a premium visual identity.",
      fr: "Ce projet présente mes compétences en React, MongoDB, structure e-commerce et design responsive avec une identité visuelle premium."
    },
    liveUrl: "https://opticglass-web.onrender.com",
    githubUrl: "https://github.com/shay-acoca/OpticGlass",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
      "https://images.unsplash.com/photo-1576502200916-3808e07386a5?w=800&q=80",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80"
    ]
  },
  {
    id: 3,
    title: "Flavors of Israel",
    type: {
      en: "Full Stack Restaurant & Dish Guide",
      fr: "Guide Full Stack de Restaurants & Plats"
    },
    description: {
      en: "A guide to Israeli restaurants and their signature dishes, with filters by city, cuisine, kashrut and budget, a live demo that needs no sign-up, and a workspace where restaurant owners manage their places and dishes. English, French and Hebrew.",
      fr: "Un guide des restaurants israéliens et de leurs plats signatures, avec des filtres par ville, cuisine, cacherout et budget, une démo en direct sans inscription et un espace où les restaurateurs gèrent leurs établissements et leurs plats. Anglais, français et hébreu."
    },
    problemSolved: {
      en: "Choosing where to eat in Israel means juggling maps, reviews and social media, with little help for kashrut or for a specific dish. The app gathers 40 restaurants and 60 signature dishes and filters them in one place.",
      fr: "Choisir où manger en Israël oblige à jongler entre cartes, avis et réseaux sociaux, avec peu d'aide pour la cacherout ou pour un plat précis. L'application réunit 40 restaurants et 60 plats signatures et les filtre au même endroit."
    },
    role: {
      en: "Full stack development: React interface, Express REST API, MongoDB data model, authentication and roles, internationalisation with right-to-left Hebrew, tests and deployment.",
      fr: "Développement full stack : interface React, API REST Express, modèle de données MongoDB, authentification et rôles, internationalisation avec l'hébreu de droite à gauche, tests et déploiement."
    },
    techStack: ["React 19", "Vite", "Tailwind CSS", "Zustand", "Node.js", "Express", "MongoDB", "JWT", "Playwright", "Jest"],
    keyFeatures: {
      en: [
        "Filters by city, cuisine, kashrut and budget, kept in the URL",
        "Restaurant and dish pages with an OpenStreetMap map",
        "Live demo without sign-up, demo data reset every 24 hours",
        "Owner workspace to add, edit and delete restaurants and dishes",
        "Moderation: new restaurants stay private until approved",
        "Works offline with a bundled copy of the catalog",
        "English, French and Hebrew (right-to-left)",
        "API tests against MongoDB and end-to-end tests on six screen sizes"
      ],
      fr: [
        "Filtres par ville, cuisine, cacherout et budget, conservés dans l'URL",
        "Pages restaurant et plat avec carte OpenStreetMap",
        "Démo en direct sans inscription, données réinitialisées toutes les 24 heures",
        "Espace restaurateur pour ajouter, modifier et supprimer restaurants et plats",
        "Modération : les nouveaux restaurants restent privés jusqu'à validation",
        "Fonctionne hors ligne grâce à une copie intégrée du catalogue",
        "Anglais, français et hébreu (de droite à gauche)",
        "Tests de l'API avec MongoDB et tests de bout en bout sur six tailles d'écran"
      ]
    },
    demonstrates: {
      en: "This project shows that I can ship a multilingual full stack product with secure ownership rules, a demo recruiters can try in one click, and automated tests in continuous integration.",
      fr: "Ce projet montre que je sais livrer un produit full stack multilingue avec des règles de propriété sécurisées, une démo testable en un clic et des tests automatisés en intégration continue."
    },
    liveUrl: "https://flavors-of-israel.onrender.com",
    githubUrl: "https://github.com/shay-acoca/restaurant_app",
    images: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
    ]
  },
  {
    id: 4,
    title: "FuturistCards",
    type: {
      en: "Full Stack 3D Digital Business Cards",
      fr: "Cartes de Visite Digitales 3D Full Stack"
    },
    description: {
      en: "Design a digital business card in a live 3D studio, share it with a link or a QR code, and let people save your contact in one tap. Visitors can try everything without an account: each one gets a private sandbox deleted after 24 hours.",
      fr: "Créez une carte de visite digitale dans un studio 3D en direct, partagez-la par lien ou QR code, et laissez vos contacts l'enregistrer en un geste. Les visiteurs peuvent tout essayer sans compte : chacun obtient un espace privé supprimé au bout de 24 heures."
    },
    problemSolved: {
      en: "Paper cards get lost and most digital cards are a plain web page. FuturistCards gives a card that looks good when you hand it over, and contacts that land in the phone without typing (vCard, QR code).",
      fr: "Les cartes papier se perdent et la plupart des cartes digitales ne sont qu'une page web. FuturistCards offre une carte agréable à montrer, et un contact qui arrive dans le téléphone sans rien saisir (vCard, QR code)."
    },
    role: {
      en: "Product design and full stack development: secure REST API, authentication, temporary demo sandboxes, 3D card studio, sharing features, automated tests and deployment. Version 2 is a full audit and rebuild of my HackerU project.",
      fr: "Conception produit et développement full stack : API REST sécurisée, authentification, espaces de démo temporaires, studio 3D, fonctions de partage, tests automatisés et déploiement. La version 2 est un audit complet et une reconstruction de mon projet HackerU."
    },
    techStack: ["React 19", "Framer Motion", "Tailwind CSS", "Zustand", "Node.js", "Express", "MongoDB", "JWT", "Joi", "Playwright", "Jest"],
    keyFeatures: {
      en: [
        "Live 3D studio: six card materials, accent, typeface and layout",
        "Card that tilts towards the pointer and flips to its QR code",
        "Public link per card, QR code, vCard and PNG export",
        "Private demo sandbox per visitor, deleted by a MongoDB TTL index",
        "Owner-only access, input validation, rate limits and CORS allow-list",
        "Keeps working offline: drafts saved on the device",
        "English, French and Hebrew (right-to-left)",
        "47 API tests against MongoDB and Playwright tests on six screen sizes"
      ],
      fr: [
        "Studio 3D en direct : six matières, couleur, police et mise en page",
        "Carte qui s'incline vers le pointeur et se retourne sur son QR code",
        "Lien public par carte, QR code, vCard et export PNG",
        "Espace de démo privé par visiteur, supprimé par un index TTL MongoDB",
        "Accès réservé au propriétaire, validation des données, limites de débit et CORS restreint",
        "Fonctionne hors ligne : brouillons enregistrés sur l'appareil",
        "Anglais, français et hébreu (de droite à gauche)",
        "47 tests de l'API avec MongoDB et tests Playwright sur six tailles d'écran"
      ]
    },
    demonstrates: {
      en: "This project shows that I can audit an existing codebase, fix critical security flaws, design a polished interactive interface and back it with automated tests and continuous integration.",
      fr: "Ce projet montre que je sais auditer un code existant, corriger des failles de sécurité critiques, concevoir une interface interactive soignée et la couvrir par des tests automatisés et de l'intégration continue."
    },
    liveUrl: "https://futuristcards-web.onrender.com",
    githubUrl: "https://github.com/shay-acoca/FuturistCards",
    images: [
      "/projects/futuristcards-studio.jpg",
      "/projects/futuristcards-public-card.jpg",
      "/projects/futuristcards-landing.jpg"
    ]
  },
  {
    id: 5,
    title: "Body Institut",
    type: {
      en: "Premium Client Form + CRM",
      fr: "Formulaire Client Premium + CRM"
    },
    description: {
      en: "Apple-grade client form with intelligent simulator, automated lead pipeline, and built-in admin CRM for beauty institute.",
      fr: "Formulaire client de niveau Apple avec simulateur intelligent, pipeline de leads automatisé et CRM admin intégré pour institut de beauté."
    },
    problemSolved: {
      en: "Body Institut provides a complete client form solution with smart simulator, lead management, and admin dashboard for beauty institute operations.",
      fr: "Body Institut fournit une solution de formulaire client complète avec simulateur intelligent, gestion des leads et dashboard admin pour les opérations d'institut de beauté."
    },
    role: {
      en: "Full stack development with Next.js 14, TypeScript, SQLite database, authentication, and email automation.",
      fr: "Développement full stack avec Next.js 14, TypeScript, base de données SQLite, authentification et automatisation email."
    },
    techStack: ["Next.js 14", "TypeScript", "React 18", "Tailwind CSS", "Framer Motion", "SQLite", "Nodemailer", "Zod"],
    keyFeatures: {
      en: [
        "Apple-grade form design",
        "Smart simulator",
        "6-step recommendation",
        "Lead pipeline automation",
        "Admin CRM dashboard",
        "Security & rate limiting"
      ],
      fr: [
        "Design formulaire niveau Apple",
        "Simulateur intelligent",
        "Recommandation 6 étapes",
        "Automatisation pipeline leads",
        "Dashboard CRM admin",
        "Sécurité et rate limiting"
      ]
    },
    demonstrates: {
      en: "This project demonstrates my ability to build premium client forms with advanced features like simulators, automated pipelines, and admin dashboards using modern Next.js.",
      fr: "Ce projet démontre ma capacité à construire des formulaires clients premium avec fonctionnalités avancées comme simulateurs, pipelines automatisés et dashboards admin en utilisant Next.js moderne."
    },
    liveUrl: "",
    githubUrl: "https://github.com/Sy2force/BodyInstitut",
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
    ]
  }
]
