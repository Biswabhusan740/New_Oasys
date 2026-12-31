# Manual browser test checklist

Browser verification has not been performed in any batch of the refactor (no browser was available in the working environment). Server-rendered markup matches the pre-refactor baseline for 106 pages, but nothing below has been observed running. Test on desktop (1440 px), tablet (820 px) and mobile (390 px); keep the dev tools console open and note any error or failed network request. For every item compare against production or `main` if in doubt.

Run with `npm run dev` (or `npm run build && npm run preview`).

## Priority 1: code that moved or was split after mount

| Area | Where | Check |
|---|---|---|
| DeploymentJourney | Home, deployment section | Scroll through all stages: node highlight, connector lines drawing, story card position and edge intersections (the helper `getCardEdgeIntersection` was fixed in B7), mobile variant at 390 px, no console error |
| Product cockpits | `/products/people-o`, `dravya-o`, `sales-o`, `ino-o`, `task-o`, `meeta-time`, `vims-o` | Tabs, payroll slider, sync button states, transitions, each product shows its own cockpit |
| Services pages split into sections | `/services/it-infrastructure`, `/services/iot-solutions`, `/services/erp-solutions` | Scroll reveals, counters, marquee pause on hover, parallax photos, dropdown in contact block, section order |
| Cybersecurity | `/cyber-security` | Process modal (open, close, Escape), canvas backgrounds, why/industry cards |
| Cloud | `/cloud-computing` | 3D gallery, showcase modal |
| Product engineering | `/product-engineering` | Hardware 3D model, hotspot labels, lifecycle fallback images |
| Technology | `/technology` | Spatial scatter, detail modal (open, Escape, close), 3D cards |
| Awards | `/awards-recognition` | Credential modal, parallax cards, tilt stage |
| Home offerings and services | Home | Glass spheres hover/tap, detail cards, services tabs |
| Enquiry form | `/contact` and footer or modal usages | Interests dropdown open/close, validation messages, submit (use a test backend), links |
| Case studies | `/case-studies` | Hero, marquee; the page no longer loads the GIS globe chunk (check the network tab: no `GisDotGlobeHero` file) |
| GIS | `/services/geospatial-solutions` | Globe hero renders (it now ships inside the GIS chunk) |

## Priority 2: shared shell (moved in B8)

Navbar and mega menu: hover, keyboard, every top-level link and one link per column; mobile drawer open/close, scroll lock, links; footer reveal animation and links; preloader on first load; scroll-to-top on navigation; error boundary (force an error if possible); 404 page (`/anything-unknown`) and the five Salesforce/CRM URLs (`/services/erp-solutions/salesforce`, `/services/salesforce`, `/salesforce`, `/services/crm-solutions`, `/crm-solutions`: placeholder, two different titles).

## Priority 3: content-driven pages and workflows

- Resources: filters, search, sort, pagination and carousels on `/resources`, `/blog`, `/case-studies`, `/press`, `/webinar`, `/white-papers`; open one detail page of each kind; white-paper download (known: produces a `.txt`); copy-link buttons; webinar `/webinar/1` to `/webinar/6` (4 to 6 render nothing: known).
- Careers: `/contact/careers`, category and location search, apply modal and terms dialog, upload zone, story modal; `/contact/careers/jobs` filters, status and spec modals, account menu, Quick Apply.
- Candidate: `/contact/careers/auth` sign up and sign in (error messages), `/contact/careers/onboarding` all four steps with validation and the final popup; sign-in redirect flow.
- Legal: `/privacy-policy`, `/terms-of-service` (and `/terms-and-conditions`): table of contents scrolling, mobile contents, back-to-top, `mailto:` and `tel:` links, internal `/contact` link.
- Leadership storytelling (`/leadership-management`): scroll sequence, founder transitions, carousel, portraits (check the three pre-existing missing videos).
- About timeline and 3D orb; CSR year selection and lightbox; home hero video.

## Expected known behaviour (not regressions)

Everything listed in `CONTENT_CONFLICTS.md` (placeholder CTAs, `#egov-solutions` and `#architecture-console` with no target, wrong brochure on People-O and Dravya-O, `\u2019` text on Task-O, white-paper `.txt` download, privacy grievance officer placeholder). Missing media: About and Leadership hero videos come from backend storage (`/api/v1/storage/...`), `partners/kbyai.svg` is in an unrendered home section, lifecycle fallback thumbnails are only an `onError` fallback.
