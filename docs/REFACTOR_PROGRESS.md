# Refactor progress

Status values: Pending, In progress, Completed, Blocked, Verification required. A page is **Completed** only when its page JSON is consumed by the frontend. Updated at the end of B4.

## Batches

| Batch | Scope | Status |
|---|---|---|
| B0 | Branch, audit, baseline, validation scripts | Completed |
| B1 | Content skeleton, manifest, schemas, content service | Completed |
| B2 | Global content (navigation, mega menu, mobile nav, footer, company info, contact details, enquiry form) | Completed (browser verification pending) |
| B3 | Collections (blogs, case studies, press, webinars, white papers, jobs) + asset registry | Completed (browser verification pending) |
| B4 | Company pages (home, about, leadership, contact, csr, awards, technology) | Completed for extraction and consumption; editorial conflicts open (phone C1, Mission/Vision C15, D1–D15); browser verification pending |
| B4 | Company pages | Pending |
| B5 | Products | Pending |
| B6 | Services | Pending |
| B7 | Resources, Careers, Legal, System | Pending |
| B8 | Feature modularization | Pending |
| B9 | Cleanup, docs, regression report | Pending |

## Collections (B3)

| Collection | Records | Consumers (via `src/data/*` adapters, reading `services/content/collectionContent`) | Extraction | Verification |
|---|---|---|---|---|
| blogs.json | 14 | BlogPage, ResourceDetailPage, BlogArticleDetail, ResourcesPage, BlogSec (home) | Completed | Data deep-equal; 66 SSR pages identical |
| case-studies.json | 12 | CaseStudiesPage, CaseStudiesMotion, CaseStudyHero, ResourceDetailPage, ResourcesPage | Completed | same |
| press-releases.json | 6 | PressPage, PressReleaseDetail, ResourceDetailPage, ResourcesPage | Completed | same |
| webinars.json | 6 | WebinarsPage, ResourceDetailPage, ResourcesPage | Completed | same |
| white-papers.json | 6 | WhitePapersPage, WhitePaperDetailPage | Completed | same |
| jobs.json | 12 | CareersPage, CareersJobsPage, CandidateAuth, CandidateProfileWizard | Completed | same |

**Page-level content still in code (pending B7, not collection data):** blog/case-study/press/webinar listing titles and intros (`resourceCenter.js`), filter lists (`BLOG_CATEGORIES`, `SECTORS`, `WEBINAR_CATEGORIES`, `WHITE_PAPER_TOPICS`), `MEDIA_CONTACT`, `SPEAKERS` (unused), careers culture/domains/stats (`CAREER_DOMAINS`, `CAREER_STATS`, `careersContent`), plus the listing/detail page copy inside the page components. Target files: pages/resources/{index,blog,case-studies,press-releases,webinars,white-papers}.json, the five `*-detail.json` templates, pages/careers/{careers,jobs,candidate-auth,candidate-profile}.json.

## Global content (B2)

| File | Consumers | Extraction | Component migration | Verification |
|---|---|---|---|---|
| navigation.json | Navbar | Completed | Completed | SSR markup identical; browser pending |
| mega-menu.json | MegaMenu | Completed | Completed | SSR markup identical; browser pending |
| mobile-navigation.json | MobileDrawer | Completed | Completed | SSR markup identical; browser pending |
| footer.json + company-information.json | Footer, FooterCoastal | Completed | Completed | SSR markup identical; browser pending |
| contact-details.json | Contact page, OfficeMap, Footer, MobileDrawer, EnquiryForm | Completed | Completed | SSR markup identical; browser pending |
| enquiry-form.json | EnquiryForm | Completed | Completed | SSR markup identical; submit flow untested in browser |
| common-faqs.json | none | Not applicable (no shared FAQs) | n/a | n/a |

## Pages (all manifest entries)

Content extraction: Pending unless noted. Asset/build/visual/functional statuses are Pending until the page is migrated. Build status of the whole site: passing.

| Page id | Primary route | Component | Target JSON | Extraction | Component migration | Outstanding |
|---|---|---|---|---|---|---|
| home | / | LandingPage | content/pages/company/home.json | Completed | Completed (SSR parity; browser pending) | Home hero, services, journey, offerings, case studies, blogs, partners, careers hero served from home.json through the CMS contract adapter; hero CTA from JSON |
| about | /about | Overview | content/pages/company/about.json | Verification required (editorial conflicts open) | Completed (SSR parity; browser pending) | CMS DTO in about.json via adapter; Mission/Vision draft section (flagged draft-pending-approval). Dead JS fallbacks not extracted (D4-D6) |
| csr | /csr | CsrPage | content/pages/company/csr.json | Completed | Completed (SSR parity; browser pending) | Events, copy and CTA from csr.json; photo drop-in folders preserved |
| contact | /contact | ContactPage | content/pages/company/contact.json | Verification required (editorial conflicts open) | Completed (SSR parity; browser pending) | Hero, intro, locations copy and labels from contact.json; offices, phones, emails and form still global JSON. page-contact.json snapshot kept unrendered (C1, D1). Zoom/aria labels still in JSX |
| careers | /contact/careers | CareersPage | content/pages/careers/careers.json | Pending | Pending |  |
| jobs | /contact/careers/jobs | CareersJobsPage | content/pages/careers/jobs.json | Pending | Pending |  |
| candidate-auth | /contact/careers/auth | CandidateAuth | content/pages/careers/candidate-auth.json | Pending | Pending |  |
| candidate-profile | /contact/careers/onboarding | CandidateProfileWizard | content/pages/careers/candidate-profile.json | Pending | Pending |  |
| leadership-management | /leadership-management | LeaderShipManagement | content/pages/company/leadership-management.json | Verification required (editorial conflicts open) | Completed (SSR parity; browser pending) | CMS DTO in leadership-management.json via adapter; bios, placeholders and value images from JSON. Chapter UI strings in editorial components not yet extracted |
| e-governance | /e-governance | EGovernancePage | content/pages/services/e-governance.json | Pending | Pending |  |
| cybersecurity | /cyber-security | CyberSecurityPage | content/pages/services/cybersecurity.json | Pending | Pending |  |
| digital-transformation | /digital-transformation | DigitalTransformationPage | content/pages/services/digital-transformation.json | Pending | Pending |  |
| cloud-computing | /cloud-computing | CloudPage | content/pages/services/cloud-computing.json | Pending | Pending |  |
| product-engineering | /product-engineering | ProductEngineeringPage | content/pages/services/product-engineering.json | Pending | Pending |  |
| software-development | /software-development | SoftwareDevelopmentPage | content/pages/services/software-development.json | Pending | Pending |  |
| technology | /technology | TechnologyPage | content/pages/company/technology.json | Completed | Completed (SSR parity; browser pending) | Cards, phases, hero, modal labels and CTA from technology.json |
| awards | /awards-recognition | AwardsPage | content/pages/company/awards.json | Completed | Completed (SSR parity; browser pending) | Credentials, journey, citations, notice, CTA and modal labels from awards.json (claims need approval, D13) |
| services | /services | ServicesIndex | content/pages/services/index.json | Pending | Pending |  |
| erp | /services/erp-solutions | ErpPage | content/pages/services/erp.json | Pending | Pending |  |
| erp-hub | /services/erp-hub | ErpHubPage | content/pages/services/erp-hub.json | Pending | Pending |  |
| oracle-erp | /services/erp-solutions/oracle-erp | OracleErpPage | content/pages/services/oracle-erp.json | Pending | Pending |  |
| microsoft-dynamics | /services/erp-solutions/microsoft-dynamics | MicrosoftDynamicsPage | content/pages/services/microsoft-dynamics.json | Pending | Pending |  |
| odoo-erp | /services/erp-solutions/odoo-erp | OdooErpPage | content/pages/services/odoo-erp.json | Pending | Pending |  |
| zoho-erp | /services/erp-solutions/zoho-erp | ZohoErpPage | content/pages/services/zoho-erp.json | Pending | Pending |  |
| source-pending | /services/erp-solutions/salesforce | SourcePendingPage | content/pages/system/source-pending.json | Pending | Pending | One template for 5 URLs |
| sap | /services/sap-solutions | SapPage | content/pages/services/sap.json | Pending | Pending |  |
| sap-s4hana | /services/sap-solutions/s4hana | SapS4HanaPage | content/pages/services/sap-s4hana.json | Pending | Pending |  |
| artificial-intelligence | /services/artificial-intelligence | AiPage | content/pages/services/artificial-intelligence.json | Pending | Pending |  |
| iot | /services/iot-solutions | IotPage | content/pages/services/iot.json | Pending | Pending |  |
| it-infrastructure | /services/it-infrastructure | ItInfraPage | content/pages/services/it-infrastructure.json | Pending | Pending |  |
| gis | /services/geospatial-solutions | GisPage | content/pages/services/gis.json | Pending | Pending |  |
| products | /products | ProductsLandingPage | content/pages/products/index.json | Pending | Pending |  |
| people-o | /products/people-o | PeopleOPage | content/pages/products/people-o.json | Pending | Pending |  |
| dravya-o | /products/dravya-o | DravyaOPage | content/pages/products/dravya-o.json | Pending | Pending |  |
| sales-o | /products/sales-o | SalesOPage | content/pages/products/sales-o.json | Pending | Pending |  |
| ino-o | /products/ino-o | InoOPage | content/pages/products/ino-o.json | Pending | Pending |  |
| task-o | /products/task-o | TaskOPage | content/pages/products/task-o.json | Pending | Pending |  |
| meetatime | /products/meetatime | MeetaTimePage | content/pages/products/meetatime.json | Pending | Pending |  |
| vims-o | /products/vims-o | VimsOPage | content/pages/products/vims-o.json | Pending | Pending |  |
| resources | /resources | ResourcesPage | content/pages/resources/index.json | Pending | Pending |  |
| blog | /blog | BlogPage | content/pages/resources/blog.json | Pending | Pending |  |
| blog-detail | /blog/:slug | ResourceDetailPage | content/pages/resources/blog-detail.json | Pending | Pending |  |
| webinars | /webinar | WebinarPage | content/pages/resources/webinars.json | Pending | Pending |  |
| webinar-detail | /webinar/:slug | ResourceDetailPage | content/pages/resources/webinar-detail.json | Pending | Pending |  |
| case-studies | /case-studies | CaseStudiesPage | content/pages/resources/case-studies.json | Pending | Pending |  |
| case-study-detail | /case-studies/:slug | ResourceDetailPage | content/pages/resources/case-study-detail.json | Pending | Pending |  |
| press-releases | /press | PressPage | content/pages/resources/press-releases.json | Pending | Pending |  |
| white-papers | /white-papers | WhitePapersPage | content/pages/resources/white-papers.json | Pending | Pending |  |
| white-paper-detail | /white-papers/:slug | WhitePaperDetailPage | content/pages/resources/white-paper-detail.json | Pending | Pending |  |
| press-detail | /press/:slug | ResourceDetailPage | content/pages/resources/press-detail.json | Pending | Pending |  |
| privacy-policy | /privacy-policy | PrivacyPolicyPage | content/pages/legal/privacy-policy.json | Pending | Pending |  |
| terms-of-service | /terms-of-service | TermsPage | content/pages/legal/terms-of-service.json | Pending | Pending |  |
| 404 | * | NotFoundPage | content/pages/system/404.json | Pending | Pending |  |
| candidate-portal | (none) | CandidatePortal | content/pages/careers/candidate-portal.json | Pending | Pending | Unrouted component; cleanup candidate |

## Retained but now unreferenced (cleanup candidates, not deleted)

- `src/data/navLinks.js`, `src/data/megaMenuCards.js`, `src/utils/menuUtils.js`: no remaining importers after B2.
- Redux menu/footer thunks and snapshots still run from `WebLayOut` because `Preloader` reads the menu loading state (and the other consumers are unaffected by removal only after a separate check).
- `src/data/cms/menu-location-*.json`, `menus-public.json`, `settings-footer.json`: still served by the API adapter; rendering no longer depends on them.
