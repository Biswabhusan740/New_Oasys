import { useEffect, useState } from "react";

/**
 * Replicates the scroll behaviour from the original assets/js/main.js:
 *  - shows the "scroll to top" button once the user scrolls past the hero
 *  - adds a `.scrolled` state once the page scrolls past 20px (for the navbar pill)
 *
 * heroRef must point at the hero <section> element so we can read its height.
 */
export default function useScrollEffects(heroRef) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const heroHeight = heroRef.current ? heroRef.current.offsetHeight : 0;
      setShowScrollTop(window.scrollY > heroHeight);
      setScrolled(window.scrollY > 20);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [heroRef]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { showScrollTop, scrolled, scrollToTop };
}
