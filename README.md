# Shay Acoca — Portfolio 2026

**Live site:** https://portfolio-pro-1-27wk.onrender.com — free hosting, so the first visit after a quiet period can take up to a minute.

A personal portfolio built with Next.js 14, TypeScript, Tailwind CSS and Framer Motion:
- a floating glass navigation;
- a cinematic hero;
- a bento grid of skills;
- a full-size scene for each project, with real screenshots in device frames;
- a case study for each project;
- a timeline;
- the CV, with preview and download;
- a contact section.

It is available in **English, French, Hebrew (RTL) and Russian**.

## Projects

| Project | Live demo | Code | Case study |
|---|---|---|---|
| FuturistCards | https://futuristcards-web.onrender.com | [FuturistCards](https://github.com/shay-acoca/FuturistCards) | `/projects/futuristcards` |
| Flavors of Israel | https://flavors-of-israel.onrender.com | [restaurant_app](https://github.com/shay-acoca/restaurant_app) | `/projects/flavors-of-israel` |
| FitWell | https://app-fitwell.onrender.com | [App-Fitwell](https://github.com/shay-acoca/App-Fitwell) | `/projects/fitwell` |
| OpticGlass | https://opticglass-web.onrender.com | [OpticGlass](https://github.com/shay-acoca/OpticGlass) | `/projects/opticglass` |
| Body Institut | https://bodyinstitut.onrender.com | private (demonstration for an institute) | `/projects/body-institut` |

## Editing the content

All the content lives in three files, so no component needs rewriting:
- `content/site.ts`: profile, links, CV files, timeline, skills;
- `content/projects.ts`: the projects and their case studies;
- `content/ui.ts`: interface strings.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for how to add a project.

## Docs

[Design system](docs/DESIGN_SYSTEM.md) · [Architecture](docs/ARCHITECTURE.md) · [Performance](docs/PERFORMANCE.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Progress](MASTER_PROGRESS.md) · Screenshots in `docs/screenshots/`

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npx playwright test  # after a build
```

---

# Structure du Projet Portfolio

## Racine du Projet

### Fichiers de Configuration

- package.json - Dependances et scripts du projet
- package-lock.json - Lockfile des dependances
- tsconfig.json - Configuration TypeScript
- tsconfig.tsbuildinfo - Fichier de build TypeScript
- next.config.js - Configuration Next.js
- tailwind.config.ts - Configuration Tailwind CSS
- postcss.config.js - Configuration PostCSS
- .eslintrc.json - Configuration ESLint
- jest.config.js - Configuration Jest pour les tests
- jest.setup.js - Setup initial pour les tests
- .gitignore - Fichiers ignores par Git
- .env.local - Variables d environnement locales
- .env.example - Exemple de variables d environnement
- .env.local.example - Exemple de variables locales
- next-env.d.ts - Types TypeScript pour Next.js

### Fichiers de Documentation

- README.md - Documentation principale du projet
- PROJECT_STRUCTURE.md - Ce fichier, structure du projet
- RENDER_DEPLOYMENT_GUIDE.md - Guide de deploiement sur Render
- RENDER_SETUP_INSTRUCTIONS.md - Instructions de setup Render
- LINKEDIN_TEXTS.md - Textes pour LinkedIn
- PORTFOLIO_COMPLETE_CONTENT.md - Contenu complet du portfolio

### Fichiers de Deploiement

- render.yaml - Configuration de deploiement Render
- vercel.json - Configuration de deploiement Vercel

## Dossier app

### Fichiers Principaux

- layout.tsx - Layout principal de l application
- page.tsx - Page d accueil du portfolio
- globals.css - Styles globaux CSS

### Dossier admin

- page.tsx - Page d administration pour gerer le contenu

### Dossier api

#### Dossier auth
- route.ts - Endpoint d authentification

#### Dossier comments
- route.ts - Endpoint principal pour les commentaires
- [id]/route.ts - Endpoint pour les commentaires par ID

#### Dossier contact
- route.ts - Endpoint principal pour les messages de contact
- [id]/route.ts - Endpoint pour les messages de contact par ID

### Dossier resume

- page.tsx - Page de telechargement des CV avec traduction
- __tests__/page.test.tsx - Tests unitaires pour la page resume

## Dossier components

### Composants de l Interface

- about.tsx - Section a propos
- contact.tsx - Formulaire de contact
- experience.tsx - Section experience professionnelle
- footer.tsx - Pied de page
- hero.tsx - Section principale avec titre et description
- navbar.tsx - Barre de navigation
- other-projects.tsx - Section autres projets
- project-card.tsx - Carte de projet individuelle
- project-comments.tsx - Systeme de commentaires sur projets
- projects.tsx - Section projets
- section-title.tsx - Titre de section reutilisable
- skills.tsx - Section competences techniques
- why-hire-me.tsx - Section pourquoi me recruter

## Dossier lib

### Fichiers de Logique

- cv-content.ts - Contenu des CV anglais et francais
- cv-template.tsx - Template pour generer les CV en PDF
- language-context.tsx - Contexte React pour la gestion des langues
- mongodb.ts - Configuration de la connexion MongoDB
- translations.ts - Traductions pour tout le site
- utils.ts - Fonctions utilitaires

### Dossier models

- Comment.ts - Schema de donnees pour les commentaires
- ContactMessage.ts - Schema de donnees pour les messages de contact

## Dossier data

### Donnees du Portfolio

- experience.ts - Donnees de l experience professionnelle
- projects.ts - Donnees des projets
- skills.ts - Donnees des competences techniques

## Dossier public

### Fichiers Statiques

- Shay_Acoca_CV_EN.pdf - CV en anglais
- Shay_Acoca_CV_FR.pdf - CV en francais
- projects/ - Dossier pour les images de projets (vide actuellement)

## Dossier scripts

- Contient les scripts d automatisation (vide actuellement)

## Dossiers Generes

- .next/ - Fichiers de build Next.js
- .swc/ - Fichiers de compilation SWC
- .vercel/ - Fichiers de configuration Vercel
- node_modules/ - Dependances npm

## Architecture

### Frameworks et Technologies

- Next.js 14 - Framework React
- React 18 - Library UI
- TypeScript - Typage statique
- Tailwind CSS - Framework CSS
- Framer Motion - Animations
- MongoDB - Base de donnees
- Mongoose - ODM pour MongoDB

### Fonctionnalites Principales

- Site bilingue anglais et francais
- Systeme de traduction dynamique
- Generation de CV en PDF
- Formulaire de contact
- Systeme de commentaires sur projets
- Panel d administration
- Responsive design mobile et desktop
- Tests unitaires avec Jest

### Deploiement

- Vercel - Deploiement principal
- Render - Deploiement alternatif
- Support de variables d environnement
- Configuration automatique
