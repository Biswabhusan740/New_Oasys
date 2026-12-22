import { useState, useRef, useEffect, useCallback, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Layers,
  Sparkles,
  Sliders,
  Cpu,
  Flame,
  Network,
  ShieldCheck,
  Play,
  Pause,
  RotateCcw,
  Eye,
  CheckCircle2,
  X,
} from "lucide-react";
import InteractiveHardwareModel from "./InteractiveHardwareModel";

/* ══════════════════════════════════════════════════════════
   CYCLING WORDS (Brand Electric Blue)
   ══════════════════════════════════════════════════════════ */
const WORDS = ["Scale.", "Faster.", "Smarter.", "Innovate.", "Launch."];

function CyclingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span style={{ display: "inline-block", minWidth: "4.2ch" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundImage: "linear-gradient(135deg, #1657ff 0%, #38bdf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: "inline-block",
            textShadow: "0 0 40px rgba(22, 87, 255, 0.65)",
          }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ══════════════════════════════════════════════════════════
   HOTSPOT TELEMETRY SPECIFICATIONS
   ══════════════════════════════════════════════════════════ */
const HOTSPOTS_DATA = [
  {
    id: 0,
    title: "Edge AI Silicon Architecture",
    category: "Neural Compute Subsystem",
    icon: <Cpu size={18} color="#38bdf8" />,
    color: "#38bdf8",
    specs: [
      { label: "NPU Performance", val: "32 TOPS INT8" },
      { label: "Process Node", val: "5nm FinFET Extreme EUV" },
      { label: "Thermal Density", val: "1.2 W/cm² optimized" },
      { label: "Memory Bus", val: "LPDDR5 6400 MT/s 128-bit" },
    ],
    desc: "Custom silicon BGA packaging with high-conductivity interposer, integrated heat spreader, and decoupling capacitor array for microsecond AI inference.",
  },
  {
    id: 1,
    title: "Passive Vapor Chamber Cooling",
    category: "Thermal & Mechanical Mechanics",
    icon: <Flame size={18} color="#fb923c" />,
    color: "#fb923c",
    specs: [
      { label: "Cooling Method", val: "Fanless Sintered Copper" },
      { label: "Operating Temp", val: "-40°C to +85°C Industrial" },
      { label: "Convection Fins", val: "14x Extruded Anodized" },
      { label: "Dissipation Headroom", val: "65W TDP Continuous" },
    ],
    desc: "Precision aluminum cooling fins and copper heatpipes provide silent, maintenance-free 24/7 operation.",
  },
  {
    id: 2,
    title: "Industrial Subsystems & I/O",
    category: "Connectivity & Telemetry",
    icon: <Network size={18} color="#34d399" />,
    color: "#34d399",
    specs: [
      { label: "Ethernet Ports", val: "Dual Isolated GbE RJ45" },
      { label: "Fieldbus Bus", val: "CAN-FD + RS-485 Isolated" },
      { label: "High-Speed Bus", val: "USB-C 3.2 Gen 2 (10 Gbps)" },
      { label: "Wireless Modem", val: "5G Sub-6 + Wi-Fi 6E SMA" },
    ],
    desc: "Galvanically isolated industrial transceiver circuits with ESD protection rated for 15kV air discharge and harsh factory automation environments.",
  },
  {
    id: 3,
    title: "6061-T6 CNC Aluminum Chassis",
    category: "Precision Manufacturing",
    icon: <ShieldCheck size={18} color="#a78bfa" />,
    color: "#a78bfa",
    specs: [
      { label: "CNC Tolerance", val: "±0.015mm Diamond Milled" },
      { label: "Ingress Rating", val: "IP67 Dust & Water Sealed" },
      { label: "Material Grade", val: "Aerospace 6061-T6 Anodized" },
      { label: "Mounting Standards", val: "DIN-Rail & 1U Rack Bracket" },
    ],
    desc: "Billet-machined unibody chassis with diamond-cut chamfered edges, integrated O-ring perimeter seal gaskets, and stainless Torx security fasteners.",
  },
];

/* ══════════════════════════════════════════════════════════
   MASTER INTERACTIVE PRODUCT HERO 3D
   ══════════════════════════════════════════════════════════ */
export default function InteractiveProductHero3D() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  // Motion Modes: "assemble", "explode", "xray", "hotspots"
  const [activeMode, setActiveMode] = useState("explode");

  // Exploded View Slider (0 to 1)
  const [explodeValue, setExplodeValue] = useState(0.45);

  // Assembly Genesis Timeline (0 to 1)
  const [assembleValue, setAssembleValue] = useState(1.0);
  const [isAssembling, setIsAssembling] = useState(false);

  // X-Ray Wireframe Mode
  const [wireframeMode, setWireframeMode] = useState(false);

  // Active Hotspot
  const [activeHotspot, setActiveHotspot] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Assembly animation loop
  useEffect(() => {
    if (!isAssembling) return;
    let raf;
    let last = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      setAssembleValue((prev) => {
        if (prev >= 1.0) {
          setIsAssembling(false);
          return 1.0;
        }
        return Math.min(1.0, prev + dt * 0.22);
      });
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isAssembling]);

  const startAssemble = () => {
    setActiveMode("assemble");
    setExplodeValue(0);
    setWireframeMode(false);
    setActiveHotspot(null);
    setAssembleValue(0.05);
    setIsAssembling(true);
  };

  const handleModeChange = (mode) => {
    setActiveMode(mode);
    if (mode === "explode") {
      setWireframeMode(false);
      setAssembleValue(1.0);
      setIsAssembling(false);
      if (explodeValue < 0.15) setExplodeValue(0.45);
    } else if (mode === "assemble") {
      startAssemble();
    } else if (mode === "xray") {
      setWireframeMode((prev) => !prev);
    } else if (mode === "hotspots") {
      setWireframeMode(false);
      setAssembleValue(1.0);
      setIsAssembling(false);
      setExplodeValue(0.25);
      if (activeHotspot === null) setActiveHotspot(0);
    }
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        height: "100vh",
        background:
          "radial-gradient(ellipse 120% 90% at 32% 40%, #06132b 0%, #030a1b 48%, #01040a 100%)",
        boxShadow: "inset 0 0 180px rgba(10, 35, 80, 0.45)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        userSelect: "none",
      }}
    >
      {/* ── Ambient Specular Glossy Sheen ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "15%",
          right: "15%",
          height: "45%",
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.09) 0%, rgba(22, 87, 255, 0.03) 50%, transparent 80%)",
          filter: "blur(50px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Engineering Coordinate Grid Lines ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(56, 189, 248, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 189, 248, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── 1. TOP TELEMETRY BAR (Clears floating site header) ── */}
      <div
        style={{
          position: "relative",
          zIndex: 25,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "clamp(5.0rem, 8.5vh, 6.2rem) clamp(1.5rem, 5vw, 4.5rem) 0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#38bdf8",
              boxShadow: "0 0 10px rgba(56, 189, 248, 0.95)",
              display: "block",
            }}
          />
          <span
            style={{
              fontSize: "0.7rem",
              fontWeight: 800,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(226, 232, 240, 0.9)",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            OASYS HARDWARE LABS · SERIES 900
          </span>
        </div>

        <div
          style={{
            fontSize: "0.64rem",
            color: "rgba(148, 163, 184, 0.7)",
            fontFamily: "monospace",
            letterSpacing: "0.14em",
          }}
        >
          CNC TOLERANCE ±0.015mm · CLASS 10,000 ISO 7
        </div>
      </div>

      {/* ── 2. TWO-COLUMN SPLIT HERO ── */}
      <div
        className="pe-hero-grid"
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          alignItems: "center",
          width: "100%",
          padding: "0 clamp(1.5rem, 5vw, 4.5rem)",
          minHeight: 0,
        }}
      >
        {/* ── Left Side: 3D Interactive Model Stage & HUD Dock ── */}
        <div
          className="pe-hero-visual-col"
          style={{
            flex: "0 0 54%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* 3D Canvas Container */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "72vh",
              maxHeight: "680px",
            }}
          >
            <Canvas
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              dpr={
                typeof window !== "undefined"
                  ? Math.min(window.devicePixelRatio, 2)
                  : 1
              }
            >
              <PerspectiveCamera makeDefault position={[0, 2.6, 6.2]} fov={38} />
              <Suspense fallback={null}>
                <InteractiveHardwareModel
                  explodeProgress={activeMode === "explode" ? explodeValue : 0.05}
                  assembleProgress={assembleValue}
                  wireframeMode={wireframeMode}
                  activeHotspot={activeHotspot}
                  onSelectHotspot={(id) => setActiveHotspot((p) => (p === id ? null : id))}
                />
              </Suspense>
            </Canvas>

            {/* Subtle drag rotation hint */}
            <div
              style={{
                position: "absolute",
                top: "1.2rem",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: "0.62rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(56, 189, 248, 0.45)",
                fontFamily: "'Space Grotesk', sans-serif",
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#38bdf8",
                  display: "inline-block",
                }}
              />
              Drag to orbit 360° · Click pins to inspect
            </div>
          </div>

          {/* ── TACTILE HUD MOTION CONTROLLER DOCK ── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.65rem",
              width: "100%",
              maxWidth: "520px",
              margin: "-0.5rem auto 0",
              zIndex: 20,
            }}
          >
            {/* Mode Selector Tabs */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.35rem",
                borderRadius: "999px",
                background: "rgba(6, 14, 34, 0.75)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(56, 189, 248, 0.22)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              {[
                { id: "explode", label: "Exploded View", icon: <Layers size={13} /> },
                { id: "assemble", label: "Assembly Story", icon: <Play size={12} /> },
                { id: "xray", label: "X-Ray Wireframe", icon: <Eye size={13} /> },
                { id: "hotspots", label: "Inspect Pins", icon: <Cpu size={13} /> },
              ].map((m) => {
                const isSelected = activeMode === m.id || (m.id === "xray" && wireframeMode);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleModeChange(m.id)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.45rem 0.85rem",
                      borderRadius: "999px",
                      background: isSelected
                        ? "linear-gradient(135deg, #1657ff 0%, #0284c7 100%)"
                        : "transparent",
                      border: isSelected
                        ? "1px solid rgba(56, 189, 248, 0.6)"
                        : "1px solid transparent",
                      color: isSelected ? "#ffffff" : "rgba(180, 205, 235, 0.65)",
                      fontSize: "0.72rem",
                      fontWeight: isSelected ? 700 : 500,
                      cursor: "pointer",
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.22s ease",
                      boxShadow: isSelected
                        ? "0 4px 16px rgba(22, 87, 255, 0.45)"
                        : "none",
                    }}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Context Controls */}
            {activeMode === "explode" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  padding: "0.55rem 1.1rem",
                  borderRadius: "999px",
                  background: "rgba(6, 14, 34, 0.6)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(56, 189, 248, 0.15)",
                }}
              >
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "#38bdf8",
                    fontFamily: "'Space Grotesk', sans-serif",
                    whiteSpace: "nowrap",
                  }}
                >
                  Tear-Down Layer Spread:
                </span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={explodeValue}
                  onChange={(e) => setExplodeValue(parseFloat(e.target.value))}
                  style={{
                    flex: 1,
                    accentColor: "#38bdf8",
                    cursor: "pointer",
                    height: 4,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.68rem",
                    color: "rgba(180, 205, 235, 0.8)",
                    fontFamily: "monospace",
                    minWidth: "3.2ch",
                  }}
                >
                  {Math.round(explodeValue * 100)}%
                </span>
              </div>
            )}

            {activeMode === "assemble" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  padding: "0.55rem 1.1rem",
                  borderRadius: "999px",
                  background: "rgba(6, 14, 34, 0.6)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(56, 189, 248, 0.15)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsAssembling((p) => !p)}
                  style={{
                    background: "rgba(56, 189, 248, 0.2)",
                    border: "1px solid rgba(56, 189, 248, 0.4)",
                    borderRadius: "50%",
                    width: 26,
                    height: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#38bdf8",
                    cursor: "pointer",
                  }}
                >
                  {isAssembling ? <Pause size={12} /> : <Play size={12} style={{ marginLeft: 1 }} />}
                </button>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "#38bdf8",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Genesis Assembly:
                </span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={assembleValue}
                  onChange={(e) => {
                    setIsAssembling(false);
                    setAssembleValue(parseFloat(e.target.value));
                  }}
                  style={{
                    flex: 1,
                    accentColor: "#38bdf8",
                    cursor: "pointer",
                    height: 4,
                  }}
                />
                <button
                  type="button"
                  onClick={startAssemble}
                  aria-label="Restart assembly"
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "rgba(180, 205, 235, 0.7)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Right Side: Editorial Typography & Actions ── */}
        <div
          className="pe-hero-text-col"
          style={{
            flex: "1 1 46%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: "clamp(1.5rem, 3.5vw, 3.5rem)",
            position: "relative",
            zIndex: 15,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Main Heading: Half White and Half Brand Blue */}
            <h1
              style={{
                fontSize: "clamp(2.6rem, 5.0vw, 5.0rem)",
                fontWeight: 900,
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
                margin: "0 0 1.6rem 0",
              }}
            >
              <span style={{ color: "#ffffff", display: "block" }}>
                Engineering
              </span>
              <span style={{ color: "#ffffff", display: "block" }}>
                Products That
              </span>
              <CyclingWord />
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "clamp(0.92rem, 1.25vw, 1.06rem)",
                color: "rgba(180, 205, 235, 0.72)",
                lineHeight: 1.75,
                maxWidth: "31rem",
                margin: "0 0 2.2rem 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
              }}
            >
              From silicon architecture and embedded IoT firmware to high-precision CAD
              prototyping, rigorous environmental validation, and enterprise-scale manufacturing.
            </p>

            {/* Dual Action CTAs */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1rem",
                alignItems: "center",
                marginBottom: "2.8rem",
              }}
            >
              <motion.button
                type="button"
                onClick={() => navigate("/contact")}
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 14px 40px rgba(22, 87, 255, 0.65)",
                }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  padding: "0.9rem 2.2rem",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #1657ff 0%, #0284c7 100%)",
                  border: "1px solid rgba(56, 189, 248, 0.5)",
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: "0 8px 28px rgba(22, 87, 255, 0.42)",
                }}
              >
                Start a Project
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => handleModeChange("explode")}
                whileHover={{
                  background: "rgba(255, 255, 255, 0.12)",
                  borderColor: "rgba(56, 189, 248, 0.45)",
                }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "0.9rem 2.0rem",
                  borderRadius: 999,
                  background: "rgba(10, 24, 48, 0.65)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                  color: "rgba(241, 245, 249, 0.9)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: "all 0.22s ease",
                }}
              >
                Inspect Hardware
              </motion.button>
            </div>

            {/* Metrics Counters */}
            <div
              style={{
                display: "flex",
                gap: "clamp(1.5rem, 3.5vw, 3rem)",
                paddingTop: "1.8rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              {[
                ["±0.015mm", "CNC machining tolerance"],
                ["100k+", "Units manufactured"],
                ["99.98%", "High-uptime reliability"],
              ].map(([val, label]) => (
                <div key={val}>
                  <div
                    style={{
                      fontSize: "clamp(1.3rem, 2.4vw, 2.0rem)",
                      fontWeight: 900,
                      color: "#ffffff",
                      fontFamily: "'Space Grotesk', sans-serif",
                      lineHeight: 1,
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "rgba(148, 163, 184, 0.78)",
                      fontWeight: 500,
                      marginTop: "0.35rem",
                      whiteSpace: "nowrap",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── 3. INTERACTIVE HOTSPOT DETAIL OVERLAY CARD ── */}
      <AnimatePresence>
        {activeHotspot !== null && (
          <motion.div
            key={activeHotspot}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              bottom: "2.5rem",
              right: "clamp(1.5rem, 4vw, 4rem)",
              width: "clamp(280px, 32vw, 380px)",
              background: "rgba(6, 14, 34, 0.92)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: `1px solid ${HOTSPOTS_DATA[activeHotspot].color}60`,
              borderRadius: "1.4rem",
              padding: "1.6rem",
              zIndex: 35,
              boxShadow: `0 24px 64px rgba(0,0,0,0.7), 0 0 50px ${HOTSPOTS_DATA[activeHotspot].color}25`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "1.0rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "0.6rem",
                    background: `${HOTSPOTS_DATA[activeHotspot].color}20`,
                    border: `1px solid ${HOTSPOTS_DATA[activeHotspot].color}50`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {HOTSPOTS_DATA[activeHotspot].icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: HOTSPOTS_DATA[activeHotspot].color,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {HOTSPOTS_DATA[activeHotspot].category}
                  </div>
                  <h4
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      fontFamily: "'Space Grotesk', sans-serif",
                      margin: 0,
                    }}
                  >
                    {HOTSPOTS_DATA[activeHotspot].title}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={14} />
              </button>
            </div>

            <p
              style={{
                fontSize: "0.78rem",
                color: "rgba(180, 205, 235, 0.78)",
                lineHeight: 1.5,
                margin: "0 0 1.2rem 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {HOTSPOTS_DATA[activeHotspot].desc}
            </p>

            {/* Spec Matrix Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.5rem",
              }}
            >
              {HOTSPOTS_DATA[activeHotspot].specs.map((s, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "0.55rem 0.75rem",
                    borderRadius: "0.65rem",
                    background: "rgba(255,255,255,0.035)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.62rem",
                      color: "rgba(148, 163, 184, 0.7)",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: "#ffffff",
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginTop: 2,
                    }}
                  >
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Stacking */}
      <style>{`
        @media (max-width: 960px) {
          .pe-hero-grid {
            flex-direction: column !important;
            padding-top: 1.5rem !important;
          }
          .pe-hero-visual-col {
            flex: none !important;
            height: 52vh !important;
            width: 100% !important;
          }
          .pe-hero-text-col {
            flex: none !important;
            width: 100% !important;
            padding-left: 0 !important;
            padding-top: 1.5rem !important;
            padding-bottom: 3.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}

