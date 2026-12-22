import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LEADERS } from "./leaders";
import "./leadership.css";

/* 6 distinct, non-overlapping curved trajectories so cards enter smoothly from varied screen edges */
const ROUTE_PRESETS = [
  { from: [-16, 26], mid: [32, 30], to: [116, 24], tilt: -5 },
  { from: [116, 72], mid: [68, 66], to: [-16, 74], tilt: 5 },
  { from: [26, 118], mid: [34, 52], to: [18, -18], tilt: -4 },
  { from: [74, 118], mid: [66, 48], to: [82, -18], tilt: 4 },
  { from: [-16, 70], mid: [36, 68], to: [116, 60], tilt: -6 },
  { from: [116, 28], mid: [64, 32], to: [-16, 36], tilt: 6 },
];

function toImageUrl(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    return toImageUrl(value.url || value.src || value.default || value.secure_url || value.path || "");
  }
  return "";
}

function normalizeLeaders(rawList) {
  const source = Array.isArray(rawList) && rawList.length > 0 ? rawList : LEADERS;
  const total = source.length;
  const step = total > 1 ? 0.84 / (total - 1) : 0.5;
  const span = Math.min(0.20, Math.max(0.11, step * 2.5));

  return source.map((item, i) => {
    const route = ROUTE_PRESETS[i % ROUTE_PRESETS.length];
    return {
      ...item,
      image: toImageUrl(item.image) || toImageUrl(item.img) || LEADERS[i % LEADERS.length]?.image,
      w: Number.isFinite(item.w) ? Math.min(16, Math.max(12.5, item.w)) : 14,
      ar: Number.isFinite(item.ar) ? item.ar : 1.26,
      depth: 0.78 + (i % 3) * 0.1,
      tilt: route.tilt,
      start: total > 1 ? i * step : 0.1,
      span,
      from: route.from,
      mid: route.mid,
      to: route.to,
    };
  });
}

function createInitialState() {
  return {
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
  };
}

/** Scroll track grows with the roster so pacing per card stays consistent. */

export function LeadershipGallery({ data }) {
  const leaders = useMemo(() => normalizeLeaders(data?.components), [data?.components]);
  const sectionRef = useRef(null);
  const headWrapRef = useRef(null);
  const headBaseRef = useRef(null);
  const letterWrapRefs = useRef([]);
  const letterFillRefs = useRef([]);
  const cardsRef = useRef([]);
  const ringsRef = useRef([]);
  const scrollHintRef = useRef(null);
  const activeIndexRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const stateRef = useRef(leaders.map(createInitialState));

  if (stateRef.current.length !== leaders.length) {
    stateRef.current = leaders.map((_, idx) => stateRef.current[idx] || createInitialState());
  }

  const closeActive = useCallback(() => setActiveIndex(null), []);
  const activeLeader = activeIndex !== null ? leaders[activeIndex] : null;

  const TRACK_VH = Math.min(380, 120 + leaders.length * 24);
const LETTERS = "LEADERS".split("");
 const letterFillState = useRef(LETTERS.map(() => 0));

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
function smooth(t) {
  return t * t * (3 - 2 * t);
}
function mix(a, b, t) {
  return a + (b - a) * t;
}

  const GRAD = [
  [29, 78, 216], // #1D4ED8
  [37, 99, 235], // #2563EB
  [14, 165, 233], // #0EA5E9
];
const WHITE = [255, 255, 255];
function sampleHeading(t) {
  const x = clamp01(t) * (GRAD.length - 1);
  const i = Math.min(GRAD.length - 2, Math.floor(x));
  const f = x - i;
  const a = GRAD[i];
  const b = GRAD[i + 1];
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)];
}

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  // Esc closes the lightbox.
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeActive();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, closeActive]);

  useEffect(() => {
    const cards = cardsRef.current;
    const rings = ringsRef.current;
    const st = stateRef.current;
    const letterFill = letterFillState.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let sectionRange = 1;
    let smoothPos = 0;
    let initializedPos = false;

    const measure = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;

      const sec = sectionRef.current;
      if (sec) {
        sectionRange = Math.max(1, sec.offsetHeight - vh);
      }
    };
    measure();

    // pointer parallax
    let mx = 0;
    let my = 0;
    let mxT = 0;
    let myT = 0;

    const onPointer = (e) => {
      mxT = (e.clientX / vw) * 2 - 1;
      myT = (e.clientY / vh) * 2 - 1;
    };

    let raf = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;

      // Smoothly interpolate scroll progress so rapid wheel/trackpad movements stay silky
      const sec = sectionRef.current;
      if (sec) {
        sectionRange = Math.max(1, sec.offsetHeight - vh);
      }
      const sectionTop = sec?.getBoundingClientRect().top ?? 0;
      const targetPos = clamp01(-sectionTop / sectionRange);
      if (!initializedPos) {
        smoothPos = targetPos;
        initializedPos = true;
      } else {
        const pk = reduce ? 1 : 1 - Math.exp(-dt / 0.14);
        smoothPos += (targetPos - smoothPos) * pk;
      }
      const pos = smoothPos;

      // ---- measure heading + letter boxes fresh every frame ----
      // These MUST be read live, not cached once at mount: the sticky
      // heading only sits at its final on-screen position while the
      // section is actually pinned. A rect captured once before the user
      // ever scrolls to the section would be permanently wrong and would
      // never line up with the cards' live-computed positions below —
      // which is why the letter-fill opacity was stuck near 0.
      const headRect = headBaseRef.current?.getBoundingClientRect();
      const head = headRect
        ? { x: headRect.left, y: headRect.top, w: headRect.width, h: headRect.height }
        : { x: 0, y: 0, w: 1, h: 1 };
      const letterRects = letterWrapRefs.current.map((el) => {
        if (!el) return null;
        const lr = el.getBoundingClientRect();
        return { x: lr.left, y: lr.top, w: lr.width, h: lr.height };
      });

      const mk = 1 - Math.exp(-dt / 0.2);
      mx += (mxT - mx) * mk;
      my += (myT - my) * mk;

      // colour / activation smoothing ≈ 250ms
      const ck = 1 - Math.exp(-dt / 0.25);
      const hk = 1 - Math.exp(-dt / 0.14);
      // letters react a touch snappier so the fill feels tied to the photo
      const lk = 1 - Math.exp(-dt / 0.12);

      // ---- pass 1: geometry + nearest-to-centre detection ----
      const cx0 = vw / 2;
      const cy0 = vh / 2;
      let bestI = -1;
      let bestD = Infinity;
      const geo = [];

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const L = leaders[i];
        if (!el || !L) {
          geo.push(null);
          continue;
        }
        const raw = (pos - L.start) / L.span;
        if (raw <= -0.04 || raw >= 1.04) {
          el.style.visibility = "hidden";
          el.style.opacity = "0";
          geo.push(null);
          continue;
        }
        el.style.visibility = "visible";

        const t = clamp01(raw);
        const e = smooth(t);
        const it = 1 - e;
        const px = it * it * L.from[0] + 2 * it * e * L.mid[0] + e * e * L.to[0];
        const py = it * it * L.from[1] + 2 * it * e * L.mid[1] + e * e * L.to[1];

        const inOut = Math.min(clamp01(t / 0.16), clamp01((1 - t) / 0.18));
        const opacity = smooth(inOut);
        const bell = Math.sin(Math.PI * clamp01(t));
        const depthScale = 0.86 + L.depth * 0.2;
        const featuredScale = L.featured ? 1.08 : 1;
        const baseScale = depthScale * (0.96 + 0.05 * bell) * featuredScale;

        const floatY = reduce ? 0 : Math.sin(time * 0.55 + i * 1.7) * 7;
        const floatX = reduce ? 0 : Math.cos(time * 0.42 + i) * 5;
        const par = (0.35 + L.depth) * 14;

        const w = Math.max(155, Math.min(310, (L.w / 100) * vw * baseScale));
        const h = w * L.ar;
        const left = (px / 100) * vw - w * 0.5 + mx * par + floatX;
        const top = (py / 100) * vh - h * 0.5 + my * par * 0.6 + floatY;

        geo.push({ left, top, w, h, o: opacity });

        const d = Math.hypot(left + w / 2 - cx0, top + h / 2 - cy0);
        if (opacity > 0.4 && d < bestD) {
          bestD = d;
          bestI = i;
        }
      }

      // ---- pass 2: write card styles + ring colour ----
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const L = leaders[i];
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
        const featuredScale = L.featured ? 1.08 : 1;

        const scale =
          (0.86 + L.depth * 0.2) * (0.96 + 0.05 * bell) * featuredScale * (1 + 0.06 * s.act) +
          (reduce ? 0 : Math.sin(time * 0.5 + i * 0.9) * 0.006) +
          s.hover * 0.018;

        const z = -160 + L.depth * 260 + s.act * 60 + s.hover * 40;
        const rotY = L.tilt * (1 - 2 * e) + mx * 6 * L.depth + s.hx * 6;
        const rotX = -my * 4.5 * L.depth + Math.sin(time * 0.4 + i) * 0.7 - s.hy * 6;

        const left = G.left + s.hx * 10;
        const top = G.top + s.hy * 10 - s.hover * 10;

        const opacity = G.o * mix(0.78, 1, Math.max(s.act, s.hover));
        el.style.opacity = i === activeIndexRef.current ? "0" : opacity.toFixed(3);
        el.style.filter = `blur(${((1 - L.depth) * 2.4 * (1 - bell * 0.5) * (1 - s.act)).toFixed(2)}px) saturate(${(1 + s.act * 0.12).toFixed(3)}) brightness(${(1 + s.act * 0.05).toFixed(3)})`;
        el.style.transform =
          `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) ` +
          `perspective(1200px) translateZ(${z.toFixed(0)}px) ` +
          `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ` +
          `scale(${scale.toFixed(4)})`;

        // ---- how much of the card sits over the heading (drives ring colour) ----
        const ox = Math.max(0, Math.min(left + G.w, head.x + head.w) - Math.max(left, head.x));
        const oy = Math.max(0, Math.min(top + G.h, head.y + head.h) - Math.max(top, head.y));
        const cover = clamp01(((ox * oy) / (G.w * G.h)) * 1.8);
        const cardCX = left + G.w / 2;
        const cardCY = top + G.h / 2;
        const gt = clamp01((cardCX - head.x) / head.w);
        const under = sampleHeading(gt);

        // border colour inherited from the text underneath
        const tr = mix(WHITE[0], under[0], cover);
        const tg = mix(WHITE[1], under[1], cover);
        const tb = mix(WHITE[2], under[2], cover);
        s.r += (tr - s.r) * ck;
        s.g += (tg - s.g) * ck;
        s.b += (tb - s.b) * ck;

        const targetGlow = cover * (0.6 + 0.5 * s.act) * opacity;
        s.glow += (targetGlow - s.glow) * ck;

        const ring = rings[i];
        if (ring) {
          const c = `${s.r | 0}, ${s.g | 0}, ${s.b | 0}`;
          ring.style.borderColor = `rgba(${c}, ${(0.55 + s.glow * 0.45).toFixed(2)})`;
          ring.style.boxShadow =
            `inset 0 0 0 1px rgba(255,255,255,0.5), ` +
            `0 0 ${(18 + s.glow * 46).toFixed(0)}px rgba(${c}, ${(s.glow * 0.55).toFixed(3)})`;
        }
      }

      // ---- letters: exactly the ones a photo is touching fill solid; the
      // rest stay outline-only. Independent of the ring/glow above. ----
      for (let li = 0; li < letterRects.length; li++) {
        const LR = letterRects[li];
        let touch = 0;
        if (LR) {
          const areaLetter = LR.w * LR.h || 1;
          for (let i = 0; i < geo.length; i++) {
            const G = geo[i];
            if (!G || G.o < 0.05 || i === activeIndexRef.current) continue;
            const ox = Math.max(0, Math.min(G.left + G.w, LR.x + LR.w) - Math.max(G.left, LR.x));
            const oy = Math.max(0, Math.min(G.top + G.h, LR.y + LR.h) - Math.max(G.top, LR.y));
            const cover = clamp01(((ox * oy) / areaLetter) * 2.4) * G.o;
            if (cover > touch) touch = cover;
          }
        }
        letterFill[li] = (letterFill[li] ?? 0) + (touch - (letterFill[li] ?? 0)) * lk;
        const fillEl = letterFillRefs.current[li];
        if (fillEl) fillEl.style.opacity = clamp01(letterFill[li]).toFixed(3);
      }

      // ---- heading: gentle breathing fade + scroll fade-in/out ----
      const introFade = smooth(clamp01(pos / 0.05));
      const outroFade = 1 - smooth(clamp01((pos - 0.93) / 0.07));
      const breathe = reduce ? 0 : Math.sin(time * 0.35) * 0.06;
      const headOpacity = clamp01(introFade * outroFade * (0.72 + breathe));

      const base = headBaseRef.current;
      if (base) base.style.opacity = headOpacity.toFixed(3);
      const hint = scrollHintRef.current;
      if (hint) {
        const hintOpacity = 1 - smooth(clamp01(pos / 0.05));
        hint.style.opacity = hintOpacity.toFixed(3);
        const bob = reduce ? 0 : Math.sin(time * 2) * 5;
        hint.style.transform = `translate3d(-50%, ${bob.toFixed(1)}px, 0)`;
        hint.style.visibility = hintOpacity < 0.01 ? "hidden" : "visible";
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
    };
  }, [leaders]);

  return (
    <section
      ref={sectionRef}
      aria-label="OASYS leaders"
      className="relative"
      style={{ height: `${TRACK_VH}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0 z-0 bg-ambient" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-streaks" />

        {/* the hero: one enormous heading, centred throughout, outline-only
            and faded by default — each letter fills solid exactly while a
            photo is drifting over it, then fades back to outline */}
        <div
          ref={headWrapRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <h1
            ref={headBaseRef}
            aria-label="LEADERS"
            className="select-none text-center font-display text-[clamp(3.5rem,17vw,17rem)] font-bold leading-[0.82] tracking-[-0.05em] transition-opacity duration-700 ease-out"
          >
            {LETTERS.map((ch, li) => (
              <span
                key={li}
                aria-hidden
                ref={(el) => {
                  letterWrapRefs.current[li] = el;
                }}
                className="letter-wrap heading-gradient"
              >
                {ch}
                <span
                  ref={(el) => {
                    letterFillRefs.current[li] = el;
                  }}
                  className="letter-fill"
                >
                  {ch}
                </span>
              </span>
            ))}
          </h1>
        </div>

        {/* founders + team, floating glass cards */}
        {leaders.map((L, i) => (
          <article
            key={`${L.name}-${i}`}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            role="button"
            tabIndex={0}
            aria-label={`View ${L.name}, ${L.role}, enlarged`}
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
            onClick={() => setActiveIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(i);
              }
            }}
            className={`glass-card absolute left-0 top-0 z-20 cursor-pointer will-change-transform ${L.featured ? "glass-card--featured" : ""}`}
            style={{
              width: `${L.w}vw`,
              minWidth: "155px",
              maxWidth: "310px",
              visibility: "hidden",
              opacity: 0,
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              contain: "layout paint",
            }}
          >
            <div
              className="relative overflow-hidden rounded-[32px]"
              style={{ aspectRatio: `1 / ${L.ar}` }}
            >
              <img
                src={L.image}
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
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 z-30 flex flex-col items-center gap-3"
          style={{ transform: "translate3d(-50%, 0, 0)" }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">
            Scroll to meet our leaders
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground"
          >
            <path d="M12 5v14" />
            <path d="M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>

      {/* click-to-enlarge lightbox: premium liquid-glass backdrop (frosted,
          same page tones, slow-drifting colour blobs) with a rotating
          purple-blue aura hugging the photo's border; closes on backdrop
          click or Esc */}
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center p-6 transition-opacity duration-300 ${
          activeIndex !== null ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeActive}
        aria-hidden={activeIndex === null}
      >
        <div className="lightbox-backdrop absolute inset-0">
          <span className="lightbox-blob lightbox-blob--a" />
          <span className="lightbox-blob lightbox-blob--b" />
          <span className="lightbox-blob lightbox-blob--c" />
        </div>
        {activeLeader && (
          <div
            className={`relative z-10 flex w-full max-w-md flex-col items-center transition-all duration-300 ${
              activeIndex !== null ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
            style={{marginTop:"70px"}}
          >
            <div className="relative w-full">
              <span aria-hidden className="lightbox-aura" />
              <div
                className="relative w-full overflow-hidden rounded-[32px] shadow-2xl"
                style={{ aspectRatio: `1 / ${activeLeader.ar}`, height: "calc(100vh - 260px)" }}
              >
                <img
                  src={activeLeader.image}
                  alt={`${activeLeader.name}, ${activeLeader.role} at OASYS`}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="glass-caption mt-4 rounded-2xl px-5 py-3 text-center">
              <p className="text-base font-semibold text-foreground">{activeLeader.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {activeLeader.role}
              </p>
            </div>
            {/* <button
              type="button"
              onClick={closeActive}
              aria-label="Close"
              className="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-lg leading-none text-slate-900 shadow-lg transition-transform hover:scale-105"
            >
              ×
            </button> */}
            <button
              type="button"
              onClick={closeActive}
              aria-label="Close"
              className="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full bg-white text-slate-900 shadow-lg transition-transform hover:scale-105"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
