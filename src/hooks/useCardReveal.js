import { useEffect } from "react";

/**
 * Site-wide entrance animation for cards that have no animation of their own.
 * Blur + fade + rise, staggered per row, plays once when the card scrolls into view.
 * Skips anything already animated by motion/GSAP (inline opacity/transform), carousels,
 * fixed/sticky layers, dialogs, and very tall blocks.
 */
const CARD_SELECTOR = [
  '[class*="rounded-xl"][class*="border"]',
  '[class*="rounded-2xl"][class*="border"]',
  '[class*="rounded-3xl"][class*="border"]',
  '[class*="rounded-xl"][class*="shadow"]',
  '[class*="rounded-2xl"][class*="shadow"]',
  '[class*="rounded-3xl"][class*="shadow"]',
  ".card",
  '[class*="-card"]',
].join(",");

const SKIP_ANCESTOR = ".swiper, [role='dialog'], [data-no-reveal], .mega-menu, nav";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function isAnimatedByOthers(el) {
  for (let n = el, i = 0; n && n.nodeType === 1 && i < 6; n = n.parentElement, i++) {
    const st = n.style;
    if (st && (st.opacity !== "" || st.transform !== "" || st.filter !== "")) return true;
    if (n.hasAttribute("data-oasys-reveal") && n !== el) return true;
  }
  return false;
}

function eligible(el) {
  if (el.hasAttribute("data-oasys-reveal")) return false;
  if (el.closest(SKIP_ANCESTOR)) return false;
  const r = el.getBoundingClientRect();
  if (r.width < 150 || r.height < 80 || r.height > 700) return false;
  const cs = getComputedStyle(el);
  if (cs.position === "fixed" || cs.position === "sticky") return false;
  if (parseFloat(cs.opacity) < 1 || cs.display === "none" || cs.visibility === "hidden") return false;
  if (isAnimatedByOthers(el)) return false;
  return true;
}

export default function useCardReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const pending = new Map(); // parent -> count within current batch
    let flushTimer = null;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        const rows = new Map();
        visible.forEach((e) => {
          const el = e.target;
          io.unobserve(el);
          const key = el.parentElement;
          const i = rows.get(key) || 0;
          rows.set(key, i + 1);
          const delay = Math.min(i, 6) * 90;
          el.classList.remove("oasys-card-pre");
          const anim = el.animate(
            [
              { opacity: 0, transform: "translateY(28px)", filter: "blur(10px)" },
              { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
            ],
            { duration: 750, delay, easing: EASE, fill: "backwards" }
          );
          anim.onfinish = () => el.removeAttribute("data-oasys-reveal-pending");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      root.querySelectorAll(CARD_SELECTOR).forEach((el) => {
        if (el.hasAttribute("data-oasys-reveal")) return;
        if (!eligible(el)) return;
        el.setAttribute("data-oasys-reveal", "");
        const r = el.getBoundingClientRect();
        // Cards already above/inside the first screen on load still animate; ones scrolled past do not.
        if (r.bottom < 0) return;
        el.classList.add("oasys-card-pre");
        io.observe(el);
      });
    };

    const schedule = () => {
      clearTimeout(flushTimer);
      flushTimer = setTimeout(scan, 120);
    };

    scan();
    const mo = new MutationObserver(schedule);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      clearTimeout(flushTimer);
      mo.disconnect();
      io.disconnect();
      pending.clear();
    };
  }, [rootRef]);
}
