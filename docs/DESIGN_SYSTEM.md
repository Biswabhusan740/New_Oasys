# Design system and styling

The visual design was not changed by the refactor, and no token values were changed. Styling is a mix of Tailwind 4 utilities, Bootstrap, MUI and page CSS; there is no separate design-system package.

## Where the foundations live

| Concern | File |
|---|---|
| Tailwind theme (`@theme inline`), brand colours (`--color-orange`, `--color-blue-dark`, `--color-orange-burnt`, `--color-blue-sky`, `--color-neutral-light`, `--color-navy-dark`), animations, global rules | `src/assets/styles/style.css` |
| Typography scale and font variables (`--font-heading`, `--font-body`, `--font-*-size`) | `src/assets/styles/typography.css` |
| Responsive overrides | `src/assets/styles/responsive.css` |
| Preloader | `src/assets/styles/preloader.css` |
| Import order | `src/main.jsx`: bootstrap, `style.css`, `typography.css`, `responsive.css`, `preloader.css` |
| Page and component CSS | next to the component under `src/features/...` and `src/shared/...` (imported by the component) |

## Decision: foundation files were not relocated

The plan proposed `src/design-system/tokens` and `foundations`. They stayed in `src/assets/styles` because `style.css` uses Tailwind's `@source "../"` (a path relative to the file), the cascade depends on the import order above, and splitting tokens out of the 3,265-line `style.css` would change CSS ordering without a way to verify it visually here. Token consolidation, if wanted, should be done with browser or screenshot comparison.

## Rules for contributors

- Do not edit brand colours or the type scale for a single page; override locally in the page CSS.
- Keep CSS next to the component that imports it; keep `import` order stable (CSS cascade depends on it).
- Output CSS was compared before and after B7 and B8: identical content, apart from 8 Tailwind utility rules that only the deleted dead code used (B9).
