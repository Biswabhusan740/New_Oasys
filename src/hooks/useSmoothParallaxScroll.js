import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Enables silky-smooth wheel/touch scrolling via Lenis scoped to the current page.
 * Automatically disposes on unmount and respects prefers-reduced-motion.
 */
export default function useSmoothParallaxScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
