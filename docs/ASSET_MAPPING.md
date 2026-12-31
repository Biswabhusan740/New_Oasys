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

## B5 additions (79 registered assets, 140 total)

Keys are what the page JSON stores; `resolveAsset(key)` returns the bundled URL. Source paths are the imports in `src/assets/assetRegistry.js`. Verified by `npm run check:assets` (all keys referenced by page JSON resolve; no duplicate keys).

| Registry key | Source file | Consuming page JSON |
|---|---|---|
| `assets/images/ai-case-studies-preview.webp` | `./images/ai-case-studies-preview.webp` | artificial-intelligence |
| `assets/images/blog/architecture-lens.webp` | `./images/blog/architecture-lens.webp` | cloud-computing (code: pages/resources/BlogPage.jsx) |
| `assets/images/concept-to-production/thumb_01_concept.jpg` | `./images/concept-to-production/thumb_01_concept.jpg` | product-engineering |
| `assets/images/concept-to-production/thumb_02_engineering.jpg` | `./images/concept-to-production/thumb_02_engineering.jpg` | product-engineering |
| `assets/images/concept-to-production/thumb_03_testing.jpg` | `./images/concept-to-production/thumb_03_testing.jpg` | product-engineering |
| `assets/images/concept-to-production/thumb_04_manufacturing.jpg` | `./images/concept-to-production/thumb_04_manufacturing.jpg` | product-engineering |
| `assets/images/concept-to-production/thumb_05_scale.jpg` | `./images/concept-to-production/thumb_05_scale.jpg` | product-engineering |
| `assets/images/contact/hero-campus-4k.webp` | `./images/contact/hero-campus-4k.webp` | erp (code: pages/contact/CareersPage.jsx) |
| `assets/images/customer-success/healthcare-ai.webp` | `./images/customer-success/healthcare-ai.webp` | it-infrastructure, sap (code: components/customerSuccess/StickyCustomerSuccess.jsx) |
| `assets/images/cybersecurity/cyber-monitoring-ai.jpg` | `./images/cybersecurity/cyber-monitoring-ai.jpg` | cybersecurity, index |
| `assets/images/cybersecurity/industries/industry-banking.webp` | `./images/cybersecurity/industries/industry-banking.webp` | cloud-computing, cybersecurity, digital-transformation |
| `assets/images/cybersecurity/industries/industry-education.webp` | `./images/cybersecurity/industries/industry-education.webp` | artificial-intelligence, cloud-computing, cybersecurity, digital-transformation, erp, sap |
| `assets/images/cybersecurity/industries/industry-government.webp` | `./images/cybersecurity/industries/industry-government.webp` | cloud-computing, cybersecurity, digital-transformation |
| `assets/images/cybersecurity/industries/industry-healthcare.webp` | `./images/cybersecurity/industries/industry-healthcare.webp` | cloud-computing, cybersecurity, digital-transformation |
| `assets/images/cybersecurity/industries/industry-manufacturing.webp` | `./images/cybersecurity/industries/industry-manufacturing.webp` | cloud-computing, cybersecurity, digital-transformation |
| `assets/images/cybersecurity/industries/industry-software.webp` | `./images/cybersecurity/industries/industry-software.webp` | cloud-computing, cybersecurity, digital-transformation |
| `assets/images/cybersecurity/lifecycle-01-assessment.webp` | `./images/cybersecurity/lifecycle-01-assessment.webp` | cybersecurity |
| `assets/images/cybersecurity/lifecycle-02-testing.webp` | `./images/cybersecurity/lifecycle-02-testing.webp` | cybersecurity |
| `assets/images/cybersecurity/lifecycle-03-hardening.webp` | `./images/cybersecurity/lifecycle-03-hardening.webp` | cloud-computing, cybersecurity |
| `assets/images/cybersecurity/lifecycle-04-monitoring.webp` | `./images/cybersecurity/lifecycle-04-monitoring.webp` | cybersecurity |
| `assets/images/cybersecurity/threat-dashboard.jpg` | `./images/cybersecurity/threat-dashboard.jpg` | cloud-computing, cybersecurity |
| `assets/images/cybersecurity/why-oasys-hq.webp` | `./images/cybersecurity/why-oasys-hq.webp` | cybersecurity, sap |
| `assets/images/deployment/architect.webp` | `./images/deployment/architect.webp` | cloud-computing, cybersecurity, erp, sap (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/deployment/assess.webp` | `./images/deployment/assess.webp` | cloud-computing, cybersecurity |
| `assets/images/deployment/build.webp` | `./images/deployment/build.webp` | cybersecurity, erp, sap (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/deployment/deploy.webp` | `./images/deployment/deploy.webp` | cloud-computing, cybersecurity, erp, sap (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/deployment/discover.webp` | `./images/deployment/discover.webp` | cloud-computing, cybersecurity, erp, sap (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/deployment/integrate.webp` | `./images/deployment/integrate.webp` | cloud-computing, cybersecurity, erp, sap |
| `assets/images/deployment/optimize.webp` | `./images/deployment/optimize.webp` | cloud-computing, cybersecurity, erp, sap |
| `assets/images/deployment/validate.webp` | `./images/deployment/validate.webp` | cloud-computing, cybersecurity, erp, sap |
| `assets/images/erp/oracle-ai-automation.webp` | `./images/erp/oracle-ai-automation.webp` | oracle-erp |
| `assets/images/erp/oracle-hero-3d.webp` | `./images/erp/oracle-hero-3d.webp` | oracle-erp |
| `assets/images/erp/oracle-platforms.webp` | `./images/erp/oracle-platforms.webp` | oracle-erp |
| `assets/images/erp/oracle-services-3d.webp` | `./images/erp/oracle-services-3d.webp` | oracle-erp |
| `assets/images/erp/oracle-why-oasys.webp` | `./images/erp/oracle-why-oasys.webp` | oracle-erp |
| `assets/images/gis-bento/gis-01.webp` | `./images/gis-bento/gis-01.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-02.webp` | `./images/gis-bento/gis-02.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-03.webp` | `./images/gis-bento/gis-03.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-04.webp` | `./images/gis-bento/gis-04.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-05.webp` | `./images/gis-bento/gis-05.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-06.webp` | `./images/gis-bento/gis-06.webp` | gis (code: components/resources/PressMarqueeHero.jsx) |
| `assets/images/gis-bento/gis-07.webp` | `./images/gis-bento/gis-07.webp` | gis |
| `assets/images/gis-bento/gis-08.webp` | `./images/gis-bento/gis-08.webp` | gis |
| `assets/images/gis-bento/gis-09.webp` | `./images/gis-bento/gis-09.webp` | gis |
| `assets/images/gis-bento/gis-10.webp` | `./images/gis-bento/gis-10.webp` | gis |
| `assets/images/infra/infra-cloud.jpg` | `./images/infra/infra-cloud.jpg` | it-infrastructure |
| `assets/images/infra/infra-datacenter.jpg` | `./images/infra/infra-datacenter.jpg` | it-infrastructure |
| `assets/images/infra/infra-hero.jpg` | `./images/infra/infra-hero.jpg` | it-infrastructure |
| `assets/images/infra/infra-network.jpg` | `./images/infra/infra-network.jpg` | iot, it-infrastructure |
| `assets/images/infra/infra-noc.jpg` | `./images/infra/infra-noc.jpg` | iot, it-infrastructure |
| `assets/images/infra/infra-security.jpg` | `./images/infra/infra-security.jpg` | it-infrastructure |
| `assets/images/infra/logos/aws.svg` | `./images/infra/logos/aws.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/cisco.svg` | `./images/infra/logos/cisco.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/dell.svg` | `./images/infra/logos/dell.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/hp.svg` | `./images/infra/logos/hp.svg` | iot, it-infrastructure |
| `assets/images/infra/logos/microsoft.svg` | `./images/infra/logos/microsoft.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/odoo.svg` | `./images/infra/logos/odoo.svg` | it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/oracle.svg` | `./images/infra/logos/oracle.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/salesforce.svg` | `./images/infra/logos/salesforce.svg` | it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/sap.svg` | `./images/infra/logos/sap.svg` | iot, it-infrastructure (code: components/common/OasysConsultationSection.jsx) |
| `assets/images/infra/logos/zoho.svg` | `./images/infra/logos/zoho.svg` | it-infrastructure |
| `assets/images/iot/iot-edge.jpg` | `./images/iot/iot-edge.jpg` | iot |
| `assets/images/iot/iot-fleet.jpg` | `./images/iot/iot-fleet.jpg` | iot |
| `assets/images/iot/iot-hero.jpg` | `./images/iot/iot-hero.jpg` | iot |
| `assets/images/iot/iot-irrigation.jpg` | `./images/iot/iot-irrigation.jpg` | iot, it-infrastructure |
| `assets/images/iot/iot-scada.jpg` | `./images/iot/iot-scada.jpg` | iot |
| `assets/images/iot/iot-smart-city.jpg` | `./images/iot/iot-smart-city.jpg` | iot, it-infrastructure |
| `assets/images/journey/journey-ai.jpg` | `./images/journey/journey-ai.jpg` | artificial-intelligence |
| `assets/images/journey/journey-city.jpg` | `./images/journey/journey-city.jpg` | artificial-intelligence, erp, gis |
| `assets/images/journey/journey-cloud.jpg` | `./images/journey/journey-cloud.jpg` | artificial-intelligence, cloud-computing, gis |
| `assets/images/journey/journey-dashboard.jpg` | `./images/journey/journey-dashboard.jpg` | artificial-intelligence, cloud-computing, erp, gis, iot |
| `assets/images/journey/journey-government.jpg` | `./images/journey/journey-government.jpg` | artificial-intelligence, gis |
| `assets/images/journey/journey-office.jpg` | `./images/journey/journey-office.jpg` | gis |
| `assets/images/products/dravya-o-laptop.webp` | `./images/products/dravya-o-laptop.webp` | dravya-o |
| `assets/images/products/meetatime-laptop.webp` | `./images/products/meetatime-laptop.webp` | meetatime |
| `assets/images/products/people-o-laptop.webp` | `./images/products/people-o-laptop.webp` | people-o |
| `assets/images/products/sales-o-laptop.webp` | `./images/products/sales-o-laptop.webp` | sales-o |
| `assets/images/products/vims-o-laptop.webp` | `./images/products/vims-o-laptop.webp` | vims-o |
| `assets/images/why-choose-oasys-ai-bg.webp` | `./images/why-choose-oasys-ai-bg.webp` | artificial-intelligence |

### B5 missing-reference status

No B5 reference is unresolved except these pre-existing ones (all reported as known warnings in `KNOWN_MISSING`, none introduced by B5): About video, Leadership video and height, `partners/kbyai.svg`, and the 5 `concept-to-production/thumb_0N_*.jpg` fallback paths in `product-engineering.json` (`onError` fallback only; the files never existed under `public/`).

Registry concurrency: seven agents edited the registry concurrently; final audit found 0 duplicate keys and matching import/entry counts. Registry edits now use the `@@registry-imports-end` / `@@registry-entries-end` markers.

## B6 additions (9 registered assets, 149 total)

| Registry key | Source file | Consumer |
|---|---|---|
| `assets/images/careers/careers-hero-glossy.webp` | `./images/careers/careers-hero-glossy.webp` | careers |
| `assets/images/careers/hero-gemini-4k.webp` | `./images/careers/hero-gemini-4k.webp` | careers |
| `assets/images/careers/oasys-team-collaboration.jpg` | `./images/careers/oasys-team-collaboration.jpg` | careers (code: components/about/MissionVision.jsx) |
| `assets/images/egov/governance-summit-thumb.webp` | `./images/egov/governance-summit-thumb.webp` | press-detail |
| `assets/images/leaders/leader-1.jpg` | `./images/leaders/leader-1.jpg` | careers |
| `assets/images/leaders/leader-2.jpg` | `./images/leaders/leader-2.jpg` | careers |
| `assets/images/leaders/leader-3.jpg` | `./images/leaders/leader-3.jpg` | careers |
| `assets/images/leaders/leader-4.jpg` | `./images/leaders/leader-4.jpg` | careers |
| `assets/images/leaders/leader-6.jpg` | `./images/leaders/leader-6.jpg` | careers |

The `.jpg` leader keys are distinct files from the `.webp` leader keys already registered (the careers page used the `.jpg` files). No new missing references: the 9 pre-existing warnings are unchanged.

## Missing references: actual impact (B9 investigation)

| Reference | Used by | Impact |
|---|---|---|
| `/api/v1/storage/assets/cms/20260827_223025_In_house_video.mp4` (about) and the two `..._MD_sir_video.mp4` (leadership) | CMS DTO video URLs. The source files exist only in the gitignored `large-media/` folder; at runtime `/api/v1/storage` is proxied to the backend (`functions/api/[[path]].js`) | Works only if the backend storage holds the files. The About page falls back to `/assets/video/about-hero.mp4` only when the CMS URL is empty, not when it 404s |
| `/assets/images/partners/kbyai.svg` | `home-partners` section of the home CMS DTO | No impact on the site: no component renders that section. It is visible to API consumers of the DTO |
| `/assets/images/concept-to-production/thumb_0N_*.jpg` (5) | `fallbackImage` of the Product Engineering lifecycle, used only in an `onError` handler | No impact unless the primary image fails; then the fallback also 404s |

No unrelated asset was substituted. The registry now holds 149 assets.
