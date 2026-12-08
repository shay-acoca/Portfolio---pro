# Shay Acoca — Portfolio

**English** · [Français](README.fr.md) · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

My developer portfolio. It shows seven deployed projects, each with a recorded demo, a case study, the stack and honest limits. It is available in English, French, Hebrew and Russian.

**Live:** https://shay-acoca.onrender.com (always on). The server build with the admin page also runs at https://portfolio-pro-1-27wk.onrender.com.

## What it does

- One card per project, with a short demo video recorded from the live site, a live link, the source link (or "available upon request" for private repositories) and a case study page.
- Launch screens that wake the free servers of the demos before opening them.
- A resume page with CVs in English and French.
- An admin page for contact messages (server build only, protected by a password and rate limits).

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, MongoDB (contact messages), Playwright, Jest, Lighthouse CI, GitHub Actions, Render.

## How it works

- `content/projects.ts` holds every project: texts in four languages, stack, links and media. The card order is the array order.
- `content/ui.ts` and `content/site.ts` hold the interface texts.
- `scripts/record-demos.mjs` records the demo videos from the live sites with Playwright. The `Demo videos` workflow runs it on demand.
- Two builds:
  - `npm run build` is the full server, with the admin page and API routes.
  - `npm run build:static` is the public site as static files, for a host that never sleeps.

## Run it locally

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI and ADMIN_PASSWORD, only needed for the admin page
npm run dev                    # http://localhost:3000
```

## Tests

```bash
npx tsc --noEmit
npm test                       # Jest
npm run build && npx playwright test     # every page in 4 languages, widths 320–2560 px, links, CV files
npm run build:static           # static export check
```

CI also runs Lighthouse. The latest scores are in `docs/lighthouse.json`.

## Known limitations

- The demos run on free servers, which can take up to a minute to wake up.
- The Russian translation covers the interface and the project texts, but the CVs are in English and French only.

## How I worked

I decide the content, the structure and the design, and I check everything that goes live. AI coding assistants (Claude) help write the code, the tests and the recording scripts.

© 2026 Shay Acoca, all rights reserved.
