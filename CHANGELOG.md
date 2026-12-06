# Changelog

## 2026-12-06 — Portfolio 2026

- Full visual redesign:
  - obsidian, titanium and porcelain palette;
  - glass navigation that highlights the active section;
  - cinematic hero;
  - bento skills grid;
  - one full-size scene per project, with real screenshots in browser and phone frames;
  - timeline, CV section and contact section.
- A case study for each of the five projects (`/projects/[slug]`).
- Four languages: English, French, Hebrew (RTL) and Russian. The choice persists and sets `lang`/`dir`.
- Content centralised in `content/` (profile, projects, interface strings). The old `data/projects.ts` and section components are removed.
- The public comments widget is removed from the home page; its API route remains.
- SEO: metadata, Open Graph, JSON-LD (Person and CreativeWork), sitemap, robots and icon.
- Tests: Playwright across 9 widths and 4 languages, links, CV and keyboard access. Lighthouse CI and a CI workflow.
- Phone captures of each project added to `scripts/capture-live.mjs`.
