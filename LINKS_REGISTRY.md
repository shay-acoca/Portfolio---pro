# LINKS_REGISTRY

The portfolio reads every project link from one file: [`content/projects.ts`](content/projects.ts) (`liveUrl`, `githubUrl`, `launch`, `video`, `shots`, `stack`). Components never hard-code a project URL. This page is the human-readable copy, checked on **2026-12-06**.

"Deployed commit" comes from the Render API (latest live deploy) and is compared with the head of the repository's default branch.

| Project | Repository | Default branch | Public URL | Host | Deployed commit | Matches branch head | Demo video | Status |
|---|---|---|---|---|---|---|---|---|
| FuturistCards | [shay-acoca/FuturistCards](https://github.com/shay-acoca/FuturistCards) | `final-production` | https://futuristcards-web.onrender.com | Render static site (+ API web service) | `b9b6b2f` | yes | `public/videos/futuristcards-*` | Live |
| Flavors of Israel | [shay-acoca/restaurant_app](https://github.com/shay-acoca/restaurant_app) | `final-production-cleanup` | https://flavors-of-israel.onrender.com | Render static site (+ API web service) | `4f7f08d` | yes | `public/videos/flavors-*` | Live |
| FitWell | [shay-acoca/App-Fitwell](https://github.com/shay-acoca/App-Fitwell) | `main` | https://app-fitwell.onrender.com | Render web service (sleeps), Neon PostgreSQL | `4dcfce5` | yes | `public/videos/fitwell-*` | Live (wakes in up to a minute) |
| OpticGlass | [shay-acoca/OpticGlass](https://github.com/shay-acoca/OpticGlass) | `main` | https://opticglass-web.onrender.com | Render static site (+ API web service) | `554ec4d` | yes | `public/videos/opticglass-*` | Live |
| ELYSIUM — Immersive Real Estate Platform | `shay-acoca/elysium-luxury-estate` (private, invitation-only area) | `feature/elysium-real-estate-platform` (not merged; live site still on `feature/elysium-immersive-experience`) | https://elysium-luxury-estate.onrender.com | Render web service (sleeps) | `7028cf2` | yes | `public/videos/elysium-*` | Platform built and tested locally (2026-12-08); deploy after Shay's validation; private access needs its secrets in Render |
| Aureus — Market Intelligence | `shay-acoca/aureus-market-intelligence` (private, source on request) | `main` | https://aureus-market-intelligence.onrender.com | Render static site | `9093e96` | yes | `public/videos/aureus-*` | Live (new, 2026-12-06) |
| Portfolio | [shay-acoca/Portfolio---pro](https://github.com/shay-acoca/Portfolio---pro) | `main` | https://portfolio-pro-1-27wk.onrender.com | Render web service (sleeps) | `7b9e6b9` | yes (PR #9 and the demo-video branch not merged yet) | — | Live |
| Body Institut (kept apart from the portfolio) | private, not attached to this session | — | https://bodyinstitut.onrender.com | Render web service (sleeps) | not checked (repository not accessible) | — | — | Live |
| CardPro | [shay-acoca/CardPro](https://github.com/shay-acoca/CardPro) (private) | `main` | none working | Render `CardifY` service points to another repository and is suspended | — | — | — | Not deployed |

## Notes

- **Cardify / CardPro.** Two different repositories:
  - `shay-acoca/CardPro` (private, last push 2025-12-27): a HackerU business-card app (React 18 + Vite, Express, MongoDB, JWT, user/business/admin roles, favourites). Its README is titled "FuturistCards", so it shares an origin with FuturistCards v1.
  - `Sy2force/CardifY`: deployed to Vercel on 2026-02-02 (commit `5a58772`, "Projet nettoyé et optimisé…", build failed) and linked to the suspended Render static site `CardifY`. The repository is not visible to this session (not found or no access).
  - They are not merged or treated as the same project until the owner confirms which one to rebuild.
- **Vercel.** The team is paused (HTTP 402), so nothing in the target architecture is served from Vercel today.
- **Old URLs** (`*.vercel.app`, `cardpro-21dj.onrender.com`, `portfolio-pro.onrender.com`…) are no longer linked from the portfolio.
- The CV PDFs link to the portfolio, GitHub and LinkedIn; see `docs/screenshots` and the CI link test for the checked list.
