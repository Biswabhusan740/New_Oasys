# Content conflicts and decisions register

Rule applied: where two sources disagree, the value **rendered on `main` today** is preserved and the disagreement is listed here for a content owner to settle. Nothing below was silently resolved. "Open" = needs a decision from the business.

| # | Conflict | Sources | Preserved (rendered today) | Status |
|---|---|---|---|---|
| C1 | Main phone number | `page-contact.json` snapshot: `+91 674 230 0708`; Contact page, Office map, footer snapshot, Privacy/Terms: `0178` | `+91 674 230 0178` (`contact-details.json`) | **Open**: confirm `0708` is obsolete/typo |
| C2 | X (Twitter) URL, three values | Footer (rendered): `https://twitter.com/Oasystspl` (hardcoded fallback; the CMS value never matched because the old lookup tested the name "X" against "twitter"). CMS footer snapshot: `https://x.com/OasysLtd`. Mobile drawer: `https://x.com/oasystech` | Footer `twitter.com/Oasystspl`; drawer `x.com/oasystech` | **Open**: which handle is official |
| C3 | LinkedIn URL | Footer: `…/company/oasys-tech-solutions-pvt-ltd/`; mobile drawer: `…/company/oasys` | Both kept as rendered (footer from `company-information.json`; drawer literal in `mobile-navigation.json`) | **Open** |
| C4 | YouTube URL | Footer renders CMS `@oasystechsolutionspvt.ltd.9562`; unused code fallback was `@oasystechsolutions` | CMS value | Resolved by rendering; confirm |
| C5 | Footer snapshot "offices" (Odisha, Riyadh, Doha) | `settings-footer.json` `footer_offices`; not rendered anywhere (code defaults commented out) | Not migrated | Stale CMS content; offices live in `contact-details.json` (10 offices) |
| C6 | Footer snapshot menus (`SOLUTIONS / INDUSTRIES / COMPANY` with `dp.oasystspl.com` URLs, `/solutions/ai-analytics`, `/industries/mining`) | `settings-footer.json` `menuItems`, `menu-location-FOOTER.json` | Footer columns that render are the hardcoded ones, now `footer.json` | CMS menu data is unused; keep snapshot until the backend contract is decided |
| C7 | Footer phone format | Footer shows `0674-2300178`, elsewhere `+91 674 230 0178` | One record, two presentations (`display`, `domestic`) | Not a value conflict |
| C8 | Mega-menu cards with unregistered destinations | Cards "Enterprise Solutions" → `/cloud`, "Cloud & Cyber Security" → `/security` do not match any route (land on 404). `/ai` is a registered alias | Kept verbatim | **Open**: correct destinations needed (submenu links all work) |
| C9 | Mobile drawer item "Mega Menu" (`#`) with child "Cloud Operations" | CMS `menu-location-MOBILE_DRAWER` | Kept verbatim | **Open**: looks like test data in the CMS |
| C10 | Footer link "404 Page" → `/404-preview` | Marked `TEMPORARY` in code; route does not exist | Kept verbatim | **Open**: remove before launch |
| C11 | Navbar vs `TOP_NAV` snapshot | Navbar renders 5 static links (Home, About, Products, Resources, Contact); snapshot has 3 (Home, About, Contact) and is ignored | Static 5 links (`navigation.json`) | Snapshot unused |
| C12 | Copyright year | CMS text is the literal `© 2026 …` (the dynamic-year code fallback was never reached) | Literal 2026 | Will go stale after 2026 |
| C13 | Phone/email still hardcoded in long legal text | `PrivacyPolicyPage`, `TermsPage` | Unchanged in B2 | Resolved in B7 (legal pages) |
| C14 | `page-contact.json` snapshot never rendered | see audit §5 | Not migrated | Reconcile in B4 |
| C15 | Mission/Vision copy is unapproved draft | `MissionVision.jsx` DEFAULT | Unchanged | B4 |
| C16 | All 10 offices list the HQ phone and general email | `OfficeMap.jsx` | Kept via `officeContactDefaults` | Confirm per-office contacts exist |
| C17 | Press contact differs from company contact | `MEDIA_CONTACT` (press page): `press@oasystspl.com`, `+91 (0674) 230-0199`, address "Oasys Towers, Infocity Avenue, Chandaka Industrial Estate"; Contact page: `media@oasystspl.com`, `+91 674 230 0178`, HQ "Fortune Tower, Near XIMB" | Both kept as rendered (press contact stays with the press page content) | **Open**: confirm the press office contact |
| C18 | Webinar recordings use placeholder videos | `webinars.json` `videoUrl` = Big Buck Bunny / Elephants Dream sample videos | Kept | **Open**: replace with real recordings |
| C19 | White-paper "Download" produces a `.txt` summary generated in the browser; `format: "PDF"`, `pages`, `fileSize` describe a PDF that does not exist | `WhitePaperDetailPage.jsx` | Kept | **Open**: confirm whether real PDFs will be supplied |
| C20 | Webinars have no slug; `/webinar/:slug` is a 1-based index into recorded sessions only; `/webinar/4` to `/webinar/6` render nothing | `ResourceDetailPage.jsx` | Kept | Documented (would need a content decision before adding slugs) |
| C21 | People data duplicated | Alok Mishra, Priyanka Sen etc. appear in blog authors, webinar speakers and the unused `SPEAKERS` list with different `role` strings | Kept as three separate copies | Candidate for a shared `people` collection (not created: no consumer unifies them) |
| C22 | Listing-page copy (titles, intros, filter labels, `MEDIA_CONTACT`, `SPEAKERS`, career domains/stats) still lives in `src/data/*.js` and `resourceCenter.js` | Page-level content | Kept in code | Moves to page JSON in B7 (see REFACTOR_PROGRESS) |


## B4 reconciliation: company pages

Rule applied: the content rendered on the site today is the source of truth. Nothing below was overwritten, merged or approved by this refactor. "Approval" means a business or content-owner decision is needed before any change.

### Phone number C1: still open (`+91 674 230 0708` vs `+91 674 230 0178`)

| Where | Value | Used for |
|---|---|---|
| `src/data/cms/page-contact.json` `contactSection.components[0]` (label "Phone") | `+91 674 230 0708` | Not rendered: `getContactPage` is never dispatched, so no page reads this file |
| `src/content/global/contact-details.json` `phones[main]` | `+91 674 230 0178` (`tel:+916742300178`, domestic `0674-2300178`) | Contact page lead phone, Office map (every office), Footer, Mobile drawer, Enquiry form |
| `src/pages/legal/PrivacyPolicyPage.jsx` (lines 876, 1004), `TermsPage.jsx` (line 22) | `+91 674 2300178`, `tel:+916742300178` | Hardcoded legal text, moves in B7 |

Nothing in the repository says the numbers are different offices or departments, and nothing says one is a typo. The rendered site, every `tel:` link and the global record use `0178`; `0708` exists only in the unrendered snapshot. **Not changed. Approval required:** confirm which number is correct. If `0178`, delete the Phone row from the snapshot. If `0708`, update `contact-details.json` and the two legal pages.

### Mission / Vision (C15): preserved as rendered, not approved

| Version | Source | Status |
|---|---|---|
| Rendered Mission and Vision paragraphs | `about.json` section `about-mission-vision` (moved verbatim from `MissionVision.jsx` `DEFAULT`) | Code comment: "no officially approved statements exist in the project yet. Pending approval." Flagged `approvalStatus: "draft-pending-approval"` in the JSON |
| "Leadership Vision": "Where enterprise strategy meets engineering discipline, set by leaders who build for impact." | CMS `ourStory.components[0]` in `about.json` | Read by `buildContent()` as the Leadership page vision chapter. A different statement from the rendered Vision paragraph |
| Mission | `buildContent()` sets `mission: undefined` ("no approved Mission statement exists yet") | No statement exists |
| `missionVision` key | Absent from the CMS About response | If the CMS adds one, `MissionVision` already prefers it over the draft |

No statement was written, merged or promoted. **Approval required** from the content owner for final Mission, Vision and which Vision text the Leadership page should show.

### Discrepancy register (CMS value vs rendered value)

| # | Page / section | CMS value | Rendered / JSX value | Resolution | Approval? |
|---|---|---|---|---|---|
| D1 | Contact, whole page | `page-contact.json`: hero "Let's build what's next. Together.", "Ready when you are.", Phone 0708, "Office Hours 9:30 AM – 6:30 PM" (no days), "Global Delivery Network" globe | Rendered page: "Contact Us" hero, intro line, details strip, enquiry form, office map (all JSX + global JSON) | Rendered page kept and migrated to `contact.json`. Snapshot kept untouched as the legacy contract (unrendered) | Yes: which copy is intended |
| D2 | Contact, office hours | Snapshot has the hours without days | `contact-details.json`: "Monday – Saturday", "9:30 AM – 6:30 PM IST" (snapshot `sub`: "Mon – Sat, 9:30 AM – 6:30 PM IST") | Rendered kept | No |
| D3 | About hero | `videoUrl` points to `…In_house_video.mp4` (file missing); `aboutVideoHeight` is `/api/v1/storage/assets/100vh` (not a size) | Overview falls back to `/assets/video/about-hero.mp4` and `70vh` only when the CMS value is empty | Kept verbatim. Reported by `check-assets` as a known missing reference | Yes: supply or drop the video |
| D4 | About core values | CMS: Integrity & Trust, Excellence & Innovation, Client Focus, Public Service, Teamwork & Collaboration | `data/coreValues.js` fallback: Innovation, Engineering Excellence, Customer Success, Integrity, Continuous Growth | CMS wins at runtime today; the JS fallback is dead while the CMS is present. Fallback not extracted (would create a second source) | Yes: retire the fallback or confirm wording |
| D5 | About journey | CMS: 15 milestones 2012–2026 | `JourneyData.js` fallback (not compared entry by entry) | CMS wins today. Fallback not extracted | Yes (same as D4) |
| D6 | About story | CMS `ourStory.title/paragraph` | `Ourstory.jsx` `DEFAULT_VALUES` and a commented-out `STORY_PARAGRAPH` | CMS wins today | No |
| D7 | Home hero | CMS hero text | `defaultHero` in `LandingPage.jsx`: "Institutional Technology Architecture. Sovereign Engineering." (CMS: "Enterprise Technology Delivered with Purpose") | CMS wins; fallback only if CMS missing | No |
| D8 | Home services, deployment journey, offerings | CMS `services.items` (10), `deploymentJourney.stages` (8), `offerings` (8+8) | ~240-line `products` array in `Sevices`, `deployement.data.js` (import commented out), `offerings.data.js` (partly merged) | CMS wins. Dead fallbacks are not extracted | Yes: confirm fallbacks can be deleted (cleanup candidate) |
| D9 | Home partners | `partners[0].image` = `/assets/images/partners/kbyai.svg` (file missing) | none | Kept verbatim, known missing reference | Yes: provide the logo |
| D10 | Leadership hero | `hero.videoUrl` and `hero.videoHeight` point to `MD_sir_video.mp4` files that do not exist (`videoHeight` holds a file path) | none | Kept verbatim, known missing references | Yes |
| D11 | Leadership biographies | CMS cards rarely carry `biography` | `LEADER_BIOS` in `leadership.data.js`: 21 bios used as fallback | Moved verbatim to `leadership-management.json` (`leadership-management-fallback.biographies`) because they render today | Yes: confirm bios are approved |
| D12 | Leadership placeholders | n/a | Founder placeholder bio and six "Founder Name / Team Member" placeholders (used only when the CMS returns no leaders) | Moved verbatim to the same section | Yes: placeholders should never ship |
| D13 | Awards figures | n/a | Awards page contains specific claims ("99.8% predictability", "<0.01 / KLOC", "450,000 citizens", "Top 2% Globally", "15+ Public Portals") and two external-looking `oasystspl.com` source links | Migrated verbatim, not verified | Yes: confirm these are approved, auditable claims |
| D14 | Technology, images | n/a | Card photos are `images.unsplash.com` URLs | Migrated verbatim | Yes: confirm licence or replace |
| D15 | CSR | n/a | Food and Cyclone stories show sample SVG illustrations until real photographs are dropped into `assets/images/csr/*` folders | Behaviour preserved (folder drop-in still works) | Yes: real photos |

## B5 register: products and services

Nothing below was corrected during B5. Three separate lists.

### Pre-existing defects (behaviour or wording that exists on `main`; need separate approved fixes)

| # | Page | Defect |
|---|---|---|
| P1 | people-o, dravya-o | Brochure download links to `/Oasys-E-Governance-Brochure.pdf` under product-specific filenames (wrong brochure) |
| P2 | vims-o | Hero image alt says fleet/vehicle tracking and the landing card metric says "2,400+ Vehicles"; the product is invoice management |
| P3 | task-o | Hero description renders the literal text `\u2019` ("what\u2019s due"): escape inside a JSX attribute. JSON keeps it as-is |
| P4 | e-governance | Hero CTA `#egov-solutions` matches no element (solutions section id is `solutions`) |
| P5 | cloud-computing | Hero secondary CTA `#architecture-console` matches no element (gallery id is `3d-gallery`) |
| P6 | software-development | First challenges item links to `#sd-services`, no element has that id |
| P7 | ai | The "Book", "Download Brochure" and "Explore all client dispatches" buttons open one placeholder modal whose submit shows a hardcoded `alert`; hero CTA `#contact` matches no element |
| P8 | it-infrastructure | Service CTAs use `#contact` as a placeholder |
| P9 | product-engineering | Lifecycle `fallbackImage` paths (`/assets/images/concept-to-production/thumb_0N_*.jpg`) do not exist in `public/`, so the `onError` fallback never loads (an agent briefly pointed them at registered images; reverted to keep behaviour) |
| P10 | products landing | Task-O, VIMS-O cards use cybersecurity stock images; MeetaTime uses an e-governance poster |
| P11 | erp-hub | Salesforce & CRM card links to `/services/erp-solutions/salesforce`, which is the registered `SourcePendingPage` placeholder (one template for 5 URLs), not a broken route. Placeholder status preserved |
| P12 | iot, it-infrastructure | Same project stories (OLIC, CDA, OUAT) with different wording, duplicated credential and client lists |
| P13 | gis | Hero says "Sub-5cm", FAQ says "2 to 5 centimeters" |
| P14 | all 27 | No page-specific SEO tags except `document.title` on four pages (future enhancement) |
| P15 | digital-transformation / others | Several links go through the alias `/industries` (alias of `/product-engineering`) |

### Unverified claims (migrated verbatim, need content-owner approval)

Examples (not exhaustive): "99.99% uptime", "38.4% average savings", "99.999% SLA", "MeitY-empaneled", "CMMI DEV/5" (cloud); "SAP Gold Partner", "5x Faster Processing", "70% Smaller Database", "99.8% Inventory Accuracy", "60% Faster Month-End Close", licence savings "up to 70%" (ERP/SAP/Odoo); a third-party Wolters Kluwer 2025 survey quoted in `erp.json`; "14+ Years", "500+/600+" counts repeated in erp, erp-hub, sap; "33 sites, 155 cameras, 400+ projects, 200+ clients" (IoT/IT infra); "12,000+ Sq Km", "100% OGC" (GIS); "45M+ citizens", "12,000+ institutions" (e-governance copy); "ISO/IEC 27001 Certified, CERT-In Audited, DPDP Act 2023 Compliant" overlay (AI). The unrendered statistics are archived, not active (see `docs/legacy-content/`).

### Future enhancements / cleanup candidates

`egovData.js`, `GovernmentInteraction/data.js` (adapters); empty stub `enterprise-services/data/platforms.js`; unused `governancePillars`/`challenges` exports; dead arrays in `ProductEngineeringPage.jsx`, `SoftwareDevelopmentPage.jsx`, unused `FaqItem`/`CodeRain`/`TechBadge`; unused `PreviewCanvas`, `FIELD_NODES`, `FORM_SERVICES`; dead mailto `submit()` handlers; byte-identical images `journey/journey-dashboard.jpg` and `cybersecurity/threat-dashboard.jpg`; Unsplash-hosted imagery (licence check); some icon-less/unused imports.

## B6 register: resources, careers, candidate, legal and system pages

Nothing below was corrected during B6. Three separate lists.

### Existing defects and content gaps

| Priority | Page | Issue |
|---|---|---|
| High | privacy-policy | Section 18 (Grievance Officer) renders the unfilled placeholder `[Insert authorised officer’s full name]`. Needs authorised input before production handover |
| High | white-paper detail | The "Download white paper" button generates a `.txt` summary in the browser; no PDF exists (also C18) |
| High | blog-detail | Every article shows the same generic Overview, Architecture and Safeguards body, regardless of the article |
| Medium | white-paper detail | Share fallback URL uses a `biswa-preview.workers.dev` preview host (only used when `window` is undefined) |
| Medium | webinars | Back links go to both `/webinar` and `/webinars`; recording links use `/webinars/N` (index, not a slug); two anchors both target `#article` |
| Medium | press-detail | The decorative vertical word is hard-set to "blog" |
| Medium | blog | Carousel slides 1 and 2 share one slug; slide dates are hand-written November 2026 values, not taken from the collection. Two curated slide titles are copies of collection titles |
| Medium | resources | The AI-article filter hides AI posts from the blog preview |
| Medium | careers/jobs | "12 Open Engineering Roles" is hardcoded; hub cards show hardcoded ratings, durations and "35+ Roles"; search locations (Chennai, Bengaluru, Hyderabad, Delhi NCR) do not match the job collection ("Bhubaneswar HQ"); apply-form experience options differ from filter buckets; the job-detail banner uses one team photo for every job |
| Medium | candidate-auth | Password minimum is 6 characters on sign-up and 4 on sign-in; the sign-in length error says "Password is required"; typo "Forget Password?"; forgot-password link only calls `alert()`; social buttons only autofill demo data; mock login accepts any email and password |
| Low | candidate-profile | "Pincode" vs "Postal Pincode"; extra qualification numbering starts at 2 |
| Low | candidate-portal | Shows "Active Candidate" to everyone. The component is unrouted |
| Editorial | legal | Phone `+91 674 2300178` (the `0178` variant) and `media@oasystspl.com` are hardcoded inside legal clauses and are part of the open phone-number conflict (C1). Effective 1 September 2026 / Last Updated 30 December 2026 left as is |
| Editorial | blog-detail | Generic fallback FAQs (`SAMPLE_FAQS`) appear on every article without its own FAQs |

### Reachability

`ResourceDetailPage` has a career job-detail branch (`kind === "career"`). No route in `Router.jsx` passes `kind="career"`, so it is unreachable; it was left in code (back link, "Apply now", three body headings) and is a cleanup candidate. It was not moved into `jobs.json`. Its dead fallthrough strings and `GlobeHero` (case-studies motion file) are also unreachable.

### Unrendered content

Pathway-card `description` and `badge` fields (careers) were never rendered; archived in `docs/legacy-content/careers.json` (8 records, verified against the pre-B6 source). Other unrendered items remain in code as cleanup candidates: `heroSlides` and the Equal Opportunity dialog (never opened) in `CareersPage.jsx`, `PIPELINE_STAGES` in `CareersJobsPage.jsx`, `GlobeHero`, `SHOWCASE_ONLY_SLUGS`.

### Content still outside page JSON (cleanup/B-later candidates)

`MEDIA_CONTACT`, `SECTORS`, `WHITE_PAPER_TOPICS`, blog and press categories and `resourceCenter.js` content in `src/data/*`; text inside `WebinarParticleHero`, `PressMarqueeHero` and `MediaCoverageBanner`; legal layout chrome labels duplicated in both legal JSON files (B8 consolidation candidate).
