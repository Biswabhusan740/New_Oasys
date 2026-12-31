# Data dictionary: global content (B2)

Schemas live in `src/content/schemas/`. Files are in `src/content/global/`. Every file has `schemaVersion` (semver string). Ids are stable kebab-case strings, never regenerated. Page and collection dictionaries are added as those batches land.

Backend note: the JSON shape is a frontend delivery contract, not a prescribed database schema. Navigation ids and contact/social/certification ids are the natural primary keys.

## contact-details.json (canonical contact records)

| Field | Type | Req | Description | Example |
|---|---|---|---|---|
| phones[].id | string | yes | Stable id referenced by other files | `main` |
| phones[].label | string | yes | Label shown on the Contact page | `Call Us` |
| phones[].display | string | yes | International presentation | `+91 674 230 0178` |
| phones[].domestic | string | no | Domestic presentation (footer) | `0674-2300178` |
| phones[].tel | string | yes | E.164 value used for `tel:` links | `+916742300178` |
| emails[].id / label / address | string | yes | `general`, `media` | `info@oasystspl.com` |
| officeHours.label / days / hours | string | yes | Contact page "Office Hours" tile | `Monday – Saturday`, `9:30 AM – 6:30 PM IST` |
| headquarters.label / value | string | yes | "Corporate Headquarters" tile | `Bhubaneswar, Odisha, India` |
| officeContactDefaults.phone / email | string (id) | yes | Phone and email shown for every office | `main`, `general` |
| offices[] | object | yes | id, name, stateRegion, country, group (`india`/`za`/`au`), lat, lng (numbers); optional `hq` (boolean), `address`, `mapsQuery` (HQ only) | `bhubaneswar` |

Referenced by: footer.json, mobile-navigation.json, enquiry-form.json, Contact page, Office map.

## company-information.json

| Field | Type | Description |
|---|---|---|
| brandName, legalName | string | `OASYS`, `Oasys Tech Solutions Pvt. Ltd.` |
| description | string | Brand blurb shown in the footer |
| socials[] | {id, name, url} | Canonical social profiles (footer renders ids listed in footer.json). Conflicts: C2, C3 |
| certifications[] | {id, label, logo} | Certifications/affiliations; `logo` is a public URL path. The footer sorts them by a label-derived rank in code |

## navigation.json (TOP_NAV)

`items[]`: `id`, `label`, `href` (internal route). Flat in the current design; `children[]` is supported by the schema. Desktop top bar only.

## mega-menu.json (MEGA_MENU)

| Field | Description |
|---|---|
| heading | Title text above the cards |
| cta.id / cta.label | "Book Strategy Call ↗" button (opens the strategy-call modal, behaviour in code) |
| cards[] | Display order. `id`, `title`, `href`, `description`, `image` (external/public URL), `submenu[]` {label, href}. Layout (4 per row) and accent colour by position are UI concerns |

Derived from the CMS snapshot `menu-location-MEGA_MENU.json` by running the previous mapping logic; destinations issue: C8.

## mobile-navigation.json (MOBILE_DRAWER)

`items[]` {id, label, href, children[]{id,label,href}} (children render as an accordion). `socials[]` {id, label, href | contactRef}: `contactRef: "email.general"` resolves to `mailto:` through contact-details.json. Issues: C2, C3, C9.

## footer.json

| Field | Description |
|---|---|
| brand.homeAriaLabel / logoAlt | Accessibility strings for the logo link/image (the image file is bundled) |
| columns[] | {id, title, links[] {id, label, href}} nav columns |
| socials[] | Ids from company-information.json, display order |
| certificationsAriaLabel | aria-label of the certification marquee |
| contact.phone / contact.email | Ids from contact-details.json |
| cta.id / cta.label | Footer "Book a Strategy Call" button (opens the modal) |
| copyright | Full copyright line (C12) |
| legalLinks[] | {id, label, href}; includes temporary "404 Page" (C10) |

## enquiry-form.json

Copy only. Validation rules, the honeypot behaviour and the submission payload (including its fixed English subject/body fragments sent to the backend) stay in code.

| Field | Description |
|---|---|
| heading | Rich-text segments (richtext.schema.json); `lineBreakAfter`, `color` |
| intro, image.alt, formTitle, optionalLabel | Text |
| directContact.label / email | "Prefer a direct conversation?" + email id |
| fields.{firstName,lastName,email,phone,company,role,orgType,location,message} | `label`, `placeholder`, `required` (informational; required-ness is enforced in code) |
| orgTypes[], interests.options[] | Dropdown / multi-select values (these exact strings are submitted to the backend) |
| interests.label / placeholder / clearLabel / moreLabel | Multi-select UI text |
| consent.before / linkLabel / linkHref / after | Consent sentence with privacy link |
| validation.* | Ten user-facing error messages |
| submit.label / sendingLabel, failure.before / after / email, success.heading / message | Status text |

## common-faqs.json: not created

No FAQ question text is shared between pages (105 FAQ questions checked, none duplicated), so no shared FAQ file exists. FAQs belong to their page files.


# Collections (B3)

All files: `{ "schemaVersion": "1.0.0", "collection": "<name>", "items": [ ... ] }`, validated by `<name>.schema.json` (which extends `collection.schema.json`). Record order is display order and is preserved. Image fields hold asset keys or URLs (docs/ASSET_MAPPING.md). Listing-page headings, intros and filter lists are **not** in these files (page-level, pending B7). Counts: blogs 14, case-studies 12, press-releases 6, webinars 6, white-papers 6, jobs 12.

## blogs.json (route /blog/:slug)

| Field | Type | Req | Description |
|---|---|---|---|
| id | string | yes | `001`..`014`, stable |
| slug | string | yes | URL slug, unique |
| title, excerpt | string | yes | Card and article text |
| category | string | yes | One of the blog filter categories (filter list is page-level) |
| tag | string | no | Badge, e.g. `FIELD REPORT`; code falls back to `UPDATE` |
| author | {name, role, avatar} | yes | Avatar is an external URL |
| date / dateShort / readTime | string | yes | Display strings (`November 18, 2026`, `NOV 18`, `8 min read`) |
| image | asset key | yes | Card/hero image |
| featured | boolean | yes | Exactly one record is the featured article (the app fails at load if none) |
| issue | string | no | `ISSUE 001` |
| faqs | [{question, answer}] | no | Article FAQ |

## case-studies.json (route /case-studies/:slug)

id (`cs001`..), slug, num, category (a "sector" filter value), sector, client, title, heroStat + heroStatLabel, image, techStack[], summary, outcomeDetail, challenge, approach, results[]. The first record is the featured study; the listing derives "next project" from order.

## press-releases.json (route /press/:slug)

id (`pr001`..), slug, title, category, date, dateShort, dateSort (`YYYY-MM`, used for sorting), year, readTime, lede, fullContent, image, featured.

## webinars.json (route /webinar/:slug, positional, see C20)

id (`w001`..), num, title, date (`DEC 12`), year, time, duration, status (`upcoming` | `recorded`), topic, category, speaker {name, role, avatar}, thumbnail, hasVideo, videoUrl (string | null), registrationHref, description, takeaways[]. The start timestamp and the "audience/topic" chips are derived in code from these fields (`resourceCenter.js`).

## white-papers.json (route /white-papers/:slug)

id (= slug; added so every collection has a stable id), slug, title, topic, summary, deck, format, pages, fileSize, publishedAt (`YYYY-MM-DD`), coverImage, coverTint (hex), leadParagraphs[], sections[] {heading, paragraphs[]}.

## jobs.json (public listing content only)

id (kebab, stable, used in `/contact/careers/:slug`), domainId (references the career domains, page-level, pending B7), jobCode, title, department, location, workModel, experience, employmentType, image, featured, summary, responsibilities[], requirements[], skills[]. No candidate, application or credential data is, or may be, stored here. Candidate sessions, profiles and applications remain in `candidateService.js` (browser storage; no backend exists in this repo).

Backend note: `id` and `slug` are the identity fields; fields such as `dateShort`, `num`, `issue` and `dateSort` are presentation helpers that a CMS can derive from a real date. They are kept verbatim so rendering is unchanged.

## Company page files (`pages/company/*.json`)

All follow `page.schema.json`: `schemaVersion`, `pageId`, `slug`, `route`, `category`, `metadata.title`, optional `seo`, optional `references`, optional `cmsContract`, and `sections[]` (`id`, `type`, `order`, `enabled`, optional `cmsKey`, `content`). Section `content` is page specific on purpose. No SEO fields exist yet: the pages carry no SEO metadata in the repository, so none was invented.

| File | Route | Sections (id: content) |
|---|---|---|
| `home.json` | `/` | CMS DTO sections `home-hero`, `home-services`, `home-deployment-journey`, `home-offerings`, `home-customer-success`, `home-blogs`, `home-partners`, `home-careers-hero` (verbatim, `cmsKey` set); `home-hero-actions`: `actions[{id,label,href}]` |
| `about.json` | `/about` | CMS DTO: `hero`, `ourStory`, `journey` (15 `components`), `coreValues` (5 `components`); `about-mission-vision`: `heading`, `accent`, `mission`, `vision`, `rows[{key,title,alt}]`, `approvalStatus` (`draft-pending-approval`) |
| `leadership-management.json` | `/leadership-management` | CMS DTO: `hero`, `howWeThink`, `decisionFramework`, `leadershipGallery` (leader cards), `finalCta`; `leadership-management-fallback`: `heroHeadlineFallback`, `founderPlaceholderBio`, `placeholderLeaders[{n,name,designation,category,image}]`, `biographies{name: text}`, `valueImages{title: assetKey}` |
| `contact.json` | `/contact` | `contact-hero` (`headingLine`, `headingAccent`, `media`), `contact-details` (`intro`; phones/emails/hours come from `global/contact-details.json`), `contact-enquiry` (`anchorId`; form from `global/enquiry-form.json`), `contact-locations` (`headingLine`, `headingAccent`, `description`, `countries[{group,label}]`, `labels{}`, `headOfficePhoto`; offices from `global/contact-details.json`) |
| `csr.json` | `/csr` | `csr-hero` (`backLink`, `displayWord`, `headingSegments` rich text, `description`, `cta`), `csr-stories` (`emptyYearMessage`, `imageDropFolders`, `events[]`: `id,title,date,dateLabel,year,location,description,images[{id,src,alt,order}],displayOrder,published,createdAt,updatedAt`), `csr-invite` (`heading`, `description`, `action`) |
| `awards.json` | `/awards-recognition` | `awards-hero`, `awards-credentials` (`items[]`: CMMI/ISO records with `title, subtitle, tagline, description, discipline, focus, scope, dialogDesc, dialogSource (HTML), badge, badgeAlt, stats[], style{}`), `awards-journey` (`items[]` with `year, title, description, badge, stats, style{}`), `awards-citations`, `awards-notice`, `awards-cta` |
| `technology.json` | `/technology` | `technology-hero`, `technology-phases` (`allLabel`, `items[{id,label,color}]`), `technology-stack` (`modal{}`, `items[]`: `id,label,caption,phase,img,alt,detail,frameworks,deployment,uses[],href`), `technology-cta` |

Notes for the backend team:

- **CMS-contract pages** (`home`, `about`, `leadership-management`): sections with `cmsKey` are the verbatim API DTO subtrees (including `status`, `displayOrder`, `titleSegments` rich text, nested `components`). `page.cmsContract.endpoint/envelope` plus those sections reproduce the legacy `/api/v1/pages/public/<name>` response exactly (deep-equal verified; `services/content/cmsContract.js`). Sections without `cmsKey` are content that was hardcoded in the frontend.
- `style` objects in awards records and `color` in technology phases are presentation tokens (Tailwind classes, hex colours) kept with the record so the card renders unchanged. A CMS can ignore or model them as a theme enum.
- `dialogSource` (awards) contains an HTML anchor and is rendered with `dangerouslySetInnerHTML`: it is trusted editorial content and must stay trusted if it moves to a CMS.
- `awards-credentials.items[].badge` and `technology-stack.items[].img` are public/external URLs; `csr` and `contact` images are registry keys (`assets/…`).
- `page-contact.json` (legacy snapshot, unrendered) remains under `src/data/cms/` as the legacy contract; see `CONTENT_CONFLICTS.md` D1 and C1.

## Product and service page files (`pages/products/*.json`, `pages/services/*.json`) - B5

Same envelope as the company pages (`page.schema.json`; products use `product.schema.json`, services `service.schema.json`). `seo.metaTitle` is present only where the page already set `document.title` (cloud-computing, digital-transformation, product-engineering, software-development); no SEO was invented for the other pages. Section ids are `<pageId>-<name>`. Record arrays are listed as `name[count]`.

| Page file | Route | Sections: record arrays |
|---|---|---|
| `services/e-governance.json` | /e-governance | `hero` (paragraphs[3]); `interaction` (items[6]); `portfolio` (items[5]); `domains` (items[8]); `process` (steps[5]); `solutions` (items[6]); `industries` (items[6]); `cta`; `faq` (items[5]); `brochure-form` (fields[2]) |
| `services/cybersecurity.json` | /cyber-security | `hero`; `strategies` (items[12]); `services` (items[3]); `process` (phases[5]); `why`; `industries` (items[6]); `faq` (items[6]); `cta` |
| `services/digital-transformation.json` | /digital-transformation | `hero` (actions[1]); `challenges` (items[4]); `pillars` (items[3]); `industries` (items[6]); `faq` (items[5]); `cta` |
| `services/cloud-computing.json` | /cloud-computing | `hero`; `gallery` (items[6]); `services` (items[6]); `migration` (stages[6]); `security-finops`; `industries` (items[6]); `faq` (items[8]); `cta` |
| `services/product-engineering.json` | /product-engineering | `hero` (actions[2]); `concept-to-production` (interactionGuide[3], items[4]); `lifecycle` (items[5]); `journey` (items[6]); `industries` (items[8]); `faq` (items[7]); `cta` |
| `services/software-development.json` | /software-development | `hero` (cyclingWords[5], actions[2]); `services` (items[6]); `delivery-approach` (metrics[3], testChecklist[4], items[5]); `challenges` (items[5]); `faq` (items[8]); `cta` |
| `services/index.json` | /services | `hero`; `practices` (items[6]) |
| `services/erp.json` | /services/erp-solutions | `hero`; `stats` (items[4]); `narrative`; `services` (items[7]); `platforms` (items[5]); `modules` (images[8], items[8]); `integration` (items[7]); `process` (items[8]); `industries` (items[5]); `cases` (showcaseLabel[2], items[5]); `reasons` (images[8], items[6]); `data-control` (items[7]); `faq` (items[8]); `contact` |
| `services/erp-hub.json` | /services/erp-hub | `hero` (ctas[3]); `stats` (items[4]); `platforms` (items[6]); `advantages` (items[4]); `matrix` (items[4]); `faq` (items[3]); `contact` (services[6]) |
| `services/oracle-erp.json` | /services/erp-solutions/oracle-erp | `hero`; `advantages` (items[5], images[5]); `platforms` (items[4]); `challenges` (items[5]); `services` (items[8], images[8]); `capabilities` (items[4]); `ai` (items[6]); `outcomes` (items[5]); `approach` (items[7], images[7]); `industries` (items[6], images[6]); `reasons` (items[5]); `faq` (items[5]); `contact` (services[5]) |
| `services/microsoft-dynamics.json` | /services/erp-solutions/microsoft-dynamics | `hero`; `advantages` (items[5]); `platforms` (items[4]); `challenges` (items[5]); `services` (items[8]); `capabilities` (items[8]); `ai` (items[6]); `outcomes` (items[5]); `approach` (items[7]); `industries` (items[6]); `reasons` (items[5]); `faq` (items[5]); `contact` (services[5]) |
| `services/odoo-erp.json` | /services/erp-solutions/odoo-erp | `hero`; `advantages` (items[5]); `challenges` (items[5]); `services` (items[6]); `capabilities` (items[5]); `outcomes` (items[4]); `approach` (items[5]); `industries` (items[4]); `reasons` (items[3]); `faq` (items[4]); `contact` (services[5]) |
| `services/zoho-erp.json` | /services/erp-solutions/zoho-erp | `hero`; `advantages` (items[5]); `platforms` (items[4]); `challenges` (items[5]); `services` (items[6]); `capabilities` (items[8]); `ai` (items[3]); `outcomes` (items[3]); `approach` (items[4]); `industries` (items[5]); `reasons` (items[4]); `faq` (items[5]); `contact` (services[6]) |
| `services/sap.json` | /services/sap-solutions | `hero` (headingLines[2]); `overview`; `services` (items[7]); `stats` (items[4]); `modules` (items[8]); `capabilities` (items[8]); `support` (tags[5]); `industries` (items[6]); `environments`; `faq` (items[10]); `contact` (services[6]) |
| `services/sap-s4hana.json` | /services/sap-solutions/s4hana | `hero` (breadcrumbs[3]); `subnav` (links[7]); `advantages` (items[5]); `pathways` (items[4]); `challenges` (items[5]); `services` (items[6]); `outcomes` (items[4]); `approach` (items[6]); `faq` (items[4]); `contact` (services[6]) |
| `services/artificial-intelligence.json` | /services/artificial-intelligence | `hero` (cta[1]); `impact` (paragraphs[2]); `outcomes` (items[7]); `services` (items[6]); `government` (items[4]); `enterprise` (items[4]); `industries` (items[7]); `delivery` (items[4]); `governance` (imagePoints[4], items[6]); `why-oasys` (items[6]); `case-studies` (items[5]); `faq` (items[10]); `cta` (badges[3]); `consultation-form` (fields[3]) |
| `services/iot.json` | /services/iot-solutions | `hero` (ctas[2]); `experience` (items[4]); `about` (paragraphs[3]); `services` (items[6]); `why` (items[4]); `projects` (items[3]); `industries` (items[7]); `process` (steps[6]); `clients` (items[6]); `partners` (partners[7], credentials[7]); `faq` (items[5]); `contact` (services[5]) |
| `services/it-infrastructure.json` | /services/it-infrastructure | `` (ctas[1]); `` (items[4]); `` (paragraphs[3]); `` (items[6]); `` (steps[6]); `` (items[4]); `` (items[3]); `` (items[7]); `` (items[12]); `` (partners[10], credentials[7]); `` (items[5]); `` (services[5]) |
| `services/gis.json` | /services/geospatial-solutions | `hero` (ctas[2], metrics[4]); `services` (items[10]); `process` (steps[6]); `sectors` (items[12]); `formats` (items[12]); `faq` (items[4]); `contact` (services[6]) |
| `products/index.json` | /products | `hero`; `gallery` (cards[7]); `cta` |
| `products/people-o.json` | /products/people-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[5]); `workflow` (steps[5]); `industries` (items[4]); `modules` (images[3], items[3]); `brochure` (perks[3]); `faq` (items[5]); `cta` |
| `products/dravya-o.json` | /products/dravya-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (majorCards[2], smallCards[3]); `workflow` (steps[7]); `industries` (items[4]); `why-use` (items[4]); `brochure` (perks[3]); `faq` (items[5]); `cta` |
| `products/sales-o.json` | /products/sales-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[5]); `workflow` (steps[5]); `industries` (items[4]); `modules` (images[7], items[7]); `faq` (items[7]); `cta` |
| `products/ino-o.json` | /products/ino-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[4]); `workflow` (steps[4]); `industries` (items[3]); `modules` (images[4], items[4]); `faq` (items[5]); `cta` |
| `products/task-o.json` | /products/task-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[4]); `workflow` (steps[4]); `industries` (items[4]); `modules` (images[4], items[4]); `faq` (items[5]); `cta` |
| `products/meetatime.json` | /products/meetatime | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[4]); `workflow` (steps[4]); `industries` (items[3]); `modules` (images[5], items[5]); `faq` (items[5]); `cta` |
| `products/vims-o.json` | /products/vims-o | `hero` (capabilities[4]); `intro` (highlights[3]); `features` (items[4]); `workflow` (steps[5]); `industries` (items[3]); `modules` (images[5], items[5]); `faq` (items[5]); `cta` |

Notes for the backend team:

- **Presentation tokens**: records may carry `style` objects (Tailwind class tokens, accent colours, image bounds). They keep each card rendering unchanged; a CMS can model them as a theme enum or ignore them.
- **Headings** that were styled spans are split into `headingLine` / `headingAccent` (and `headingPrefix` / `headingSuffix`); code re-joins them with identical text nodes.
- **Images**: registry keys (`assets/...`), public paths (`/images/...`, `/egov/...`), external Unsplash URLs, and `/api/v1/storage/assets/cms/...` paths. External and CMS-storage URLs are stored as-is.
- **Shared content is referenced, not copied**: contact details/enquiry form from `global/`; collections via the collection files. Page-specific FAQs and CTAs stay in the page JSON.
- **Mock UI**: dashboard text inside the product cockpit illustrations (`src/components/products/ProductCockpits.jsx`) is illustrative mock data and stays in code by decision.
- **Archived, not active**: unrendered and unverified fields (statistics, KPIs, badges, deliverables, tags) were removed from the active JSON and archived outside `src/` in `docs/legacy-content/` (see its README). They are historical references and must not be imported or published.
- **ERP platform pages** `odoo-erp`, `oracle-erp`, `microsoft-dynamics`, `zoho-erp` have one JSON each even though they share templates; the template receives the page JSON as a prop. `services/data/platforms.js` is an empty stub (original content archived in `docs/legacy-content/erp-platforms.json`).
- **Known renderings preserved as-is**: see the B5 defect register in `docs/CONTENT_CONFLICTS.md`.

## B6: resources, careers, candidate, legal and system pages

All 20 files follow the page schema (`schemaVersion`, `pageId`, `category`, `metadata`, `sections[]`). One file per manifest page; every manifest page is now `ready` (54 of 54).

| Page id | File | Notable content model |
|---|---|---|
| resources, blog, case-studies, press-releases, webinars, white-papers | `pages/resources/*.json` | Listing-page copy only: hero, filter/search/pagination labels, empty states, CTAs. Records stay in `collections/*.json` and are read by `collectionContent.js`. `{name}` placeholders in strings are filled by `services/content/textTemplate.js` (`fillText`). |
| blog-detail, webinar-detail, case-study-detail, press-detail, white-paper-detail | `pages/resources/*-detail.json` | Template-level labels, not-found redirect targets, fixed headings, download/share labels. Individual records are resolved from the collections by slug, so nothing is duplicated. `ResourceDetailPage` serves four of these templates, selected by its `kind` prop. |
| careers, jobs | `pages/careers/careers.json`, `jobs.json` | Static recruitment copy, filter/sort/modal/form labels and option lists. Job records stay in `collections/jobs.json`; live recruitment calls stay in code. |
| candidate-auth, candidate-profile, candidate-portal | `pages/careers/candidate-*.json` | Static UI only: headings, field labels, placeholders, step titles, dropdown option labels and user-facing message text. No credentials, tokens, personal data or API endpoints. `candidate-portal` has no `route` because the component is imported by the router but not rendered by any route. `metadata.title` on these three files is an administrative label; the pages do not render it. |
| privacy-policy, terms-of-service | `pages/legal/*.json` | One header section plus one `rich-text` section per clause. Clause bodies are a serializable node tree: a string, or `{ "tag", "props", "children" }`. Allowed tags: `p ul li h3 a strong br address div table thead tbody tr th td` plus `Link` (react-router link). Allowed attributes: `className href rel target scope to`; URLs must be `http(s):`, `mailto:`, `tel:`, site-relative or `#` anchors. `LegalContent.jsx` throws on anything else, so CMS-managed trees cannot inject scripts, handlers or inline styles. A backend must enforce the same allow-list when it accepts this structure. |
| 404, source-pending | `pages/system/*.json` | `empty-state` sections. `source-pending` holds the fixed body copy; the five alias titles and image keys stay in `Router.jsx` and the manifest `routeProps`. |

Backend note: whether a field is rendered through the content service or imported directly, the JSON layout is the contract; do not mirror it as a relational schema without reviewing the collection references first.
