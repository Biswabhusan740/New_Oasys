import { motion } from "motion/react";
import { useEffect, useState } from "react";

/* ══════════════════════════════════════════════════════════
   LEFT HOLOGRAPHIC CAD BLUEPRINT CARD (Robotic Arm Schematic)
   Matches the floating blue schematic on the left of Image 5
   ══════════════════════════════════════════════════════════ */
export function LeftHolographicBlueprint({ mousePos }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        left: "clamp(2rem, 7vw, 9rem)",
        top: "clamp(12%, 18vh, 24%)",
        zIndex: 4,
        pointerEvents: "none",
        transform: `translate(${mousePos.x * 0.15}px, ${mousePos.y * 0.12}px)`,
        transition: "transform 0.25s ease-out",
      }}
    >
      <div
        style={{
          width: "clamp(180px, 15vw, 225px)",
          background: "rgba(6, 18, 48, 0.55)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(56, 189, 248, 0.38)",
          borderRadius: "0.95rem",
          padding: "0.95rem 1.05rem",
          boxShadow:
            "0 16px 45px rgba(0, 0, 0, 0.6), 0 0 25px rgba(56, 189, 248, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.15)",
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.6rem",
            paddingBottom: "0.45rem",
            borderBottom: "1px solid rgba(56, 189, 248, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#38bdf8",
                boxShadow: "0 0 8px #38bdf8",
              }}
            />
            <span
              style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "0.65rem",
                fontWeight: 800,
                color: "#93c5fd",
                letterSpacing: "0.08em",
              }}
            >
              CAD // R-6 SCHEMATIC
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', monospace",
              fontSize: "0.58rem",
              fontWeight: 700,
              color: "#38bdf8",
              padding: "0.08rem 0.3rem",
              borderRadius: "0.25rem",
              background: "rgba(56, 189, 248, 0.15)",
            }}
          >
            ISO 9283
          </span>
        </div>

        {/* Vector Wireframe Robotic Arm SVG Schematic */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 90,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBlock: "0.3rem",
          }}
        >
          <svg viewBox="0 0 160 80" style={{ width: "100%", height: "100%", overflow: "visible" }}>
            {/* Grid ticks */}
            <line x1="10" y1="70" x2="150" y2="70" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="0.8" />
            <line x1="25" y1="10" x2="25" y2="70" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="0.8" strokeDasharray="2 2" />
            
            {/* Base Pedestal */}
            <rect x="18" y="62" width="22" height="8" rx="2" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
            
            {/* Turntable */}
            <rect x="22" y="52" width="14" height="10" rx="1.5" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1.2" />
            
            {/* Shoulder Joint Circle */}
            <circle cx="29" cy="48" r="6" fill="none" stroke="#fb923c" strokeWidth="1.4" />
            <circle cx="29" cy="48" r="2.5" fill="#f97316" />
            
            {/* Upper Arm Link */}
            <path d="M 33 44 L 75 22" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            <path d="M 27 47 L 69 25" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" strokeDasharray="3 2" />
            
            {/* Elbow Joint Circle */}
            <circle cx="75" cy="22" r="5" fill="none" stroke="#fb923c" strokeWidth="1.4" />
            <circle cx="75" cy="22" r="2" fill="#f97316" />
            
            {/* Forearm Link */}
            <path d="M 79 24 L 125 38" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
            
            {/* Wrist Assembly */}
            <circle cx="126" cy="38" r="4" fill="none" stroke="#fb923c" strokeWidth="1.2" />
            
            {/* End Effector Gripper Jaws */}
            <path d="M 129 36 L 142 32 M 129 40 L 142 44" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" />
            
            {/* Dimension Callout Arch */}
            <path d="M 36 34 A 40 40 0 0 1 65 18" fill="none" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="2 2" />
            <text x="75" y="14" fill="#38bdf8" fontSize="6.5" fontFamily="'Space Grotesk', monospace" fontWeight="700">R 1450 mm</text>
            <text x="110" y="55" fill="#93c5fd" fontSize="6" fontFamily="'Space Grotesk', monospace">6-DOF ±0.02</text>
          </svg>
        </div>

        {/* Telemetry Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "0.4rem",
            fontSize: "0.62rem",
            fontFamily: "'Space Grotesk', monospace",
            color: "rgba(203, 225, 255, 0.75)",
          }}
        >
          <span>AXIS: J1–J6 READY</span>
          <span style={{ color: "#38bdf8", fontWeight: 700 }}>PAYLOAD: 16 KG</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════
   RIGHT HOLOGRAPHIC CAD BLUEPRINT CARD (Controller & Charts)
   Matches the floating blue schematic on the right of Image 5
   ══════════════════════════════════════════════════════════ */
export function RightHolographicBlueprint({ mousePos }) {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => (p + 1) % 100), 120);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "absolute",
        right: "clamp(2rem, 7vw, 9rem)",
        top: "clamp(12%, 18vh, 24%)",
        zIndex: 4,
        pointerEvents: "none",
        transform: `translate(${mousePos.x * -0.15}px, ${mousePos.y * 0.12}px)`,
        transition: "transform 0.25s ease-out",
      }}
    >
      <div
        style={{
          width: "clamp(185px, 15vw, 230px)",
          background: "rgba(6, 18, 48, 0.55)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(56, 189, 248, 0.38)",
          borderRadius: "0.95rem",
          padding: "0.95rem 1.05rem",
          boxShadow:
            "0 16px 45px rgba(0, 0, 0, 0.6), 0 0 25px rgba(56, 189, 248, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.15)",
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "0.6rem",
            paddingBottom: "0.45rem",
            borderBottom: "1px solid rgba(56, 189, 248, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#fb923c",
                boxShadow: "0 0 8px #fb923c",
              }}
            />
            <span
              style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "0.65rem",
                fontWeight: 800,
                color: "#93c5fd",
                letterSpacing: "0.08em",
              }}
            >
              MODULE TELEMETRY
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', monospace",
              fontSize: "0.58rem",
              fontWeight: 700,
              color: "#34d399",
              padding: "0.08rem 0.3rem",
              borderRadius: "0.25rem",
              background: "rgba(52, 211, 153, 0.15)",
            }}
          >
            LIVE 60FPS
          </span>
        </div>

        {/* Dynamic Metric Bars & Waveform */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginBlock: "0.35rem" }}>
          {/* Bar 1: Drive Torque */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6rem", color: "#bfdbfe", fontFamily: "'Space Grotesk', monospace", marginBottom: "0.2rem" }}>
              <span>DRIVE TORQUE</span>
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>420 Nm (88%)</span>
            </div>
            <div style={{ width: "100%", height: 4, borderRadius: 2, background: "rgba(56, 189, 248, 0.15)", overflow: "hidden" }}>
              <div style={{ width: "88%", height: "100%", background: "linear-gradient(90deg, #0284c7, #38bdf8)", borderRadius: 2 }} />
            </div>
          </div>

          {/* Bar 2: Harmonic Velocity */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6rem", color: "#bfdbfe", fontFamily: "'Space Grotesk', monospace", marginBottom: "0.2rem" }}>
              <span>VELOCITY</span>
              <span style={{ color: "#fb923c", fontWeight: 700 }}>2.4 m/s (94%)</span>
            </div>
            <div style={{ width: "100%", height: 4, borderRadius: 2, background: "rgba(251, 146, 60, 0.15)", overflow: "hidden" }}>
              <div style={{ width: "94%", height: "100%", background: "linear-gradient(90deg, #ea580c, #fb923c)", borderRadius: 2 }} />
            </div>
          </div>

          {/* Bar 3: Thermal Dissipation */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6rem", color: "#bfdbfe", fontFamily: "'Space Grotesk', monospace", marginBottom: "0.2rem" }}>
              <span>THERMAL TDP</span>
              <span style={{ color: "#34d399", fontWeight: 700 }}>38°C (Nominal)</span>
            </div>
            <div style={{ width: "100%", height: 4, borderRadius: 2, background: "rgba(52, 211, 153, 0.15)", overflow: "hidden" }}>
              <div style={{ width: "52%", height: "100%", background: "linear-gradient(90deg, #059669, #34d399)", borderRadius: 2 }} />
            </div>
          </div>
        </div>

        {/* Isometric Micro-Module SVG */}
        <div style={{ height: 35, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "0.3rem" }}>
          <svg viewBox="0 0 100 30" style={{ width: "100%", height: "100%" }}>
            <polygon points="50,2 85,12 50,22 15,12" fill="none" stroke="#38bdf8" strokeWidth="1" />
            <polygon points="50,22 85,12 85,20 50,29" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" strokeWidth="0.8" />
            <polygon points="50,22 15,12 15,20 50,29" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="0.8" />
            <circle cx="50" cy="12" r="3" fill="#f97316" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

