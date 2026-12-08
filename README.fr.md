# Shay Acoca — Portfolio

[English](README.md) · **Français** · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

Mon portfolio de développeur. Il présente sept projets déployés, chacun avec une démo enregistrée, une étude de cas, les technologies et des limites honnêtes. Il est disponible en anglais, français, hébreu et russe.

**En ligne :** https://shay-acoca.onrender.com (toujours disponible). La version serveur, avec la page d'administration, tourne aussi sur https://portfolio-pro-1-27wk.onrender.com.

## Ce qu'il fait

- Une carte par projet, avec une courte vidéo enregistrée sur le site en ligne, un lien vers la démo, le lien vers le code (ou « disponible sur demande » pour les dépôts privés) et une page d'étude de cas.
- Des écrans de lancement qui réveillent les serveurs gratuits des démos avant de les ouvrir.
- Une page CV avec des CV en anglais et en français.
- Une page d'administration pour les messages de contact (uniquement dans la version serveur, protégée par un mot de passe et une limite de tentatives).

## Technologies

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, MongoDB (messages de contact), Playwright, Jest, Lighthouse CI, GitHub Actions, Render.

## Fonctionnement

- `content/projects.ts` contient tous les projets : textes en quatre langues, technologies, liens et médias. L'ordre des cartes suit l'ordre du tableau.
- `content/ui.ts` et `content/site.ts` contiennent les textes de l'interface.
- `scripts/record-demos.mjs` enregistre les vidéos de démo sur les sites en ligne avec Playwright. Le workflow `Demo videos` le lance à la demande.
- Deux versions :
  - `npm run build` est le serveur complet, avec la page d'administration et les routes API.
  - `npm run build:static` est le site public en fichiers statiques, pour un hébergement qui ne se met jamais en veille.

## Lancer en local

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI et ADMIN_PASSWORD, seulement pour la page d'administration
npm run dev                    # http://localhost:3000
```

## Tests

```bash
npx tsc --noEmit
npm test                       # Jest
npm run build && npx playwright test     # chaque page en 4 langues, largeurs de 320 à 2560 px, liens, fichiers CV
npm run build:static           # vérification de l'export statique
```

La CI lance aussi Lighthouse. Les derniers scores sont dans `docs/lighthouse.json`.

## Limites connues

- Les démos tournent sur des serveurs gratuits, qui peuvent prendre jusqu'à une minute pour se réveiller.
- La traduction russe couvre l'interface et les textes des projets, mais les CV existent seulement en anglais et en français.

## Ma façon de travailler

Je décide du contenu, de la structure et du design, et je vérifie tout ce qui est mis en ligne. Des assistants de code IA (Claude) aident à écrire le code, les tests et les scripts d'enregistrement.

© 2026 Shay Acoca, tous droits réservés.
