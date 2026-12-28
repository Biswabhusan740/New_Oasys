import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "./motion";
import summitHeroImg from "../../../../assets/images/leaders/leadership-summit-hero.jpg";

/**
 * Visionary Leadership Hero — crystal-clear, un-faded full-bleed summit
 * auditorium photograph with warm stage lighting, subtle OASYS orange mark,
 * bold pure-white "Leadership" display headline, and scroll parallax.
 */
export default function LeadershipHero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const titleEl = ref.current.querySelector(".lh-title");
      const split = titleEl ? SplitText.create(titleEl, { type: "chars", mask: "chars" }) : null;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".lh-bg img",
        { scale: 1.06 },
        { scale: 1, duration: 1.25, ease: "power2.out" }
      )
        .fromTo(
          ".lh-mark",
          { opacity: 0, scale: 0.78, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.65, clearProps: "all" },
          0.18
        );

      if (split?.chars?.length) {
        tl.from(
          split.chars,
          { yPercent: 108, duration: 0.85, stagger: 0.035, ease: "power4.out" },
          0.26
        );
      }

      // Smooth subtle scroll parallax on the clear photograph
      gsap.to(".lh-bg img", {
        yPercent: 12,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      return () => split?.revert();
    },
    { scope: ref }
  );

  return (
    <section id="lp-hero" ref={ref} className="lh" aria-labelledby="lh-title">
      {/* Crisp, full-opacity, un-faded auditorium vision photograph */}
      <div className="lh-bg" aria-hidden="true">
        <img src={summitHeroImg} alt="" decoding="async" fetchPriority="high" />
      </div>

      {/* Minimal legibility vignette only (keeps photo sharp & vibrant) */}
      <div className="lh-scrim" aria-hidden="true" />

      <div className="lh-inner">
        <span className="lh-mark" aria-hidden="true">
          <svg viewBox="0 0 64 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4 18 C16 6, 30 6, 32 14 C34 22, 48 6, 60 12"
              stroke="#F58220"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <h1 id="lh-title" className="lh-title">
          Leadership
        </h1>
      </div>
    </section>
  );
}
