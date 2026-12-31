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
