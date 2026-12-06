# Design system — Portfolio 2026

## Colour (tailwind.config.ts)

| Token | Hex | Role |
|---|---|---|
| `obsidian` | #08090B | Page background |
| `graphite` | #15171A | Raised surfaces, browser frames |
| `titanium` | #9CA3AF | Secondary text, eyebrows |
| `porcelain` | #F5F5F7 | Primary text, primary button |
| `silver` | #C5CBD3 | Body text on dark backgrounds |
| `steel` | #64748B | Dividers, quiet icons |
| `electric` | #4776E6 | Focus ring, active states, one light field in the hero — used sparingly |

Each project scene adds its own gradient and accent in `content/projects.ts` (`theme`). This gives every project its own world without leaving the base palette.

## Type

- Inter (Latin and Cyrillic) and Heebo (Hebrew), loaded with `next/font` and `display: swap`.
- `text-display`: `clamp(2.75rem, 7vw, 6.5rem)`, tracking -0.045em, used for the name and case-study titles.
- `text-headline`: `clamp(2rem, 4.2vw, 3.75rem)`, used for section titles.
- `.eyebrow`: 11 px, uppercase, tracking 0.28em, `titanium`.

## Surfaces and components (app/globals.css, components/site)

- `.glass`: frosted panel (blur 22 px, saturate 160 %), 1 px light border, inner highlight. Used for the navigation, cards and the contact panel.
- `.btn-primary` (porcelain on obsidian) and `.btn-ghost` (glass). Both are at least 44 px high, with a visible focus ring.
- `.section`: 84 rem maximum width, vertical rhythm of 6 to 8 rem.
- `BrowserFrame` and `PhoneFrame` (frames.tsx): real screenshots in device frames. The browser frame tilts in 3D towards the mouse pointer only; touch and reduced-motion settings keep it still.

## Motion

- Framer Motion, animating `transform` and `opacity` only.
- **Hero:** letters of the name come in staggered (about 1 s in total), then the hero has a light parallax on scroll.
- **Sections:** they reveal once on scroll (`Reveal`).
- **Project scenes:** they scale from 0.92 to 1, with the layers moving at different speeds.
- **Navigation:** the active-section pill slides with a spring.
- `prefers-reduced-motion` turns off parallax, tilt and letter effects. A global CSS rule also cuts transitions.

## Accessibility

- A skip link, landmarks (`header`, `main`, `nav`, `footer`) and one `h1` per page.
- The menu is a modal dialog: Escape closes it, and it locks page scroll while open.
- The language buttons carry `aria-pressed`, and the active section has `aria-current`.
- Contrast: body text `silver` on `obsidian` is 12:1; `titanium` is 7.4:1.

## RTL

The `dir` attribute follows the language. Layouts use logical properties (`ms-`, `ps-`, `start-`, `end-`), and arrows flip in RTL. Code and URLs stay `dir="ltr"`.
