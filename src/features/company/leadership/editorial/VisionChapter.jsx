import { useRef } from "react";
import { gsap, maskLines, useGSAP } from "../../utils/motion";

/**
 * Our Leaders — minimal typographic transition header into the interactive leader directory.
 */
export default function VisionChapter({ mission }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root.current);
        const m = q(".vi-mission__t")[0];
        const made = m ? [maskLines(m, { start: "top 86%" })] : [];
        gsap.fromTo(
          q(".vi-ghost"),
          { xPercent: 3 },
          {
            xPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        return () => made.forEach((s) => s?.revert());
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="vi" aria-label="Our Leaders">
      <span className="vi-ghost" aria-hidden="true">Our Leaders</span>
    </section>
  );
}
