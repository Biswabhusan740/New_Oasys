import Lenis from "lenis";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";

import { LEADERS } from "../../../data/leaders";

const AmbientScene = lazy(() => import("./AmbientScene"));

/** ~40% shorter than the previous 760vh track. */
const TRACK_VH = 460;

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
function smooth(t) {
  return t * t * (3 - 2 * t);
}
function mix(a, b, t) {
  return a + (b - a) * t;
}

/** Colour stops of the heading gradient, sampled left -> right. */
const GRAD = [
  [29, 78, 216], // #1D4ED8
  [37, 99, 235], // #2563EB
  [14, 165, 233], // #0EA5E9
];
const WHITE = [255, 255, 255];

/** The heading text, split into individually-glowable letters. */
const LETTERS = "LEADERS".split("");

function sampleHeading(t) {
  const x = clamp01(t) * (GRAD.length - 1);
  const i = Math.min(GRAD.length - 2, Math.floor(x));
  const f = x - i;
  const a = GRAD[i];
  const b = GRAD[i + 1];
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)];
}



export function LeadershipGallery() {
  const headRef = useRef(null);
  const letterRefs = useRef([]);
  const cardsRef = useRef([]);
  const ringsRef = useRef([]);
  const lenisRef = useRef(null);
  const stateRef = useRef(
    LEADERS.map(() => ({
      hover: 0,
      hoverT: 0,
      hx: 0,
      hy: 0,
      hxT: 0,
      hyT: 0,
      act: 0,
      r: 255,
      g: 255,
      b: 255,
      glow: 0,
    })),
  );


  const [focusedIndex, setFocusedIndex] = useState(null);
  const focusedIndexRef = useRef(null);

  // Toggles a short-lived CSS transition on a card so the move-to-centre /
  // return-to-place motion is smooth, without leaving a permanent transition
  // that would lag behind the per-frame scroll/hover updates.
  const setCardTransition = useCallback((el, ms) => {
    if (!el) return;
    el.style.transition =
      ms === null
        ? ""
        : `transform ${ms}ms cubic-bezier(0.22,1,0.36,1), filter ${Math.round(ms * 0.75)}ms ease, opacity ${Math.round(ms * 0.75)}ms ease`;
  }, []);

  const openFocus = useCallback(
    (i) => {
      if (focusedIndexRef.current === i) return;
      const cards = cardsRef.current;
      cards.forEach((el, idx) => setCardTransition(el, idx === i ? 520 : 380));
      const el = cards[i];
      if (el) el.style.zIndex = "30";
      focusedIndexRef.current = i;
      setFocusedIndex(i);
      lenisRef.current?.stop();
      window.setTimeout(() => cards.forEach((el) => setCardTransition(el, null)), 560);
    },
    [setCardTransition],
  );

  const closeFocus = useCallback(() => {
    const prev = focusedIndexRef.current;
    if (prev === null) return;
    const cards = cardsRef.current;
    cards.forEach((el, idx) => setCardTransition(el, idx === prev ? 520 : 380));
    focusedIndexRef.current = null;
    setFocusedIndex(null);
    lenisRef.current?.start();
    window.setTimeout(() => {
      cards.forEach((el) => setCardTransition(el, null));
      const el = cards[prev];
      if (el) el.style.zIndex = "";
    }, 560);
  }, [setCardTransition]);

  // Close on Escape while a card is focused.
  useEffect(() => {
    if (focusedIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeFocus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedIndex, closeFocus]);

  useEffect(() => {
    const cards = cardsRef.current;
    const rings = ringsRef.current;
    const st = stateRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      lerp: reduce ? 1 : 0.14,
      wheelMultiplier: 1.05,
      smoothWheel: !reduce,
    });
    lenisRef.current = lenis;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    let head = { x: 0, y: 0, w: 1, h: 1 };

    // pointer parallax
    let mx = 0;
    let my = 0;
    let mxT = 0;
    let myT = 0;

    // per-letter heading glow — each letter smooths toward the strongest
    // hover among the cards mapped to it, so only one letter lights up at a
    // time instead of the whole word glowing together.
    const letterGlow = new Array(LETTERS.length).fill(0);

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const r = headRef.current?.getBoundingClientRect();
      if (r) head = { x: r.left, y: r.top, w: r.width, h: r.height };
    };
    measure();

    const onPointer = (e) => {
      mxT = (e.clientX / vw) * 2 - 1;
      myT = (e.clientY / vh) * 2 - 1;
    };

    let raf = 0;
    let last = performance.now();

    const tick = (now) => {
      lenis.raf(now);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;

      // ---- focused mode: freeze everything, centre+enlarge one card ----
      const fi = focusedIndexRef.current;
      if (fi !== null) {
        for (let i = 0; i < cards.length; i++) {
          const el = cards[i];
          const L = LEADERS[i];
          if (!el || !L) continue;

          if (i === fi) {
            const w = (L.w / 100) * vw;
            const h = w * L.ar;
            const targetW = Math.min(vw * 0.36, (vh * 0.74) / L.ar);
            const scale = targetW / w;
            const left = vw / 2 - w / 2;
            const top = vh / 2 - h / 2;

            el.style.visibility = "";
            el.style.opacity = "1";
            el.style.filter = "blur(0px) saturate(1) brightness(1)";
            el.style.transform =
              `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) ` +
              `perspective(1200px) translateZ(0px) rotateX(0deg) rotateY(0deg) ` +
              `scale(${scale.toFixed(4)})`;
          } else {
            el.style.opacity = "0.05";
            el.style.filter = "blur(10px) saturate(0.5) brightness(0.9)";
          }
        }
        raf = requestAnimationFrame(tick);
        return;
      }

      const pos = clamp01(window.scrollY / maxScroll);

      const mk = 1 - Math.exp(-dt / 0.2);
      mx += (mxT - mx) * mk;
      my += (myT - my) * mk;

      // colour / activation smoothing ≈ 250ms
      const ck = 1 - Math.exp(-dt / 0.25);
      const hk = 1 - Math.exp(-dt / 0.14);

      // ---- pass 1: geometry + nearest-to-centre detection ----
      const cx0 = vw / 2;
      const cy0 = vh / 2;
      let bestI = -1;
      let bestD = Infinity;
      const geo = [];

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const L = LEADERS[i];
        if (!el || !L) {
          geo.push(null);
          continue;
        }
        const raw = (pos - L.start) / L.span;
        if (raw <= -0.06 || raw >= 1.06) {
          if (el.style.visibility !== "hidden") el.style.visibility = "hidden";
          geo.push(null);
          continue;
        }
        if (el.style.visibility === "hidden") el.style.visibility = "";

        const t = clamp01(raw);
        const e = smooth(t);
        const it = 1 - e;
        const px = it * it * L.from[0] + 2 * it * e * L.mid[0] + e * e * L.to[0];
        const py = it * it * L.from[1] + 2 * it * e * L.mid[1] + e * e * L.to[1];

        const inOut = Math.min(clamp01(t / 0.16), clamp01((1 - t) / 0.18));
        const opacity = smooth(inOut);
        const bell = Math.sin(Math.PI * clamp01(t));
        const depthScale = 0.66 + L.depth * 0.36;
        const baseScale = depthScale * (0.94 + 0.08 * bell);

        const floatY = reduce ? 0 : Math.sin(time * 0.55 + i * 1.7) * 7;
        const floatX = reduce ? 0 : Math.cos(time * 0.42 + i) * 5;
        const par = (0.35 + L.depth) * 14;

        const w = (L.w / 100) * vw * baseScale;
        const h = w * L.ar;
        const left = (px / 100) * vw - (L.w / 100) * vw * 0.5 + mx * par + floatX;
        const top =
          (py / 100) * vh - ((L.w * L.ar) / 100) * vw * 0.5 + my * par * 0.6 + floatY;

        geo.push({ left, top, w, h, o: opacity });

        const d = Math.hypot(left + w / 2 - cx0, top + h / 2 - cy0);
        if (opacity > 0.4 && d < bestD) {
          bestD = d;
          bestI = i;
        }
      }

      // ---- pass 2: write styles ----
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const L = LEADERS[i];
        const s = st[i];
        const G = geo[i];
        if (!el || !L || !G) continue;

        s.hover += (s.hoverT - s.hover) * hk;
        s.hx += (s.hxT - s.hx) * hk;
        s.hy += (s.hyT - s.hy) * hk;
        s.act += ((i === bestI ? 1 : 0) - s.act) * ck;

        const t = clamp01((pos - L.start) / L.span);
        const e = smooth(t);
        const bell = Math.sin(Math.PI * t);

        const scale =
          (0.66 + L.depth * 0.36) * (0.94 + 0.08 * bell) * (1 + 0.08 * s.act) +
          (reduce ? 0 : Math.sin(time * 0.5 + i * 0.9) * 0.006) +
          s.hover * 0.02;

        const z = -160 + L.depth * 260 + s.act * 60 + s.hover * 40;
        const rotY = L.tilt * (1 - 2 * e) + mx * 6 * L.depth + s.hx * 6;
        const rotX = -my * 4.5 * L.depth + Math.sin(time * 0.4 + i) * 0.7 - s.hy * 6;

        const left = G.left + s.hx * 10;
        const top = G.top + s.hy * 10 - s.hover * 10;

        const opacity = G.o * mix(0.78, 1, Math.max(s.act, s.hover));
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = `blur(${(((1 - L.depth) * 2.4 * (1 - bell * 0.5)) * (1 - s.act)).toFixed(2)}px) saturate(${(1 + s.act * 0.12).toFixed(3)}) brightness(${(1 + s.act * 0.05).toFixed(3)})`;
        el.style.transform =
          `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) ` +
          `perspective(1200px) translateZ(${z.toFixed(0)}px) ` +
          `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ` +
          `scale(${scale.toFixed(4)})`;

        // ---- border colour inherited from what's underneath ----
        const ox = Math.max(
          0,
          Math.min(left + G.w, head.x + head.w) - Math.max(left, head.x),
        );
        const oy = Math.max(
          0,
          Math.min(top + G.h, head.y + head.h) - Math.max(top, head.y),
        );
        const cover = clamp01(((ox * oy) / (G.w * G.h)) * 1.8);
        const cardCX = left + G.w / 2;
        const gt = clamp01((cardCX - head.x) / head.w);
        const under = sampleHeading(gt);

        const tr = mix(WHITE[0], under[0], cover);
        const tg = mix(WHITE[1], under[1], cover);
        const tb = mix(WHITE[2], under[2], cover);
        s.r += (tr - s.r) * ck;
        s.g += (tg - s.g) * ck;
        s.b += (tb - s.b) * ck;
        s.glow += (cover * (0.45 + 0.35 * s.act) - s.glow) * ck;

        const ring = rings[i];
        if (ring) {
          const c = `${s.r | 0}, ${s.g | 0}, ${s.b | 0}`;
          ring.style.borderColor = `rgba(${c}, ${(0.55 + s.glow * 0.45).toFixed(2)})`;
          ring.style.boxShadow =
            `inset 0 0 0 1px rgba(255,255,255,0.5), ` +
            `0 0 ${(18 + s.glow * 46).toFixed(0)}px rgba(${c}, ${(s.glow * 0.55).toFixed(3)})`;
        }
      }

      // ---- heading letters: faded at rest; only the single letter mapped
      // to the hovered card glows into full colour, smoothly ----
      const letterTarget = new Array(LETTERS.length).fill(0);
      for (let i = 0; i < st.length; i++) {
        const j = i % LETTERS.length;
        if (st[i].hover > letterTarget[j]) letterTarget[j] = st[i].hover;
      }
      for (let j = 0; j < LETTERS.length; j++) {
        letterGlow[j] += (letterTarget[j] - letterGlow[j]) * hk;
        const el = letterRefs.current[j];
        if (!el) continue;
        const g = letterGlow[j];
        el.style.opacity = mix(0.28, 1, g).toFixed(3);
        el.style.filter =
          `saturate(${mix(0.15, 1, g).toFixed(3)}) ` +
          `drop-shadow(0 0 ${(18 + g * 70).toFixed(0)}px rgba(37, 99, 235, ${(g * 0.55).toFixed(3)})) ` +
          `drop-shadow(0 0 ${(8 + g * 34).toFixed(0)}px rgba(14, 165, 233, ${(g * 0.4).toFixed(3)}))`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", measure);
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <section
      aria-label="OASYS leaders"
      className="relative"
      style={{ height: `${TRACK_VH}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 z-0 bg-ambient" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-streaks" />

        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <Suspense fallback={null}>
            <AmbientScene />
          </Suspense>
        </div>

        {/* the hero: one enormous heading, centred throughout */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <h1
            ref={headRef}
            aria-label="LEADERS"
            className="select-none text-center font-display text-[clamp(3.5rem,17vw,17rem)] font-bold leading-[0.82] tracking-[-0.05em]"
          >
            {LETTERS.map((ch, j) => (
              <span
                key={j}
                ref={(el) => {
                  letterRefs.current[j] = el;
                }}
                aria-hidden
                className="heading-gradient inline-block"
              >
                {ch}
              </span>
            ))}
          </h1>
        </div>

        {/* floating glass cards */}
        {LEADERS.map((L, i) => (
          <article
            key={L.name}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            onPointerEnter={() => {
              stateRef.current[i].hoverT = 1;
            }}
            onPointerLeave={() => {
              const s = stateRef.current[i];
              s.hoverT = 0;
              s.hxT = 0;
              s.hyT = 0;
            }}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const s = stateRef.current[i];
              s.hxT = ((e.clientX - r.left) / r.width) * 2 - 1;
              s.hyT = ((e.clientY - r.top) / r.height) * 2 - 1;
            }}
            onClick={() => openFocus(i)}
            className="glass-card absolute left-0 top-0 z-20 cursor-pointer will-change-transform"
            style={{
              width: `${L.w}vw`,
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              contain: "layout paint",
              pointerEvents: focusedIndex !== null && focusedIndex !== i ? "none" : "auto",
            }}
          >
            <div
              className="relative overflow-hidden rounded-[32px]"
              style={{ aspectRatio: `1 / ${L.ar}` }}
            >
              <img
                src={L.img}
                alt={`${L.name}, ${L.role} at OASYS`}
                width={800}
                height={1000}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 rounded-[32px] card-sheen" />
              <span className="pointer-events-none absolute inset-0 rounded-[32px] card-bloom" />
              <span
                ref={(el) => {
                  ringsRef.current[i] = el;
                }}
                aria-hidden
                className="card-ring pointer-events-none absolute inset-0 rounded-[32px]"
              />
              {/* click-to-enlarge affordance, only visible on hover */}
              <span className="zoom-hint pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full opacity-0">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden>
                  <path
                    d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.35-4.35"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 8v6M8 11h6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="glass-caption rounded-2xl px-3 py-2">
                  <p className="text-[11px] font-semibold leading-tight tracking-[-0.01em] text-foreground">
                    {L.name}
                  </p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                    {L.role}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* transparent click-outside catcher — sits above the faded siblings
            (z-20) but below the focused card (z-30 set imperatively), so a
            click anywhere except the focused card itself closes it */}
        {focusedIndex !== null && (
          <button
            type="button"
            aria-label="Close enlarged photo"
            onClick={closeFocus}
            className="absolute inset-0 z-[25] h-full w-full cursor-zoom-out bg-transparent"
          />
        )}
      </div>
    </section>
  );
}
