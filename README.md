# Shay Acoca — Portfolio

**English** · [Français](README.fr.md) · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

My developer portfolio: seven deployed projects, each with a demo video recorded from the live site, a case study, the real stack and its limits. In English, French, Hebrew and Russian.

## Overview

Recruiters spend a few seconds on a portfolio, and many demos on free hosting are asleep when they click. This site answers both problems: every card shows a short video of the real app, and a launch screen wakes the sleeping servers before opening a demo. The site itself is static, so it never sleeps.

## Main features

- One card per project: demo video, live link, source link (or "Private repository — available upon request"), stack and a case study page.
- Launch screens that wake the free servers of the demos before opening them.
- A resume page with one-page, ATS-friendly CVs in English, Hebrew and French (PDF).
- Four languages, with right-to-left layout for Hebrew.
- An admin page for contact messages, in the server build only.

## Tech stack

<p><img src="https://skillicons.dev/icons?i=ts,react,nextjs,tailwind,nodejs,mongodb,jest,githubactions" alt="TypeScript, React, Next.js, Tailwind CSS, Node.js, MongoDB, Jest, GitHub Actions" height="40"></p>

| Layer | What is used |
| --- | --- |
| Site | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion |
| Server build | Next.js route handlers, MongoDB (Mongoose) for contact messages |
| Tests and tooling | Playwright, Jest, Lighthouse CI, GitHub Actions |
| Hosting | Render static site (public site), Render web service (server build) |

## How it works

1. **Content.** `content/projects.ts` holds every project: texts in four languages, stack, links and media. The order of the array is the order of the cards. `content/ui.ts` and `content/site.ts` hold the interface texts.
2. **Pages.** Next.js renders the home page, one case study per project and the resume page. `npm run build:static` exports them as plain HTML files.
3. **Videos.** `scripts/record-demos.mjs` opens each live site with Playwright, follows a short scenario and records it. The "Demo videos" workflow runs it on demand and commits the results.
4. **Admin (server build).** `POST /api/auth` compares the password in constant time and is rate limited. The contact routes check the same password before returning messages from MongoDB.

## Architecture

```
app/              pages (home, projects/[slug], launch/[app], resume), robots, sitemap
app/api, app/admin   server build only: auth and contact routes, admin page
components/site/  hero, showcase cards, demo video player, navigation
content/          projects, interface texts, site settings
lib/              translations, security helpers (constant-time compare, rate limit)
scripts/          static build, demo recording
public/           videos, posters, screenshots, CV files
```

`scripts/build-static.mjs` moves `app/api` and `app/admin` aside during the static build and puts them back afterwards.

## Getting started

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI and ADMIN_PASSWORD, only needed for the admin page
npm run dev                    # http://localhost:3000
npm run build:static           # static site in out/
```

## Testing

```bash
npx tsc --noEmit
npm test                                  # 2 Jest unit tests
npm run build && npx playwright test      # 20 Playwright tests: every page in 4 languages, 320–2560 px, links, CV files
```

CI runs the type check, the build, the Playwright suite, Lighthouse and the static export on every push. The Jest tests run locally.

## Project status

**Live and maintained.** I decide the content, the structure and the design, and I check everything that goes live. AI coding assistants help write the code, the tests and the recording scripts.

Known limits: the demos run on free servers that can take up to a minute to wake up. The Russian version of the site has no Russian CV.

## Live demo

**https://shay-acoca.onrender.com** (static site, always on)

Private repository · © 2026 Shay Acoca, all rights reserved.
