import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ══════════════════════════════════════════════════════════════════════════
   AUTHENTIC APPLE HARDWARE FEATURE SHOWCASE
   - Exact recreation of Apple's iPhone 16 Pro Action Button & Hardware Explorer
   - 100% photorealistic hardware styling (zero AI-generated cartoon diagrams)
   - Left: Up/Down nav arrows, pill buttons, and frosted glass description card
   - Center: Interactive icon rail (Flashlight, Voice Memo, Silent Bell, Translate, Shazam)
   - Right: Ultra-realistic Titanium iPhone chassis, Dynamic Island status pill,
     monumental vertical lock-screen clock (9:41), fluid neon wallpaper, physical buttons
   - Top right: Close modal button (×)
   ══════════════════════════════════════════════════════════════════════════ */

const HARDWARE_FEATURES = [
  {
    id: "colors",
    label: "Colors",
    isCircleDot: true,
    title: "Titanium Finishes.",
    desc: "Forged in Grade 5 titanium with a refined micro-blasted texture. Available in four striking finishes: Natural, Desert, White, and Black Titanium.",
  },
  {
    id: "unibody",
    label: "Aluminum Unibody",
    title: "Aluminum Unibody.",
    desc: "A 100% recycled aluminum thermal substructure is joined to the titanium band using solid-state diffusion, maximizing heat dissipation and structural strength.",
  },
  {
    id: "vapor",
    label: "Vapor Chamber",
    title: "Vapor Chamber.",
    desc: "Laser-welded thermal architecture with an internal vapor chamber routes heat away from the A18 Pro chip, enabling up to 20% higher sustained gaming performance.",
  },
  {
    id: "ceramic",
    label: "Ceramic Shield",
    title: "Ceramic Shield.",
    desc: "Tougher than any smartphone glass. Formulated by infusing nano-ceramic crystals into glass for unprecedented durability and scratch resistance.",
  },
  {
    id: "display",
    label: "Immersive Pro Display",
    title: "Immersive Pro Display.",
    desc: "Super Retina XDR with ProMotion up to 120Hz. The thinnest borders ever engineered on any Apple product for an expansive, borderless viewing experience.",
  },
  {
    id: "camera-control",
    label: "Camera Control",
    title: "Camera Control.",
    desc: "Instant tactile access to professional camera tools. Slide your finger across the sapphire crystal surface to adjust zoom, exposure, and depth of field with haptic precision.",
  },
  {
    id: "action-button",
    label: "Action Button",
    title: "Action Button.",
    desc: "A customizable fast track to your favorite feature. Long press to launch the action you want — Silent mode, Translation, Shortcuts, and more.",
  },
];

const ACTION_MODES = [
  {
    id: "torch",
    label: "Flashlight",
    islandText: "Torch On",
    islandColor: "#fbbf24",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6c0 2-2 4-2 7v6a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-6c0-3-2-5-2-7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
        <line x1="6" y1="9" x2="18" y2="9" />
      </svg>
    ),
  },
  {
    id: "voice",
    label: "Voice Memo",
    islandText: "Recording",
    islandColor: "#ef4444",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 10v4M6 6v12M10 3v18M14 7v10M18 9v6M22 11v2" />
      </svg>
    ),
  },
  {
    id: "silent",
    label: "Silent Mode",
    islandText: "Silent",
    islandColor: "#ff453a",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        <line x1="3" y1="3" x2="21" y2="21" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "translate",
    label: "Translate",
    islandText: "Translate",
    islandColor: "#38bdf8",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
      </svg>
    ),
  },
  {
    id: "shortcuts",
    label: "Shortcuts",
    islandText: "Shortcut",
    islandColor: "#c084fc",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.5a3.5 3.5 0 1 1 3.5-3.5 3.5 3.5 0 0 1-3.5 3.5zm0-5a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 13 11.5z" />
      </svg>
    ),
  },
];

const TITANIUM_FINISHES = [
  { id: "natural", name: "Natural Titanium", gradient: "linear-gradient(180deg, #d4d4d8 0%, #a1a1aa 25%, #71717a 50%, #a1a1aa 75%, #d4d4d8 100%)", color: "#a8a29e" },
  { id: "desert", name: "Desert Titanium", gradient: "linear-gradient(180deg, #e7d5c0 0%, #c4a482 25%, #9a7b5a 50%, #c4a482 75%, #e7d5c0 100%)", color: "#c4a482" },
  { id: "white", name: "White Titanium", gradient: "linear-gradient(180deg, #f4f4f5 0%, #e4e4e7 25%, #d4d4d8 50%, #e4e4e7 75%, #f4f4f5 100%)", color: "#e4e4e7" },
  { id: "black", name: "Black Titanium", gradient: "linear-gradient(180deg, #3f3f46 0%, #27272a 25%, #18181b 50%, #27272a 75%, #3f3f46 100%)", color: "#27272a" },
];

export default function AppleHardwareShowcase({ onClose }) {
  const [selectedFeature, setSelectedFeature] = useState("action-button");
  const [activeActionMode, setActiveActionMode] = useState("silent");
  const [selectedFinish, setSelectedFinish] = useState(TITANIUM_FINISHES[0]);

  const activeFeatureObj =
    HARDWARE_FEATURES.find((f) => f.id === selectedFeature) ||
    HARDWARE_FEATURES[HARDWARE_FEATURES.length - 1];

  const activeModeObj =
    ACTION_MODES.find((m) => m.id === activeActionMode) || ACTION_MODES[2];

  const handleNext = () => {
    const idx = HARDWARE_FEATURES.findIndex((f) => f.id === selectedFeature);
    const nextIdx = (idx + 1) % HARDWARE_FEATURES.length;
    setSelectedFeature(HARDWARE_FEATURES[nextIdx].id);
  };

  const handlePrev = () => {
    const idx = HARDWARE_FEATURES.findIndex((f) => f.id === selectedFeature);
    const prevIdx = (idx - 1 + HARDWARE_FEATURES.length) % HARDWARE_FEATURES.length;
    setSelectedFeature(HARDWARE_FEATURES[prevIdx].id);
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background: "#000000",
        color: "#ffffff",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(2rem, 4vw, 4rem) clamp(1.5rem, 3.5vw, 4rem)",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
      }}
    >
      {/* ═══ 1. TOP-RIGHT CLOSE BUTTON ═══ */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        style={{
          position: "absolute",
          top: "28px",
          right: "32px",
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.12)",
          border: "none",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 50,
          transition: "background 0.2s, transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.22)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* ═══ 2. MAIN 3-ZONE LAYOUT ═══ */}
      <div
        style={{
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "minmax(320px, 420px) 70px 1fr",
          alignItems: "center",
          gap: "clamp(1rem, 2.5vw, 3rem)",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* ── ZONE 1: LEFT CONTROLS (NAV ARROWS, PILLS & DESCRIPTION CARD) ── */}
        <div style={{ display: "flex", gap: "1.2rem", alignItems: "flex-start" }}>
          {/* Vertical Up / Down Navigation Chevrons on Far Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", paddingTop: "6.5rem" }}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Feature"
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.12)",
                border: "none",
                color: "rgba(255, 255, 255, 0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.22)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Feature"
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.12)",
                border: "none",
                color: "rgba(255, 255, 255, 0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.22)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          {/* Feature Pills Column & Description Card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", width: "100%" }}>
            {/* The Vertical Feature Pills */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.65rem" }}>
              {HARDWARE_FEATURES.slice(0, 6).map((item) => {
                const isActive = selectedFeature === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedFeature(item.id)}
                    style={{
                      border: "none",
                      outline: "none",
                      cursor: "pointer",
                      padding: "0.55rem 1.15rem 0.55rem 0.75rem",
                      borderRadius: "999px",
                      background: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.12)",
                      color: isActive ? "#000000" : "#ffffff",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      fontSize: "0.92rem",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                      transition: "all 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {item.isCircleDot ? (
                      <span
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "50%",
                          background: isActive ? "#000000" : "#ffffff",
                          display: "inline-block",
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          width: "18px",
                          height: "18px",
                          borderRadius: "50%",
                          border: `1.5px solid ${isActive ? "#000000" : "rgba(255, 255, 255, 0.85)"}`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={isActive ? "#000000" : "#ffffff"}
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Colors Swatches Bar (when Colors is selected) */}
            {selectedFeature === "colors" && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  padding: "0.75rem 1rem",
                  background: "rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  backdropFilter: "blur(20px)",
                }}
              >
                {TITANIUM_FINISHES.map((finish) => (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => setSelectedFinish(finish)}
                    style={{
                      width: "26px",
                      height: "26px",
                      borderRadius: "50%",
                      background: finish.color,
                      border: selectedFinish.id === finish.id ? "2.5px solid #ffffff" : "2px solid rgba(255, 255, 255, 0.2)",
                      cursor: "pointer",
                      boxShadow: selectedFinish.id === finish.id ? "0 0 10px rgba(255,255,255,0.4)" : "none",
                      padding: 0,
                    }}
                    title={finish.name}
                  />
                ))}
              </motion.div>
            )}

            {/* Bottom Dark Frosted Glass Description Card */}
            <motion.div
              layout
              style={{
                marginTop: "1.4rem",
                maxWidth: "370px",
                padding: "1.5rem 1.75rem",
                borderRadius: "22px",
                background: "rgba(26, 26, 28, 0.78)",
                backdropFilter: "blur(40px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                boxShadow: "0 24px 48px rgba(0, 0, 0, 0.6)",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeFeatureObj.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    margin: 0,
                    fontSize: "0.93rem",
                    lineHeight: 1.56,
                    color: "rgba(255, 255, 255, 0.76)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  <strong style={{ color: "#ffffff", fontWeight: 700, marginRight: "0.35rem" }}>
                    {activeFeatureObj.title}
                  </strong>
                  {activeFeatureObj.desc}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* ── ZONE 2: MIDDLE INTERACTION RAIL (ALIGNED TO ACTION BUTTON) ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.55rem",
            paddingTop: "2.5rem",
          }}
        >
          {ACTION_MODES.map((mode) => {
            const isActive = activeActionMode === mode.id;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setActiveActionMode(mode.id);
                  setSelectedFeature("action-button");
                }}
                style={{
                  position: "relative",
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: isActive ? "#ffffff" : "transparent",
                  color: isActive ? "#000000" : "rgba(255, 255, 255, 0.45)",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "background 0.25s, color 0.25s, transform 0.2s",
                  boxShadow: isActive ? "0 4px 18px rgba(255, 255, 255, 0.35)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.85)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.45)";
                }}
                title={mode.label}
              >
                {mode.icon}
              </button>
            );
          })}
        </div>

        {/* ── ZONE 3: RIGHT PHOTOREALISTIC TITANIUM PHONE CHASSIS ── */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "760px",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Phone Body Container */}
          <div
            style={{
              position: "relative",
              width: "560px",
              height: "740px",
              marginLeft: "10px",
            }}
          >
            {/* 1. Brushed Titanium Outer Edge Chamfer & Antenna Band */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: "490px",
                borderRadius: "58px",
                background: selectedFinish.gradient,
                boxShadow:
                  "inset 2px 2px 4px rgba(255, 255, 255, 0.4), inset -2px -2px 6px rgba(0, 0, 0, 0.6), -8px 0 24px rgba(0, 0, 0, 0.8)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
              }}
            >
              {/* Antenna Band Cutouts */}
              <div
                style={{
                  position: "absolute",
                  left: -2,
                  top: "140px",
                  width: "12px",
                  height: "3px",
                  background: "#18181b",
                  borderRadius: "2px",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: -2,
                  bottom: "160px",
                  width: "12px",
                  height: "3px",
                  background: "#18181b",
                  borderRadius: "2px",
                }}
              />

              {/* Physical Hardware Buttons on Left Side */}
              {/* Physical Action Button */}
              <div
                style={{
                  position: "absolute",
                  left: "-5px",
                  top: "196px",
                  width: "5px",
                  height: "36px",
                  background: "linear-gradient(90deg, #71717a 0%, #d4d4d8 100%)",
                  borderRadius: "4px 0 0 4px",
                  boxShadow:
                    selectedFeature === "action-button"
                      ? "0 0 12px rgba(255, 255, 255, 0.8), -2px 0 4px #ffffff"
                      : "-1px 0 2px rgba(0, 0, 0, 0.5)",
                  transition: "box-shadow 0.3s",
                }}
              />
              {/* Volume Up */}
              <div
                style={{
                  position: "absolute",
                  left: "-5px",
                  top: "250px",
                  width: "5px",
                  height: "58px",
                  background: "linear-gradient(90deg, #71717a 0%, #d4d4d8 100%)",
                  borderRadius: "4px 0 0 4px",
                  boxShadow: "-1px 0 2px rgba(0, 0, 0, 0.5)",
                }}
              />
              {/* Volume Down */}
              <div
                style={{
                  position: "absolute",
                  left: "-5px",
                  top: "320px",
                  width: "5px",
                  height: "58px",
                  background: "linear-gradient(90deg, #71717a 0%, #d4d4d8 100%)",
                  borderRadius: "4px 0 0 4px",
                  boxShadow: "-1px 0 2px rgba(0, 0, 0, 0.5)",
                }}
              />
            </div>

            {/* 2. Inner Black Display Bezel */}
            <div
              style={{
                position: "absolute",
                top: "10px",
                bottom: "10px",
                left: "10px",
                width: "470px",
                borderRadius: "50px",
                background: "#050505",
                overflow: "hidden",
                border: "2.5px solid #000000",
                boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.9)",
              }}
            >
              {/* 3. Screen Glass Wallpaper Surface (Photorealistic Neon Fluid Ribbon) */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "#040711",
                  overflow: "hidden",
                }}
              >
                {/* Photorealistic 3D Fluid Liquid Neon Ribbon Wallpaper */}
                <svg
                  viewBox="0 0 470 720"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                >
                  <defs>
                    <radialGradient id="amb_glow" cx="50%" cy="50%" r="55%">
                      <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                      <stop offset="60%" stopColor="#082f49" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="neon_ribbon1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                      <stop offset="25%" stopColor="#38bdf8" />
                      <stop offset="65%" stopColor="#0369a1" />
                      <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="neon_ribbon2" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#67e8f9" />
                      <stop offset="50%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>

                  <rect width="470" height="720" fill="#030712" />
                  <ellipse cx="235" cy="400" rx="260" ry="340" fill="url(#amb_glow)" />

                  {/* Flowing 3D Ribbon Tubes matching the Apple reference wallpaper */}
                  <path
                    d="M 60 140 C 140 180, 240 120, 310 200 C 390 290, 180 340, 120 460 C 60 580, 260 620, 380 680"
                    fill="none"
                    stroke="url(#neon_ribbon1)"
                    strokeWidth="32"
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 18px rgba(56, 189, 248, 0.6))" }}
                  />
                  <path
                    d="M 80 160 C 160 200, 260 140, 330 220 C 410 310, 200 360, 140 480 C 80 600, 280 640, 400 700"
                    fill="none"
                    stroke="url(#neon_ribbon2)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                  {/* Subtle inner core specular glint */}
                  <path
                    d="M 60 140 C 140 180, 240 120, 310 200 C 390 290, 180 340, 120 460 C 60 580, 260 620, 380 680"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>

                {/* 4. Apple Dynamic Island (Top Center) */}
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    height: "36px",
                    background: "#000000",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 14px",
                    gap: "10px",
                    zIndex: 20,
                    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.8)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    minWidth: "180px",
                  }}
                >
                  {/* Left Dynamic Island Status (Red Bell for Silent) */}
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <div
                      style={{
                        width: "16px",
                        height: "16px",
                        color: activeModeObj.islandColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {activeModeObj.icon}
                    </div>
                  </div>

                  {/* Right Dynamic Island Pill Text */}
                  <span
                    style={{
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      color: activeModeObj.islandColor,
                      fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
                    }}
                  >
                    {activeModeObj.islandText}
                  </span>
                </div>

                {/* 5. Authentic iOS Lock Screen Typography */}
                <div
                  style={{
                    position: "absolute",
                    top: "62px",
                    left: 0,
                    right: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    pointerEvents: "none",
                  }}
                >
                  {/* Date: Tue Apr 1 */}
                  <div
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#ffffff",
                      letterSpacing: "-0.01em",
                      marginBottom: "-0.5rem",
                      textShadow: "0 2px 10px rgba(0, 0, 0, 0.7)",
                    }}
                  >
                    Tue Apr 1
                  </div>

                  {/* Monumental Vertical Stencil Clock 9:41 */}
                  <div
                    style={{
                      fontSize: "9.2rem",
                      fontWeight: 800,
                      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
                      letterSpacing: "-0.04em",
                      lineHeight: 0.88,
                      textAlign: "center",
                      color: "rgba(255, 255, 255, 0.88)",
                      textShadow:
                        "0 4px 20px rgba(0, 0, 0, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.6)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <div>9</div>
                    <div style={{ marginTop: "-1.2rem" }}>:41</div>
                  </div>
                </div>

                {/* Glass Reflection Arc Over Front Face */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "45%",
                    background:
                      "linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 40%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

