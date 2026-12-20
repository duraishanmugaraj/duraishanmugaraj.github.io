# AGENTS.md

Personal portfolio for **R Durai Shanmugaraj**, Data Engineer III at Walmart Global Tech (Chennai). The site should feel classic and mature, with restrained motion. Read this file before changing anything.

## Stack and commands

- Vite 8, React 19, TypeScript 7, plain CSS. There is no UI framework, no Tailwind and no CSS-in-JS.
- Fonts come from `@fontsource`: Fraunces Variable for display, IBM Plex Sans 400/500/600/700 for body and UI, JetBrains Mono for credential IDs.
- Logos come from `simple-icons` and `devicon`; some are drawn inline as SVG.

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint      # oxlint, must report 0 warnings
npm run build     # tsc -b && vite build -> dist/
```

Run `npm run lint && npm run build` before finishing any change. There is no test suite, so check visually (see Verification below).

## Where things live

| File | What it holds |
| --- | --- |
| `src/data.ts` | **All content**: profile, ledger metrics, roles, stack, projects, credentials, awards, education, LeetCode, `logoName`. Edit copy here, not in JSX. |
| `src/App.tsx` | Page layout, plus the `Section`, `External`, `Marquee` and `Ledger` components. |
| `src/logos.tsx` | `Logo` component and the `LogoKey` registry. Every logo sits on a rounded "plate" (`rect.plate`). |
| `src/PipelineHero.tsx` | Hero DAG (Kafka → GCS → Scala Spark → BigQuery → outputs), with a wide layout and a tall mobile layout. |
| `src/motion.ts` | `useScrollEffects` (one rAF loop), `usePointerEffects` (spotlight and tilt), `useSeenOnce` (IntersectionObserver). |
| `src/CountUp.tsx` | Ledger count-up. It lives in its own file to satisfy oxlint `only-export-components`. |
| `src/ThemeToggle.tsx` | Dark/light toggle with a circular reveal via the View Transitions API. |
| `src/index.css` | All styles: tokens, then components, then keyframes, then reduced motion, then responsive rules (≤1100, ≤980, ≤720, ≤370). |
| `index.html` | Pre-paint script that applies the saved theme before first paint, to avoid a flash. |
| `public/` | `avatar.jpg`, the résumé PDF and the favicon, served as-is. |

## Design rules (owner-approved, do not undo)

- **Themes:** dark is the default. Light is a cool "blueprint paper" palette under `:root[data-theme='light']`. The toggle persists to `localStorage.theme`. Every colour must come from a token, so both themes stay in sync; never hard-code a colour in a component.
- **Colour roles:** amber (`--amber`) is reserved for **money figures** (ledger "up" results, DAG output edges and packets). Teal (`--teal`) marks live or identity elements: the title tag, progress line, timeline fill, spotlight and input packets. Don't use either colour as decoration.
- **Hero name:** "Durai" in Fraunces 600, then "Shanmugaraj" in **Fraunces italic 400**. The teal **"Data Engineer" block sits directly below the name** on every width.
  - Its spacing is measured from glyph metrics (see the comment above `.title-tag`). `.name` is pulled left by `-0.03em` so the D's ink, the tag and the lead text share one left edge.
  - The tag's top margin clears the italic g/j descenders.
  - If you change the h1 size or font, re-measure these values; don't guess.
- **Hero DAG:** the looping data packets stay.
- **Effects:** hero dot-grid parallax with a small name drift, cursor spotlight, scroll progress line, self-drawing timeline, ledger count-up, a subtle 2° tilt on linked project cards only, and a grayscale tool marquee.
  - Do not add glare or glass sheen, extra parallax layers, or tilt on non-clickable cards.
  - Parallax uses the CSS `translate` property, never `transform`, so it doesn't fight entrance keyframes.
- **Ledger:** a table grouped by employer (one `tbody` per employer), with a double rule at the end and tabular figures. Single-digit results don't count up.
- **Layout:** sections use a 4fr / 8fr grid (sticky heading on the left, body on the right). The contact block follows the same grid. Keep spacing on the 8px scale already in use (8/12/16/24/28/32/48/56/72/104).

## Copy rules

- Plain, specific, first person. Use real numbers from `data.ts` and never invent metrics.
- Avoid AI tells: "not X but Y" constructions, inflated words (seamless, pivotal, leverage), robot or sparkle "AI" icons, and taglines that end in triads.
- Don't repeat "Data engineer" in hero copy; the tag already says it.
- Use project names in plain English; repo slugs only go in URLs.

## Accessibility and motion

- Every effect must respect `prefers-reduced-motion`: there is no parallax, no tilt and no spotlight, the timeline is fully drawn, numbers show final values, the marquee becomes a static wrapped list, and the theme switches instantly.
- Pointer effects run only on `(hover: hover) and (pointer: fine)`.
- Animated numbers are `aria-hidden`; the real value sits in `.sr-only`. Decorative layers (`.hero-grid`, marquee) are `aria-hidden`.
- Text contrast must meet WCAG AA (4.5:1) in **both** themes, so re-check whenever you change a token.
- Touch targets must be at least 24px, and visible focus rings must be kept.

## Logos

- Add a logo by registering a `LogoKey` in `logos.tsx` (use `si(...)` for simple-icons, `img(...)` for devicon, or an inline `body`) and adding its display name to `logoName` in `data.ts`.
- The Citi mark uses the official Wikimedia Commons paths, copied verbatim. Don't redraw it.
- CSS overrides SVG presentation attributes, so use child selectors (e.g. `.logo > .plate`) when styling.

## Verification checklist

1. `npm run lint && npm run build` both pass cleanly.
2. Screenshot both themes at 1440, 1024, 768, 390 and 320 px.
   - For light theme, set `localStorage.theme = 'light'` before load.
   - Check that there's no horizontal overflow and no console errors.
3. Scroll the full page so the count-up and timeline trigger, and check that the final values are correct.
4. Toggle the theme, then reload: the choice must persist and the `theme-color` meta must update.
5. Render once with `prefers-reduced-motion: reduce`.

## Privacy

The résumé PDF in `public/` contains the owner's phone number and is publicly downloadable. Don't add more personal data (date of birth, address, phone number) to the site.
