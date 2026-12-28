import { useEffect, useRef, useState } from "react";
import { gsap, prefersReduced, T } from "./motion";

/**
 * Executive Leadership — an exhibition, not a directory.
 * Names are set as typography on the left; one portrait (arch window) on the right
 * is exchanged through a directional mask as the visitor hovers, focuses or selects.
 */
export default function ExecutiveIndex({ leaders, onOpen }) {
  const [confirmed, setConfirmed] = useState(0);
  const [preview, setPreview] = useState(null);
  const shown = preview ?? confirmed;
  const stack = useRef(null);
  const tl = useRef(null);
  const current = useRef(0);

  useEffect(() => {
    if (shown === current.current || !stack.current) return;
    const figs = stack.current.querySelectorAll("[data-fig]");
    const from = figs[current.current];
    const to = figs[shown];
    const dir = shown > current.current ? 1 : -1;
    current.current = shown;
    if (!from || !to) return;

    tl.current?.progress(1).kill();
    if (prefersReduced()) {
      figs.forEach((fg, i) => (fg.style.visibility = i === shown ? "visible" : "hidden"));
      return;
    }
    const img = to.querySelector("img");
    gsap.set(figs, { zIndex: 0 });
    gsap.set(from, { zIndex: 1, visibility: "visible" });
    gsap.set(to, { zIndex: 2, visibility: "visible", clipPath: dir > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" });
    tl.current = gsap
      .timeline({ onComplete: () => figs.forEach((fg, i) => i !== shown && gsap.set(fg, { visibility: "hidden" })) })
      .to(to, { clipPath: "inset(0% 0% 0% 0%)", duration: T.exchange, ease: "power3.inOut" })
      .fromTo(img, { yPercent: dir * 6, scale: 1.08 }, { yPercent: 0, scale: 1.02, duration: T.exchange + 0.14, ease: "power3.out" }, 0)
      .to(from, { yPercent: -dir * 3, duration: T.exchange, ease: "power2.inOut" }, 0)
      .set(from, { yPercent: 0 });
  }, [shown]);

  useEffect(() => () => tl.current?.kill(), []);

  const active = leaders[shown];
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="ex" aria-label="Our Leaders">
      <div className="ex-in">
        <div className="ex-body">
          <ol className="ex-list" onPointerLeave={(e) => e.pointerType === "mouse" && setPreview(null)}>
            {leaders.map((l, i) => (
              <li key={l.id}>
                <button
                  type="button"
                  className={`ex-name ${i === shown ? "is-shown" : ""}`}
                  aria-pressed={i === confirmed}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i)}
                  onFocus={() => setPreview(i)}
                  onBlur={() => setPreview(null)}
                  onClick={() => { setConfirmed(i); setPreview(null); }}
                >
                  <span className="ex-name__num">{pad(i + 1)}</span>
                  <span className="ex-name__n">{l.name}</span>
                  <span className="ex-name__r">{l.designation}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="ex-stage">
            <div className="ex-arch" ref={stack}>
              {leaders.map((l, i) => (
                <figure data-fig className="ex-fig" key={l.id} style={{ visibility: i === 0 ? "visible" : "hidden", zIndex: i === 0 ? 1 : 0 }}>
                  <img src={l.image} alt={l.imageAlt} width="1026" height="1333" loading={i < 2 ? "eager" : "lazy"} decoding="async" data-flip-id={`ex-${l.id}`} />
                </figure>
              ))}
            </div>
            <div className="ex-info" aria-live="polite">
              <div className="ex-info__in" key={active.id}>
                <h3>{active.name}</h3>
                <p className="ex-info__role">{active.designation}</p>
                <button
                  type="button"
                  className="ex-profile"
                  onClick={(e) => onOpen(active, stack.current?.querySelectorAll("[data-fig] img")[shown], e.currentTarget)}
                >
                  Read profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
