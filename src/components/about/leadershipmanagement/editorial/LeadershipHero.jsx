import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function LeadershipHero({ heading, intro, portraits }) {
  const ref = useRef(null);
  const words = heading.split(" ");

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".lp-hero__word", { yPercent: 110 }, { yPercent: 0, duration: 0.95, stagger: 0.1 })
        .fromTo(".lp-hero__intro", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, clearProps: "all" }, "-=0.55")
        .fromTo(".lp-hero__photo", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, clearProps: "transform,opacity" }, "-=0.7");
    },
    { scope: ref }
  );

  return (
    <section id="lp-hero" ref={ref} className="lp-hero">
      <div className="lp-hero__copy">
        <h1 className="lp-hero__title" aria-label={heading}>
          {words.map((w, i) => (
            <span className="lp-hero__mask" aria-hidden="true" key={i}>
              <span className="lp-hero__word">{w}</span>{" "}
            </span>
          ))}
        </h1>
        {intro && <p className="lp-hero__intro">{intro}</p>}
      </div>
      <div className="lp-hero__photos" aria-hidden="true">
        {portraits.map((p, i) => (
          <div className="lp-hero__photo" key={`${p.id}-${i}`}>
            <img src={p.image} alt="" width="800" height="800" loading="eager" decoding="async" />
          </div>
        ))}
      </div>
    </section>
  );
}
