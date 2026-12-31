import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "motion/react";
import EgovIcon from "../EgovIcon";
import { processSteps } from "../egovData";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const processContent = getSection(page_e_governance, "e-governance-process");

/* ═══════════════════════════════════════════════════════════════════
   DOLLY ENGINE — React Bits Pro Spec (Pure 3D Perspective, Zero Boxes)
   Continuous, Cinematic 3D Dolly Experience:
   • Fullscreen 100vh 3D Dolly stage with real-time 3D perspective
   • Buttery-smooth continuous virtual scroll (moves as you roll wheel)
   • Gentle magnetic snap settles on nearest card when gesture ends
   • Stage 05 (Completed): scrolling DOWN smoothly glides straight to #faq (lock: true)
   • Stage 01: scrolling UP smoothly glides straight to #challenges (lock: true)
   • Landscape 520px card width, upper 60% open for crystal-clear photography
   • Lower 40% cleanly arranges title, description & deliverable chips
   • Stage pills (1–5), arrow keys, and right 42px strip for instant skip
   ═══════════════════════════════════════════════════════════════════ */

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi); }

function seededRandom(seed) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

/* ── Tuned physics constants for buttery smooth, controlled pacing ── */
const PERSPECTIVE = 1000;
const SPACING = 800;    // px depth between cards
const SPREAD = 0.58;   // sideways offset fraction of widened card width
const SCATTER = 0.07;   // vertical scatter fraction
const REVEAL_RANGE = 2.4;    // steps behind focus visible (deep 3D layers)
const PASS_RANGE = 0.75;    // steps in front of focus visible (dissolves cleanly without screen blowup)
const GRAYSCALE = 1.0;    // max desaturation for distance cards

/* Pacing & Physics Tuning — Luxurious, responsive flight */
const LERP_FACTOR = 0.20;  // Silky, immediate exponential tracking
const PARALLAX_SMOOTH = 0.10;   // Subtle pointer parallax smoothing factor
const TILT_MAX = 3.0;    // Elegant 3.0 deg velocity tilt max
const PULSE_MAX = 0.02;   // Subtle 2% scale swell max
const DRIFT_PX = 14;     // Gentle 14px max vertical drift
const RIGHT_STRIP_PX = 42;     // Exact 42px right-side skip strip

/* Per-step accent colors (OASYS brand blues & cyans — zero purple) */
const STEP_COLORS = ["#1657ff", "#0ea5e9", "#0b3fd6", "#06b6d4", "#4fd1ff"];

/* Y scatter values — stable per index */
const SCATTER_Y = Array.from({ length: 5 }, (_, i) =>
  (seededRandom(i * 7) - 0.5) * 2 * SCATTER
);

/* Card dimensions — Widened for cinematic clarity and clean breathing room */
const CARD_W = 520;
const CARD_H = 430;

export default function EgovProcessSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  /* Scroll positions: raw target and smoothed display */
  const rawScrollRef = useRef(0);
  const curScrollRef = useRef(0);
  const prevScrollRef = useRef(0);

  /* Normalized smooth velocity for physics tilt/drift/pulse */
  const smoothVelRef = useRef(0);

  /* Pointer & Parallax */
  const pointerRef = useRef({ x: 0, y: 0 });
  const curPtrRef = useRef({ x: 0, y: 0 });

  /* Drag & Touch state */
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startScroll: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    velocity: 0,
  });

  /* Gesture pacing tracker */
  const lastStepTimeRef = useRef(0);

  /* DOM references for each 3D card */
  const tilesRef = useRef([]);

  /* Active step state */
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  const [inView, setInView] = useState(false);
  const reduceMotion = useReducedMotion();

  const count = processSteps.length;
  const activeColor = STEP_COLORS[active];

  /* Intersection Observer for header entrance */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Jump to specific step with smooth glide */
  const jumpTo = useCallback((index) => {
    if (!sectionRef.current) return;
    const targetIndex = clamp(index, 0, count - 1);
    const totalScroll = sectionRef.current.offsetHeight - window.innerHeight;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const targetScrollY = sectionTop + (targetIndex / (count - 1)) * totalScroll;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { duration: 0.85 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }
  }, [count]);

  /* Skip smoothly to FAQ section without locking Lenis */
  const skipToNext = useCallback(() => {
    const faqEl = document.getElementById("faq");
    if (faqEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(faqEl, { duration: 0.95 });
      } else {
        faqEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  /* Skip smoothly to Challenges section without locking Lenis */
  const skipToPrev = useCallback(() => {
    const challengeEl = document.getElementById("challenges");
    if (challengeEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(challengeEl, { duration: 0.95 });
      } else {
        challengeEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  /* Keyboard arrow navigation */
  const onKeyDown = useCallback((e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      if (activeRef.current < count - 1) {
        jumpTo(activeRef.current + 1);
      } else {
        skipToNext();
      }
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (activeRef.current > 0) {
        jumpTo(activeRef.current - 1);
      } else {
        skipToPrev();
      }
    }
  }, [count, jumpTo, skipToNext, skipToPrev]);

  /* ── Interactive Pointer / Drag / Parallax ───────────────────── */
  const onPointerDown = useCallback((e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startScroll: curScrollRef.current,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocity: 0,
    };
    if (stageRef.current) {
      stageRef.current.style.cursor = "grabbing";
      try { stageRef.current.setPointerCapture?.(e.pointerId); } catch { }
    }
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: clamp((e.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5),
      y: clamp((e.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5),
    };

    if (dragRef.current.active) {
      const now = performance.now();
      const dt = Math.max(1, now - dragRef.current.lastTime);
      dragRef.current.velocity = (e.clientX - dragRef.current.lastX) / dt;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.lastTime = now;

      /* Interactive direct drag scrub */
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const move = Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
      const maxScroll = (count - 1) * SPACING;
      rawScrollRef.current = clamp(dragRef.current.startScroll + move * 1.5, 0, maxScroll);
    }
  }, [count]);

  const onPointerUp = useCallback((e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (stageRef.current) {
      stageRef.current.style.cursor = "grab";
      try { stageRef.current.releasePointerCapture?.(e.pointerId); } catch { }
    }

    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    const maxScroll = (count - 1) * SPACING;

    /* Swipe gesture detection with smooth snap */
    if (delta < -35 || dragRef.current.velocity < -0.2) {
      if (curScrollRef.current < maxScroll - 40) {
        const nextIndex = clamp(Math.ceil((rawScrollRef.current + 50) / SPACING), 0, count - 1);
        jumpTo(nextIndex);
      } else {
        skipToNext();
      }
    } else if (delta > 35 || dragRef.current.velocity > 0.2) {
      if (curScrollRef.current > 40) {
        const prevIndex = clamp(Math.floor((rawScrollRef.current - 50) / SPACING), 0, count - 1);
        jumpTo(prevIndex);
      } else {
        skipToPrev();
      }
    } else {
      const nearest = clamp(Math.round(rawScrollRef.current / SPACING), 0, count - 1);
      jumpTo(nearest);
    }
  }, [count, jumpTo, skipToNext, skipToPrev]);

  /* ── rAF 3D Dolly Engine Loop driven by Scroll Progress ──────── */
  useEffect(() => {
    const tick = () => {
      if (!sectionRef.current) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      /* Calculate real scroll progress from native/Lenis scroll (when not actively dragging) */
      if (!dragRef.current.active) {
        const rect = sectionRef.current.getBoundingClientRect();
        const totalScroll = sectionRef.current.offsetHeight - window.innerHeight;
        const progress = totalScroll > 0 ? clamp(-rect.top / totalScroll, 0, 1) : 0;
        rawScrollRef.current = progress * (count - 1) * SPACING;
      }

      /* 1. Ultra-silky exponential damping */
      curScrollRef.current = lerp(curScrollRef.current, rawScrollRef.current, LERP_FACTOR);

      /* Calculate normalized step velocity for natural tilt/pulse */
      const rawDelta = curScrollRef.current - prevScrollRef.current;
      prevScrollRef.current = curScrollRef.current;
      const stepDelta = rawDelta / SPACING;
      smoothVelRef.current = lerp(smoothVelRef.current, stepDelta, 0.12);

      /* Smooth pointer follow for holographic parallax */
      curPtrRef.current = {
        x: lerp(curPtrRef.current.x, pointerRef.current.x, PARALLAX_SMOOTH),
        y: lerp(curPtrRef.current.y, pointerRef.current.y, PARALLAX_SMOOTH),
      };

      const rawIndex = curScrollRef.current / SPACING;
      const focusIndex = clamp(Math.round(rawIndex), 0, count - 1);

      /* Real-time active step synchronization */
      if (focusIndex !== activeRef.current) {
        activeRef.current = focusIndex;
        setActive(focusIndex);
      }

      /* 2. Update each 3D card directly on GPU */
      tilesRef.current.forEach((tile, i) => {
        if (!tile) return;

        const dist = i - rawIndex;
        const absDist = Math.abs(dist);

        /* Cull tiles beyond view horizon */
        if (dist > REVEAL_RANGE || dist < -PASS_RANGE) {
          tile.style.opacity = "0";
          tile.style.pointerEvents = "none";
          tile.style.visibility = "hidden";
          return;
        }
        tile.style.visibility = "visible";

        /* Smooth opacity decay with depth */
        let opacity = 1;
        if (dist > 0) opacity = clamp(1 - dist / REVEAL_RANGE, 0, 1);
        if (dist < 0) opacity = clamp(1 - (-dist) / PASS_RANGE, 0, 1);
        opacity = Math.pow(opacity, 0.8);

        /* Grayscale for background cards (0 at focus, 1 in distance) */
        const gs = clamp(absDist, 0, 1) * GRAYSCALE;

        /* Alternating sideways spread: even right, odd left */
        const side = i % 2 === 0 ? 1 : -1;
        const spreadX = side * SPREAD * CARD_W * clamp(absDist, 0, 1);

        /* Y scatter */
        const scatterYVal = SCATTER_Y[i] * CARD_H;

        /* Organic vertical drift */
        const driftY = clamp(-smoothVelRef.current * 28 * DRIFT_PX, -DRIFT_PX, DRIFT_PX);

        /* Pointer parallax on focused card */
        const isFocus = absDist < 0.45;
        const pxOff = isFocus ? curPtrRef.current.x * 24 : 0;
        const pyOff = isFocus ? curPtrRef.current.y * 16 : 0;
        const pRotY = isFocus ? curPtrRef.current.x * 4.5 : 0;
        const pRotX = isFocus ? -curPtrRef.current.y * 3.0 : 0;

        /* Velocity-driven 3D tilt */
        const tiltDeg = isFocus ? clamp(-smoothVelRef.current * 28 * TILT_MAX, -TILT_MAX, TILT_MAX) + pRotY : 0;

        /* Velocity-driven pulse scale */
        const pulseScale = isFocus ? 1 + clamp(Math.abs(smoothVelRef.current) * 20 * PULSE_MAX, 0, PULSE_MAX) : 1;

        /* Depth position along Z */
        const zPos = -dist * SPACING;

        const tx = spreadX + pxOff;
        const ty = scatterYVal + driftY + pyOff;

        tile.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${zPos.toFixed(2)}px) rotateX(${pRotX.toFixed(2)}deg) rotateY(${tiltDeg.toFixed(2)}deg) scale(${pulseScale.toFixed(4)})`;
        tile.style.opacity = opacity.toFixed(3);
        tile.style.filter = `grayscale(${gs.toFixed(3)})`;
        const zOrder = isFocus ? 60 : Math.round(50 - dist * 10);
        tile.style.zIndex = String(zOrder);
        tile.style.pointerEvents = dist < -0.25 ? "none" : "auto";
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [count]);

  return (
    <section
      ref={sectionRef}
      id="delivery"
      tabIndex={0}
      onKeyDown={onKeyDown}
      style={{
        position: "relative",
        height: "320vh",
        background: "#040816",
        outline: "none",
        overflow: "visible",
      }}
    >
      {/* ── Sticky Fullscreen 100vh Stage Viewport ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "4.75rem",
          paddingBottom: "2.25rem",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Ambient color bloom shifting with active stage */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "75%",
            height: "60%",
            background: `radial-gradient(ellipse at center, ${activeColor}18 0%, transparent 70%)`,
            pointerEvents: "none",
            transition: "background 0.5s ease",
            zIndex: 0,
          }}
        />

        <div
          className="egov-page-shell"
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* ── Section Header (Clean, borderless, zero boxes) ── */}
          <div style={{ textAlign: "center", marginBottom: "0.4rem" }}>
            <motion.h2
              style={{
                fontSize: "clamp(1.9rem, 3.8vw, 3.2rem)",
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.015em",
                lineHeight: 1.12,
                fontFamily: "var(--font-heading)",
                marginBottom: "0.4rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              From mandate to{" "}
              <span style={{ color: "#38bdf8" }}>
                measurable impact.
              </span>
            </motion.h2>
          </div>

          {/* ── 3D Dolly Stage (Floating directly in space — ZERO BOXES) ── */}
          <div
            ref={stageRef}
            style={{
              position: "relative",
              width: "100%",
              height: CARD_H + 20,
              cursor: "grab",
              userSelect: "none",
              touchAction: "pan-y",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onMouseLeave={() => {
              pointerRef.current = { x: 0, y: 0 };
              dragRef.current.active = false;
              if (stageRef.current) stageRef.current.style.cursor = "grab";
            }}
          >
            {/* 3D Scene Viewport */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                perspective: `${PERSPECTIVE}px`,
                perspectiveOrigin: "50% 50%",
              }}
            >
              <div
                ref={containerRef}
                style={{
                  position: "relative",
                  width: CARD_W,
                  height: CARD_H,
                  transformStyle: "preserve-3d",
                }}
              >
                {processSteps.map((step, i) => {
                  const color = STEP_COLORS[i];
                  return (
                    <div
                      key={step.number}
                      ref={(el) => (tilesRef.current[i] = el)}
                      onClick={(e) => {
                        /* Only trigger jump if user was not dragging */
                        const dx = Math.abs(e.clientX - dragRef.current.startX);
                        const dy = Math.abs(e.clientY - dragRef.current.startY);
                        if (dx < 8 && dy < 8) jumpTo(i);
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: CARD_W,
                        height: CARD_H,
                        borderRadius: 16,
                        overflow: "hidden",
                        willChange: "transform, opacity, filter",
                        backfaceVisibility: "hidden",
                        opacity: 0,
                        boxShadow: "0 30px 80px rgba(0,0,0,0.75), 0 0 1px rgba(255,255,255,0.22)",
                        cursor: "pointer",
                        background: "#081022",
                      }}
                    >
                      {/* Full-bleed background image — Open, clear & bright */}
                      <img
                        src={step.image}
                        alt={step.title}
                        draggable={false}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center 35%",
                          display: "block",
                          pointerEvents: "none",
                        }}
                      />

                      {/* Refined gradient — leaves image open at top, guarantees crystal-clear text contrast at bottom */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to bottom, rgba(4,8,22,0.18) 0%, rgba(4,8,22,0.02) 32%, rgba(4,8,22,0.72) 64%, rgba(4,8,22,0.96) 100%)",
                          pointerEvents: "none",
                        }}
                      />

                      {/* Cyan/Blue subtle perimeter glow line */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: 16,
                          border: `1px solid ${color}45`,
                          boxShadow: `inset 0 0 20px ${color}15`,
                          pointerEvents: "none",
                        }}
                      />

                      {/* Content Card Layout */}
                      <div
                        style={{
                          position: "relative",
                          zIndex: 2,
                          width: "100%",
                          height: "100%",
                          padding: "1.6rem 1.75rem",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          boxSizing: "border-box",
                        }}
                      >
                        {/* Top spacer (upper tags removed) */}
                        <div />

                        {/* Bottom area: Title, Description — Clean, open, uncluttered */}
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.6rem",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                            <div
                              style={{
                                width: "2.5rem",
                                height: "2.5rem",
                                borderRadius: "0.75rem",
                                background: `${color}25`,
                                border: `1px solid ${color}55`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: color,
                                flexShrink: 0,
                                boxShadow: `0 0 16px ${color}20`,
                              }}
                            >
                              <EgovIcon name={step.icon} size={20} />
                            </div>
                            <h3
                              style={{
                                fontSize: "1.35rem",
                                fontWeight: 700,
                                color: "white",
                                letterSpacing: "-0.03em",
                                lineHeight: 1.2,
                                margin: 0,
                                fontFamily: "'Space Grotesk', sans-serif",
                              }}
                            >
                              {step.title}
                            </h3>
                          </div>

                          <p
                            style={{
                              fontSize: "0.86rem",
                              lineHeight: 1.55,
                              color: "rgba(255,255,255,0.82)",
                              margin: 0,
                              maxWidth: "460px",
                            }}
                          >
                            {step.description}
                          </p>

                          {/* Progress accent line */}
                          <div
                            style={{
                              height: 2.5,
                              borderRadius: 999,
                              background: "rgba(255,255,255,0.08)",
                              overflow: "hidden",
                              marginTop: "0.25rem",
                            }}
                          >
                            <div
                              style={{
                                width: `${(parseInt(step.number) / count) * 100}%`,
                                height: "100%",
                                background: `linear-gradient(90deg, ${color}, ${color}99)`,
                                boxShadow: `0 0 10px ${color}`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Bottom Section Bar: Step Indicators & Scroll Hint ── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.65rem",
              width: "100%",
              marginTop: "0.25rem",
            }}
          >
            {/* Step navigation pills (1 to 5) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.3rem 0.65rem",
                borderRadius: 999,
                background: "rgba(4,8,22,0.7)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {processSteps.map((s, i) => {
                const isActive = active === i;
                const c = STEP_COLORS[i];
                return (
                  <button
                    type="button"
                    key={s.number}
                    onClick={() => jumpTo(i)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: isActive ? "0.32rem 0.85rem" : "0.32rem 0.55rem",
                      borderRadius: 999,
                      border: isActive ? `1px solid ${c}77` : "1px solid rgba(255,255,255,0.08)",
                      background: isActive ? `${c}1c` : "rgba(255,255,255,0.02)",
                      color: isActive ? "white" : "rgba(255,255,255,0.45)",
                      fontSize: "0.75rem",
                      fontWeight: isActive ? 700 : 500,
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      boxShadow: isActive ? `0 0 16px ${c}33` : "none",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: isActive ? c : "rgba(255,255,255,0.25)",
                        boxShadow: isActive ? `0 0 8px ${c}` : "none",
                      }}
                    />
                    <span>{s.number}</span>
                    {isActive && <span>{s.title.split(" ")[0]}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right 42px Bypass Strip (Skip past section) ── */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: RIGHT_STRIP_PX,
            zIndex: 35,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "auto",
            background: "linear-gradient(to left, rgba(4,8,22,0.85) 0%, rgba(4,8,22,0.15) 100%)",
            borderLeft: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <button
            type="button"
            onClick={skipToNext}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 999,
              padding: "0.65rem 0.35rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.35rem",
              color: "rgba(255,255,255,0.45)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              width: 28,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "var(--egov-cyan)";
              e.currentTarget.style.background = "rgba(79,209,255,0.12)";
              e.currentTarget.style.boxShadow = "0 0 12px rgba(79,209,255,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.45)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.boxShadow = "none";
            }}
            title={processContent.skipTitle}
          >
            <span
              style={{
                fontSize: "0.52rem",
                fontWeight: 800,
                letterSpacing: "0.14em",
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                textTransform: "uppercase",
              }}
            >
              {processContent.skipLabel}
            </span>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12l7 7 7-7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
