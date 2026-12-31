# Architecture

Status: B7 (feature-based modularization) in progress. This file describes the structure the repository is moving to and the rules used to get there. Content architecture (B2-B6) is described in `DATA_DICTIONARY.md`, `ROUTE_MAPPING.md` and `CMS_INTEGRATION` notes inside `DATA_DICTIONARY.md`.

## Layers

| Layer | Location | Responsibility |
|---|---|---|
| Content | `src/content/` | One JSON file per page (54), collections (6), global content, schemas, `manifest.json`. No executable code. |
| Content access | `src/services/content/` | Reads content (local JSON now, API provider later). Pages import their own JSON directly and call `getSection`. |
| Features | `src/features/<feature>/` | Pages, their sections, feature-only components, hooks, animations, data adapters and CSS. |
| Shell and shared (to be consolidated in B8) | `src/components`, `src/common`, `src/hooks`, `src/layouts`, `src/ui`, `src/lib`, `src/utils` | Navbar, mega menu, drawer, footer, preloader, shared widgets. |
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
