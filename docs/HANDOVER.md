# Handover

## Start here

1. `README.md`: overview, commands, repository map.
2. `docs/ARCHITECTURE.md` and `docs/COMPONENT_GUIDE.md`: structure and rules.
3. `docs/ROUTE_MAPPING.md` and `docs/DATA_DICTIONARY.md`: every route, its JSON file and every content field.
4. `docs/CMS_INTEGRATION.md`: how to replace local JSON with API content.
5. `docs/CONTENT_CONFLICTS.md`: open editorial questions, known defects, unverified claims (none were corrected during the refactor).
6. `docs/BROWSER_TEST_CHECKLIST.md`: manual verification still to be done.

## State of the repository

- 54 of 54 manifest pages have one JSON file each, consumed by their page component; 6 collections; 7 global files; 24 schemas.
- Features under `src/features/`, shared code under `src/shared/`, no `src/pages`.
- Automated gates: `npm run validate`, `npm run check:assets`, `npm test` (11), `npm run build`, 106-page markup comparison. Results in `REGRESSION_REPORT.md`.
- Not done: browser verification of animations, interactions and layout; lint (no ESLint in the repo); exercising an API content provider against a real backend.

## Decisions still needed from content owners

Phone number (`0708` vs `0178`), Mission and Vision text, Privacy Policy grievance officer, the unverified claims list, and whether to fix the pre-existing defects listed in `CONTENT_CONFLICTS.md`.

## Maintenance tools

`scripts/move-files.js` (safe file moves with import rewriting), `scripts/check-*.js`, `scripts/ssr-snapshot.js` and `ssr-compare.js` (markup regression), `scripts/validate-content.js`. `docs/legacy-content/` is an archive, never shipped.
