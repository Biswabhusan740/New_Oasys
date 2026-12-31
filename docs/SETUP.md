# Setup

## Requirements

Node 20 or later and npm. No other tooling is required.

## Install and run

```bash
npm install
npm run dev        # http://localhost:3000 (host exposed)
npm run build
npm run preview
```

## Environment

`.env` is read by Vite (`VITE_` and `APP_` prefixes).

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | API base URL used by `src/api`; in development it points at the Vite proxy |
| `VITE_CONTENT_SOURCE` | `local` (default) reads `src/content` JSON; `api` selects the API content provider (stub, see `CMS_INTEGRATION.md`) |

The dev server proxies `/api` to the backend configured in `vite.config.js`. `functions/api/[[path]].js` and `worker.js` are the Cloudflare deployment entry points for the same proxy. Do not commit real credentials; `.env.example` lists the variable names only.

## Validation commands

| Command | Checks |
|---|---|
| `npm run validate` | content JSON against schemas and manifest; router vs manifest; internal imports and cycles; feature boundaries; undefined identifiers |
| `npm run check:assets` | every asset key and local path referenced from JSON resolves; reports known missing references |
| `npm test` | content service, collections, CMS contract (11 tests) |
| `npm run build` | production build |
| `npm run snapshot:ssr -- <dir>` and `npm run snapshot:compare -- <before> <after>` | server-rendered markup regression across 106 pages (markup only, not behaviour) |

There is no ESLint configuration in the repository.

## Repository safety

`docs/legacy-content/` holds archived, unpublished content. It is never imported; `validate:content` fails if any file under `src/`, `public/` or `index.html` mentions it. `large-media/` is gitignored and holds source videos for CMS storage.
