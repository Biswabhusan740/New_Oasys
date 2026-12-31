# Component guide

## Where things live

| You want to change | Look in |
|---|---|
| Text, labels, CTAs, alt text, SEO of a page | `src/content/pages/<category>/<page>.json` (see `ROUTE_MAPPING.md`) |
| Records (blogs, case studies, press, webinars, white papers, jobs) | `src/content/collections/*.json` |
| Navigation, footer, contact details, enquiry form | `src/content/global/*.json` |
| A page's layout or sections | `src/features/<feature>/<page>/` (`<Page>.jsx`, `sections/`, `components/`) |
| A component used by several pages of one feature | `src/features/<feature>/components/` |
| A component used by several features, or the app shell | `src/components`, `src/common`, `src/hooks` (consolidated in B8) |
| Images and media | `src/assets` via `assetRegistry.js` keys in JSON |
| Routes | `src/routes/Router.jsx`, mirrored in `src/content/manifest.json` |

## Conventions

- A page component imports its own JSON (`import page from "@/content/pages/.../x.json"`) and reads sections with `getSection(page, "<pageId>-<section>")`. Never put editorial text in JSX.
- Section components receive data as props or read their section from the page JSON; they own their layout, interaction and animation.
- Animation code (GSAP, ScrollTrigger, motion, Lenis) stays with the component that owns the refs it targets. Do not move it without browser verification.
- Technical constants used by several extracted files of one page live in `<page>.data.js` or `<page>.constants.js` next to the page.
- Import with `@/features/...` across folders and `./` inside a folder. A feature must not import another feature's internals (`npm run check:boundaries`).
- Moving files: use `node scripts/move-files.js plan.json` so references and SSR target paths are rewritten, then run `npm run validate`.

## Adding a page

1. Add the JSON under `src/content/pages/<category>/` and a manifest entry (`contentFile`, `route`, `component`).
2. Add the page under `src/features/<feature>/<page>/` and register it in `Router.jsx`.
3. `npm run validate` (schema, routes, imports, boundaries, undefined identifiers).
4. Add an SSR target in `scripts/ssr-targets/` for markup regression checks.

## B8 candidates (not done in B7)

Duplicated helpers (`SectionReveal`, `ParallaxFrame`, `ScrollReveal`, `Lit`, `CountUp`, `Marquee` in several pages), duplicated FAQ items, legal chrome labels in both legal JSON files, `site.js` image map, and the shell components listed in `ARCHITECTURE.md`.
