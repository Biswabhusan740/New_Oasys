# OASYS Website: Repository Audit (Phase A)

Audit date: 2026-12-31 · Branch: `refactor/repository-architecture` (from `main` @ `8071b22`) · Scope: read-only audit; no source file was changed to produce it.

All counts below were measured from the repository (see `scripts/audit-content.js`, `scripts/check-routes.js`), not taken from earlier documents.

## 1. Corrections to the pre-audit assumptions

| Assumed | Actual |
|---|---|
| Routes such as `/cloud`, `/cybersecurity`, `/people-o`, `/meeta-time`, `/careers` | `/cloud-computing`, `/cyber-security` (+`/cybersecurity`), `/products/people-o`, `/products/meetatime`; `/careers` **redirects** to `/contact/careers` |
| Home = `HomePage.jsx`, About = `AboutPage.jsx` | `pages/LandingPage.jsx`, `pages/Overview.jsx` |
| ~118 routes / ~56 pages (first estimate) | **133 registered routes**: 115 render a page, 18 are redirects; **50 distinct page components** |
| `JourneyData.js`, `leadership.data.js` live in `src/data` | They sit beside their components in `components/about/…` |
| Tests / lint / CI exist | None (`tests/`, `scripts/`, `docs/`, `.github/`, ESLint did not exist) |
| CMS snapshots may be legacy | They are **active**: `src/api/apiServices.js` answers `GET /api/v1/...` from them (see §4) |

## 2. Current architecture

- **Stack:** Vite 6, React 18, react-router-dom 7 (`useRoutes`, lazy-loaded pages), Redux Toolkit, axios, GSAP + `@gsap/react` + Lenis, `motion`, Three.js / react-three-fiber / drei, MUI + Emotion, Bootstrap 5, Tailwind 4, Formik/Yup, Swiper. Three CSS systems coexist.
- **Size:** 449 files in `src` (~72.7k lines JS/JSX, ~23.3k lines CSS). `public/` 54 MB, `src/assets` 26 MB.
- **Layers today:** `pages/` (route components + their section files), `components/` (shared + some page-specific), `common/`, `data/` (JS data modules + `cms/` JSON), `store/website` (Redux slices/thunks), `api/`, `hooks/`, `layouts/WebLayOut.jsx`, `services/candidateService.js`, `routes/Router.jsx`.
- **Hosting:** Cloudflare Worker (`worker.js`, `wrangler.jsonc`) serves `dist/` as an SPA; only non-GET `/api` requests reach the backend (`functions/api/[[path]].js`). Dev server proxies `/api` to `oasysrevamp.demoapplication.in`.
- **Candidate portal:** `services/candidateService.js` is client-only (`localStorage`: session, profile, applications); no backend or token exists in this repo. Nothing from it may enter public JSON.
- **Other repo-root items:** `large-media/` (gitignored, 3 MP4s), `.gemini/rules`, `prompt_spec.txt`, `.wrangler/`, empty `components.json`.

## 3. Data architecture today

| Source | Contents | Consumers |
|---|---|---|
| `src/data/cms/*.json` (11 files, each minified on one line) | CMS API snapshots: `page-landing`, `page-about`, `page-contact`, `page-leadership-management`, 4 `menu-location-*`, `menus-public`, `settings-footer`, `crypto-public-key` | Only `src/api/apiServices.js`, through a custom axios adapter keyed by URL |
| `src/data/*.js` (13 modules, ~2.4k lines) | `blog`, `caseStudies`, `pressReleases`, `webinars`, `whitePapers`, `resourceCenter` (aggregates the first ones), `careersData`, `csrData`, `coreValues`, `deployement.data`, `offerings.data`, `megaMenuCards`, `navLinks` | Resource pages, careers pages, CSR, About (`CoreValuesOrbit`), Landing (`DeploymentJourney`, `NewOfferingSection`), `Navbar`/`MegaMenu`/`MobileDrawer` |
| Other data modules | `enterprise-services/data/{platforms,site}.js`, `egovernance/…/GovernmentInteraction/data.js`, `about/JourneyTimeline/JourneyData.js`, `about/leadershipmanagement/editorial/leadership.data.js`, `egovernance/egovData.js` | respective pages; `platforms.js` also feeds `utils/menuUtils.js` |
| JSX | Everything else: headings, paragraphs, lists, FAQs, stats, form labels/options/validation messages, SEO text, legal text | the page components themselves |

### Redux/CMS flow
`WebLayOut` dispatches `getPublicMenus`, `getPublicMenuByLocation(TOP_NAV|MEGA_MENU|MOBILE_DRAWER)`, `footerList`, `footerContent`, `landingPage`; `Overview` dispatches `aboutPage`; `LeaderShipManagement` dispatches `leadershipManagement`. The contact form POSTs `/api/v7/contact-messages/submit` (`contactPage` thunk, `EnquiryForm`) and is the only live network call.

## 4. Existing CMS integration contract (must be preserved)

`GET` URL to snapshot map in `apiServices.js`: `/api/v1/crypto/public-key`, `/api/v1/menus/public`, `/api/v1/menus/public/location/{TOP_NAV,MEGA_MENU,MOBILE_DRAWER,FOOTER}`, `/api/v1/pages/public/{landing,about,contact,leadership-management}`, `/api/v1/settings/public/footer`. Any other `GET` rejects with a 404-shaped error. Response bodies are the Spring Boot DTOs (`titleSegments: [{text,color}]`, `components[]` with `componentType`, `displayOrder`, `status`, numeric `id`s). **The content layer adds an adapter (`src/services/content/contentAdapter.js`); it does not alter these contracts or files in B1.**

## 5. Content drift investigation (findings)

1. **`page-contact.json` is dead data.** The `getContactPage` thunk exists but is never dispatched, and `ContactPage.jsx` imports no CMS data. The rendered Contact page uses hardcoded `CONTACT_ITEMS`, `ORG_TYPES`, `INTERESTS`, `OFFICES`.
2. **The snapshot disagrees with what is rendered.** Phone `+91 674 230 0708` (snapshot) vs `+91 674 230 0178` (rendered on Contact page, Office map, Footer snapshot, Privacy and Terms). Snapshot delivery nodes carry inconsistent coordinates (e.g. "Bhubaneswar" at 17.4, 78.5; "Bengaluru" at −33.87, 151.2) and a different office model from `OFFICES` (10 offices: 8 India, 1 South Africa, 1 Australia). **Decision applied (as approved): the rendered content is the source of truth.** `0708` needs client confirmation, because it may be a typo or an older number.
3. **Phone `+91 674 230 0178` and `info@oasystspl.com` are duplicated** across `ContactPage`, `OfficeMap` (per office), `EnquiryForm` (`SUPPORT_EMAIL`), `FooterCoastal`, `settings-footer.json`, `PrivacyPolicyPage`, `TermsPage` (the number appears in 7 files in several spellings, e.g. `+91 674 230 0178`, `+91 674 2300178`, `tel:+916742300178`). Target: one `global/contact-details.json`.
4. **`MissionVision.jsx` always renders its `DEFAULT` copy.** It reads `overviewData.missionVision`, but `page-about.json` has no `missionVision` key. The code comment says the wording is a draft "pending approval". It is migrated as-is (with a pending-approval flag) and not rewritten.
5. **Navigation is defined in five places:** `navLinks.js`, `megaMenuCards.js`, `utils/menuUtils.js` (+`platforms.js`), the four `menu-location-*` snapshots, and the footer menu snapshot. Desktop, mobile, mega-menu and footer legitimately differ; shared entries will be referenced from one source in B2.
6. **`INTERESTS` (EnquiryForm)** duplicates the service names found in the navigation.

## 6. Baseline (pre-change) results

| Check | Result |
|---|---|
| `npm run build` (`vite build`, output redirected outside the repo) | **Passes**, ~4 s. Only warning: `vendor-three` chunk 1,008 kB > 600 kB limit (pre-existing; intentional separate chunk). |
| Lint / unit tests | **None existed** before this work. |
| `console.log` calls in `src` | 0 |
| Missing JSON asset references (`scripts/check-assets.js`, new) | **4 pre-existing**: three hero/story videos referenced by `page-about.json` / `page-leadership-management.json` (`…In_house_video.mp4`, `…MD_sir_video.mp4` ×2) exist only in gitignored `large-media/`, not in `public/`; `/assets/images/partners/kbyai.svg` in `page-landing.json` does not exist. Whether the live pages actually request them is **unverified** (needs browser). |
| Browser screenshots / animation capture | **Not captured.** No browser tooling is available in this environment. Documented as a gap; see `docs/REGRESSION_REPORT.md` once created. |
| Git | Working tree on `main` had one pre-existing user change (`package-lock.json`); it was left untouched and is not committed on the refactor branch. |

## 7. Oversized components (>1,000 lines)

`NewOfferingSection` 1907 · `DeploymentJourney` 1863 · `AiPage` 1799 · `CareersPage` 1635 · `TechnologyPage` 1354 · `CandidateProfileWizard` 1294 · `CrystalizedBall` 1280 · `DigitalTransformationPage` 1251 · `ProductCockpits` 1146 · `ItInfraPage` 1096 · `ErpPage` 1090 · `PrivacyPolicyPage` 1082 · `CareersJobsPage` 1058 · `CyberProcessSection` 1029 · `ErpVisualTemplate` 1000. Largest CSS: `resource-center.css` 5844, `style.css` 3265, `careers.css` 2603, `egov.css` 2145.

## 8. Proposed migration plan

| Batch | Scope |
|---|---|
| **B0 (done)** | Branch, audit, baseline, validation scripts |
| **B1 (done)** | `src/content/` skeleton: manifest (every route mapped), schemas, section-type registry, content service (local/API providers + adapter) |
| **B2 (done)** | Global content: navigation, mega menu, mobile nav, footer, company info/contact details, enquiry form. Resolves drift items 3, 5, 6 (see §12) |
| **B3 (done)** | Collections: blogs, case studies, press, webinars, white papers, jobs + asset registry (see §13) |
| B4 | Company pages (home, about, leadership, contact, CSR, awards, technology); reconcile CMS snapshots |
| B5 | Products (8 pages) |
| B6 | Services (about 20 pages, incl. ERP/SAP/AI) |
| B7 | Resources, Careers, Legal, System pages |
| B8 | Feature modularization of oversized components (GSAP untouched) |
| B9 | Cleanup, docs, regression report |

## 9. Risks

- Styled JSX fragments need the rich-text segment format (`richtext.schema.json`, mirrors existing `titleSegments`) to render identically.
- GSAP/ScrollTrigger depends on DOM structure; splitting components must keep selectors and nesting. Leadership story, footer reveal, mega menu: no behavioural edits.
- Vite-imported images cannot live in JSON as imports: use `assets/...` keys resolved by an asset registry (to be built when the first page with imported images is extracted).
- No automated visual tests exist; parity depends on manual/browser checks that cannot run in this environment.
- Legal pages (~1,000 lines each) are long structured text; feasible but large.
- `CandidatePortal.jsx` is imported in `Router.jsx` but no route renders it (cleanup candidate; retained).

## 10. Notes on the inventory below

- Generated by `npm run audit:content` from `Router.jsx` + `manifest.json`. "Closure LOC" is the size of the page's local import closure and **includes shared components it imports** (e.g. the enquiry form), so it overstates page-owned code. Closure analysis stops at `store/`, `api/`, `common/`, `layouts/`, `hooks/`, `utils/`, `lib/`, `services/`.
- "Current content source" is derived from imports of data modules plus manually verified CMS notes; "Hardcoded JSX" means no data module was found, not that every string was reviewed.
- `source-pending` is one shared template used by 5 URLs (Salesforce ×3 and CRM ×2, differing by `title` prop). `*-detail` pages are dynamic templates whose records will live in collections.
- Manifest `route` is the first-registered URL (canonical); other URLs are `aliases`. `detailRoutes` are slug patterns served by the same component.

## 11. Route inventory

### Per-page inventory (one row per manifest page)

| Page id | Component | Primary route | URLs | JSON target | Current content source | Section files | Closure LOC | Media imports | GSAP | 3D | Data/API | Complexity |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| home | LandingPage | / | 1 | content/pages/company/home.json | CMS snapshot page-landing.json (+ JSX) | 0 | 7412 | 18 | yes | no | yes | High |
| about | Overview | /about | 1 | content/pages/company/about.json | CMS snapshot page-about.json (+ JSX, MissionVision DEFAULT) | 0 | 1821 | 9 | yes | yes | yes | Medium |
| csr | CsrPage | /csr | 2 | content/pages/company/csr.json | JS data: csrData.js | 2 | 715 | 14 | no | no | no | Low |
| contact | ContactPage | /contact | 1 | content/pages/company/contact.json | JSX consts (CONTACT_ITEMS/ORG_TYPES/INTERESTS/OFFICES); page-contact.json is NOT rendered | 0 | 1801 | 3 | no | no | yes | Medium |
| careers | CareersPage | /contact/careers | 2 | content/pages/careers/careers.json | JS data: careersData.js | 0 | 2042 | 21 | no | no | yes | Medium |
| jobs | CareersJobsPage | /contact/careers/jobs | 2 | content/pages/careers/jobs.json | JS data: careersData.js | 0 | 1465 | 8 | no | no | yes | Medium |
| candidate-auth | CandidateAuth | /contact/careers/auth | 1 | content/pages/careers/candidate-auth.json | JS data: careersData.js | 0 | 822 | 9 | no | no | yes | Low |
| candidate-profile | CandidateProfileWizard | /contact/careers/onboarding | 1 | content/pages/careers/candidate-profile.json | JS data: careersData.js | 0 | 1701 | 8 | no | no | yes | Medium |
| leadership-management | LeaderShipManagement | /leadership-management | 1 | content/pages/company/leadership-management.json | CMS snapshot page-leadership-management.json + leadership.data.js | 0 | 1520 | 13 | yes | no | yes | Medium |
| e-governance | EGovernancePage | /e-governance | 3 | content/pages/services/e-governance.json | JS data: egovData.js | 17 | 3490 | 0 | no | no | no | High |
| cybersecurity | CyberSecurityPage | /cyber-security | 2 | content/pages/services/cybersecurity.json | Hardcoded JSX | 7 | 3829 | 28 | no | no | no | High |
| digital-transformation | DigitalTransformationPage | /digital-transformation | 1 | content/pages/services/digital-transformation.json | Hardcoded JSX | 0 | 3000 | 6 | yes | no | no | High |
| cloud-computing | CloudPage | /cloud-computing | 1 | content/pages/services/cloud-computing.json | Hardcoded JSX | 8 | 3018 | 26 | no | no | no | High |
| product-engineering | ProductEngineeringPage | /product-engineering | 2 | content/pages/services/product-engineering.json | Hardcoded JSX | 8 | 3326 | 4 | no | yes | no | High |
| software-development | SoftwareDevelopmentPage | /software-development | 2 | content/pages/services/software-development.json | Hardcoded JSX | 4 | 4039 | 0 | yes | yes | no | High |
| technology | TechnologyPage | /technology | 2 | content/pages/company/technology.json | Hardcoded JSX | 1 | 2275 | 0 | no | no | no | Medium |
| awards | AwardsPage | /awards-recognition | 2 | content/pages/company/awards.json | Hardcoded JSX | 0 | 987 | 0 | no | no | no | Low |
| services | ServicesIndex | /services | 1 | content/pages/services/index.json | JS data: site.js | 0 | 169 | 0 | no | no | no | Low |
| erp | ErpPage | /services/erp-solutions | 4 | content/pages/services/erp.json | Hardcoded JSX | 0 | 3289 | 28 | yes | yes | no | High |
| erp-hub | ErpHubPage | /services/erp-hub | 2 | content/pages/services/erp-hub.json | JS data: site.js | 0 | 1249 | 8 | yes | no | no | Medium |
| oracle-erp | OracleErpPage | /services/erp-solutions/oracle-erp | 3 | content/pages/services/oracle-erp.json | JS data: platforms.js, site.js | 0 | 2735 | 13 | yes | no | no | Medium |
| microsoft-dynamics | MicrosoftDynamicsPage | /services/erp-solutions/microsoft-dynamics | 3 | content/pages/services/microsoft-dynamics.json | JS data: platforms.js, site.js | 0 | 1831 | 8 | yes | no | no | Medium |
| odoo-erp | OdooErpPage | /services/erp-solutions/odoo-erp | 3 | content/pages/services/odoo-erp.json | JS data: site.js | 0 | 1699 | 8 | yes | no | no | Medium |
| zoho-erp | ZohoErpPage | /services/erp-solutions/zoho-erp | 3 | content/pages/services/zoho-erp.json | JS data: platforms.js, site.js | 0 | 1832 | 8 | yes | no | no | Medium |
| source-pending | SourcePendingPage | /services/erp-solutions/salesforce | 5 | content/pages/system/source-pending.json | JS data: site.js | 0 | 63 | 0 | no | no | no | Low |
| sap | SapPage | /services/sap-solutions | 4 | content/pages/services/sap.json | JS data: site.js | 0 | 2125 | 21 | yes | yes | no | Medium |
| sap-s4hana | SapS4HanaPage | /services/sap-solutions/s4hana | 3 | content/pages/services/sap-s4hana.json | JS data: site.js | 0 | 1262 | 8 | yes | no | no | Medium |
| artificial-intelligence | AiPage | /services/artificial-intelligence | 6 | content/pages/services/artificial-intelligence.json | Hardcoded JSX | 0 | 2472 | 18 | no | yes | no | Medium |
| iot | IotPage | /services/iot-solutions | 4 | content/pages/services/iot.json | Hardcoded JSX | 0 | 1824 | 26 | yes | no | no | Medium |
| it-infrastructure | ItInfraPage | /services/it-infrastructure | 3 | content/pages/services/it-infrastructure.json | Hardcoded JSX | 0 | 2059 | 29 | yes | no | no | Medium |
| gis | GisPage | /services/geospatial-solutions | 3 | content/pages/services/gis.json | JS data: site.js | 0 | 1987 | 26 | yes | no | no | Medium |
| products | ProductsLandingPage | /products | 3 | content/pages/products/index.json | Hardcoded JSX | 0 | 694 | 2 | no | yes | no | Low |
| people-o | PeopleOPage | /products/people-o | 4 | content/pages/products/people-o.json | Hardcoded JSX | 0 | 2991 | 1 | yes | no | yes | Medium |
| dravya-o | DravyaOPage | /products/dravya-o | 3 | content/pages/products/dravya-o.json | Hardcoded JSX | 0 | 2945 | 1 | yes | no | yes | Medium |
| sales-o | SalesOPage | /products/sales-o | 3 | content/pages/products/sales-o.json | Hardcoded JSX | 0 | 3055 | 1 | yes | no | yes | High |
| ino-o | InoOPage | /products/ino-o | 3 | content/pages/products/ino-o.json | Hardcoded JSX | 0 | 2991 | 0 | yes | no | yes | Medium |
| task-o | TaskOPage | /products/task-o | 2 | content/pages/products/task-o.json | Hardcoded JSX | 0 | 2973 | 0 | yes | no | yes | Medium |
| meetatime | MeetaTimePage | /products/meetatime | 2 | content/pages/products/meetatime.json | Hardcoded JSX | 0 | 2979 | 1 | yes | no | yes | Medium |
| vims-o | VimsOPage | /products/vims-o | 3 | content/pages/products/vims-o.json | Hardcoded JSX | 0 | 2970 | 1 | yes | no | yes | Medium |
| resources | ResourcesPage | /resources | 1 | content/pages/resources/index.json | JS data: pressReleases.js, webinars.js, caseStudies.js, blog.js | 0 | 1814 | 34 | no | yes | no | Medium |
| blog | BlogPage | /blog | 1 | content/pages/resources/blog.json | JS data: resourceCenter.js, careersData.js, webinars.js, pressReleases.js, caseStudies.js, blog.js | 0 | 2002 | 43 | no | no | no | Medium |
| blog-detail | ResourceDetailPage | /blog/:slug | 1 | content/pages/resources/blog-detail.json | JS data: pressReleases.js, resourceCenter.js, careersData.js, webinars.js, caseStudies.js, blog.js | 4 | 3412 | 43 | yes | no | no | High |
| webinars | WebinarPage | /webinar | 1 | content/pages/resources/webinars.json | JS data: resourceCenter.js, careersData.js, webinars.js, pressReleases.js, caseStudies.js, blog.js | 0 | 2031 | 42 | no | no | no | Medium |
| webinar-detail | ResourceDetailPage | /webinar/:slug | 2 | content/pages/resources/webinar-detail.json | JS data: pressReleases.js, resourceCenter.js, careersData.js, webinars.js, caseStudies.js, blog.js | 4 | 3412 | 43 | yes | no | no | High |
| case-studies | CaseStudiesPage | /case-studies | 1 | content/pages/resources/case-studies.json | JS data: caseStudies.js | 1 | 1164 | 12 | no | no | no | Medium |
| case-study-detail | ResourceDetailPage | /case-studies/:slug | 1 | content/pages/resources/case-study-detail.json | JS data: pressReleases.js, resourceCenter.js, careersData.js, webinars.js, caseStudies.js, blog.js | 4 | 3412 | 43 | yes | no | no | High |
| press-releases | PressPage | /press | 1 | content/pages/resources/press-releases.json | JS data: resourceCenter.js, careersData.js, webinars.js, pressReleases.js, caseStudies.js, blog.js | 0 | 2369 | 70 | no | no | no | Medium |
| white-papers | WhitePapersPage | /white-papers | 1 | content/pages/resources/white-papers.json | JS data: whitePapers.js | 0 | 662 | 8 | no | no | no | Low |
| white-paper-detail | WhitePaperDetailPage | /white-papers/:slug | 2 | content/pages/resources/white-paper-detail.json | JS data: whitePapers.js | 0 | 583 | 8 | no | no | no | Low |
| press-detail | ResourceDetailPage | /press/:slug | 2 | content/pages/resources/press-detail.json | JS data: pressReleases.js, resourceCenter.js, careersData.js, webinars.js, caseStudies.js, blog.js | 4 | 3412 | 43 | yes | no | no | High |
| privacy-policy | PrivacyPolicyPage | /privacy-policy | 1 | content/pages/legal/privacy-policy.json | Hardcoded JSX | 1 | 1358 | 0 | yes | no | no | Medium |
| terms-of-service | TermsPage | /terms-of-service | 2 | content/pages/legal/terms-of-service.json | Hardcoded JSX | 1 | 1149 | 0 | yes | no | no | Medium |
| 404 | NotFoundPage | * | 1 | content/pages/system/404.json | JSX | 0 | – | – | – | – | – | – |
| candidate-portal | CandidatePortal | (none) | 0 | content/pages/careers/candidate-portal.json | JS data: careersData.js | 2 | 2839 | 9 | no | no | yes | Medium |

### Per-URL route table (every registered route)

| # | URL | Type | Renders / redirects to | Page id |
|---|---|---|---|---|
| 1 | `/` | page | LandingPage | home |
| 2 | `/about` | page | Overview | about |
| 3 | `/csr` | page | CsrPage | csr |
| 4 | `/corporate-social-responsibility` | page | CsrPage | csr |
| 5 | `/contact` | page | ContactPage | contact |
| 6 | `/contact/careers` | page | CareersPage | careers |
| 7 | `/contact/careers/jobs` | page | CareersJobsPage | jobs |
| 8 | `/contact/careers/portal` | page | CareersJobsPage | jobs |
| 9 | `/contact/careers/auth` | page | CandidateAuth | candidate-auth |
| 10 | `/contact/careers/onboarding` | page | CandidateProfileWizard | candidate-profile |
| 11 | `/contact/careers/:slug` | dynamic | CareersPage | careers |
| 12 | `/leadership-management` | page | LeaderShipManagement | leadership-management |
| 13 | `/e-governance` | page | EGovernancePage | e-governance |
| 14 | `/cyber-security` | page | CyberSecurityPage | cybersecurity |
| 15 | `/cybersecurity` | page | CyberSecurityPage | cybersecurity |
| 16 | `/digital-transformation` | page | DigitalTransformationPage | digital-transformation |
| 17 | `/cloud-computing` | page | CloudPage | cloud-computing |
| 18 | `/product-engineering` | page | ProductEngineeringPage | product-engineering |
| 19 | `/software-development` | page | SoftwareDevelopmentPage | software-development |
| 20 | `/services/software-development` | page | SoftwareDevelopmentPage | software-development |
| 21 | `/technology` | page | TechnologyPage | technology |
| 22 | `/capabilities` | page | TechnologyPage | technology |
| 23 | `/awards-recognition` | page | AwardsPage | awards |
| 24 | `/awards` | page | AwardsPage | awards |
| 25 | `/services` | page | ServicesIndex | services |
| 26 | `/services/erp-solutions` | page | ErpPage | erp |
| 27 | `/services/erp-hub` | page | ErpHubPage | erp-hub |
| 28 | `/erp-hub` | page | ErpHubPage | erp-hub |
| 29 | `/services/erp-solutions/oracle-erp` | page | OracleErpPage | oracle-erp |
| 30 | `/services/oracle-erp` | page | OracleErpPage | oracle-erp |
| 31 | `/oracle-erp` | page | OracleErpPage | oracle-erp |
| 32 | `/services/erp-solutions/microsoft-dynamics` | page | MicrosoftDynamicsPage | microsoft-dynamics |
| 33 | `/services/microsoft-dynamics` | page | MicrosoftDynamicsPage | microsoft-dynamics |
| 34 | `/microsoft-dynamics` | page | MicrosoftDynamicsPage | microsoft-dynamics |
| 35 | `/services/erp-solutions/odoo-erp` | page | OdooErpPage | odoo-erp |
| 36 | `/services/odoo-erp` | page | OdooErpPage | odoo-erp |
| 37 | `/odoo-erp` | page | OdooErpPage | odoo-erp |
| 38 | `/services/erp-solutions/zoho-erp` | page | ZohoErpPage | zoho-erp |
| 39 | `/services/zoho-erp` | page | ZohoErpPage | zoho-erp |
| 40 | `/zoho-erp` | page | ZohoErpPage | zoho-erp |
| 41 | `/services/erp-solutions/salesforce` | page | SourcePendingPage (title="Salesforce & CRM Integration" imageKey="office") | source-pending |
| 42 | `/services/salesforce` | page | SourcePendingPage (title="Salesforce & CRM Integration" imageKey="office") | source-pending |
| 43 | `/salesforce` | page | SourcePendingPage (title="Salesforce & CRM Integration" imageKey="office") | source-pending |
| 44 | `/erp-solutions` | page | ErpPage | erp |
| 45 | `/erp` | page | ErpPage | erp |
| 46 | `/services/erp` | page | ErpPage | erp |
| 47 | `/services/sap-solutions` | page | SapPage | sap |
| 48 | `/services/sap-solutions/s4hana` | page | SapS4HanaPage | sap-s4hana |
| 49 | `/services/s4hana` | page | SapS4HanaPage | sap-s4hana |
| 50 | `/s4hana` | page | SapS4HanaPage | sap-s4hana |
| 51 | `/sap-solutions` | page | SapPage | sap |
| 52 | `/sap` | page | SapPage | sap |
| 53 | `/services/sap` | page | SapPage | sap |
| 54 | `/services/crm-solutions` | page | SourcePendingPage (title="CRM Solutions" imageKey="office") | source-pending |
| 55 | `/crm-solutions` | page | SourcePendingPage (title="CRM Solutions" imageKey="office") | source-pending |
| 56 | `/services/artificial-intelligence` | page | AiPage | artificial-intelligence |
| 57 | `/artificial-intelligence` | page | AiPage | artificial-intelligence |
| 58 | `/enterprise-ai` | page | AiPage | artificial-intelligence |
| 59 | `/ai-solutions` | page | AiPage | artificial-intelligence |
| 60 | `/ai` | page | AiPage | artificial-intelligence |
| 61 | `/services/ai` | page | AiPage | artificial-intelligence |
| 62 | `/services/iot-solutions` | page | IotPage | iot |
| 63 | `/iot-solutions` | page | IotPage | iot |
| 64 | `/iot` | page | IotPage | iot |
| 65 | `/services/iot` | page | IotPage | iot |
| 66 | `/services/it-infrastructure` | page | ItInfraPage | it-infrastructure |
| 67 | `/it-infrastructure` | page | ItInfraPage | it-infrastructure |
| 68 | `/infrastructure` | page | ItInfraPage | it-infrastructure |
| 69 | `/services/geospatial-solutions` | page | GisPage | gis |
| 70 | `/geospatial-solutions` | page | GisPage | gis |
| 71 | `/gis` | page | GisPage | gis |
| 72 | `/services/e-governance` | page | EGovernancePage | e-governance |
| 73 | `/egovernance` | page | EGovernancePage | e-governance |
| 74 | `/industries` | page | ProductEngineeringPage | product-engineering |
| 75 | `/products` | page | ProductsLandingPage | products |
| 76 | `/platforms` | page | ProductsLandingPage | products |
| 77 | `/all-products` | page | ProductsLandingPage | products |
| 78 | `/products/people-o` | page | PeopleOPage | people-o |
| 79 | `/people-o` | page | PeopleOPage | people-o |
| 80 | `/products/hrms-people-o` | page | PeopleOPage | people-o |
| 81 | `/hrms-people-o` | page | PeopleOPage | people-o |
| 82 | `/products/dravya-o` | page | DravyaOPage | dravya-o |
| 83 | `/dravya-o` | page | DravyaOPage | dravya-o |
| 84 | `/dravya` | page | DravyaOPage | dravya-o |
| 85 | `/products/sales-o` | page | SalesOPage | sales-o |
| 86 | `/sales-o` | page | SalesOPage | sales-o |
| 87 | `/sales` | page | SalesOPage | sales-o |
| 88 | `/products/ino-o` | page | InoOPage | ino-o |
| 89 | `/ino-o` | page | InoOPage | ino-o |
| 90 | `/ino` | page | InoOPage | ino-o |
| 91 | `/products/task-o` | page | TaskOPage | task-o |
| 92 | `/task-o` | page | TaskOPage | task-o |
| 93 | `/pms-task-o` | redirect | `/products/task-o` | – |
| 94 | `/products/meetatime` | page | MeetaTimePage | meetatime |
| 95 | `/meetatime` | page | MeetaTimePage | meetatime |
| 96 | `/meet-o` | redirect | `/products/meetatime` | – |
| 97 | `/meet-o-board-management-system` | redirect | `/products/meetatime` | – |
| 98 | `/products/vims-o` | page | VimsOPage | vims-o |
| 99 | `/vims-o` | page | VimsOPage | vims-o |
| 100 | `/vims` | page | VimsOPage | vims-o |
| 101 | `/vehicle-tracking-system` | redirect | `/products/vims-o` | – |
| 102 | `/attendance-tracking-system` | redirect | `/products/people-o` | – |
| 103 | `/resources` | page | ResourcesPage | resources |
| 104 | `/data` | redirect | `/resources` | – |
| 105 | `/blog` | page | BlogPage | blog |
| 106 | `/blog/:slug` | dynamic | ResourceDetailPage (kind="blog") | blog-detail |
| 107 | `/blogs` | redirect | `/blog` | – |
| 108 | `/webinar` | page | WebinarPage | webinars |
| 109 | `/webinar/:slug` | dynamic | ResourceDetailPage (kind="webinar") | webinar-detail |
| 110 | `/webinars` | redirect | `/webinar` | – |
| 111 | `/webinars/:slug` | dynamic | ResourceDetailPage (kind="webinar") | webinar-detail |
| 112 | `/careers` | redirect | `/contact/careers` | – |
| 113 | `/careers/jobs` | redirect | `/contact/careers/jobs` | – |
| 114 | `/careers/portal` | redirect | `/contact/careers/portal` | – |
| 115 | `/careers/auth` | redirect | `/contact/careers/auth` | – |
| 116 | `/careers/onboarding` | redirect | `/contact/careers/onboarding` | – |
| 117 | `/careers/:slug` | redirect | `/contact/careers/:slug` | – |
| 118 | `/case-studies` | page | CaseStudiesPage | case-studies |
| 119 | `/case-studies/:slug` | dynamic | ResourceDetailPage (kind="case-study") | case-study-detail |
| 120 | `/case-study` | redirect | `/case-studies` | – |
| 121 | `/press` | page | PressPage | press-releases |
| 122 | `/white-papers` | page | WhitePapersPage | white-papers |
| 123 | `/white-papers/:slug` | dynamic | WhitePaperDetailPage | white-paper-detail |
| 124 | `/whitepapers` | redirect | `/white-papers` | – |
| 125 | `/whitepapers/:slug` | dynamic | WhitePaperDetailPage | white-paper-detail |
| 126 | `/press/:slug` | dynamic | ResourceDetailPage (kind="press") | press-detail |
| 127 | `/press-release` | redirect | `/press` | – |
| 128 | `/press-releases` | redirect | `/press` | – |
| 129 | `/press-releases/:slug` | dynamic | ResourceDetailPage (kind="press") | press-detail |
| 130 | `/privacy-policy` | page | PrivacyPolicyPage | privacy-policy |
| 131 | `/terms-of-service` | page | TermsPage | terms-of-service |
| 132 | `/terms-and-conditions` | page | TermsPage | terms-of-service |
| 133 | `*` | dynamic | NotFoundPage | 404 |


## 12. B2 update: global content (2026-12-31)

**What changed:** seven files in `src/content/global/` (`navigation`, `mega-menu`, `mobile-navigation`, `footer`, `company-information`, `contact-details`, `enquiry-form`) are now the only source for Navbar, MegaMenu, MobileDrawer, Footer/FooterCoastal, EnquiryForm, the Contact page's contact tiles and the Office map. No `common-faqs.json`: no FAQ text is shared between pages.

**Discovery that shaped the migration (verified by reading the code, then by SSR output):**
- Navbar always rendered a static list; the `TOP_NAV` snapshot was ignored.
- MegaMenu and MobileDrawer rendered the CMS snapshots after running title-matching heuristics (`utils/menuUtils.js`, ~150 lines inside the components). The JSON files hold the **result** of that mapping, so the heuristics are no longer needed for rendering; their output was produced by running the original code on the snapshots.
- Footer ignored its CMS menu tree entirely (the footer columns were hardcoded), took socials/certs/copy from the settings snapshot, and silently discarded the CMS Twitter URL because of a name-matching bug (conflict C2).
- `page-contact.json` remains unrendered (audit §5).

**Duplication removed:** the main phone number and general email now exist once (`contact-details.json`); the Contact page, 10 office records, footer, mobile drawer and enquiry form all reference it. Social links: one canonical list (footer) instead of three. Navigation: mega menu / mobile / footer / top bar remain separate files because their structures intentionally differ. Remaining copies of the phone/email are inside the legal-page prose (B7).

**Verification performed:** production build; schema + cross-reference validation; route check including 85 internal destinations in global JSON; asset check; 4 unit tests; and a new byte-level SSR comparison (`npm run snapshot:ssr`) of Navbar, MegaMenu (open), MobileDrawer (open), Footer, EnquiryForm, OfficeMap and ContactPage taken before and after the change: **identical HTML** (React's `<!-- -->` text-node separators ignored for the two components whose adjacent text nodes were re-split). **Not verified:** pixel rendering, hover/scroll/GSAP behaviour, the footer reveal, mega-menu transitions, drawer accordion interaction, and a real form submission, because no browser is available here.

**Bundle:** main chunk 327.1 kB to 336.7 kB (+9.5 kB raw, +0.5 kB gzip), since global JSON is bundled eagerly (required to render header/footer on the first frame). The 11 CMS snapshots are still bundled for the API adapter.

**Conflicts:** see `docs/CONTENT_CONFLICTS.md` (16 entries, 7 open).


## 13. B3 update: collections and asset registry (2026-12-31)

**Migrated:** six collections (14 + 12 + 6 + 6 + 6 + 12 = 56 records) from `blog.js`, `caseStudies.js`, `pressReleases.js`, `webinars.js`, `whitePapers.js` and `careersData.js` into `src/content/collections/`. Each record is deep-equal to the original (ids, slugs, text, order; images become asset keys). `resourceCenter.js` was not edited: it still derives page content from the same exports.

**Data modules retained as thin adapters.** They still hold page-level content (filter lists, listing headings via `resourceCenter.js`, `MEDIA_CONTACT`, career domains/stats), which B7 moves into page JSON. Their record arrays now come from JSON through `services/content/collectionContent.js` and are resolved through the asset registry. Consumers needed no change, so nothing was deleted: the modules are not yet removable.

**Jobs:** there is no backend or live job API in this repository (`candidateService.js` uses browser storage). `jobs.json` is the public listing content only; nothing candidate-related moved.

**Asset registry:** `src/assets/assetRegistry.js` (37 assets, explicit imports, one entry each). JSON stores `assets/...` keys. Details: docs/ASSET_MAPPING.md.

**Verification:** `npm run validate` (per-collection schemas, unique ids/slugs, featured blog, detail-template pages in manifest), `check:assets` (registry integrity), 9 unit tests, production build (main chunk +1.4 kB; collection JSON lives in route chunks: blogs 9 kB, jobs 17 kB, white-papers 13 kB), and a byte-level SSR comparison of **66 pages**: listing pages (resources, blog, case studies, press, webinars, white papers, home blog section, careers, jobs, candidate auth/wizard) and detail pages for every record (14 blogs, 12 case studies, 6 press, 6 webinars by position, 6 white papers, 3 career slugs, one unknown slug): **66 of 66 identical**.

**Not verified (no browser available):** filter/search/pagination clicks, sorting after interaction, animations, responsive layout, console errors, real downloads. The filters and sort code were not modified and consume identical data.

## 14. B4 update: company pages (2026-12-31)

**Migrated (7 pages, one JSON each):** `home`, `about`, `leadership-management`, `contact`, `csr`, `awards`, `technology` in `src/content/pages/company/`. Manifest: 7 of 54 pages ready. `/awards-recognition` is the primary awards route (`/awards` is an alias); `/capabilities` aliases technology; `/corporate-social-responsibility` aliases csr.

**Three consumption patterns:**

1. *CMS-contract pages (home, about, leadership):* the CMS DTOs moved from `src/data/cms/page-{landing,about,leadership-management}.json` into the page JSON. `apiServices.js` rebuilds the three `/api/v1/pages/public/*` responses from them (`toCmsContract`), so Redux thunks and components are unchanged. Deep-equal to the old snapshots was verified before the snapshot files were removed; `apiServices.js` was their only importer.
2. *Page JSON read directly (csr, awards, technology, contact):* components read `getPageSync(id)` (eager `pages/company/*.json` glob, so the JSON lives in the lazy route chunk).
3. *Data adapters:* `csrData.js` and `leadership.data.js` keep their exports but read from page JSON.

**Kept on purpose:** `src/data/cms/page-contact.json` (unrendered legacy contract; phone conflict C1 open), the menu/footer snapshots, `crypto-public-key.json`.

**Still in code (not editorial page copy, or deferred):** CSR showcase and lightbox aria-labels and button text, Contact map zoom aria-labels, Leadership chapter component strings, Technology 3D logo components and themes, Awards background photo globs, and the dead JS fallbacks `coreValues.js`, `JourneyData.js`, `offerings.data.js`, `deployement.data.js` and the `Sevices` products array (not extracted: it would create a second source of truth; cleanup candidates D4-D8).

**Removed:** `src/data/cms/page-landing.json`, `page-about.json`, `page-leadership-management.json`.

**Verification limits:** SSR before/after comparison covers 73 targets. Browser, animation, responsive and console checks were not possible in this environment.

## 15. B5 update: products and services (2026-12-31)

**Routes:** 8 product pages (landing plus 7 products) and 19 service pages = 27 content pages, 27 JSON files, all consumed (each file has at least one importing component). 54 manifest pages, 34 now ready, 20 pending (resources, careers, legal, system, source-pending). B5.5 re-audit: no further product/service routes exist; Salesforce/CRM URLs resolve to the registered `SourcePendingPage` placeholder (category system), whose placeholder status was preserved and which stays with the pending system pages.

**Method:** seven agents migrated disjoint page groups in parallel; integration, validation and the commits were done centrally in four sub-batch commits (B5.1 products, B5.2 core capabilities, B5.3 enterprise services, B5.4 ERP/SAP) plus an infrastructure commit. Scope check: every modified file was inside the assigned folders, the shared asset registry (140 imports, 140 entries, no duplicates), and three product hero components. The user's own `package-lock.json` change was left uncommitted.

**Regressions found and fixed during integration:**
1. Aggregating `import.meta.glob` in `pageContent.js` made every route chunk import all 32 page chunks (including GisDotGlobeHero, 259 kB). Replaced with per-page JSON imports; `pageContent.js` chunk is now 158 bytes.
2. Three product pages (task-o, meetatime, vims-o) had JSON content that the JSX still hardcoded (12-13 strings each). Wired to the JSON.
3. Four JSON files used `seo.title`, which the SEO schema does not allow; now `seo.metaTitle`.
4. An agent changed lifecycle fallback image paths (behaviour change); reverted.
5. Unrendered, unverified fields were moved from the active JSON to `docs/legacy-content/`.

**Bundle:** see the B5 completion report.

## 16. B6 update: resources, careers, candidate, legal and system pages (2026-12-31)

**Coverage:** 20 pages migrated in B6.1-B6.6; 54 of 54 manifest pages are now `ready` and each has one canonical JSON file consumed by its component. `candidate-portal` stays unrouted (component only). Salesforce and CRM aliases are unchanged: five URLs, two titles, status `placeholder`.

**Method:** five agents on disjoint files; integration, validation and six sub-batch commits done centrally. Each commit carries its own manifest flips so every commit validates.

**Findings during integration:**
1. `LegalContent.jsx` allowed any attribute and URL on allow-listed tags. Hardened with an attribute allow-list, string-only values, a target allow-list and a URL-protocol allow-list.
2. The `route: null` in `candidate-portal.json` failed the schema; the key was removed (unrouted).
3. Three tests needed updates: asset count 140 to 149 (verified: 140 + 1 press thumbnail + 8 careers keys, no duplicates), and the pending-content assertion for `careers` (no pending pages remain).
4. The career job-detail branch in `ResourceDetailPage` is unreachable (no route passes `kind="career"`).
5. SSR cannot cover candidate pages beyond sign-in and wizard step 1; the rest is diff-reviewed only.

## 17. B7 update: feature-based modularization (2026-12-31)

`src/pages` no longer exists; every page lives in `src/features/<feature>/`. See `ARCHITECTURE.md` (final tree, rules, deferred items) and `MIGRATION_REPORT.md` (commits). Findings: the component split left one helper reference (`getCardEdgeIntersection`) undefined in code that runs only after mount; SSR could not see it, a new `check:undefined` step did, and it was fixed. Bundle output is unchanged except that product pages no longer share a chunk holding all seven cockpits.
