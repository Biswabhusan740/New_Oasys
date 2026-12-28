import { useRef } from "react";
import { gsap, useGSAP } from "./motion";

/** Chapter 5 — collective portrait wall. Assembles as it enters; names settle after the images. */
export default function ManagementMosaic({ leaders, onOpen }) {
  const root = useRef(null);
  const grid = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray(".mm-item", grid.current);
      const caps = gsap.utils.toArray(".mm-cap", grid.current);
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        items.forEach((el) => {
          const img = el.querySelector("img");
          gsap.fromTo(el, { y: 24, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
          if (img) {
            gsap.fromTo(img, { yPercent: -6 }, {
              yPercent: 0, ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.9 },
            });
          }
        });
        gsap.fromTo(caps, { opacity: 0, y: 10 }, {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: "power2.out",
          scrollTrigger: { trigger: grid.current, start: "top 82%", once: true },
        });
      });
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        items.forEach((el) => gsap.from(el, { opacity: 0, y: 24, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
      });
    },
    { scope: root }
  );

  // predictable arrow-key navigation through the grid
  const onKeyDown = (e) => {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
    if (!keys.includes(e.key)) return;
    const btns = [...grid.current.querySelectorAll(".mm-btn")];
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    const cols = getComputedStyle(grid.current).gridTemplateColumns.split(" ").length;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
    const next = btns[i + step];
    if (next) { e.preventDefault(); next.focus(); }
  };

  return (
    <section ref={root} className="mm" aria-labelledby="mm-title">
      <h2 id="mm-title" className="ch-title">Management Team</h2>
      <ul ref={grid} className="mm-grid" onKeyDown={onKeyDown}>
        {leaders.map((l, i) => (
          <li className="mm-item" key={l.id}>
            <div className="mm-tilt">
              <button type="button" className="mm-btn" aria-label={`${l.name}, ${l.designation}. Open profile`}
                onClick={(e) => onOpen(l, e.currentTarget.querySelector("img"), e.currentTarget)}>
                <span className="mm-img">
                  <img src={l.image} alt={l.imageAlt} width="1026" height="1333" loading={i < 4 ? "eager" : "lazy"} decoding="async" />
                </span>
              </button>
              <p className="mm-cap">
                <span className="mm-cap__n">{l.name}</span>
                <span className="mm-cap__r">{l.designation}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
