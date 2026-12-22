import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import EARTH from "../../../assets/images/gis/earth-dots.json";

const EASE = [0.22, 1, 0.36, 1];

const METRICS = [
  ["12,000+", "Sq Km Mapped"],
  ["30 Districts", "State-Wide Coverage"],
  ["Sub-5cm", "RTK / Drone Accuracy"],
  ["100% OGC", "Open Standards Compliant"],
];

function sprite(size, stops) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  return c;
}

const BUCKETS = 6;

export function DotGlobe() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    const toXYZ = (lat, lon) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];

    // Packed typed arrays: no per-frame object allocation.
    const L = EARTH.land;
    const nL = L.length;
    const lx = new Float32Array(nL), ly = new Float32Array(nL), lz = new Float32Array(nL), ls = new Float32Array(nL);
    L.forEach(([la, lo], i) => { const v = toXYZ(la, lo); lx[i] = v[0]; ly[i] = v[1]; lz[i] = v[2]; ls[i] = 1.3 + (i % 3) * 0.4; });
    const Li = EARTH.lights.filter((_, i) => i % 4 === 0);
    const nI = Li.length;
    const ix = new Float32Array(nI), iy = new Float32Array(nI), iz = new Float32Array(nI), ik = new Float32Array(nI);
    Li.forEach(([la, lo, k], i) => { const v = toXYZ(la, lo); ix[i] = v[0]; iy[i] = v[1]; iz[i] = v[2]; ik[i] = k; });

    const glow = sprite(48, [[0, "rgba(255,196,120,1)"], [0.3, "rgba(245,130,32,0.5)"], [1, "rgba(245,130,32,0)"]]);
    const bokehSprites = [
      sprite(64, [[0, "rgba(56,189,248,0.55)"], [1, "rgba(56,189,248,0)"]]),
      sprite(64, [[0, "rgba(245,130,32,0.5)"], [1, "rgba(245,130,32,0)"]]),
    ];
    const bokeh = Array.from({ length: 16 }, (_, i) => ({
      x: Math.random(), y: Math.random(), r: 10 + Math.random() * 34,
      a: 0.25 + Math.random() * 0.5, sp: 0.00003 + Math.random() * 0.00005, spr: bokehSprites[i % 2],
    }));
    const fills = Array.from({ length: BUCKETS }, (_, i) => {
      const k = i / (BUCKETS - 1);
      return `rgba(${150 + 90 * k | 0},${200 + 40 * k | 0},255,${0.35 + 0.65 * k})`;
    });

    let w = 0, h = 0, R = 0, cx = 0, cy = 0, raf = 0, visible = true, last = 0, base = null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // Static layers (halo, ocean, rim) drawn once per resize, then blitted.
    const buildBase = () => {
      base = document.createElement("canvas");
      base.width = w * dpr; base.height = h * dpr;
      const b = base.getContext("2d");
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      const halo = b.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.22);
      halo.addColorStop(0, "rgba(80,170,255,0.38)");
      halo.addColorStop(0.35, "rgba(60,130,230,0.12)");
      halo.addColorStop(1, "rgba(60,130,230,0)");
      b.fillStyle = halo; b.beginPath(); b.arc(cx, cy, R * 1.22, 0, 6.283); b.fill();
      const body = b.createRadialGradient(cx - R * 0.42, cy - R * 0.45, R * 0.05, cx, cy, R);
      body.addColorStop(0, "#1b4a86"); body.addColorStop(0.45, "#0b2347"); body.addColorStop(1, "#040b18");
      b.fillStyle = body; b.beginPath(); b.arc(cx, cy, R, 0, 6.283); b.fill();
    };
    const buildEdge = () => {
      const e = document.createElement("canvas");
      e.width = w * dpr; e.height = h * dpr;
      const b = e.getContext("2d");
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      const edge = b.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.01);
      edge.addColorStop(0, "rgba(120,190,255,0)"); edge.addColorStop(1, "rgba(150,210,255,0.45)");
      b.fillStyle = edge; b.beginPath(); b.arc(cx, cy, R * 1.01, 0, 6.283); b.fill();
      return e;
    };
    let edgeLayer = null;

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      R = Math.min(w * 0.3, h * 0.54); cx = w * 0.73; cy = h * 0.64;
      buildBase(); edgeLayer = buildEdge();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    const tilt = 0.42, ct = Math.cos(tilt), st = Math.sin(tilt);
    const sx = -0.55, sy = 0.35, sz = 0.75;

    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      const ang = reduce ? -1.55 : -1.9 + t * 0.00006;
      const ca = Math.cos(ang), sa = Math.sin(ang);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (let i = 0; i < bokeh.length; i++) {
        const b = bokeh[i];
        b.x = (b.x + b.sp * dt) % 1;
        ctx.globalAlpha = b.a;
        ctx.drawImage(b.spr, b.x * w - b.r, b.y * h - b.r, b.r * 2, b.r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(base, 0, 0, w, h);

      // land: bucket by brightness, one path + one fill per bucket
      const paths = Array.from({ length: BUCKETS }, () => new Path2D());
      for (let i = 0; i < nL; i++) {
        const x1 = lx[i] * ca + lz[i] * sa;
        const z1 = -lx[i] * sa + lz[i] * ca;
        const y2 = ly[i] * ct - z1 * st;
        const z2 = ly[i] * st + z1 * ct;
        if (z2 < 0) continue;
        const lit = Math.max(0, x1 * sx + y2 * sy + z2 * sz);
        const k = Math.min(1, (0.15 + 0.85 * lit) * Math.sqrt(z2) * 1.1);
        const bi = (k * (BUCKETS - 1) + 0.5) | 0;
        const d = ls[i] * (0.8 + z2 * 0.5);
        paths[bi].rect(cx + x1 * R - d / 2, cy - y2 * R - d / 2, d, d);
      }
      for (let i = 0; i < BUCKETS; i++) { ctx.fillStyle = fills[i]; ctx.fill(paths[i]); }

      // city lights: cached glow sprite, additive
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < nI; i++) {
        const x1 = ix[i] * ca + iz[i] * sa;
        const z1 = -ix[i] * sa + iz[i] * ca;
        const y2 = iy[i] * ct - z1 * st;
        const z2 = iy[i] * st + z1 * ct;
        if (z2 < 0.03) continue;
        const r = 3 + ik[i] * 5;
        ctx.globalAlpha = Math.min(1, (0.4 + ik[i]) * Math.sqrt(z2));
        ctx.drawImage(glow, cx + x1 * R - r, cy - y2 * R - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(edgeLayer, 0, 0, w, h);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function GisDotGlobeHero() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });
  // Globe layer drifts up slowly and squeezes toward its base; copy rises faster and fades.
  const globeY = useTransform(p, [0, 1], ["0%", "-14%"]);
  const globeScale = useTransform(p, [0, 1], [1, 0.82]);
  const globeScaleY = useTransform(p, [0, 1], [1, 0.9]);
  const globeOpacity = useTransform(p, [0, 0.9], [1, 0.25]);
  const copyY = useTransform(p, [0, 1], [0, -120]);
  const copyOpacity = useTransform(p, [0, 0.65], [1, 0]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 26, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: EASE },
  });

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#030812] pt-28 text-white sm:pt-32 lg:pt-36"
      aria-labelledby="gis-hero-heading"
    >
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 20% 30%, rgba(0,133,181,0.28) 0%, rgba(3,8,18,0) 55%), radial-gradient(ellipse at 90% 100%, rgba(245,130,32,0.16) 0%, rgba(3,8,18,0) 50%), #030812" }} />
      {/* soft flowing light streak, like the reference */}
      <motion.div aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[34%] h-[220px] w-[120%] rounded-[50%] will-change-transform"
        style={{ background: "linear-gradient(90deg, rgba(0,133,181,0) 0%, rgba(56,189,248,0.1) 40%, rgba(245,130,32,0.09) 70%, rgba(245,130,32,0) 100%)", rotate: -8, maskImage: "linear-gradient(to bottom, transparent, #000 50%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 50%, transparent)" }}
        animate={reduce ? undefined : { x: ["-3%", "3%", "-3%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y: globeY, scale: globeScale, scaleY: globeScaleY, opacity: globeOpacity, transformOrigin: "73% 100%" }}>
        <DotGlobe />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "linear-gradient(95deg, rgba(3,8,18,0.92) 0%, rgba(3,8,18,0.55) 32%, rgba(3,8,18,0) 60%)" }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32"
        style={{ background: "linear-gradient(to bottom, rgba(3,8,18,0) 0%, #030812 100%)" }} />

      <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }} className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 will-change-transform lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <motion.h1 {...rise(0)} id="gis-hero-heading" className="m-0 font-bold text-white"
            style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontSize: "clamp(2rem, 3.6vw, 3.3rem)", lineHeight: 1.06, letterSpacing: "-0.03em", textWrap: "balance" }}>
            GIS Mapping &amp; Location Intelligence
            <span className="mt-2 block text-[#38bdf8]">Drone Surveys, Satellite Data &amp; Web Maps</span>
          </motion.h1>
          <motion.p {...rise(1)} className="mb-0 mt-6 max-w-md text-base font-normal leading-relaxed text-slate-300 sm:text-lg">
            Turn maps, drone surveys, and satellite images into clear answers. Oasys delivers field GIS mapping, 3D LiDAR processing, and interactive web map portals.
          </motion.p>
          <motion.div {...rise(2)} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="oasys-cta oasys-cta--primary"><span>Talk to a GIS Specialist</span><ArrowRight className="h-4 w-4" /></a>
            <a href="#services" className="oasys-cta oasys-cta--secondary !border-white/30 !bg-white/5 !text-white hover:!bg-white/15">Explore 10 GIS Services</a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div {...rise(3)} className="relative z-10 border-t border-white/10 bg-[#030812]/65">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-7 md:grid-cols-4 md:gap-8 lg:px-8">
          {METRICS.map(([v, l]) => (
            <div key={l}>
              <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{v}</div>
              <div className="mt-1 text-xs text-slate-300 sm:text-sm">{l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
