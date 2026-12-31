# Asset mapping

How JSON refers to build-managed assets (introduced in B3).

## Rules

- **Build-managed images** (imported by Vite, hashed and cache-busted in production): JSON stores a stable key, the file path relative to `src/`, e.g. `assets/images/blog/sovereign-ai-center.webp`.
- `src/assets/assetRegistry.js` is the only place these files are imported. `resolveAsset(key)` returns the URL Vite emits. It is a technical resolver and holds no editorial text. An unregistered `assets/...` key throws, so a missing registration fails loudly in dev and in tests instead of rendering a broken image.
- **Public assets** (`/images/…`, `/egov/…`, `/api/v1/storage/…`) and external URLs (`https://…`) are stored as-is and pass through `resolveAsset` unchanged.
- Files were not moved or renamed; key = real path under `src/`. Adding an image: place it under `src/assets/images`, add an import and an entry to the registry, reference the key from JSON. `npm run check:assets` verifies: every referenced `assets/` key is registered, every registered file exists, every import has an entry, and every public path in JSON exists under `public/`.
- Videos and documents: none are referenced by collections yet (webinar `videoUrl`s are external placeholder URLs; white-paper downloads are generated in the browser as text, see CONTENT_CONFLICTS). When page batches reference videos or PDFs they follow the same two rules (registry key for imported files, root-relative path for `public/`).

## Registered assets (61)

| Key | Used by |
|---|---|
| `assets/images/ai-architecture-topology.webp` | blogs, webinars |
| `assets/images/ai-delivery-lifecycle.webp` | blogs |
| `assets/images/ai-governance-audit.webp` | blogs |
| `assets/images/blog/sovereign-ai-center.webp` | blogs, careers page (code), jobs |
| `assets/images/case-studies/cs-01.webp` | case-studies |
| `assets/images/case-studies/cs-02.webp` | case-studies |
| `assets/images/case-studies/cs-03.webp` | case-studies |
| `assets/images/case-studies/cs-04.webp` | case-studies |
| `assets/images/case-studies/cs-05.webp` | case-studies |
| `assets/images/case-studies/cs-06.webp` | case-studies |
| `assets/images/case-studies/cs-07.webp` | case-studies |
| `assets/images/case-studies/cs-08.webp` | case-studies |
| `assets/images/case-studies/cs-09.webp` | case-studies |
| `assets/images/case-studies/cs-10.webp` | case-studies |
| `assets/images/case-studies/cs-11.webp` | case-studies |
| `assets/images/case-studies/cs-12.webp` | case-studies |
| `assets/images/contact/office-command-center.jpg` | careers page (code), jobs |
| `assets/images/contact/office-innovation-lab.jpg` | careers page (code), jobs |
| `assets/images/customer-success/gis-intelligence.webp` | blogs, careers page (code), jobs, webinars |
| `assets/images/customer-success/manufacturing.webp` | blogs, careers page (code), jobs, webinars |
| `assets/images/customer-success/smart-government.webp` | blogs, careers page (code), jobs, webinars |
| `assets/images/cybersecurity/ai-threat-defense.jpg` | webinars |
| `assets/images/cybersecurity/cloud-security.jpg` | blogs, careers page (code), jobs, webinars |
| `assets/images/cybersecurity/oasys-building-original.webp` | press-releases |
| `assets/images/cybersecurity/security-operations-center.jpg` | blogs, careers page (code), jobs, white-papers |
| `assets/images/cybersecurity/why-threat-analyst.webp` | blogs |
| `assets/images/press-news/pr-02.webp` | press-releases |
| `assets/images/press-news/pr-05.webp` | press-releases |
| `assets/images/press-news/pr-06.webp` | press-releases |
| `assets/images/press-news/pr-odisha-gov.webp` | press-releases |
| `assets/images/press-news/pr-odisha-transit.webp` | press-releases |
| `assets/images/whitepapers/wp-ai.webp` | white-papers |
| `assets/images/whitepapers/wp-cloud.webp` | white-papers |
| `assets/images/whitepapers/wp-erp.webp` | white-papers |
| `assets/images/whitepapers/wp-gis.webp` | white-papers |
| `assets/images/whitepapers/wp-hero.webp` | white-papers page (code) |
| `assets/images/whitepapers/wp-iot.webp` | white-papers |

## Known external media

- Author/speaker avatars in `blogs.json` and `webinars.json` are Unsplash URLs (external dependency, preserved).
- Mega-menu card images (`global/mega-menu.json`) are Unsplash URLs or `/egov/images/...` (external dependency, preserved).

## Pre-existing missing references (legacy CMS snapshots, not caused by the refactor)

- `page-about.json` hero video and `page-leadership-management.json` hero videos exist only in the gitignored `large-media/` folder.
- `page-landing.json` partner logo `/assets/images/partners/kbyai.svg` does not exist under `public/`.

## B4 additions (24 registered assets, 61 total)

| Registry keys | Used by |
|---|---|
| `assets/images/csr/csr-blanket-01…06.webp`, `assets/images/csr/samples/food-1…4.svg`, `cyclone-1…4.svg` | `csr.json` events (CSR page) |
| `assets/images/contact/contact-hero-4k.jpg`, `office-glass-hq.jpg` | `contact.json` (hero, head-office photo) |
| `assets/images/leaders/leader-1…6.webp`, `core-integrity.jpg`, `assets/images/careers/hero-sovereign-team-wide.webp` | `leadership-management.json` fallback section (placeholders, value images) |

Not in JSON and still imported by components: Mission/Vision photos (`MissionVision.jsx`), Technology logos (SVG components in `TechLogos.jsx`), CSR drop-in folders (`assets/images/csr/food-distribution`, `cyclone-relief`, globbed by `csrData.js`), Awards background photos (`assets/images/awards/bg-*`, globbed). Technology card photos are external `images.unsplash.com` URLs; accreditation badges are `/api/v1/storage/assets/cms/…` public URLs.

The four pre-existing missing references (About video, Leadership video and height, `partners/kbyai.svg`) are now reported from `home.json`, `about.json` and `leadership-management.json` as known warnings (`KNOWN_MISSING` in `scripts/check-assets.js`).
