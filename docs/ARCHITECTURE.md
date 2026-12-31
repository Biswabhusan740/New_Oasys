# Architecture

Status: B7-B10 complete (feature modules, shared layer, cleanup, validation). Browser verification is outstanding; see `BROWSER_TEST_CHECKLIST.md`. Content architecture (B2-B6) is described in `DATA_DICTIONARY.md`, `ROUTE_MAPPING.md` and `CMS_INTEGRATION` notes inside `DATA_DICTIONARY.md`.

## Layers

| Layer | Location | Responsibility |
|---|---|---|
| Content | `src/content/` | One JSON file per page (54), collections (6), global content, schemas, `manifest.json`. No executable code. |
| Content access | `src/services/content/` | Reads content (local JSON now, API provider later). Pages import their own JSON directly and call `getSection`. |
| Features | `src/features/<feature>/` | Pages, their sections, feature-only components, hooks, animations, data adapters and CSS. |
| Shared | `src/shared/` (`layout/` header, mega menu, drawer, footer, preloader; `layouts/`; `components/`; `hooks/`; `utilities/`; `data/`) | Used by several features or by the app shell. |
| Routing | `src/routes/Router.jsx` | The only route definition. Lazy-loads feature pages. |
| API and state | `src/api`, `src/store`, `src/services` | Existing API clients, Redux store, candidate service. Unchanged by B7. |
| Assets | `src/assets` | Asset registry (`assetRegistry.js`) and imported media. |

## Features

`company`, `products`, `services`, `resources`, `careers`, `legal`, `system` (the manifest categories). Inside a feature:

```text
features/<feature>/
  <page-slug>/            a page with its own sections, components, data or CSS
    <Page>.jsx
    sections/             page sections (one per logical section)
    components/           components used only by this page
    data/                 data adapters (collections, derived lists)
  components/             components shared by several pages of the same feature
  data/  utils/  hooks/   only where genuinely used
```

Feature folders are created only when they hold files. A component moves into a feature only when every page that reaches it belongs to that feature (computed from the import graph, `scripts/lib/importGraph.js`). Anything reachable from two or more features, or from the app shell, stays in the shared locations until B8.

## Rules

1. A page component owns content retrieval and composition. Editorial text comes from the page's JSON (`getSection`), never from JSX.
2. No feature imports another feature's internals. Cross-feature use means the file is shared and moves out of the features.
3. Moves are mechanical: `scripts/move-files.js` rewrites every import, dynamic import, `import.meta.glob` and `new URL` specifier and the SSR target paths. Each batch is verified by `check:imports` (no unresolved imports, no new cycles), the 106-target SSR comparison, the production build, content/route/asset validation and the tests.
4. CSS import order is preserved because import statements are not reordered, only re-pointed.
5. Public routes, aliases, DOM structure, animations and content are untouched.

## Tooling

| Command | Purpose |
|---|---|
| `npm run check:imports` | Every internal import resolves; static import cycles are listed and compared with `scripts/import-cycles.baseline.json` (empty). |
| `node scripts/move-files.js <plan.json> [--dry]` | Move files and rewrite references. |
| `npm run validate` | Content, route and import checks. |
| `node scripts/ssr-snapshot.js` / `ssr-compare.js` | Markup parity (not a substitute for browser checks). |

## B7.1 inventory (before any move)

- 54 manifest pages, 215 modules reachable from page components, 31 modules outside page reach (app shell: `App`, `main`, `Router`, layout, Navbar, MegaMenu, MobileDrawer, Footer family, Preloader, store, menu APIs and hooks).
- Reachable modules owned by exactly one feature: company 54, services 85, resources 28, products 15, careers 6 (incl. service), system 3 (4 files under `legal` pages count within `src/pages`).
- Reachable by several features (stay shared until B8): `assetRegistry.js`, `apiServices.js`, `useSiena.jsx`, `AccordionGallery`, `OasysBrandFadeCard`, `OasysFaqPremium`, `OasysFaqSection`, `ProductWorkflowFlow`, `careersData.js`, `useSmoothParallaxScroll`, `lib/utils.js`, `GisDotGlobeHero.jsx`, and the content service modules.
- Shell-reachable from `main.jsx` even though only one feature uses them: `api/apiConstant.js`, `store/website/websiteThunk.js`, `form/BookStrategyCall.jsx`.
- Largest files (lines): `NewOfferingSection` 1907, `DeploymentJourney` 1863, `CareersPage` 1492, `AiPage` 1301, `CandidateProfileWizard` 1294, `CrystalizedBall` 1280, `DigitalTransformationPage` 1146, `ProductCockpits` 1146, `CareersJobsPage` 1066, `TechnologyPage` 1042.
- Import graph baseline: 246 modules, 0 unresolved imports, 0 static cycles.

## B7 result

**Final feature tree** (326 files under `src/features/`):

```text
src/features/
  company/        83 files   home/ about/ leadership/ contact/ csr/ awards/ technology/ components/ utils/
  products/       23 files   pages/ components/ (+ components/cockpits/)
  services/      175 files   cloud/ cybersecurity/ digital-transformation/ product-engineering/ software-development/
                             e-governance/ artificial-intelligence/ erp/ sap/ iot/ gis/ it-infrastructure/ overview/
                             components/ data/   (shared inside the feature: OasysConsultationSection, ui, site data)
  resources/      30 files   pages/ components/ data/ (blog, case studies, press, webinars, white papers adapters)
  careers/         7 files   pages/ (careers, jobs, candidate auth, profile wizard, portal)
  legal/           5 files   privacy policy, terms, layout, legal content renderer
  system/          3 files   not-found/ source-pending/
```

Page folders use `sections/` for page sections, `components/` for reusable pieces and modals of that page, and `*.data.js` / `*.constants.js` for technical constants and content lookups (never editorial text).

**Moved:** 219 files via `scripts/move-files.js` (company 62, products 16, services 96, resources 30, careers/legal/system 15; git detects 209 of them as renames at its default similarity because import lines changed), with every import rewritten and checked by the commands below. **Extracted:** 108 new files from 18 oversized files (details in `MIGRATION_REPORT.md`).

**Shared (moved in B8):** the shell and every multi-feature file now live in `src/shared/`: `layout/` (Navbar, MegaMenu, MegaMenuCard, MobileDrawer, Footer family, Preloader), `layouts/WebLayOut`, `components/` (AccordionGallery, GisDotGlobeHero, OasysFaqSection and OasysFaqPremium, OasysBrandFadeCard, ProductWorkflowFlow, BookStrategyCall, ErrorBoundary, ScrollToTop, SmoothScrollParallax), `hooks/`, `utilities/`, `data/careersData.js`. The content service stays in `src/services/content`.

**Deferred on purpose:** single large components whose body shares state across 400-1,400 lines (`CareersPage`, `CandidateProfileWizard`, `CareersJobsPage`, `CandidatePortal`, the bodies of `AiPage` and `DigitalTransformationPage`, `ErpVisualTemplate`, `EgovProcessSection`, `LeaderProfile`). Splitting these means threading state and refs and needs browser verification.

**Boundary exception:** resolved in B8 (`site.js` moved next to its only consumer, `features/system/source-pending`). `scripts/feature-boundaries.baseline.json` is empty.

## Checks (all part of `npm run validate` except tests, SSR and build)

`check:imports` (unresolved imports, cycles), `check:boundaries` (cross-feature imports), `check:undefined` (identifiers that are referenced but never declared). The last one caught a real defect from the component split that SSR could not see (a helper used only after mount); it was fixed in `b9e5097`.

## B8 and B9 result

- B8 shared layer: 34 files moved to `src/shared/`; `ScrollReveal`, `CountUp` and `Lit` shared between IoT and IT Infrastructure (identical code); `SectionReveal` and `Eyebrow` shared across the seven product pages (identical code). Other lookalike helpers were left alone because their markup, class names or props differ (`Marquee`, `ParallaxPhoto`, `SectionTitle`), and FAQ components were not merged because wording and behaviour differ per page.
- Design foundations were deliberately not relocated (`DESIGN_SYSTEM.md`).
- B9 cleanup: 10 unreferenced modules deleted (`navLinks.js`, `megaMenuCards.js`, `menuUtils.js`, the empty `platforms.js` stub and six unreferenced service components), 174 unused import specifiers removed, 55 unreferenced top-level declarations removed. Text-bearing removals are archived verbatim in `docs/legacy-content/dead-code-b9.json`. No dependency was added, removed or upgraded.
- Kept on purpose: `egovData.js` and `GovernmentInteraction/data.js` (still the e-governance data adapters), `CandidatePortal.jsx` (unrouted page with its own JSON, listed in the manifest), `src/data/cms/*` (live API fallbacks and CMS contract snapshots).
