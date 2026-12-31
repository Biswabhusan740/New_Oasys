# OASYS Website

Marketing and careers website for OASYS Tech Solutions. React 18, Vite, React Router 7, Redux Toolkit, Tailwind 4, GSAP, motion, Lenis and Three.js (`@react-three`). Content is stored as JSON in `src/content/` so it can later be served from a CMS API.

## Quick start

```bash
npm install
npm run dev          # Vite dev server (proxies /api to the backend configured in vite.config.js)
npm run build        # production build into dist/
npm run preview
```

See `docs/SETUP.md` for environment variables and the validation workflow.

## Repository map

```text
src/
  content/       JSON content: pages/ (54), collections/ (6), global/, schemas/, manifest.json
  features/      company, products, services, resources, careers, legal, system (pages, sections, feature components)
  shared/        app shell (layout/), layouts, shared components, hooks, utilities, shared data
  services/      content access layer (services/content), candidate service
  api/ store/    API clients and Redux store (unchanged)
  assets/        asset registry (assetRegistry.js), media, global styles
  routes/        Router.jsx (the only route definition)
docs/            architecture, data dictionary, route mapping, CMS integration, handover, reports
scripts/         validators, move tool, SSR snapshot tools
tests/           content service, collections and CMS contract tests
```

```mermaid
flowchart LR
  JSON[src/content JSON] --> SVC[services/content]
  SVC --> PAGES[features/* pages and sections]
  PAGES --> UI[Rendered site]
  CMS[(Future CMS API)] -. apiContentProvider .-> SVC
  REG[assets/assetRegistry.js] --> PAGES
  SHARED[shared/* shell and components] --> PAGES
```

## Content management

| Task | Where |
|---|---|
| Find a page's content | `docs/ROUTE_MAPPING.md` (route, component, JSON file) or `src/content/manifest.json` |
| Update page text, links, alt text, SEO | Edit `src/content/pages/<category>/<page>.json`, then `npm run validate` |
| Add or edit a blog, case study, press release, webinar, white paper or job | `src/content/collections/<name>.json` |
| Update navigation, footer, contact details, enquiry form | `src/content/global/*.json` |
| Add an image | Add the file, register it in `src/assets/assetRegistry.js`, use its `assets/...` key in JSON |
| Add a page | `docs/COMPONENT_GUIDE.md` ("Adding a page") |
| Backend integration | `docs/CMS_INTEGRATION.md` |

Run `npm run validate` (content schemas, manifest vs router, import graph, feature boundaries, undefined identifiers), `npm run check:assets` and `npm test` before committing.

## Documentation

`docs/ARCHITECTURE.md`, `DATA_DICTIONARY.md`, `ROUTE_MAPPING.md`, `CMS_INTEGRATION.md`, `COMPONENT_GUIDE.md`, `ASSET_MAPPING.md`, `DESIGN_SYSTEM.md`, `SETUP.md`, `MIGRATION_REPORT.md`, `REGRESSION_REPORT.md`, `BROWSER_TEST_CHECKLIST.md`, `HANDOVER.md`, `CONTENT_CONFLICTS.md` (open editorial questions and known defects), `legacy-content/` (archived unpublished content, never shipped).
