import { useEffect, useMemo, useRef, useState } from "react";

/**
 * 404 page for Oasys Tech Solutions — animated edition.
 * Same "you've wandered off the map, the oasis is home" concept, built out
 * into a full layered scene: a slowly shifting dusk sky, twinkling stars,
 * two parallax dune layers, a glowing oasis with a rippling water
 * reflection, and fireflies drifting up near the water. Content enters in
 * a short staggered sequence. Everything is slow and ambient — animated,
 * but still something you'd be comfortable shipping on a client site.
 */

const STAR_SEED = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37.3) % 100,
  top: (i * 19.7) % 55,
  size: (i % 3) + 1,
  delay: (i * 0.37) % 4,
  duration: 2.5 + (i % 4) * 0.6,
}));

const FIREFLY_SEED = Array.from({ length: 10 }, (_, i) => ({
  left: 38 + ((i * 7.3) % 24),
  delay: (i * 0.9) % 6,
  duration: 5 + (i % 3) * 1.4,
  size: 2 + (i % 3),
}));

export default function NotFoundPage() {
  const rootRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const handle = (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setParallax({
        x: (e.clientX / w - 0.5) * 2,
        y: (e.clientY / h - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, [reduceMotion]);

  const stars = useMemo(() => STAR_SEED, []);
  const fireflies = useMemo(() => FIREFLY_SEED, []);

  return (
    <div className="oasys-root" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

        .oasys-root {
          --bg-top: #0A1210;
          --bg-mid: #0E1A17;
          --text: #F4F1E8;
          --muted: #9AA6A2;
          --teal: #2FB8A6;
          --gold: #E8A33D;
          --sand: #C9A66B;
          --line: rgba(244,241,232,0.10);

          min-height: 100vh;
          width: 100%;
          color: var(--text);
          font-family: var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-mid) 55%, #0B1614 100%);
        }

        /* ---------- header ---------- */
     
        .brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif);
          font-weight: 600;
          font-size: 1.05rem;
        }
        .brand .mark { width: 26px; height: 26px; }
        .brand .sub {
          color: var(--muted);
          font-weight: 400;
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-left: 0.1rem;
        }
      

        /* ---------- sky layer: stars ---------- */
        .sky {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .star {
          position: absolute;
          border-radius: 50%;
          background: #F4F1E8;
          animation: twinkle ease-in-out infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.9; }
        }

        /* ---------- oasis glow (sun/moon) ---------- */
        .glow-layer {
          position: absolute;
          left: 50%;
          top: 34%;
          z-index: 1;
          transition: transform 0.3s ease-out;
        }
        .glow {
          position: absolute;
          left: 50%;
          top: 0;
          width: 30rem;
          height: 30rem;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(47,184,166,0.28) 0%, rgba(232,163,61,0.13) 45%, transparent 72%);
          filter: blur(6px);
          animation: breathe 6s ease-in-out infinite;
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.75; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); }
        }

        /* ---------- dune parallax layers ---------- */
        .dune-layer {
          position: absolute;
          bottom: 0;
          left: -5%;
          width: 110%;
          z-index: 2;
          transition: transform 0.3s ease-out;
        }
        .dune-far { opacity: 0.35; animation: duneDrift 30s ease-in-out infinite; }
        .dune-near { opacity: 0.55; animation: duneDrift 22s ease-in-out infinite reverse; }
        @keyframes duneDrift {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(1.5%); }
        }

        /* ---------- water strip + reflection ---------- */
        .water {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 16%;
          z-index: 3;
          background: linear-gradient(180deg, rgba(47,184,166,0.16) 0%, rgba(14,26,23,0.9) 90%);
          overflow: hidden;
        }
        .water::before {
          content: '404';
          position: absolute;
          top: -1.6em;
          left: 50%;
          transform: translateX(-50%) scaleY(-1);
          font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif);
          font-weight: 700;
          font-size: clamp(4.5rem, 13vw, 7rem);
          line-height: 0.95;
          color: rgba(47,184,166,0.22);
          filter: blur(2px);
          animation: rippleWobble 4s ease-in-out infinite;
          white-space: nowrap;
        }
        @keyframes rippleWobble {
          0%, 100% { transform: translateX(-50%) scaleY(-1) skewX(0deg); }
          50% { transform: translateX(-50%) scaleY(-1) skewX(1.2deg); }
        }

        /* ---------- fireflies ---------- */
        .firefly {
          position: absolute;
          bottom: 14%;
          border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 6px 2px rgba(232,163,61,0.7);
          z-index: 4;
          animation: rise ease-in infinite;
        }
        @keyframes rise {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          15% { opacity: 0.9; }
          80% { opacity: 0.5; }
          100% { transform: translateY(-9rem) translateX(0.6rem); opacity: 0; }
        }

        /* ---------- content ---------- */
        .content {
          position: relative;
          z-index: 6;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem 1.5rem;
          gap: 1.1rem;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(14px);
          animation: fadeUp 0.7s ease forwards;
        }
        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .trail { width: min(16rem, 70vw); height: 1.5rem; margin-bottom: 0.15rem; }
        .trail .dot { animation: fadeStep 2.4s ease-in-out infinite; }
        .trail .dot:nth-child(1) { animation-delay: 0s; }
        .trail .dot:nth-child(2) { animation-delay: 0.15s; }
        .trail .dot:nth-child(3) { animation-delay: 0.3s; }
        .trail .dot:nth-child(4) { animation-delay: 0.45s; }
        .trail .dot:nth-child(5) { animation-delay: 0.6s; }
        .trail .dot:nth-child(6) { animation-delay: 0.75s; }
        @keyframes fadeStep {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.85; }
        }

        .eyebrow {
          font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif);
          font-size: 0.72rem;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: var(--gold);
        }

        h1.numeral {
          font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif);
          font-weight: 700;
          font-size: clamp(4.5rem, 13vw, 7rem);
          line-height: 0.95;
          margin: 0;
          background: linear-gradient(105deg, var(--teal) 0%, var(--sand) 45%, var(--gold) 100%);
          background-size: 180% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: fadeUp 0.7s ease forwards, shimmer 6s ease-in-out infinite, floatY 5s ease-in-out infinite;
        }
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        h2.headline {
          font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif);
          font-weight: 600;
          font-size: 1.5rem;
          margin: 0;
        }

        p.subtitle {
          font-size: 0.98rem;
          line-height: 1.65;
          color: var(--muted);
          max-width: 27rem;
          margin: 0;
        }

        .actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 0.6rem;
        }

        .btn {
          position: relative;
          font-family: var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif);
          font-weight: 500;
          font-size: 0.9rem;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          border: 1px solid var(--line);
          background: rgba(244,241,232,0.02);
          color: var(--text);
          cursor: pointer;
          transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .btn:hover { transform: translateY(-2px); border-color: rgba(244,241,232,0.28); background: rgba(244,241,232,0.06); }
        .btn.primary { border: none; background: linear-gradient(100deg, var(--teal), var(--gold)); color: #0E1512; font-weight: 600; padding-left: 2.1rem; }
        .btn.primary:hover { filter: brightness(1.07); }
        .btn.primary .beacon { position: absolute; top: 50%; left: 0.85rem; transform: translateY(-50%); width: 7px; height: 7px; border-radius: 50%; background: #0E1512; }
        .btn.primary .beacon::before, .btn.primary .beacon::after {
          content: ''; position: absolute; inset: 0; border-radius: 50%;
          border: 1px solid rgba(14,21,18,0.5); animation: ripple 2.4s ease-out infinite;
        }
        .btn.primary .beacon::after { animation-delay: 1.2s; }
        @keyframes ripple { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(4.2); opacity: 0; } }
        .btn:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }

        /* ---------- footer ---------- */
        .footer {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 1.25rem 1.5rem 1.75rem;
          font-size: 0.78rem;
          color: var(--muted);
          border-top: 1px solid var(--line);
        }

        @media (prefers-reduced-motion: reduce) {
          .star, .glow, .dune-far, .dune-near, .water::before, .firefly,
          .numeral, .fade-up, .trail .dot, .btn .beacon::before, .btn .beacon::after {
            animation: none !important;
          }
        }
      `}</style>

      <div className="sky" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      <div
        className="glow-layer"
        aria-hidden="true"
        style={{ transform: `translate(${parallax.x * 10}px, ${parallax.y * 8}px)` }}
      >
        <div className="glow" />
      </div>

      <svg
        className="dune-layer dune-far"
        style={{ transform: `translateX(${parallax.x * -6}px)` }}
        viewBox="0 0 800 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,120 Q200,60 400,110 T800,90 V160 H0 Z" fill="#12201C" />
      </svg>
      <svg
        className="dune-layer dune-near"
        style={{ transform: `translateX(${parallax.x * -10}px)` }}
        viewBox="0 0 800 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,140 Q220,90 420,130 T800,110 V160 H0 Z" fill="#0E1A17" />
      </svg>

      <div className="water" aria-hidden="true" />

      <div aria-hidden="true">
        {fireflies.map((f, i) => (
          <span
            key={i}
            className="firefly"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}
      </div>

      <main className="content">
        <svg className="trail fade-up" style={{ animationDelay: "0.05s" }} viewBox="0 0 160 16" aria-hidden="true">
          {[8, 32, 56, 80, 104, 128].map((x, i) => (
            <ellipse key={i} className="dot" cx={x} cy="8" rx="4" ry="2.4" fill="#C9A66B" />
          ))}
        </svg>

        <p className="eyebrow fade-up" style={{ animationDelay: "0.12s" }}>Error 404</p>
        <h1 className="numeral" style={{ animationDelay: "0.18s" }}>404</h1>
        <h2 className="headline fade-up" style={{ animationDelay: "0.3s" }}>You've wandered off the map.</h2>
        <p className="subtitle fade-up" style={{ animationDelay: "0.4s" }}>
          The page you're looking for isn't here — but home base at Oasys Tech
          Solutions is close by.
        </p>

        <div className="actions fade-up" style={{ animationDelay: "0.5s" }}>
          <button className="btn primary oasys-cta oasys-cta--primary" onClick={() => (window.location.href = "/")}>
            <span className="beacon" />
            Back to Home Page
          </button>
          <button className="btn oasys-cta oasys-cta--secondary" onClick={() => (window.location.href = "/contact")}>
            Contact support
          </button>
        </div>
      </main>
    </div>
  );
}
