import { motion } from "motion/react";

export function PowerfulSectionBackground({ reduceMotion }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* ── Base High-Impact Gradient Canvas ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(168deg, #edf4ff 0%, #d8e8fe 22%, #e2effe 50%, #d3e5fe 78%, #edf5ff 100%)",
        }}
      />

      {/* ── Glowing Aurora Orb 1: Deep Cobalt Halo behind Left Card ── */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 35, -25, 0],
                y: [0, -30, 25, 0],
                scale: [1, 1.15, 0.95, 1],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "620px",
          height: "620px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(22, 87, 255, 0.32) 0%, rgba(22, 87, 255, 0.12) 45%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* ── Glowing Aurora Orb 2: Luminous Cyan Halo behind Right Card ── */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -40, 30, 0],
                y: [0, 35, -25, 0],
                scale: [1, 0.92, 1.14, 1],
              }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "18%",
          right: "4%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.1) 45%, transparent 70%)",
          filter: "blur(95px)",
        }}
      />

      {/* ── Glowing Floor Wash ── */}
      <div
        style={{
          position: "absolute",
          bottom: "-5%",
          left: "25%",
          width: "50%",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(79, 209, 255, 0.22) 0%, transparent 70%)",
          filter: "blur(75px)",
        }}
      />

      {/* ── Precision Blueprint Micro-Dot Matrix with Vignette Mask ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(22, 87, 255, 0.16) 1.2px, transparent 1.2px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
          opacity: 0.85,
        }}
      />

      {/* ── Sweeping Architectural Vector Wave Ribbons ── */}
      <svg
        viewBox="0 0 1400 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "5%",
          left: 0,
          width: "100%",
          height: "auto",
          opacity: 0.75,
        }}
      >
        <defs>
          <linearGradient id="whyGradRibbon1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="whyGradRibbon2" x1="0%" y1="20%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4fd1ff" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#1657ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4fd1ff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <path
          d="M -60 220 C 280 120, 520 480, 840 320 C 1120 180, 1280 380, 1460 260"
          stroke="url(#whyGradRibbon1)"
          strokeWidth="1.8"
        />
        <path
          d="M -80 280 C 260 180, 500 540, 820 380 C 1100 240, 1260 440, 1440 320"
          stroke="url(#whyGradRibbon2)"
          strokeWidth="1.3"
        />
        <path
          d="M -40 160 C 300 60, 540 420, 860 260 C 1140 120, 1300 320, 1480 200"
          stroke="url(#whyGradRibbon1)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   WHY CYBERSECURITY IS CRITICAL & WHY CHOOSE OASYS
   • Left: Dark Panel with 4K Threat Analyst in SOC & bottom particle wave
   • Right: Light Panel with 4K Oasys Flagship Headquarters building
   • Powerful dynamic gradient background with backlit halos
   ══════════════════════════════════════════════════════════════════ */
