import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SmoothScrollParallax
 * Provides a single, ultra-smooth global Lenis smooth-scroll experience
 * synced with GSAP ScrollTrigger + subtle GPU-composited hero/background
 * parallax across every route.
 *
 * Safely pauses while the Mega Menu / drawer (body.menu-open) is open and
 * ignores scroll containers marked with [data-lenis-prevent], modals, and dialogs.
 */
export default function SmoothScrollParallax() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      prevent: (node) => {
        if (!node || typeof node.closest !== "function") return false;
        return Boolean(
          node.closest(
            "[data-lenis-prevent], .mega-menu, .modal, .offcanvas, [role='dialog'], [role='menu']"
          )
        );
      },
    });

    // Expose singleton so ScrollToTop can reset inertia cleanly on route change
    window.__oasysLenis = lenis;

    // Sync GSAP ScrollTrigger smoothly on every Lenis scroll tick
    lenis.on("scroll", ScrollTrigger.update);

    // Subtle GPU-composited parallax on hero background videos & [data-parallax] elements
    const updateParallax = () => {
      const vh = window.innerHeight || 900;

      // 1. Hero background videos (scale slightly so parallax never reveals blank edges)
      const heroVideos = document.querySelectorAll("video.hero-video");
      for (const vid of heroVideos) {
        const host = vid.parentElement;
        if (!host) continue;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(1, rect.height)));
        const y = Math.round(progress * 44 * 10) / 10;
        vid.style.transform = `translate3d(0, ${y}px, 0) scale(1.08)`;
      }

      // 2. Explicit opt-in parallax elements ([data-parallax] / [data-parallax-bg])
      const nodes = document.querySelectorAll("[data-parallax], [data-parallax-bg]");
      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const speed = Number(el.getAttribute("data-parallax-speed")) || 0.08;
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const y = Math.round(centerOffset * -speed * 10) / 10;
        el.style.transform = `translate3d(0, ${y}px, 0)`;
      }
    };

    const tick = (time) => {
      lenis.raf(time * 1000);
      updateParallax();
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Automatically stop background scrolling while Mega Menu / drawer is open
    const syncMenuLock = () => {
      if (document.body.classList.contains("menu-open")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const bodyObserver = new MutationObserver(syncMenuLock);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    syncMenuLock();

    return () => {
      bodyObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      if (window.__oasysLenis === lenis) {
        delete window.__oasysLenis;
      }
    };
  }, []);

  // Reset parallax & ScrollTrigger cleanly on route change
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      if (window.__oasysLenis) {
        window.__oasysLenis.resize();
        window.__oasysLenis.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
