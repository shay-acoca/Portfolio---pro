# Architecture

```
app/
  layout.tsx          fonts, SEO metadata, JSON-LD (Person + CreativeWork), language provider
  page.tsx            home: Nav, Hero, About, Skills, Showcase, Journey, CV, Contact, Footer
  projects/[slug]/    statically generated case studies (one per project)
  launch/[app]/       waiting screen that wakes a sleeping free server, then redirects
  resume/             printable CV page (English and French)
  sitemap.ts, robots.ts, icon.svg
  api/                contact, comments and auth routes (MongoDB) from the previous version
components/site/      nav, hero, sections, showcase, frames, use-t (translation hook)
content/
  site.ts             profile, links, CV files, timeline, skills — the facts about me
  projects.ts         the five projects: links, theme, screenshots, case-study text
  ui.ts               interface strings in en / fr / he / ru
lib/                  language context (persists the choice, sets lang/dir), legacy translations, MongoDB
public/projects/      real screenshots, captured from the live sites by scripts/capture-live.mjs
```

## Adding or editing a project

1. Capture its screens: add entries to `scripts/capture-live.mjs`, then run the *Live screenshots* workflow.
2. Add an object to `content/projects.ts`, in all four languages. The home showcase, the case study page, the sitemap and the JSON-LD all pick it up automatically.
3. If the project runs on a free server that sleeps, add it to `lib/launch-targets.ts` and set `launch` on the project.

## Data flow

The site has no client fetches: everything is static content, rendered by Next.js. The language choice lives in `localStorage` and in the `<html lang dir>` attributes.
