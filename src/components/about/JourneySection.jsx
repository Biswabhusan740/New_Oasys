import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import { shellVert, coreFrag } from "../../data/shaders";

// ────────────────────────────────────────────────────────────
// Assets — adjust these paths to wherever your images actually live
// ────────────────────────────────────────────────────────────

import office from "../../assets/images/journey/journey-office.jpg";
import government from "../../assets/images/journey/journey-government.jpg";
import cloud from "../../assets/images/journey/journey-cloud.jpg";
import ai from "../../assets/images/journey/journey-ai.jpg";
import city from "../../assets/images/journey/journey-city.jpg";
import dashboard from "../../assets/images/journey/journey-dashboard.jpg";

// ────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────



// ────────────────────────────────────────────────────────────
// Path geometry — the serpentine spline the orb travels along
// ────────────────────────────────────────────────────────────

const COL = 760;
const LEAD = 360;
const TAIL = 240;
const CY = 330;
const AMP = 50;
const SVG_H = 660;

const totalWidth = (count) => LEAD + COL * count + TAIL;

function yAt(x) {
  const t = (x - LEAD) / COL;
  return CY + AMP * Math.sin(Math.PI * Math.max(0, t));
}

function nodeX(index) {
  return LEAD + COL * index + COL / 2;
}

function nodeSide(index) {
  return index % 2 === 0 ? 1 : -1;
}

function buildPath(count, samples = 900) {
  const w = totalWidth(count);
  const raw = [];
  for (let i = 0; i <= samples; i++) {
    const x = (w * i) / samples;
    raw.push({ x, y: yAt(x) });
  }

  let d = "";
  let len = 0;
  const lengths = [0];
  for (let i = 0; i < raw.length; i++) {
    const p = raw[i];
    if (i === 0) {
      d += `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    } else {
      const q = raw[i - 1];
      const mx = (q.x + p.x) / 2;
      const my = (q.y + p.y) / 2;
      d += ` Q ${q.x.toFixed(2)} ${q.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
      len += Math.hypot(p.x - q.x, p.y - q.y);
      lengths.push(len);
    }
  }

  const pts = raw.map((p, i) => ({ ...p, t: lengths[i] / len }));
  return { d, pts, width: w };
}

function pointAt(pts, p) {
  const clamped = Math.max(0, Math.min(1, p));
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].t < clamped) lo = mid + 1;
    else hi = mid;
  }
  const b = pts[lo] ?? pts[pts.length - 1];
  const a = pts[Math.max(0, lo - 1)] ?? b;
  const span = b.t - a.t || 1;
  const k = (clamped - a.t) / span;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

function nodeProgress(pts, index) {
  const x = nodeX(index);
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].x < x) lo = mid + 1;
    else hi = mid;
  }
  return pts[lo]?.t ?? 1;
}

function nodeProgresses(count) {
  const { pts } = buildPath(count, 300);
  return Array.from({ length: count }, (_, i) => nodeProgress(pts, i));
}

// ────────────────────────────────────────────────────────────
// Hooks
// ────────────────────────────────────────────────────────────

function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

function useMilestoneActive(progress, at) {
  const [active, setActive] = useState(false);
  useMotionValueEvent(progress, "change", (v) => {
    if (!active && v >= at) setActive(true);
  });
  return active;
}

function usePointer() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setP({
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: (e.clientY / window.innerHeight) * 2 - 1,
        }),
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return p;
}

// ────────────────────────────────────────────────────────────
// WebGL orb — the shader-driven sphere that rides the timeline
// ────────────────────────────────────────────────────────────

function Orb({ energy }) {
  const core = useRef(null);
  const group = useRef(null);
  const e = useRef(0);

  const uniformsCore = useMemo(
    () => ({ uTime: { value: 0 }, uEnergy: { value: 0 } }),
    [],
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    e.current += (energy - e.current) * Math.min(1, dt * 3);
    uniformsCore.uTime.value = t;
    uniformsCore.uEnergy.value = e.current;
    const breathe = 1 + Math.sin(t * 1.15) * 0.035 + e.current * 0.09;
    if (group.current) {
      group.current.scale.setScalar(breathe);
      group.current.rotation.y = t * 0.22;
      group.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <mesh scale={0.9}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          ref={core}
          vertexShader={shellVert}
          fragmentShader={coreFrag}
          uniforms={uniformsCore}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function EnergyOrb({ energy = 0 }) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 3.4], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 2, 3]} intensity={2.2} color="#7dd3fc" />
      <Orb energy={energy} />
    </Canvas>
  );
}

// ────────────────────────────────────────────────────────────
// DOM-positioned WebGL stage that rides the timeline spline.
// ────────────────────────────────────────────────────────────

function OrbStage({ x, y, energy }) {
  const hydrated = useHydrated();
  const SIZE = 76;

  return (
    <motion.div
      className="journey__orb"
      style={{ x, y, width: SIZE, height: SIZE, marginLeft: -SIZE / 2, marginTop: -SIZE / 2 }}
      aria-hidden
    >
      <span className="journey__orbHalo" />
      {hydrated ? <EnergyOrb energy={energy} /> : null}
    </motion.div>
  );
}

// ────────────────────────────────────────────────────────────
// Ambient background canvas — glows + drifting particles
// ────────────────────────────────────────────────────────────

function JourneyCanvas({ seed = 24 }) {
  const particles = useMemo(() => {
    let s = 1337;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    return Array.from({ length: seed }, () => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: 2 + rnd() * 4,
      delay: rnd() * 8,
      duration: 14 + rnd() * 16,
      drift: -30 - rnd() * 60,
    }));
  }, [seed]);

  return (
    <>
      <div className="journey__ambient" aria-hidden />
      <div className="journey__particles" aria-hidden>
        {particles.map((p, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              borderRadius: 999,
              background:
                "radial-gradient(circle, rgba(59,130,246,0.55), rgba(14,165,233,0))",
            }}
            animate={{ y: [0, p.drift, 0], opacity: [0, 0.9, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </>
  );
}

// ────────────────────────────────────────────────────────────
// Track — the drawn spline, glow trails and milestone nodes
// ────────────────────────────────────────────────────────────

function TrackNode({ index, progress, at }) {
  const active = useMilestoneActive(progress, at);
  const x = nodeX(index);
  const y = yAt(x);

  return (
    <g>
      {active ? (
        <motion.circle
          cx={x}
          cy={y}
          r={12}
          fill="none"
          stroke="#60a5fa"
          strokeWidth={2}
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: [0.4, 3.2], opacity: [0.85, 0] }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      ) : null}
      <motion.circle
        cx={x}
        cy={y}
        r={16}
        fill="#60a5fa"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: active ? 0.18 : 0, scale: active ? 1 : 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
      <motion.circle
        cx={x}
        cy={y}
        r={7.5}
        fill="url(#journeyOrbFill)"
        filter="url(#journeyGlow)"
        initial={{ opacity: 0, scale: 0.2 }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.2 }}
        transition={{ duration: 0.55, ease: "backOut" }}
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
    </g>
  );
}

function JourneyTrack({ count, progress }) {
  const { d, pts, width } = useMemo(() => buildPath(count), [count]);
  const nodes = useMemo(
    () => Array.from({ length: count }, (_, i) => nodeProgress(pts, i)),
    [pts, count],
  );

  const smooth = progress;

  const orbX = useTransform(smooth, (p) => pointAt(pts, p).x);
  const orbY = useTransform(smooth, (p) => pointAt(pts, p).y);
  const cometOffset = useTransform(smooth, (p) => Math.max(0, p - 0.05));
  const trailOffset = useTransform(smooth, (p) => Math.max(0, p - 0.16));

  const [energy, setEnergy] = useState(0);
  useMotionValueEvent(smooth, "change", (v) => {
    const near = nodes.reduce((m, n) => Math.min(m, Math.abs(n - v)), 1);
    const e = Math.max(0, 1 - near / 0.035);
    setEnergy((prev) => (Math.abs(prev - e) > 0.05 ? e : prev));
  });

  return (
    <div className="journey__trackStage" style={{ width, height: SVG_H }}>
      <svg
        className="journey__track"
        width={width}
        height={SVG_H}
        viewBox={`0 0 ${width} ${SVG_H}`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="journeyStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="45%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
          <filter id="journeyGlow" x="-70%" y="-25%" width="240%" height="150%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="journeyComet" x="-90%" y="-30%" width="280%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <radialGradient id="journeyOrbFill">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>

        <motion.path
          d={d}
          stroke="url(#journeyStroke)"
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeOpacity={1}
          style={{ pathLength: smooth }}
        />

        <motion.path
          d={d}
          stroke="#60a5fa"
          strokeWidth={8}
          strokeLinecap="round"
          filter="url(#journeyComet)"
          style={{ pathLength: 0.16, pathOffset: trailOffset, opacity: 0.35 }}
        />

        <motion.path
          d={d}
          stroke="#ffffff"
          strokeWidth={4.5}
          strokeLinecap="round"
          filter="url(#journeyGlow)"
          style={{ pathLength: 0.05, pathOffset: cometOffset, opacity: 0.9 }}
        />

        {nodes.map((at, i) => (
          <TrackNode key={i} index={i} progress={smooth} at={at} />
        ))}
      </svg>

      <OrbStage x={orbX} y={orbY} energy={energy} />
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Milestone card
// ────────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1];
const CARD_W = 620;

function MilestoneCard({ milestone, index, progress, at }) {
  
  const active = useMilestoneActive(progress, at);
  const above = nodeSide(index) === 1;
  const pointer = usePointer();

  const x = nodeX(index);
  const y = yAt(x);
  const gap = 60;


  const style = {
    left: x,
    width: CARD_W,
    marginLeft: -CARD_W / 2,
    ...(above ? { bottom: SVG_H - y + gap } : { top: y + gap }),
  };

  return (
    <div className={`journey-card ${above ? "is-above" : "is-below"}`} style={style}>
      <div className="journey-card__inner">
        <div className="journey-card__stage">
          <motion.figure
            className="journey-card__figure"
            initial={{
              opacity: 0,
              scale: 0.85,
              y: above ? -60 : 60,
              rotateX: above ? -18 : 18,
              filter: "blur(20px)",
            }}
            animate={
              active
                ? {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    rotateY: pointer.x * 5,
                    rotateX: -3 - pointer.y * 2,
                    filter: "blur(0px)",
                  }
                : {}
            }
            transition={{ type: "spring", stiffness: 60, damping: 18, mass: 0.9 }}
            whileHover={{ scale: 1.025, z: 40 }}
          >
            <motion.div
              className="journey-card__float"
              animate={active ? { y: [0, -10, 0] } : {}}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src={milestone.image} alt={milestone.caption} loading="lazy" />
              <span className="journey-card__gloss" aria-hidden />
              <span className="journey-card__liquid" aria-hidden />
            </motion.div>
          </motion.figure>
        </div>

        <div className="journey-card__text">
          <motion.span
            className="journey-card__year"
            initial={{ opacity: 0, y: 26 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {milestone.year}
          </motion.span>
          <motion.span
            className="journey-card__rule"
            initial={{ scaleX: 0 }}
            animate={active ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          />
          <motion.h3
            className="journey-card__title"
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={active ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          >
            {milestone.title}
          </motion.h3>
          <motion.p
            className="journey-card__body"
            initial={{ opacity: 0, y: 14 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.26, ease: EASE }}
          >
            {milestone.description}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Section — drop this into a page
// ────────────────────────────────────────────────────────────

export function JourneySection({overviewData}) {

//     const MILESTONES = [
//   {
//     year: "2009",
//     title: "The first office",
//     description:
//       "OASYS began as a nine-person engineering studio with a single conviction: enterprise software should feel effortless for the people who depend on it every day.",
//     image: office,
//     caption: "Headquarters — Founding year",
//   },
//   {
//     year: "2013",
//     title: "Serving the public sector",
//     description:
//       "Our first national government programme went live, digitising citizen services for millions and setting the security and reliability bar we still hold ourselves to.",
//     image: government,
//     caption: "Government digital services",
//   },
//   {
//     year: "2016",
//     title: "A platform, not a project",
//     description:
//       "We rebuilt everything on a modular cloud foundation — elastic, observable, and multi-region — so every client could ship in weeks instead of quarters.",
//     image: cloud,
//     caption: "OASYS Cloud Platform",
//   },
//   {
//     year: "2019",
//     title: "Intelligence at the core",
//     description:
//       "Applied AI moved from a lab experiment to a first-class layer of the platform, powering forecasting, document understanding and decision support at scale.",
//     image: ai,
//     caption: "Applied AI research",
//   },
//   {
//     year: "2022",
//     title: "Cities that respond",
//     description:
//       "Connected infrastructure programmes across three continents turned raw urban telemetry into calm, actionable systems for the people who run them.",
//     image: city,
//     caption: "Smart city infrastructure",
//   },
//   {
//     year: "2026",
//     title: "The enterprise, unified",
//     description:
//       "One workspace for operations, analytics and automation — the culmination of seventeen years of listening to the organisations we build for.",
//     image: dashboard,
//     caption: "Unified enterprise workspace",
//   },
// ];
  const MILESTONES = overviewData?.journey?.components || []; 

const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 34,
    mass: 0.35,
    restDelta: 0.00005,
  });

  // const marks = useMemo(() => nodeProgresses(MILESTONES.length), []);
  // const width = useMemo(() => totalWidth(MILESTONES.length), []);

  const marks = useMemo(
  () => nodeProgresses(MILESTONES.length),
  [MILESTONES.length]
);

const width = useMemo(
  () => totalWidth(MILESTONES.length),
  [MILESTONES.length]
);

  const [vw, setVw] = useState(1280);
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const travel = Math.max(0, width - vw);
  const x = useTransform(smooth, (p) => -travel * p);

  return (
    <section className="journey" aria-label="Our journey">
      <div
        className="journey__scroll"
        ref={ref}
        style={{ height: `${100 + MILESTONES.length * 85}vh` }}
      >
        <div className="journey__sticky">
          <JourneyCanvas />

          <motion.header
            className="journey__header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="journey__title">Building the future</h2>
            <span className="journey__rule" />
          </motion.header>

          <motion.div className="journey__rail" style={{ x }}>
            <div className="journey__stage" style={{ width, height: SVG_H }}>
              <div className="journey__trackWrap">
                <JourneyTrack count={MILESTONES.length} progress={smooth} />
              </div>

              {MILESTONES.map((m, i) => (
                <MilestoneCard
                  key={m?.year}
                  milestone={m}
                  index={i}
                  progress={smooth}
                  at={marks[i] ?? 1}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default JourneySection;
