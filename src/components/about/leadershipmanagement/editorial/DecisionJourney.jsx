import { useEffect, useRef, useState } from "react";
import { Compass, Eye, Lightbulb, Layers, Rocket, TrendingUp } from "lucide-react";
import { gsap, prefersReduced, useGSAP } from "./motion";
import "./journey.css";

// Strictly OASYS brand palette
const PALETTE = [
  { main: "#0085B5", soft: "rgba(0, 133, 181, 0.14)", ring: "rgba(0, 133, 181, 0.34)" }, // Vision
  { main: "#F58220", soft: "rgba(245, 130, 32, 0.14)", ring: "rgba(245, 130, 32, 0.34)" }, // Strategy
  { main: "#0F2A45", soft: "rgba(15, 42, 69, 0.11)", ring: "rgba(15, 42, 69, 0.28)" },   // Planning
  { main: "#29A8D8", soft: "rgba(41, 168, 216, 0.15)", ring: "rgba(41, 168, 216, 0.36)" }, // Execution
  { main: "#E06A0C", soft: "rgba(224, 106, 12, 0.14)", ring: "rgba(224, 106, 12, 0.34)" }, // Innovation
  { main: "#0B5D82", soft: "rgba(11, 93, 130, 0.14)", ring: "rgba(11, 93, 130, 0.32)" },  // Impact
];
const ICONS = [Eye, Compass, Layers, Rocket, Lightbulb, TrendingUp];

/**
 * "How great decisions flow." — human-centered soft neumorphic radial flow.
 * Symmetrical orbital cards around a raised ceramic dial; hover / focus / click lifts & activates.
 */
export default function DecisionJourney({ flow }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(false);
  const steps = flow?.steps || [];
  const n = steps.length;

  useGSAP(
    () => {
      if (!root.current || prefersReduced()) return;
      const q = gsap.utils.selector(root.current);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true } });
      tl.fromTo(
        q(".dj-left"),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }
      )
        .fromTo(
          q(".dj-hub"),
          { scale: 0.84, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "back.out(1.4)", clearProps: "transform,opacity" },
          "-=0.45"
        )
        .fromTo(
          q(".dj-node"),
          { scale: 0.88, opacity: 0, y: 14 },
          { scale: 1, opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" },
          "-=0.45"
        );
    },
    { scope: root, dependencies: [n] }
  );

  // Subtle idle step walk while visible and untouched
  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (hold || !inView || !n || prefersReduced()) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 3000);
    return () => clearInterval(t);
  }, [hold, inView, n]);

  const onKeyDown = (e, i) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setHold(true);
      setActive((i + 1) % n);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setHold(true);
      setActive((i - 1 + n) % n);
    }
  };

  if (!n) return null;
  const cur = steps[active];
  const curColor = PALETTE[active % PALETTE.length];
  const pad = (i) => String(i + 1).padStart(2, "0");

  // True circular orbital coordinates in percentage (0–100%)
  const rx = 36;
  const ry = 36;

  return (
    <section ref={root} className="dj" aria-labelledby="dj-title">
      <div className="dj-in">
        {/* Left column (40%): heading & intro copy */}
        <div className="dj-left">
          <h2 id="dj-title" className="dj-title">{flow.title || "How great decisions flow."}</h2>
          {flow.sub && <p className="dj-sub">{flow.sub}</p>}
        </div>

        {/* Right column (60%): circular soft neumorphic orbital flow */}
        <div className="dj-right">
          <div
            className="dj-stage"
            role="tablist"
            aria-label={flow.title || "Decision flow"}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
          >
            {/* Recessed neumorphic orbit track */}
            <div className="dj-track" aria-hidden="true">
              <span
                className="dj-track__arc"
                style={{
                  background: `conic-gradient(from -30deg, ${curColor.main} 0deg, ${curColor.main} ${((active + 1) / n) * 360}deg, transparent ${((active + 1) / n) * 360}deg)`,
                }}
              />
            </div>

            {/* Raised neumorphic center dial */}
            <div className="dj-hub" aria-hidden="true">
              <div className="dj-hub__face">
                <span className="dj-hub__num">{n} Steps</span>
                <span className="dj-hub__sub">Decision Flow</span>
                <span className="dj-hub__dots">
                  {steps.map((_, i) => (
                    <i
                      key={i}
                      className={i === active ? "is-active" : ""}
                      style={{ background: PALETTE[i % PALETTE.length].main }}
                    />
                  ))}
                </span>
                <span className="dj-hub__now" key={active} style={{ color: curColor.main }}>
                  {pad(active)} · {cur.label}
                </span>
              </div>
            </div>

            {/* 6 sculpted neumorphic step cards */}
            {steps.map((s, i) => {
              const c = PALETTE[i % PALETTE.length];
              const Icon = ICONS[i % ICONS.length];
              const angle = ((i * 360) / n - 90) * (Math.PI / 180);
              const left = 50 + Math.cos(angle) * rx;
              const top = 50 + Math.sin(angle) * ry;
              const on = i === active;

              return (
                <div
                  key={s.label || i}
                  className={`dj-node dj-node--${i}`}
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    "--dj-accent": c.main,
                    "--dj-soft": c.soft,
                    "--dj-ring": c.ring,
                  }}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    className={`dj-card ${on ? "is-on" : ""}`}
                    onMouseEnter={() => {
                      setHold(true);
                      setActive(i);
                    }}
                    onClick={() => {
                      setHold(true);
                      setActive(i);
                    }}
                    onFocus={() => {
                      setHold(true);
                      setActive(i);
                    }}
                    onKeyDown={(e) => onKeyDown(e, i)}
                  >
                    <div className="dj-card__top">
                      <span className="dj-ico">
                        <Icon size={18} strokeWidth={1.9} />
                      </span>
                      <span className="dj-idx">{pad(i)}</span>
                    </div>
                    <h3 className="dj-t">{s.label}</h3>
                    {s.desc && <p className="dj-d">{s.desc}</p>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean neumorphic mobile grid */}
        <div className="dj-mobile">
          {steps.map((s, i) => {
            const Icon = ICONS[i % ICONS.length];
            const c = PALETTE[i % PALETTE.length];
            return (
              <article
                className="dj-mcard"
                key={`m-${s.label || i}`}
                style={{ "--dj-accent": c.main, "--dj-soft": c.soft }}
              >
                <div className="dj-card__top">
                  <span className="dj-ico">
                    <Icon size={18} strokeWidth={1.9} />
                  </span>
                  <span className="dj-idx">{pad(i)}</span>
                </div>
                <h3>{s.label}</h3>
                {s.desc && <p>{s.desc}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
