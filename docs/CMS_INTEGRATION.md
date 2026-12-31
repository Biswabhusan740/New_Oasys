# CMS integration guide (for backend developers)

## What you receive

`src/content/` is the complete editorial dataset, independent of React:

| Path | Content | Count |
|---|---|---|
| `pages/<category>/<page>.json` | one canonical document per page | 54 |
| `collections/*.json` | blogs, case studies, press releases, webinars, white papers, jobs | 6 |
| `global/*.json` | navigation, mega menu, mobile navigation, footer, company information, contact details, enquiry form | 7 |
| `schemas/*.json` | JSON Schemas: page, section, media, action, faq, seo, richtext, navigation, one per collection and global file, manifest, and the allowed section types | 24 files |
| `manifest.json` | page id, route, aliases, component, content file, status for every page | 54 pages |

Field-by-field documentation is in `DATA_DICTIONARY.md`; route-to-file mapping in `ROUTE_MAPPING.md`. The page JSON is a content contract, not a database schema: design your tables from the entities (page, section, item, media, action, FAQ, collection record) and reproduce the JSON shape in the API response.

## What is, and is not, content

Editorial (CMS-manageable): everything in `src/content`. Technical and kept in code: routes, animation timing, validation rules, API endpoints, CSS class names, illustrative mock data inside product dashboards (`features/products/components/cockpits`).
Not in content and not to be exposed through a content API: candidate records, credentials, tokens, the crypto public-key snapshot (`src/data/cms/crypto-public-key.json`), and everything under `docs/legacy-content/` (archived, unverified, unpublished).

## Current wiring

- Pages: each page component imports its own JSON (`import page from "@/content/pages/...json"`) and reads sections with `getSection(page, "<pageId>-<section>")`. Content is bundled per route (each page's JSON ships in that route's chunk).
- Collections: `services/content/collectionContent.js` (`getCollectionSync`) feeds the data adapters in `features/resources/data` and the jobs list.
- Global content: `services/content/contentService.js` `getGlobalSync(name)`, bundled eagerly so header and footer render on the first frame.
- Home, About and Leadership: the page JSON holds the legacy `/api/v1/pages/public/*` DTO verbatim; `services/content/cmsContract.js` rebuilds those API responses and `api/apiServices.js` serves them, so the existing API contract is unchanged.
- Navigation and footer API snapshots remain in `src/data/cms/` as the live-API fallbacks used by the Redux thunks.
- `contentService` (`getPage`, `getCollection`, `getGlobal`) and `VITE_CONTENT_SOURCE` exist for the switch to an API. `apiContentProvider.js` is a deliberate stub: no endpoints are invented; you supply them.

## Replacing local JSON with API calls

1. **Publish the documents.** Return the same JSON (one document per page id, per collection, per global file). Validate responses against `src/content/schemas`. Keep `schemaVersion`, stable `pageId`, section `id`s and item `id`s.
2. **Fill the provider.** Pass real URLs to `createApiContentProvider({ pages: { [pageId]: url }, collections: {...}, global: {...} })` and set `VITE_CONTENT_SOURCE=api`. Responses go through `contentAdapter.normalizePage/Collection/Global`; extend an adapter there if your API wraps or renames fields, rather than changing components.
3. **Switch pages one at a time.** In a page component, replace the static JSON import with the async content (`await getPage(id)` through a route loader or a small hook) and keep `getSection(page, id)` calls unchanged. Because pages already read sections by id, the change is one import per page. Add a loading and an error state per page (today there is none, because content is local).
4. **Globals.** Preload `getGlobal` results during app bootstrap before rendering the shell, then keep using `getGlobalSync`.
5. **Collections.** Replace `getCollectionSync` in the resource data adapters with the async `getCollection` plus loading states; list order, slugs and ids must match the current JSON because routes use slugs (webinars use a position in the recorded list, see `CONTENT_CONFLICTS.md`).
6. **Media.** JSON stores `assets/...` keys resolved by `assets/assetRegistry.js`, or public and external URLs, which `resolveAsset` passes through. A CMS should return URLs; keep the registry for build-bundled images.
7. **Legal text.** Clause bodies are an element tree rendered by `features/legal/LegalContent.jsx` with an allow-list of tags, attributes and URL protocols. Enforce the same allow-list when accepting this structure.
8. **Unpublished claims.** Unverified statistics and unrendered fields are listed in `CONTENT_CONFLICTS.md`; do not publish them without content-owner approval.

Not verified: no API provider was exercised against a real backend; the stub and adapters are covered only by unit tests and by reading.

## Open editorial questions (do not resolve in code)

Phone number `+91 674 230 0708` vs `0178` (Contact page vs CMS snapshot), the Mission and Vision draft, the Privacy Policy grievance officer placeholder, and the lists in `CONTENT_CONFLICTS.md`.
