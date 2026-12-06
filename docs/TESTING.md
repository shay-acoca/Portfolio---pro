# Testing

| Suite | Tool | What it checks |
|---|---|---|
| `e2e/portfolio.spec.ts` | Playwright (Chromium, production build) | Every page in all 4 languages: `lang`/`dir`, no JavaScript error, no broken image. No horizontal overflow at 320, 375, 390, 430, 768, 1024, 1440, 1920 and 2560 px, in English and Hebrew. CV PDFs, `mailto:` link, internal links, sitemap and robots. Keyboard access: skip link, menu dialog, Escape. Screenshots on desktop, tablet and mobile |
| `app/resume/__tests__` | Jest + Testing Library | Resume page |
| Lighthouse CI | `@lhci/cli` | Performance, accessibility, best practices and SEO on the home page and one case study |
| `npx tsc --noEmit` | TypeScript | Types |

CI: `.github/workflows/ci.yml` runs on every push and pull request. Screenshots are committed to `docs/screenshots/`.
