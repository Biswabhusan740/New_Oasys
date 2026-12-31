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
