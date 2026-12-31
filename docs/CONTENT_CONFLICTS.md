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
