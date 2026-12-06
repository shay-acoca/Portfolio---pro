# PORTFOLIO_REPORT

State of the portfolio on 2026-12-06, branch `feat/live-demos` (includes the scroll fix of PR #9).

## What a visitor sees

1. Hero, about, skills, then **five project scenes**: FuturistCards, Flavors of Israel, FitWell, OpticGlass, Aureus.
2. Each scene shows a browser window and a phone playing **real recordings of the deployed app** (see `VIDEO_ASSETS.md`), the main features, the stack, and buttons for the live demo, the source code and the case study.
3. Journey, CV (preview image, open and download, EN and FR), contact.
4. Four languages: English, French, Hebrew (right-to-left), Russian.

Body Institut is no longer in the portfolio. It stays online on its own at https://bodyinstitut.onrender.com. Aureus — Market Intelligence takes its place.

## Single source of links

`content/projects.ts` holds every project URL, repository, video and screenshot. Components never hard-code a project link. Human-readable copy, with the deployed commits: `LINKS_REGISTRY.md`.

## Measured results (CI, GitHub Actions)

| Check | Result |
|---|---|
| Playwright | 19 / 19: 7 pages × 4 languages without errors or broken images; no overflow at 320, 375, 390, 430, 768, 1024, 1440, 1920, 2560 px; links, CV and sitemap; keyboard and mobile menu; content visible while scrolling (mobile and desktop); demo videos (lazy loading, playback, pause, reduced motion) |
| Lighthouse desktop, home | Performance 99, Accessibility 100, Best practices 100, SEO 100 |
| Lighthouse desktop, case study | 100 / 100 / 100 / 100 |
| Lighthouse mobile | Not measured yet |

## Changes in this round

- **Blank area while scrolling.** The CV embedded its PDF with `<object>`, which shows a white block on iOS and many Android browsers. It is now an image of page 1 that links to the PDF.
- **Live demo videos** in every scene:
  - load only near the viewport;
  - play while visible and pause when off-screen;
  - accessible pause button;
  - no autoplay with reduced motion or on a data-saver connection.
- **Pause button.** On desktop the phone mock-up covered the browser's bottom-right corner, so the button now sits bottom-left. A test caught this.
- **CV PDFs.** They had no clickable links. Now: e-mail, portfolio, GitHub, LinkedIn. The old PDFs are kept in `docs/cv-archive`.

## Open points

- The CV phone number `+972 50 123 4567` is a placeholder, and the English CV shows the age in French. Waiting for the owner's decision.
- Vercel team paused (402), so the portfolio stays on Render.
- Cardify / CardPro not in the portfolio until the owner chooses which repository is the real project.
