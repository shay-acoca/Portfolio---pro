# Shay Acoca — Portfolio

[English](README.md) · **Français** · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

Mon portfolio de développeur : sept projets en ligne, chacun avec une vidéo enregistrée sur le vrai site, une étude de cas, les technologies réelles et ses limites. En anglais, français, hébreu et russe.

## Présentation

Un recruteur passe quelques secondes sur un portfolio, et beaucoup de démos hébergées gratuitement sont en veille quand il clique. Ce site répond aux deux problèmes : chaque carte montre une courte vidéo de la vraie application, et un écran de lancement réveille les serveurs avant d'ouvrir la démo. Le site lui-même est statique, il ne se met donc jamais en veille.

## Fonctionnalités principales

- Une carte par projet : vidéo, lien vers la démo, lien vers le code (ou « Dépôt privé — disponible sur demande »), technologies et page d'étude de cas.
- Des écrans de lancement qui réveillent les serveurs gratuits des démos avant de les ouvrir.
- Une page CV avec des CV d'une page, lisibles par les ATS, en anglais, hébreu et français (PDF).
- Quatre langues, avec une mise en page de droite à gauche pour l'hébreu.
- Une page d'administration des messages de contact, uniquement dans la version serveur.

## Technologies

<p><img src="https://skillicons.dev/icons?i=ts,react,nextjs,tailwind,nodejs,mongodb,jest,githubactions" alt="TypeScript, React, Next.js, Tailwind CSS, Node.js, MongoDB, Jest, GitHub Actions" height="40"></p>

| Partie | Technologies |
| --- | --- |
| Site | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion |
| Version serveur | Route handlers Next.js, MongoDB (Mongoose) pour les messages de contact |
| Tests et outils | Playwright, Jest, Lighthouse CI, GitHub Actions |
| Hébergement | Site statique Render (site public), service web Render (version serveur) |

## Fonctionnement

1. **Contenu.** `content/projects.ts` contient tous les projets : textes en quatre langues, technologies, liens et médias. L'ordre du tableau est l'ordre des cartes. `content/ui.ts` et `content/site.ts` contiennent les textes de l'interface.
2. **Pages.** Next.js génère la page d'accueil, une étude de cas par projet et la page CV. `npm run build:static` les exporte en fichiers HTML.
3. **Vidéos.** `scripts/record-demos.mjs` ouvre chaque site en ligne avec Playwright, suit un court scénario et l'enregistre. Le workflow « Demo videos » le lance à la demande et enregistre les résultats dans le dépôt.
4. **Administration (version serveur).** `POST /api/auth` compare le mot de passe en temps constant et limite les essais. Les routes de contact vérifient le même mot de passe avant de renvoyer les messages stockés dans MongoDB.

## Architecture

```
app/              pages (accueil, projects/[slug], launch/[app], resume), robots, sitemap
app/api, app/admin   version serveur uniquement : routes d'auth et de contact, page admin
components/site/  en-tête, cartes de projets, lecteur vidéo, navigation
content/          projets, textes de l'interface, réglages du site
lib/              traductions, sécurité (comparaison en temps constant, limitation des requêtes)
scripts/          export statique, enregistrement des démos
public/           vidéos, affiches, captures, CV
```

`scripts/build-static.mjs` met `app/api` et `app/admin` de côté pendant l'export statique, puis les remet en place.

## Lancer le projet

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI et ADMIN_PASSWORD, utiles seulement pour la page admin
npm run dev                    # http://localhost:3000
npm run build:static           # site statique dans out/
```

## Tests

```bash
npx tsc --noEmit
npm test                                  # 2 tests unitaires Jest
npm run build && npx playwright test      # 20 tests Playwright : chaque page en 4 langues, de 320 à 2560 px, liens, CV
```

La CI lance la vérification des types, le build, la suite Playwright, Lighthouse et l'export statique à chaque push. Les tests Jest se lancent en local.

## État du projet

**En ligne et maintenu.** Je décide du contenu, de la structure et du design, et je vérifie tout ce qui est mis en ligne. Des assistants de code IA m'aident à écrire le code, les tests et les scripts d'enregistrement.

Limites connues : les démos tournent sur des serveurs gratuits qui peuvent mettre jusqu'à une minute à se réveiller. La version russe du site n'a pas de CV russe.

## Démo en ligne

**https://shay-acoca.onrender.com** (site statique, toujours disponible)

Dépôt privé · © 2026 Shay Acoca, tous droits réservés.
