import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, DrawSVGPlugin, MotionPathPlugin, useGSAP);

/** Motion tokens (seconds) — one system for the whole page. */
export const T = { micro: 0.22, exchange: 0.58, reveal: 0.9, hero: 1.2 };

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Reveal: clip-path aperture + inner image settle. */
export function portraitReveal(frame, img, { from = "left", trigger, scrub = false } = {}) {
  const hidden = {
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
    top: "inset(0% 0% 100% 0%)",
    bottom: "inset(100% 0% 0% 0%)",
  }[from];
  const tl = gsap.timeline({
    scrollTrigger: trigger ? { trigger, start: "top 85%", once: true } : undefined,
  });
  tl.fromTo(frame, { clipPath: hidden }, { clipPath: "inset(0% 0% 0% 0%)", duration: T.reveal, ease: "power3.inOut" })
    .fromTo(img, { scale: 1.08 }, { scale: 1, duration: T.hero, ease: "power3.out" }, 0);
  return tl;
}

/** Reveal: headline/paragraph lines rise through a mask once, when they enter. */
export function maskLines(el, { trigger, start = "top 84%", stagger = 0.09 } = {}) {
  if (!el) return null;
  const split = SplitText.create(el, { type: "lines", mask: "lines" });
  gsap.from(split.lines, {
    yPercent: 110, duration: T.reveal, stagger, ease: "power3.out",
    scrollTrigger: { trigger: trigger || el, start, once: true },
  });
  return split;
}

/** Reading reveal: words brighten in sequence as the paragraph scrolls through the viewport. */
export function scrubWords(el, { start = "top 82%", end = "bottom 52%" } = {}) {
  if (!el) return null;
  const split = SplitText.create(el, { type: "words" });
  gsap.fromTo(split.words, { opacity: 0.16 }, {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: el, start, end, scrub: true },
  });
  return split;
}

/** Parallax: element drifts ±amount % of its own height across the viewport. */
export function parallax(el, amount = 8, trigger) {
  if (!el) return null;
  return gsap.fromTo(el, { yPercent: -amount }, {
    yPercent: amount, ease: "none",
    scrollTrigger: { trigger: trigger || el, start: "top bottom", end: "bottom top", scrub: 0.8 },
  });
}

/** Scroll to just past (dir 1) or just before (dir -1) a pinned ScrollTrigger, through the shared Lenis instance. */
export function scrollPast(st, dir = 1) {
  if (!st) return;
  const y = dir > 0 ? st.end + 2 : Math.max(0, st.start - 2);
  const lenis = typeof window !== "undefined" && window.__oasysLenis;
  if (lenis?.scrollTo) lenis.scrollTo(y, { duration: 1.1, lock: false });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

/**
 * Never trap the visitor in a long pinned sequence. Scrolling over the middle of the stage plays the animation;
 * scrolling over the right-hand edge of the stage (the outer ~16%) carries the visitor straight past the section,
 * in the direction they are travelling — the same convention as scroll-through side rails on editorial sites.
 */
export function edgeSkip(stage, st, { zone = 0.16 } = {}) {
  let busy = false;
  const onWheel = (e) => {
    if (busy || !st.isActive || Math.abs(e.deltaY) < 2) return;
    const r = stage.getBoundingClientRect();
    if (e.clientX < r.left + r.width * (1 - zone)) return;
    e.preventDefault();
    e.stopPropagation(); // keep Lenis from also animating this wheel tick
    busy = true;
    scrollPast(st, e.deltaY > 0 ? 1 : -1);
    setTimeout(() => { busy = false; }, 1400);
  };
  stage.addEventListener("wheel", onWheel, { passive: false });
  return () => stage.removeEventListener("wheel", onWheel);
}

export { gsap, ScrollTrigger, Flip, SplitText, DrawSVGPlugin, MotionPathPlugin, useGSAP };
