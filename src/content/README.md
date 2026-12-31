# src/content: CMS-ready editorial content

Pure JSON, no code. One file per registered page, plus shared content.

```
manifest.json      route -> page id -> content file (every registered route; checked by `npm run check:routes`)
pages/<category>/  one JSON file per page (contentStatus "pending" in the manifest until extracted)
collections/       reusable records: blogs, case-studies, press-releases, webinars, white-papers, jobs
global/            shared content: navigation, footer, company info, enquiry form, common FAQs
schemas/           JSON Schemas + section-types.json (registry of allowed section types)
```

Read content in code only through `@/services/content/contentService` (`getPage`, `getCollection`, `getGlobal`).
Validate with `npm run validate:content`, `npm run check:routes`, `npm run check:assets`.

Status: B0/B1 complete. The skeleton, manifest and schemas exist; page, collection and global files are extracted in later batches.
Legacy CMS API snapshots remain in `src/data/cms/` (served by `src/api/apiServices.js`) until they are reconciled.
