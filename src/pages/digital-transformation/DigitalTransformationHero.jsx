import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────────────────────
   CYCLING WORDS
───────────────────────────────────────────────────────── */
const WORDS = ["Smarter", "Faster", "Connected", "Scalable", "Intelligent"];

function CyclingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ display: "inline-block", minWidth: "3ch" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -32, filter: "blur(10px)" }}
          transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: "linear-gradient(135deg, #1657ff 0%, #4fd1ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: "inline-block",
          }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ─────────────────────────────────────────────────────────
   LIGHTWEIGHT CANVAS PARTICLE BALL + 200MS HERO SPRINKLE BURSTS
   Pure 2D canvas spanning the full hero section — zero WebGL lag.
   ───────────────────────────────────────────────────────── */
function ParticleBall({ stageRef, burstTriggerRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let R = 160;
    let particles = [];
    let sprinkleParticles = [];
    let shockwaves = [];
    let time = 0;
    let mouse = { x: -9999, y: -9999, active: false };
    let lastBurstAt = 0;
    let activeBurstUntil = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function measureStage() {
      const cRect = canvas.getBoundingClientRect();
      if (stageRef?.current) {
        const sRect = stageRef.current.getBoundingClientRect();
        cx = sRect.left - cRect.left + sRect.width / 2;
        cy = sRect.top - cRect.top + sRect.height / 2;
        const box = Math.min(Math.max(260, Math.min(sRect.width * 0.54, 560)), sRect.height * 0.92);
        R = box * 0.38;
      } else {
        cx = W / 2;
        cy = H * 0.64;
        R = Math.min(W, H) * 0.22;
      }
    }

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.max(1, W * dpr);
      canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureStage();
      buildParticles();
      seedAmbientSprinkles();
    }

    function seeded(seed) {
      let s = seed;
      return () => {
        s = (s * 16807 + 0) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }
    const rng = seeded(42);

    function buildParticles() {
      particles = [];
      const COUNT = 1800;
      for (let i = 0; i < COUNT; i++) {
        const y = 1 - (i / (COUNT - 1)) * 2;
        const rr = Math.sqrt(Math.max(0, 1 - y * y));
        const phi = i * 2.399963;
        const x = Math.cos(phi) * rr;
        const z = Math.sin(phi) * rr;
        const size = 0.6 + rng() * 1.25;
        const phase = rng() * Math.PI * 2;
        const bright = 0.32 + Math.abs(y) * 0.12 + rng() * 0.32;
        particles.push({ x, y, z, size, phase, bright });
      }
    }

    function spawnSprinkle(fromRim = true, speedBoost = 1) {
      const angle = Math.random() * Math.PI * 2;
      const startRadius = fromRim
        ? R * (0.78 + Math.random() * 0.26)
        : Math.random() * Math.max(W, H) * 0.55;
      const startX = cx + Math.cos(angle) * startRadius;
      const startY = cy + Math.sin(angle) * startRadius;
      const velocity = (2.2 + Math.random() * 5.8) * speedBoost;
      const huePick = Math.random();
      const rgb =
        huePick > 0.72
          ? "165,243,252"
          : huePick > 0.3
            ? "79,209,255"
            : "59,130,246";

      return {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - (0.35 + Math.random() * 0.65),
        size: 1.1 + Math.random() * 2.4,
        alpha: 0.75 + Math.random() * 0.25,
        life: 0,
        maxLife: 110 + Math.random() * 120,
        drag: 0.968 + Math.random() * 0.018,
        twinklePhase: Math.random() * Math.PI * 2,
        rgb,
      };
    }

    function seedAmbientSprinkles() {
      sprinkleParticles = [];
      for (let i = 0; i < 65; i++) {
        const s = spawnSprinkle(false, 0.25);
        s.x = Math.random() * W;
        s.y = Math.random() * H;
        s.life = Math.random() * s.maxLife * 0.6;
        sprinkleParticles.push(s);
      }
    }

    function triggerBurst(count = 72) {
      const now = performance.now();
      if (now - lastBurstAt < 200) return;
      lastBurstAt = now;
      activeBurstUntil = now + 200;

      shockwaves.push({
        start: now,
        duration: 200,
      });

      for (let i = 0; i < count; i++) {
        sprinkleParticles.push(spawnSprinkle(true, 1.35));
      }
      if (sprinkleParticles.length > 360) {
        sprinkleParticles.splice(0, sprinkleParticles.length - 360);
      }
    }

    if (burstTriggerRef) {
      burstTriggerRef.current = () => triggerBurst(84);
    }

    const mountBurstTimer = setTimeout(() => {
      triggerBurst(90);
    }, 200);

    const periodicBurstTimer = setInterval(() => {
      if (!document.hidden) {
        triggerBurst(42);
      }
    }, 2400);

    function draw() {
      const now = performance.now();
      ctx.clearRect(0, 0, W, H);
      time += 0.008;
      measureStage();

      const burstProgress =
        now < activeBurstUntil ? 1 - (activeBurstUntil - now) / 200 : 0;
      const orbPulse = burstProgress > 0 ? Math.sin(burstProgress * Math.PI) : 0;

      const safeW = W || 1;
      const safeH = H || 1;
      const mx = mouse.active ? (mouse.x - cx) / safeW : 0;
      const my = mouse.active ? (mouse.y - cy) / safeH : 0;
      const tiltY = mx * 0.35;
      const tiltX = -my * 0.2;

      /* Outer halo */
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy,
        R * 0.72,
        cx,
        cy,
        R * (1.2 + orbPulse * 0.14)
      );
      haloGrad.addColorStop(0, "rgba(22,87,255,0.0)");
      haloGrad.addColorStop(0.55, `rgba(22,87,255,${(0.08 + orbPulse * 0.08).toFixed(2)})`);
      haloGrad.addColorStop(0.8, `rgba(79,209,255,${(0.18 + orbPulse * 0.16).toFixed(2)})`);
      haloGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      /* 200ms burst shockwave rings radiating outward across hero */
      shockwaves = shockwaves.filter((sw) => now - sw.start <= sw.duration + 180);
      for (const sw of shockwaves) {
        const p = Math.min(1, (now - sw.start) / sw.duration);
        const radius = R * (0.95 + p * 0.55);
        const alpha = (1 - p) * 0.65;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125,235,255,${alpha.toFixed(2)})`;
        ctx.lineWidth = 2.5 * (1 - p * 0.5);
        ctx.stroke();
      }

      /* Inner sphere gradient */
      const sphereGrad = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.15, 0, cx, cy, R);
      sphereGrad.addColorStop(0, "rgba(22,50,120,0.55)");
      sphereGrad.addColorStop(0.4, "rgba(10,20,60,0.45)");
      sphereGrad.addColorStop(0.75, "rgba(5,10,30,0.35)");
      sphereGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      /* Rim — multi-layer */
      for (const [w, a, c] of [
        [18, 0.06, "79,209,255"],
        [10, 0.14 + orbPulse * 0.1, "79,209,255"],
        [4, 0.55 + orbPulse * 0.25, "120,220,255"],
        [2, 0.9, "180,235,255"],
        [1, 1.0, "255,255,255"],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, R * (1 + orbPulse * 0.025), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${c},${Math.min(1, a)})`;
        ctx.lineWidth = w;
        ctx.stroke();
      }

      /* Core sphere particles (with 200ms radial expansion pulse inside orb) */
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * (0.98 + orbPulse * 0.06), 0, Math.PI * 2);
      ctx.clip();

      const cosT = Math.cos(time + tiltY);
      const sinT = Math.sin(time + tiltY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const particleScale = R * (1 + orbPulse * 0.12);

      const projected = particles.map((p) => {
        const px = p.x * cosT - p.z * sinT;
        const pz = p.x * sinT + p.z * cosT;
        const py2 = p.y * cosX - pz * sinX;
        const pz2 = p.y * sinX + pz * cosX;
        const depth = (pz2 + 1) * 0.5;
        return { sx: cx + px * particleScale, sy: cy + py2 * particleScale, depth, p };
      });
      projected.sort((a, b) => a.depth - b.depth);

      for (const { sx, sy, depth, p } of projected) {
        const alpha = (0.18 + depth * 0.65) * p.bright + orbPulse * 0.22;
        const size = p.size * (0.4 + depth * 0.8);
        const twinkle = 0.75 + 0.25 * Math.sin(time * 4 + p.phase);
        const fa = Math.min(1, alpha * twinkle);
        const r = Math.round(22 + depth * 57);
        const g = Math.round(87 + depth * 122);
        ctx.fillStyle = `rgba(${r},${g},255,${fa.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      /* Sprinkled particles drifting freely across the ENTIRE hero section */
      if (Math.random() < 0.35 && sprinkleParticles.length < 240) {
        sprinkleParticles.push(spawnSprinkle(true, 0.55));
      }

      const nextSprinkles = [];
      for (const sp of sprinkleParticles) {
        sp.life += 1;
        if (sp.life >= sp.maxLife) continue;

        /* Interactive cursor ripple on sprinkled hero particles */
        if (mouse.active) {
          const dx = sp.x - mouse.x;
          const dy = sp.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 18000) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 135) * 0.38;
            sp.vx += (dx / dist) * push;
            sp.vy += (dy / dist) * push;
          }
        }

        sp.vx *= sp.drag;
        sp.vy *= sp.drag;
        sp.x += sp.vx + Math.sin(time * 2 + sp.twinklePhase) * 0.16;
        sp.y += sp.vy - 0.04;

        if (sp.x < -30 || sp.x > W + 30 || sp.y < -30 || sp.y > H + 30) {
          continue;
        }

        const lifeRatio = sp.life / sp.maxLife;
        const fadeIn = Math.min(1, sp.life / 12);
        const fadeOut = 1 - Math.pow(lifeRatio, 1.8);
        const twinkle = 0.65 + 0.35 * Math.sin(time * 7 + sp.twinklePhase);
        const fa = Math.max(0, Math.min(1, sp.alpha * fadeIn * fadeOut * twinkle));

        ctx.fillStyle = `rgba(${sp.rgb},${fa.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();

        /* Soft outer sparkle halo on brighter particles */
        if (sp.size > 2.0 && fa > 0.35) {
          ctx.fillStyle = `rgba(${sp.rgb},${(fa * 0.25).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        nextSprinkles.push(sp);
      }
      sprinkleParticles = nextSprinkles;

      rafRef.current = requestAnimationFrame(draw);
    }

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= W && mouse.y >= 0 && mouse.y <= H;

      /* Trigger 200ms burst when cursor reacts near or inside the orb */
      const dx = mouse.x - cx;
      const dy = mouse.y - cy;
      if (mouse.active && dx * dx + dy * dy <= R * R * 1.45) {
        triggerBurst(56);
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    resize();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      clearTimeout(mountBurstTimer);
      clearInterval(periodicBurstTimer);
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [stageRef, burstTriggerRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
}

/* ─────────────────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────────────────── */
function StatCard({ value, label, icon, style, delay, floatAmp = 8 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "absolute", zIndex: 10, ...style }}
    >
      <motion.div
        animate={{ y: [0, -floatAmp, 0] }}
        transition={{ duration: 3.5 + delay, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "rgba(8,14,36,0.80)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(79,209,255,0.15)",
          borderRadius: "0.9rem",
          padding: "0.9rem 1.2rem",
          boxShadow: "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
          minWidth: 170,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "0.5rem",
              background: "rgba(22,87,255,0.2)",
              border: "1px solid rgba(22,87,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
          <span
            style={{
              fontSize: "1.65rem",
              fontWeight: 800,
              color: "white",
              fontFamily: "'Space Grotesk', sans-serif",
              lineHeight: 1,
            }}
          >
            {value}
          </span>
        </div>
        <p
          style={{
            fontSize: "0.72rem",
            color: "rgba(160,200,255,0.68)",
            margin: "0.4rem 0 0",
            lineHeight: 1.4,
            fontWeight: 500,
          }}
        >
          {label}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   SCROLLING WATERMARK
───────────────────────────────────────────────────────── */
function Watermark() {
  const text = "Digital Transformation  ·  ";
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
        height: "clamp(5rem, 11vw, 9rem)",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", whiteSpace: "nowrap" }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            style={{
              fontSize: "clamp(4rem, 9vw, 8rem)",
              fontWeight: 900,
              fontFamily: "'Space Grotesk', sans-serif",
              color: "rgba(22,87,255,0.065)",
              letterSpacing: "-0.03em",
              userSelect: "none",
              flexShrink: 0,
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────────────────── */
export default function DigitalTransformationHero() {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const stageRef = useRef(null);
  const burstTriggerRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      onClick={() => burstTriggerRef.current?.()}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: 650,
        background: "linear-gradient(170deg, #060d22 0%, #050810 55%, #040610 100%)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Full-hero orb & 200ms burst sprinkle canvas */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={mounted ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <ParticleBall stageRef={stageRef} burstTriggerRef={burstTriggerRef} />
      </motion.div>
      {/* Background centre glow */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "70%",
          height: "70%",
          background:
            "radial-gradient(ellipse, rgba(22,87,255,0.14) 0%, rgba(79,209,255,0.04) 45%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── H1 ── */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          paddingTop: "clamp(5.2rem, 8.5vh, 6.8rem)",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          position: "relative",
          zIndex: 5,
          fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
          fontWeight: "var(--font-hero-weight, 800)",
          color: "white",
          fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
          letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
          lineHeight: "var(--font-hero-line-height, 1.05)",
          textAlign: "center",
          margin: "0 auto 0.9rem",
          maxWidth: "1260px",
        }}
      >
        <span style={{ display: "block" }}>Transforming Enterprise Architecture</span>
        <span style={{ display: "block", marginTop: "0.25rem" }}>
          We Help Businesses Go <CyclingWord /> with Digital
        </span>
      </motion.h1>

      {/* ── Subtitle ── */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.38 }}
        style={{
          position: "relative",
          zIndex: 5,
          fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
          color: "rgba(160,200,255,0.6)",
          textAlign: "center",
          maxWidth: "36rem",
          margin: "0 auto 1.5rem",
          lineHeight: 1.7,
          padding: "0 1.5rem",
        }}
      >
        We help organizations modernize operations, connect business functions,
        and make better use of technology — from strategy to execution.
      </motion.p>

      {/* ── CTAs ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.5 }}
        style={{
          position: "relative",
          zIndex: 5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.8rem",
          marginBottom: "0.5rem",
        }}
      >
        <motion.button
          type="button"
          onClick={() => navigate("/contact")}
          className="oasys-cta oasys-cta--primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Start a Project
        </motion.button>

        <motion.button
          type="button"
          onClick={() => {
            const el =
              document.getElementById("barriers") ||
              document.querySelector("section:nth-of-type(2)");
            if (el) el.scrollIntoView({ behavior: "smooth" });
            else navigate("/digital-transformation");
          }}
          className="oasys-cta oasys-cta--secondary-inverse"
          whileTap={{ scale: 0.97 }}
        >
          Explore Services
        </motion.button>
      </motion.div>

      {/* ── BALL STAGE ── */}
      <div
        ref={stageRef}
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          width: "100%",
          zIndex: 3,
        }}
      >

        {/* Left card — 200+ */}
        <StatCard
          value="200+"
          label="Digital projects delivered for enterprises and startups"
          delay={0.7}
          floatAmp={7}
          style={{ left: "5%", top: "28%" }}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="#4fd1ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />

        {/* Right top — 360° */}
        <StatCard
          value="360°"
          label="End-to-end digital transformation"
          delay={0.9}
          floatAmp={9}
          style={{ right: "5%", top: "12%" }}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#4fd1ff" strokeWidth="2" />
              <path d="M12 8v4l3 3" stroke="#4fd1ff" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
        />

        {/* Right bottom — 10x */}
        <StatCard
          value="10x"
          label="Faster time to market delivery"
          delay={1.1}
          floatAmp={6}
          style={{ right: "5%", top: "52%" }}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                stroke="#4fd1ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />
      </div>

      {/* Watermark */}
      <Watermark />
    </section>
  );
}
