import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, Flip, prefersReduced } from "../../utils/motion";


/* ---- Flowing bottom ribbons: one centre-line, offset copies of it, so bands never cross ---- */
const FLOW_START = [-60, 904];
const FLOW_SEGS = [
  [360, 1004, 800, 996, 1210, 884],
  [1540, 782, 1750, 678, 1990, 596],
];
const fmt = (n) => Math.round(n * 10) / 10;
const flowForward = (dy) =>
  `M ${FLOW_START[0]} ${fmt(FLOW_START[1] + dy)} ` +
  FLOW_SEGS.map(([a, b, c, d, e, f]) => `C ${a} ${fmt(b + dy)}, ${c} ${fmt(d + dy)}, ${e} ${fmt(f + dy)}`).join(" ");
const flowBackward = (dy) => {
  const pts = [FLOW_START, ...FLOW_SEGS.map((sg) => [sg[4], sg[5]])];
  let d = "";
  for (let i = FLOW_SEGS.length - 1; i >= 0; i--) {
    const [a, b, c, dd] = FLOW_SEGS[i];
    const st = pts[i];
    d += `C ${c} ${fmt(dd + dy)}, ${a} ${fmt(b + dy)}, ${st[0]} ${fmt(st[1] + dy)} `;
  }
  return d;
};
const FLOW_END = FLOW_SEGS[FLOW_SEGS.length - 1];
const ribbonPath = (top, bottom) =>
  `${flowForward(top)} L ${FLOW_END[4]} ${fmt(FLOW_END[5] + bottom)} ${flowBackward(bottom)} Z`;
const fillPath = (top) => `${flowForward(top)} L ${FLOW_END[4]} 1120 L ${FLOW_START[0]} 1120 Z`;

/* ---- Circular orbital geometry around the portrait ---- */
const ORBIT_R = 218;
const ORBIT_C = 230;
const polar = (deg) => {
  const rad = (deg * Math.PI) / 180;
  return [fmt(ORBIT_C + ORBIT_R * Math.cos(rad)), fmt(ORBIT_C + ORBIT_R * Math.sin(rad))];
};
const arc = (startDeg, endDeg) => {
  const [x1, y1] = polar(startDeg);
  const [x2, y2] = polar(endDeg);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${ORBIT_R} ${ORBIT_R} 0 ${large} 1 ${x2} ${y2}`;
};

/* Short, fact-free introduction used until an approved biography is added in the CMS. */
function introFor(leader) {
  const area = String(leader.designation || "").split(",").slice(1).join(",").trim();
  return area
    ? `${leader.name} leads ${area} at OASYS Tech Solutions, working closely with teams, clients and partners to turn ambitious ideas into dependable, people-centred technology.`
    : `${leader.name} is part of the OASYS leadership team, working closely with teams, clients and partners to turn ambitious ideas into dependable, people-centred technology.`;
}

export default function LeaderProfile({ profile, onClose }) {
  const root = useRef(null);
  const photo = useRef(null);
  const closeBtn = useRef(null);
  const closing = useRef(false);
  const leader = profile?.leader;
  const origin = profile?.origin;

  useLayoutEffect(() => {
    if (!leader) return;
    closing.current = false;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__oasysLenis?.stop?.();
    closeBtn.current?.focus({ preventScroll: true });

    if (!prefersReduced() && origin?.isConnected) {
      Flip.fit(photo.current, origin, { scale: true, duration: 0 });
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: "power2.out" });
      gsap.fromTo(
        ".pf-bg__waves",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }
      );
      gsap.fromTo(
        ".pf-bg__dots",
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.08, ease: "power3.out" }
      );
      gsap.fromTo(
        ".pf-orbit",
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.9, delay: 0.22, ease: "power3.out", clearProps: "transform" }
      );
      gsap.to(photo.current, {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 0.82,
        ease: "back.out(1.38)",
        clearProps: "transform",
      });
      gsap.fromTo(
        ".pf-info > *",
        { opacity: 0, y: 24, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.08,
          delay: 0.24,
          ease: "back.out(1.55)",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        closeBtn.current,
        { opacity: 0, scale: 0.78 },
        { opacity: 1, scale: 1, duration: 0.52, delay: 0.2, ease: "back.out(1.7)", clearProps: "transform" }
      );
    }
    return () => {
      document.body.style.overflow = prev;
      window.__oasysLenis?.start?.();
    };
  }, [leader, origin]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      onClose();
    };
    if (prefersReduced() || !origin?.isConnected || !photo.current || !root.current) {
      return finish();
    }
    gsap.killTweensOf([root.current, photo.current, closeBtn.current]);
    gsap.killTweensOf(".pf-info > *");
    gsap.to(".pf-info > *", { opacity: 0, duration: 0.18, ease: "power2.out" });
    gsap.to(closeBtn.current, { opacity: 0, scale: 0.85, duration: 0.18, ease: "power2.out" });
    try {
      Flip.fit(photo.current, origin, { scale: true, duration: 0.42, ease: "power3.inOut" });
    } catch {
      // Fallback: fade out cleanly even if Flip origin geometry is unavailable
    }
    gsap.to(root.current, { opacity: 0, duration: 0.28, delay: 0.12, ease: "power2.out", onComplete: finish });
    window.setTimeout(finish, 480);
  };

  useEffect(() => {
    if (!leader) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = root.current.querySelectorAll("a[href], button");
        if (!f.length) return;
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  if (!leader) return null;
  return (
    <div
      ref={root}
      className="pf"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pf-name"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === root.current) close();
      }}
    >
      <div className="pf-bg" aria-hidden="true">
        <svg className="pf-bg__waves" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            {/* Soft ambient light blooms for realistic studio depth */}
            <radialGradient id="pf-glow-tl" cx="8%" cy="14%" r="38%">
              <stop offset="0%" stopColor="#b8d9f8" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#dfeeff" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="pf-glow-br" cx="88%" cy="88%" r="42%">
              <stop offset="0%" stopColor="#c7e2fc" stopOpacity="0.58" />
              <stop offset="60%" stopColor="#eaf4ff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            {/* Satin silk gradients with specular light sheen */}
            <linearGradient id="pf-silk-tl-outer" x1="0%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#a9d0f5" stopOpacity="0.72" />
              <stop offset="48%" stopColor="#d7eafa" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#f4f9fe" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="pf-silk-tl-fold" x1="0%" y1="100%" x2="90%" y2="0%">
              <stop offset="0%" stopColor="#3b89d4" stopOpacity="0.82" />
              <stop offset="38%" stopColor="#6eb0e9" stopOpacity="0.56" />
              <stop offset="78%" stopColor="#cbe3f9" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="pf-silk-bot-veil" x1="0%" y1="40%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#cfe4f8" stopOpacity="0.65" />
              <stop offset="42%" stopColor="#f1f7fe" stopOpacity="0.45" />
              <stop offset="78%" stopColor="#bcdaf6" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#82b8ea" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="pf-silk-blue" x1="12%" y1="100%" x2="96%" y2="10%">
              <stop offset="0%" stopColor="#eef6fe" stopOpacity="0.12" />
              <stop offset="28%" stopColor="#8cc1ee" stopOpacity="0.76" />
              <stop offset="62%" stopColor="#2f7ec4" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#145392" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="pf-silk-blue-gloss" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="45%" stopColor="#b8dcf9" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="pf-silk-navy" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#114075" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#072b57" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#031b3b" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="pf-silk-orange" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f58220" />
              <stop offset="52%" stopColor="#ff9a38" />
              <stop offset="100%" stopColor="#ea6a12" />
            </linearGradient>
            <linearGradient id="pf-orange-highlight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffd49f" stopOpacity="0.3" />
              <stop offset="55%" stopColor="#fff0d9" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffc585" stopOpacity="0.45" />
            </linearGradient>


            {/* Progressive finish: ribbons melt into the page toward the bottom edge and emerge softly from the left */}
            <linearGradient id="pf-fade-v" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1080">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="72%" stopColor="#fff" />
              <stop offset="86%" stopColor="#fff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="pf-mask-bottom" maskUnits="userSpaceOnUse" x="-100" y="0" width="2200" height="1100">
              <rect x="-100" y="0" width="2200" height="1100" fill="url(#pf-fade-v)" />
            </mask>
            <linearGradient id="pf-fade-h" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="1100" y2="0">
              <stop offset="0%" stopColor="#fff" stopOpacity="0" />
              <stop offset="100%" stopColor="#fff" />
            </linearGradient>
            <mask id="pf-mask-left" maskUnits="userSpaceOnUse" x="-100" y="0" width="2200" height="1100">
              <rect x="-100" y="0" width="1200" height="1100" fill="url(#pf-fade-h)" />
              <rect x="1100" y="0" width="1000" height="1100" fill="#fff" />
            </mask>
            <linearGradient id="pf-wash" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dcebfa" stopOpacity="0" />
              <stop offset="45%" stopColor="#d3e6f8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#c4dcf4" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="pf-veil-v" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e4effb" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#c9def5" stopOpacity="0.9" />
            </linearGradient>

            {/* Flowing-ribbon progressive gradients: smooth multi-stop fade from transparent left to luminous depth on the right */}
            <linearGradient id="pf-flow-veil" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#dcecfb" stopOpacity="0" />
              <stop offset="28%" stopColor="#dcecfb" stopOpacity="0.16" />
              <stop offset="58%" stopColor="#cce4f8" stopOpacity="0.46" />
              <stop offset="86%" stopColor="#a9d0f2" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8bc1ee" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="pf-flow-blue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9ecbf2" stopOpacity="0" />
              <stop offset="24%" stopColor="#85bcf0" stopOpacity="0.18" />
              <stop offset="48%" stopColor="#5ba2e2" stopOpacity="0.52" />
              <stop offset="76%" stopColor="#2c7bc2" stopOpacity="0.84" />
              <stop offset="100%" stopColor="#145392" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="pf-flow-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="38%" stopColor="#ffffff" stopOpacity="0.12" />
              <stop offset="70%" stopColor="#ffffff" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="pf-flow-edge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="32%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="pf-flow-navy" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1c5490" stopOpacity="0" />
              <stop offset="30%" stopColor="#15477e" stopOpacity="0.16" />
              <stop offset="56%" stopColor="#0f3a6d" stopOpacity="0.52" />
              <stop offset="82%" stopColor="#072b56" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#031b3b" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="pf-flow-orange" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f8a14d" stopOpacity="0" />
              <stop offset="30%" stopColor="#f7983d" stopOpacity="0.18" />
              <stop offset="56%" stopColor="#f58220" stopOpacity="0.58" />
              <stop offset="82%" stopColor="#f58220" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#ed7115" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="pf-flow-gloss" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fff0d9" stopOpacity="0" />
              <stop offset="38%" stopColor="#fff0d9" stopOpacity="0.22" />
              <stop offset="72%" stopColor="#fff0d9" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#ffc585" stopOpacity="0.52" />
            </linearGradient>
            <linearGradient id="pf-flow-ice" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#eef6fd" stopOpacity="0" />
              <stop offset="40%" stopColor="#eaf3fc" stopOpacity="0.32" />
              <stop offset="74%" stopColor="#e2effb" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#dcebfa" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="pf-flow-echo-b" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f95d3" stopOpacity="0" />
              <stop offset="42%" stopColor="#4f95d3" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#2f7ec4" stopOpacity="0.38" />
            </linearGradient>
            <linearGradient id="pf-flow-echo-o" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f58220" stopOpacity="0" />
              <stop offset="48%" stopColor="#f58220" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#f58220" stopOpacity="0.34" />
            </linearGradient>

            {/* Realistic soft elevation shadows under satin ribbons */}
            <filter id="pf-ribbon-shadow" x="-10%" y="-20%" width="120%" height="150%">
              <feDropShadow dx="0" dy="-10" stdDeviation="16" floodColor="#1d5f9e" floodOpacity="0.16" />
            </filter>
            <filter id="pf-orange-shadow" x="-10%" y="-20%" width="120%" height="150%">
              <feDropShadow dx="0" dy="-6" stdDeviation="10" floodColor="#041c3c" floodOpacity="0.28" />
            </filter>

            {/* Delicate curved halftone dot patterns */}
            <pattern id="pf-dot-fine" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.8" fill="#5094d1" />
            </pattern>
            <radialGradient id="pf-dots-r-fade" cx="92%" cy="14%" r="68%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="48%" stopColor="#fff" stopOpacity="0.16" />
              <stop offset="80%" stopColor="#fff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="pf-dots-r-mask">
              <rect x="1280" y="0" width="660" height="580" fill="url(#pf-dots-r-fade)" />
            </mask>
            <radialGradient id="pf-dots-l-fade" cx="12%" cy="88%" r="34%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.26" />
              <stop offset="62%" stopColor="#fff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="pf-dots-l-mask">
              <rect x="-20" y="640" width="520" height="460" fill="url(#pf-dots-l-fade)" />
            </mask>
          </defs>

          {/* Soft radial studio lighting blooms */}
          <rect width="1920" height="1080" fill="url(#pf-glow-tl)" />
          <rect width="1920" height="1080" fill="url(#pf-glow-br)" />

          {/* Halftone dot spheres */}
          <g className="pf-bg__dots">
            <rect x="1280" y="0" width="660" height="580" fill="url(#pf-dot-fine)" mask="url(#pf-dots-r-mask)" />
            <rect x="-20" y="640" width="520" height="460" fill="url(#pf-dot-fine)" mask="url(#pf-dots-l-mask)" />
          </g>

          {/* Top-left frosted silk ribbon */}
          <path
            d="M -20 0 H 680 C 555 128, 395 248, 125 278 C 40 287, -5 292, -20 294 Z"
            fill="url(#pf-silk-tl-outer)"
          />
          <path
            d="M -20 250 C 145 232, 330 165, 515 48 C 365 168, 185 268, -20 318 Z"
            fill="url(#pf-silk-tl-fold)"
          />
          <path
            d="M -20 250 C 145 232, 330 165, 515 48"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.2"
          />

          {/* Flowing silk: one sweeping centre-line, layered bands that emerge from the left and deepen to the right */}
          {/* progressive wash that deepens gently to the very bottom edge (no horizontal seams) */}
          <rect x="-20" y="700" width="1980" height="400" fill="url(#pf-wash)" mask="url(#pf-mask-left)" />
          <g className="pf-flow pf-flow--a" mask="url(#pf-mask-left)">
            <path d={fillPath(-70)} fill="url(#pf-veil-v)" />
            <path d={flowForward(-70)} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.4" />
          </g>
          <g mask="url(#pf-mask-bottom)">
            <g className="pf-flow pf-flow--b" filter="url(#pf-ribbon-shadow)">
              <path d={ribbonPath(-4, 92)} fill="url(#pf-flow-blue)" />
              <path d={ribbonPath(-4, 26)} fill="url(#pf-flow-sheen)" />
              <path d={flowForward(-4)} stroke="url(#pf-flow-edge)" strokeWidth="1.8" />
            </g>
            <g className="pf-flow pf-flow--c">
              <path d={ribbonPath(92, 132)} fill="url(#pf-flow-navy)" />
            </g>
            <g className="pf-flow pf-flow--d">
              <path d={ribbonPath(138, 162)} fill="url(#pf-flow-orange)" />
              <path d={flowForward(138)} stroke="url(#pf-flow-gloss)" strokeWidth="1.3" />
            </g>
            <g className="pf-flow pf-flow--e" fill="none">
              <path d={flowForward(198)} stroke="url(#pf-flow-echo-b)" strokeWidth="1.2" />
              <path d={flowForward(226)} stroke="url(#pf-flow-echo-b)" strokeOpacity="0.62" strokeWidth="1" />
              <path d={flowForward(254)} stroke="url(#pf-flow-echo-o)" strokeWidth="1" />
              <path d={flowForward(282)} stroke="url(#pf-flow-echo-b)" strokeOpacity="0.4" strokeWidth="1" />
            </g>
          </g>
        </svg>
      </div>

      <button ref={closeBtn} type="button" className="pf-close" onClick={close}>Close</button>

      <div className="pf-grid">
        <div className="pf-photo-wrap">
          <svg className="pf-orbit" viewBox="0 0 460 460" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="pf-og-a" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffb25e" />
                <stop offset="100%" stopColor="#f58220" />
              </linearGradient>
              <linearGradient id="pf-og-b" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#8cc9f2" />
                <stop offset="100%" stopColor="#197ec4" />
              </linearGradient>
            </defs>
            {/* crisp hairline outer ring — no dots, no blur glow */}
            <circle cx={ORBIT_C} cy={ORBIT_C} r={ORBIT_R} stroke="#c8ddf0" strokeOpacity="0.85" strokeWidth="1.25" />
            <g className="pf-orbit__spin">
              {/* orange arc + crisp end dot */}
              <path d={arc(-92, -18)} stroke="url(#pf-og-a)" strokeWidth="4" strokeLinecap="round" />
              <circle cx={polar(-18)[0]} cy={polar(-18)[1]} r="5" fill="#f58220" />
              {/* blue arc + crisp end dot */}
              <path d={arc(124, 212)} stroke="url(#pf-og-b)" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx={polar(124)[0]} cy={polar(124)[1]} r="4" fill="#ffffff" stroke="#197ec4" strokeWidth="2" />
              {/* subtle warm base accent */}
              <path d={arc(62, 106)} stroke="#f58220" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </svg>
          <div className="pf-photo" ref={photo}>
            <img src={leader.image} alt={leader.imageAlt} width="1026" height="1333" />
          </div>
        </div>

        <div className="pf-info">
          <div className="pf-kicker">
            <span>Leadership</span>
            <i aria-hidden="true" />
          </div>
          <h2 id="pf-name">{leader.name}</h2>
          <p className="pf-role">{leader.designation}</p>
          <p className="pf-bio">{leader.biography || introFor(leader)}</p>
          {leader.linkedin && (
            <a className="pf-link" href={leader.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
