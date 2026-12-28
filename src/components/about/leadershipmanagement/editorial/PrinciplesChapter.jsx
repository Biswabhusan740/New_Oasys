import { useRef } from "react";
import HowWeThinkMap from "./HowWeThinkMap";
import { gsap, maskLines, useGSAP } from "./motion";

/** Core values → how we think (stacked panels) → . */
export default function PrinciplesChapter({ values, think }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root.current);
      const splits = q(".pr-head").map((h) => maskLines(h, { start: "top 85%" }));
      q(".pr-row").forEach((r) => gsap.from(r, {
        opacity: 0, y: 36, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: r, start: "top 88%", once: true },
      }));
      const panels = q(".th-panel__in");
      mm.add("(min-width: 1024px)", () => {
        panels.forEach((p, i) => {
          if (i === panels.length - 1) return;
          gsap.to(p, {
            scale: 0.95, filter: "brightness(0.8)", ease: "none",
            scrollTrigger: { trigger: panels[i + 1], start: "top 80%", end: "top 20%", scrub: 0.6 },
          });
        });
      });
      return () => splits.forEach((s) => s?.revert());
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      {values?.items?.length > 0 && (
        <section className="ch2 ch2--ice" aria-labelledby="pr-values">
          <div className="ch2__in">
            <h2 id="pr-values" className="pr-head">{values.heading}</h2>
            {values.sub && <p className="pr-sub">{values.sub}</p>}
            <div role="list">
              {values.items.map((v) => (
                <div className="pr-row" role="listitem" key={v.n}>
                  <span className="pr-row__n">{v.n}</span>
                  <h3 className="pr-row__t">{v.title}</h3>
                  <p className="pr-row__d">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {think?.items?.length > 0 && (
        <HowWeThinkMap title={think.title} sub={think.sub} items={think.items} />
      )}
    </div>
  );
}
