# Rule: Lock EgovProcessSection (Implementation Process Section)

## Status: LOCKED & STABLE

The Implementation Process section at `src/pages/egovernance/sections/EgovProcessSection.jsx` is fully stabilized.

### Critical Invariants — DO NOT MODIFY
1. **Sticky Scroll Track Architecture**:
   - The section has a dedicated scroll track (`height: 320vh`, `overflow: visible`) containing a sticky viewport (`position: sticky; top: 0; height: 100vh; overflow: hidden;`).
   - Progress is computed dynamically via `rect.top` relative to total scroll distance (`320vh - 100vh = 220vh`).
   - ZERO wheel locks, ZERO `e.preventDefault()` traps, and ZERO `isLocked` freezes.
   - Lenis scrolls naturally through the section; cards dolly through 3D perspective in real time as the user rolls their wheel or trackpad.
   - Exiting: when progress reaches 1.0 (Stage 05), continuing to scroll down naturally leaves the track into `#faq`. Scrolling up from `#faq` re-pins at Stage 05, dollies backwards, and glides up into `#challenges`.
2. **Scroll Gesture & Sticky Guards**:
   - `stageRef` uses `touchAction: "pan-y"` (NEVER `touchAction: "none"`) so two-finger trackpad gestures and touch vertical scroll pass smoothly to Lenis and window scroll.
   - In `style.css` and `egov.css`, `body` and `.egov-page` use `overflow-x: clip !important` (NEVER `overflow-x: hidden`), ensuring `position: sticky` is never broken by browser scroll-container computation.
   - `#delivery` is excluded from `.egov-reveal` in `EGovernancePage.jsx` (`section:not(#delivery)`) so CSS `transform` never forms a containing block that breaks `position: sticky`.
3. **Pacing, Responsiveness & 3D Depth**:
   - `LERP_FACTOR = 0.20` provides immediate, silky tracking matching the user's hand without 1.5-second lag.
   - `PASS_RANGE = 0.75` ensures cards fly toward the camera and dissolve gracefully without blowing up into screen-filling boxes.
   - Card z-index: focused card is `zIndex = 60`, background cards are `50 - dist * 10`, and passed cards (`dist < -0.25`) have `pointerEvents: "none"` so they never block clicks on active cards.
   - `jumpTo(i)` computes `const sectionTop = rect.top + window.scrollY` for exact target coordinates.
4. **Card Proportions & Typography**:
   - Width: `520px`, Height: `430px`.
   - Upper 60% open for crystal-clear photography.
   - Clean single row of deliverable chips at the bottom.
5. **Color Palette**:
   - Strict OASYS brand identity: deep navies (`#040816`), brand blue (`#1657ff`), cyan (`#4fd1ff`, `#06b6d4`, `#0ea5e9`).
   - ZERO purple/violet.
