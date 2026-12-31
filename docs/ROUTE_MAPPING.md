# Route mapping

Generated from `src/content/manifest.json` (updated B6). Router definitions stay in `src/routes/Router.jsx`; `npm run check:routes` verifies the manifest against them. Aliases render the same component, so they resolve to the same canonical content file.

Content status: **ready** = the page JSON exists and is consumed by the page component; **pending** = extracted in a later batch (none remain after B6).

| Page id | Primary route | Aliases | Component | Content file | Content status |
|---|---|---|---|---|---|
| home | / |  | LandingPage | `pages/company/home.json` | ready |
| about | /about |  | Overview | `pages/company/about.json` | ready |
| csr | /csr | /corporate-social-responsibility | CsrPage | `pages/company/csr.json` | ready |
| contact | /contact |  | ContactPage | `pages/company/contact.json` | ready |
| careers | /contact/careers |  | CareersPage | `pages/careers/careers.json` | ready |
| jobs | /contact/careers/jobs | /contact/careers/portal | CareersJobsPage | `pages/careers/jobs.json` | ready |
| candidate-auth | /contact/careers/auth |  | CandidateAuth | `pages/careers/candidate-auth.json` | ready |
| candidate-profile | /contact/careers/onboarding |  | CandidateProfileWizard | `pages/careers/candidate-profile.json` | ready |
| leadership-management | /leadership-management |  | LeaderShipManagement | `pages/company/leadership-management.json` | ready |
| e-governance | /e-governance | /services/e-governance, /egovernance | EGovernancePage | `pages/services/e-governance.json` | ready |
| cybersecurity | /cyber-security | /cybersecurity | CyberSecurityPage | `pages/services/cybersecurity.json` | ready |
| digital-transformation | /digital-transformation |  | DigitalTransformationPage | `pages/services/digital-transformation.json` | ready |
| cloud-computing | /cloud-computing |  | CloudPage | `pages/services/cloud-computing.json` | ready |
| product-engineering | /product-engineering | /industries | ProductEngineeringPage | `pages/services/product-engineering.json` | ready |
| software-development | /software-development | /services/software-development | SoftwareDevelopmentPage | `pages/services/software-development.json` | ready |
| technology | /technology | /capabilities | TechnologyPage | `pages/company/technology.json` | ready |
| awards | /awards-recognition | /awards | AwardsPage | `pages/company/awards.json` | ready |
| services | /services |  | ServicesIndex | `pages/services/index.json` | ready |
| erp | /services/erp-solutions | /erp-solutions, /erp, /services/erp | ErpPage | `pages/services/erp.json` | ready |
| erp-hub | /services/erp-hub | /erp-hub | ErpHubPage | `pages/services/erp-hub.json` | ready |
| oracle-erp | /services/erp-solutions/oracle-erp | /services/oracle-erp, /oracle-erp | OracleErpPage | `pages/services/oracle-erp.json` | ready |
| microsoft-dynamics | /services/erp-solutions/microsoft-dynamics | /services/microsoft-dynamics, /microsoft-dynamics | MicrosoftDynamicsPage | `pages/services/microsoft-dynamics.json` | ready |
| odoo-erp | /services/erp-solutions/odoo-erp | /services/odoo-erp, /odoo-erp | OdooErpPage | `pages/services/odoo-erp.json` | ready |
| zoho-erp | /services/erp-solutions/zoho-erp | /services/zoho-erp, /zoho-erp | ZohoErpPage | `pages/services/zoho-erp.json` | ready |
| source-pending | /services/erp-solutions/salesforce | /services/salesforce, /salesforce, /services/crm-solutions, /crm-solutions | SourcePendingPage | `pages/system/source-pending.json` | ready |
| sap | /services/sap-solutions | /sap-solutions, /sap, /services/sap | SapPage | `pages/services/sap.json` | ready |
| sap-s4hana | /services/sap-solutions/s4hana | /services/s4hana, /s4hana | SapS4HanaPage | `pages/services/sap-s4hana.json` | ready |
| artificial-intelligence | /services/artificial-intelligence | /artificial-intelligence, /enterprise-ai, /ai-solutions, /ai, /services/ai | AiPage | `pages/services/artificial-intelligence.json` | ready |
| iot | /services/iot-solutions | /iot-solutions, /iot, /services/iot | IotPage | `pages/services/iot.json` | ready |
| it-infrastructure | /services/it-infrastructure | /it-infrastructure, /infrastructure | ItInfraPage | `pages/services/it-infrastructure.json` | ready |
| gis | /services/geospatial-solutions | /geospatial-solutions, /gis | GisPage | `pages/services/gis.json` | ready |
| products | /products | /platforms, /all-products | ProductsLandingPage | `pages/products/index.json` | ready |
| people-o | /products/people-o | /people-o, /products/hrms-people-o, /hrms-people-o | PeopleOPage | `pages/products/people-o.json` | ready |
| dravya-o | /products/dravya-o | /dravya-o, /dravya | DravyaOPage | `pages/products/dravya-o.json` | ready |
| sales-o | /products/sales-o | /sales-o, /sales | SalesOPage | `pages/products/sales-o.json` | ready |
| ino-o | /products/ino-o | /ino-o, /ino | InoOPage | `pages/products/ino-o.json` | ready |
| task-o | /products/task-o | /task-o | TaskOPage | `pages/products/task-o.json` | ready |
| meetatime | /products/meetatime | /meetatime | MeetaTimePage | `pages/products/meetatime.json` | ready |
| vims-o | /products/vims-o | /vims-o, /vims | VimsOPage | `pages/products/vims-o.json` | ready |
| resources | /resources |  | ResourcesPage | `pages/resources/index.json` | ready |
| blog | /blog |  | BlogPage | `pages/resources/blog.json` | ready |
| blog-detail | /blog/:slug |  | ResourceDetailPage | `pages/resources/blog-detail.json` | ready |
| webinars | /webinar |  | WebinarPage | `pages/resources/webinars.json` | ready |
| webinar-detail | /webinar/:slug | /webinars/:slug | ResourceDetailPage | `pages/resources/webinar-detail.json` | ready |
| case-studies | /case-studies |  | CaseStudiesPage | `pages/resources/case-studies.json` | ready |
| case-study-detail | /case-studies/:slug |  | ResourceDetailPage | `pages/resources/case-study-detail.json` | ready |
| press-releases | /press |  | PressPage | `pages/resources/press-releases.json` | ready |
| white-papers | /white-papers |  | WhitePapersPage | `pages/resources/white-papers.json` | ready |
| white-paper-detail | /white-papers/:slug | /whitepapers/:slug | WhitePaperDetailPage | `pages/resources/white-paper-detail.json` | ready |
| press-detail | /press/:slug | /press-releases/:slug | ResourceDetailPage | `pages/resources/press-detail.json` | ready |
| privacy-policy | /privacy-policy |  | PrivacyPolicyPage | `pages/legal/privacy-policy.json` | ready |
| terms-of-service | /terms-of-service | /terms-and-conditions | TermsPage | `pages/legal/terms-of-service.json` | ready |
| 404 | * |  | NotFoundPage | `pages/system/404.json` | ready |
| candidate-portal | (none) |  | CandidatePortal | `pages/careers/candidate-portal.json` | ready (unrouted component; no route) |

## Redirects (not content pages)

| From | To |
|---|---|
| /pms-task-o | /products/task-o |
| /meet-o | /products/meetatime |
| /meet-o-board-management-system | /products/meetatime |
| /vehicle-tracking-system | /products/vims-o |
| /attendance-tracking-system | /products/people-o |
| /data | /resources |
| /blogs | /blog |
| /webinars | /webinar |
| /careers | /contact/careers |
| /careers/jobs | /contact/careers/jobs |
| /careers/portal | /contact/careers/portal |
| /careers/auth | /contact/careers/auth |
| /careers/onboarding | /contact/careers/onboarding |
| /careers/:slug | /contact/careers/:slug |
| /case-study | /case-studies |
| /whitepapers | /white-papers |
| /press-release | /press |
| /press-releases | /press |
