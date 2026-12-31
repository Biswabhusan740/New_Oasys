# Legacy content archive (not published)

Historical reference only. Nothing in `src/`, `public/` or the build may import, copy or serve these files, and the content service and CMS exports never read this folder. `npm run validate:content` fails if any file under `src/`, `public/` or `index.html` mentions `legacy-content`, and the production build contains no file from `docs/`.

Contents (B5):

- `<page>.json` (9 pages): fields that were in the page data but never displayed on the live page (statistics, KPIs, badges, deliverables, tags, sub-labels). Each record names its section, record id, original source and the commit it was read from, and carries `verificationStatus: "unverified-claim"` and `publicationStatus: "not-published"`. `provenanceVerified: true` means every string value was found verbatim in the page source at commit `c38867b`.
- `artificial-intelligence.json`, `erp-platforms.json`: verbatim source text of arrays/modules whose unrendered fields were removed from the page (AI page arrays; the `platforms.js` module). Source of truth is git commit `c38867b`.

Do not restore any of this into an active page section without content-owner approval.

- `careers.json` (B6): pathway-card `description` and `badge` fields that were never rendered, read from `src/pages/contact/CareersPage.jsx` at commit `6c9349e`.

- `dead-code-b9.json` (B9): top-level declarations that no module referenced (dead arrays and components, for example the unrendered Software Development and Product Engineering page arrays and the AI architecture console data), removed from the source in B9 and stored verbatim. Read from the working tree at the commit named in each record.
