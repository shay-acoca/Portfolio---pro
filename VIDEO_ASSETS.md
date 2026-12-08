# VIDEO_ASSETS

Demo clips shown in the device frames of the portfolio. Every clip is a recording of the **deployed** application, made by [`scripts/record-demos.mjs`](scripts/record-demos.mjs) in GitHub Actions ([`demo-videos.yml`](.github/workflows/demo-videos.yml)). There are no mock-ups and no edited interfaces.

## How they are made

1. Playwright opens the live URL in Chromium: desktop 1280×800, phone 390×844 (touch, mobile user agent).
2. A scripted visit clicks, types and scrolls like a visitor. A small cursor and a click ripple are drawn on the page so the interactions can be followed.
3. Waiting for free servers to wake up and for pages to load is cut out. Only the time ranges where the app is being used are kept.
4. If the kept footage is longer than ~11 s, it is sped up, at most ×1.8; the speed of each clip is shown below.
5. FFmpeg writes H.264 MP4 (`-preset veryfast -crf 25`, `faststart`), VP9 WebM (`-crf 43`) and a WebP poster taken from the first frame. No audio track.

Demo accounts only: the FitWell clip uses the one-click private demo (deleted after 24 h), the Flavors booking is the site's simulation, and the OpticGlass cart lives in the browser (no order is placed). The name typed in the FuturistCards studio is mine, and the card is not published.

## In the portfolio

- `components/site/demo-video.tsx`: muted and looping. Nothing is downloaded until the frame is within 300 px of the viewport. The clip plays while at least a third of it is visible and pauses when it leaves.
- No autoplay with `prefers-reduced-motion` or on a data-saver or 2G connection: the poster stays, and the play button starts the clip.
- Accessible play/pause button, and a discreet "Recorded demo" label so it is never mistaken for a live feed.
- WebM is offered first (smaller), MP4 second for Safari.
- Tested in `e2e/portfolio.spec.ts` ("demo videos"): lazy loading, playback, pause, reduced motion.

## Files (public/videos)

| Clip | Source | Length | Speed | MP4 | WebM | Poster | Scenario | Recorded |
|---|---|---|---|---|---|---|---|---|
| `aureus-desktop` | https://aureus-market-intelligence.onrender.com | 11.0 s | ×1.08 | 825 KB | 743 KB | 75 KB | Scenario "News-driven reversal" → swings on → FOMC release → replay | 2026-12-06 16:37 UTC |
| `aureus-mobile` | https://aureus-market-intelligence.onrender.com | 8.8 s | ×1.00 | 602 KB | 451 KB | 30 KB | Scenario "Range, then breakout" → swings → calendar → CPI release | 2026-12-06 16:37 UTC |
| `fitwell-desktop` | https://app-fitwell.onrender.com | 11.1 s | ×1.32 | 1198 KB | 655 KB | 54 KB | Home → one-click demo → dashboard → programs → a program → exercise → analytics → planner | 2026-12-06 16:35 UTC |
| `fitwell-mobile` | https://app-fitwell.onrender.com | 10.1 s | ×1.00 | 458 KB | 285 KB | 31 KB | Home → one-click demo → dashboard → programs → a program → analytics | 2026-12-06 16:35 UTC |
| `flavors-desktop` | https://flavors-of-israel.onrender.com | 10.9 s | ×1.33 | 1293 KB | 918 KB | 50 KB | Home → Restaurants → Jerusalem + Kosher + ₪₪₪ → restaurant page → Menu → booking demo | 2026-12-06 16:34 UTC |
| `flavors-mobile` | https://flavors-of-israel.onrender.com | 8.8 s | ×1.00 | 544 KB | 360 KB | 28 KB | Home → restaurant page (Machneyuda) → booking demo | 2026-12-06 16:34 UTC |
| `futuristcards-desktop` | https://futuristcards-web.onrender.com | 11.0 s | ×1.52 | 348 KB | 278 KB | 40 KB | Explore gallery → Studio → template "Prism" → name typed → card flipped → public card with QR code | 2026-12-06 16:33 UTC |
| `futuristcards-mobile` | https://futuristcards-web.onrender.com | 8.7 s | ×1.00 | 244 KB | 148 KB | 17 KB | Public card page /c/maya-ronen → scroll → QR code | 2026-12-06 16:33 UTC |
| `opticglass-desktop` | https://opticglass-web.onrender.com | 11.0 s | ×1.04 | 661 KB | 440 KB | 31 KB | Home → collection → product → colour → Add to cart → cart with total | 2026-12-06 16:36 UTC |
| `opticglass-mobile` | https://opticglass-web.onrender.com | 9.0 s | ×1.00 | 373 KB | 240 KB | 19 KB | Home → collection → product → Add to cart | 2026-12-06 16:36 UTC |

Total on disk: 11.2 MB for 10 clips. A visitor only downloads the clips of the scenes they scroll to (one format each).

## Re-recording

Run the "Demo videos" workflow (Actions → Demo videos → Run workflow). Optional `only` input, for example `aureus,flavors`. It commits the new files to the branch it ran on.

## ELYSIUM (different method)

ELYSIUM is a real-time 3D scene, so its clips are rendered rather than screen-recorded: the app's own recorder (`scripts/record-video.mjs` in the ELYSIUM repository) opens a production build with `?record=1`, advances the 3D scene exactly 1/24 s per frame and captures each frame, then FFmpeg encodes MP4, WebM and a poster. Every frame is a real render of the model with the real interface captions; nothing is edited.

| Clip | Size | Length | Content |
|---|---|---|---|
| `elysium-desktop` | 1280×720 | 12 s | Teaser cut from the AI concept renders: the residence at golden hour, the glass bridge, the founder's office, the pool and outdoor cinema |
| `elysium-mobile` | 390×844 | 12 s | Same four views, vertical crop (no upscaling) |
