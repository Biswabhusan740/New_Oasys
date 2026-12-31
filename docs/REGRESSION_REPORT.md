# Regression report

Automated results at the end of B10 (code unchanged since `fb6ceac`). Browser verification has not been performed in any batch.

| Check | Result |
|---|---|
| SSR markup comparison | 106 of 106 targets identical to the B6 baseline (checked after every move batch and after the splits) |
| Production build | succeeds (about 3.6 s) |
| Bundle vs B6 | 4,542 kB total JS to 4,540 kB; initial JS 1,093 kB unchanged; CSS 25 files, identical apart from 8 utility rules used only by deleted dead code; the case-studies route no longer downloads the 266 kB GIS globe chunk |
| `check:imports` | 342 modules, 0 unresolved, 0 cycles |
| `check:boundaries` | 0 cross-feature imports |
| `check:undefined` | 0 undefined identifiers (found and fixed one in B7) |
| Content, route validation | OK, 54 of 54 manifest pages ready |
| Asset check | OK, 9 pre-existing missing references unchanged |
| Tests | 11 of 11 pass |
| Lint | not available (no ESLint in the repo) |

Per-page chunk effect of the cockpit split: the product pages no longer share one 45 kB chunk containing all seven cockpits; each page now carries its own cockpit (for example DravyaO 14+45 kB before, 21+6 kB after).

## Not verified (needs a browser)

GSAP, ScrollTrigger, motion and Lenis animations and their cleanup; parallax; 3D, WebGL and canvas scenes; modals, tabs, accordions, carousels and dropdowns (including all extracted modals); forms, uploads and downloads; the candidate portal and profile wizard beyond step 1; the legal table-of-contents scrolling; hover states; responsive layouts; console errors. SSR renders only the initial server output; code that runs after mount is covered only by the static identifier check and review.
