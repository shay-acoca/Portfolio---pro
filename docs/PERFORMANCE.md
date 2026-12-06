# Performance

- **Images:** every screenshot goes through `next/image`, which serves it responsive and in AVIF or WebP. Only the case-study hero is `priority`; everything else loads lazily.
- **Fonts:** `next/font`, self-hosted, `display: swap`. Only the Latin, Cyrillic and Hebrew subsets are loaded.
- **JavaScript:** one client bundle shared by the pages (Framer Motion); case studies are pre-rendered (`generateStaticParams`). There is no external script, analytics tool or tracker.
- **Animation:** `transform` and `opacity` only. Tilt runs only with a mouse; reduced motion turns effects off.
- **Measured:** Lighthouse CI runs on every push (`lighthouserc.json`, desktop preset). The results are written to `docs/lighthouse.json`. See MASTER_PROGRESS.md for the latest scores and any target missed.
