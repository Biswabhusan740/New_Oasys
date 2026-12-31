# Migration report

Branch `refactor/repository-architecture`; all commits are local.

| Batch | Result |
|---|---|
| B0-B1 | Audit, baseline, content scaffolding (manifest, schemas, validators, tests) |
| B2 | Global content (navigation, mega menu, mobile navigation, footer, company info, contact details, enquiry form) |
| B3 | Six collections, asset registry |
| B4 | 7 company pages |
| B5 | 27 product and service pages, legacy archive |
| B6 | 20 resources, careers, candidate, legal and system pages (54 of 54 manifest pages ready) |
| B7 | Feature-based modularization (below) |

## B7 detail

| Commit | Change |
|---|---|
| `c0bd9ce` | Import graph tooling, `check:imports`, `move-files` |
| `966898f` | company: 62 files moved |
| `ad7b089` | products: 16 files moved |
| `c8b0ef7` | services: 95 files moved |
| `81a860f` | resources: 30 files moved |
| `9378b30`, `b9088d5` | careers, legal, system: 15 files moved, ERP stub moved; feature boundary check |
| `fe0e922` | products: `ProductCockpits.jsx` 1,146 lines to a 7-line re-export plus 7 cockpit files |
| `1fc65f6`, `b9e5097` | company: technology, awards, home sections, enquiry form extractions; fix for a helper left undefined |
| `2c56c6e` | services: 11 oversized files split (ItInfra 894 to 97 lines, IoT 831 to 116, ERP 794 to 39, others by 25-70%) |
| `95699d2` | `check:undefined` added to `validate` |

Moves are mechanical and recorded as git renames (`git log --follow`). Every moved file keeps its name; only its folder changed. Extractions are verbatim code moves plus imports and exports.

Old to new location rules: `src/pages/<page>` to `src/features/<feature>/<page>`; `src/components/<page-only>` into that page's `components/`; `src/data/<page-only>.js` into the feature's `data/`; multi-feature files unchanged.

## Retained legacy and cleanup candidates

Carried to B9: dead components moved as-is (`AiPreviewCanvas`, `DigitalTransformationFaqItem`, `SoftwareFaqItem`, `GlobeHero`), the `platforms.js` stub, `egovData.js` and `GovernmentInteraction/data.js` adapters, `navLinks.js`, `megaMenuCards.js`, `CandidatePortal.jsx`, unused exports and the nine pre-existing missing asset references.

## B8-B10

| Commit | Change |
|---|---|
| `a5f7fc5` | 34 files moved to `src/shared/` and `site.js` beside its consumer |
| `a101e23`, `958e900` | ScrollReveal/CountUp/Lit (services) and SectionReveal/Eyebrow (products) shared; identical code only |
| `60f5182`, `7032b39`, `bbaa1ea`, `fb6ceac` | B9 cleanup commits |
| B10 | Handover docs: README, SETUP, CMS_INTEGRATION, DESIGN_SYSTEM, BROWSER_TEST_CHECKLIST, HANDOVER, final regression numbers |
