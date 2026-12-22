import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

/* ── Interactive Cloud Mesh & Particle Canvas ───────────────── */
function CloudHeroCanvas({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    let height = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      height = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };

    window.addEventListener("resize", handleResize);

    // Particle nodes
    const nodeCount = 38;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * (width / (window.devicePixelRatio || 1)),
        y: Math.random() * (height / (window.devicePixelRatio || 1)),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 1.2,
        color: Math.random() > 0.4 ? "rgba(79, 209, 255, " : "rgba(22, 87, 255, ",
      });
    }

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, width, height);
      const displayW = width / dpr;
      const displayH = height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(79, 209, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduceMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0) n.x = displayW;
          if (n.x > displayW) n.x = 0;
          if (n.y < 0) n.y = displayH;
          if (n.y > displayH) n.y = 0;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}0.85)`;
        ctx.fill();

        // Subtle glow halo on select nodes
        if (i % 4 === 0) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `${n.color}0.15)`;
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reduceMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════
   CLOUD HERO SECTION
   Clean, centered, high-impact enterprise video hero section
   ══════════════════════════════════════════════════════════════════ */
export default function CloudHeroSection() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const videoRef = useRef(null);

  /* Ensure background video autoplays reliably across all browsers */
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.volume = 0;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Cloud hero video autoplay fallback:", err);
        });
      }
    }
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "90vh",
        background: "#030713",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        color: "#ffffff",
        paddingTop: "7rem",
        paddingBottom: "6rem",
        textAlign: "center",
      }}
    >
      {/* ── Background Video Container: Data Center Server Racks ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <video
          ref={(el) => {
            videoRef.current = el;
            if (el) {
              el.muted = true;
              el.defaultMuted = true;
              el.volume = 0;
            }
          }}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          src="/assets/video/cloud-computing-hero.mp4"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            transform: "scale(1.02)",
            filter: "brightness(0.88) contrast(1.08)",
          }}
        >
          <source src="/assets/video/cloud-computing-hero.mp4" type="video/mp4" />
          <source src="/cloud-computing-hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ── Atmospheric Contrast Overlay (Balanced so video is clearly visible while text has high contrast) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse at center, rgba(3, 7, 19, 0.62) 0%, rgba(3, 7, 19, 0.80) 75%, #030713 100%),
            linear-gradient(to bottom, rgba(3, 7, 19, 0.68) 0%, rgba(3, 7, 19, 0.48) 38%, rgba(3, 7, 19, 0.72) 78%, #030713 100%)
          `,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Interactive Particle & Fiber Canvas ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}>
        <CloudHeroCanvas reduceMotion={reduceMotion} />
      </div>

      {/* ── Centered Content Container ── */}
      <div
        style={{
          width: "min(100% - 3rem, 1100px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Headline */}
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
            fontWeight: "var(--font-hero-weight, 750)",
            color: "#ffffff",
            letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
            lineHeight: "var(--font-hero-line-height, 1.08)",
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            margin: "0 auto 1.5rem",
            maxWidth: "68rem",
            textAlign: "center",
            textShadow: "0 4px 28px rgba(0, 0, 0, 0.95)",
          }}
        >
          <span style={{ display: "block" }}>Scale Confidently in the Cloud</span>
          <span
            style={{
              background: "linear-gradient(135deg, #e0f2fe 0%, #7dd3fc 50%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "block",
              marginTop: "0.25rem",
              filter: "drop-shadow(0 4px 20px rgba(0, 0, 0, 0.75))",
            }}
          >
            Fast, Reliable, and Built to Grow
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: "clamp(1.05rem, 1.6vw, 1.22rem)",
            lineHeight: 1.75,
            color: "rgba(238, 242, 246, 0.92)",
            maxWidth: "48rem",
            margin: "0 0 2.75rem 0",
            fontWeight: 400,
            textShadow: "0 2px 16px rgba(0, 0, 0, 0.9)",
          }}
        >
          Move, build, and manage your apps across AWS, Microsoft Azure, Google Cloud, or private
          data centers. Get 99.99% uptime, lower monthly cloud bills, and fast regional
          performance.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.25rem",
          }}
        >
          <button
            type="button"
            onClick={() => navigate("/contact")}
            className="oasys-cta oasys-cta--primary"
          >
            Plan Your Cloud Move
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <a
            href="#architecture-console"
            className="oasys-cta oasys-cta--secondary-inverse"
          >
            See Cloud Setups ↓
          </a>
        </motion.div>
      </div>
    </section>
  );
}
