import { useState, useRef, useCallback, Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, AnimatePresence, useInView } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import * as THREE from "three";
import EnterpriseBackground from "./EnterpriseBackground";
import InteractiveHardwareModel from "./InteractiveHardwareModel";

// Photorealistic thumbnails matching reference specifications
import thumb01 from "../../assets/images/concept-to-production/thumb_01_concept.jpg";
import thumb02 from "../../assets/images/concept-to-production/thumb_02_engineering.jpg";
import thumb03 from "../../assets/images/concept-to-production/thumb_03_testing.jpg";
import thumb04 from "../../assets/images/concept-to-production/thumb_04_manufacturing.jpg";

// 4 Comprehensive Engineering Process Stages
const STAGES = [
  {
    num: "01",
    phase: "Phase 01",
    title: "Concept & Strategy",
    duration: "Weeks 1–3",
    desc: "Define product vision, technical architecture, and feasibility.",
    tags: ["Feasibility Study", "System Architecture", "BOM Estimation"],
    color: "#f97316",
    explodeVal: 0.0,
    thumbBg: "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
    thumb: thumb01,
  },
  {
    num: "02",
    phase: "Phase 02",
    title: "Engineering & Development",
    duration: "Weeks 4–8",
    desc: "Design and build integrated hardware, multi-layer PCBs, and firmware.",
    tags: ["Multi-Layer PCB", "Edge AI SoC", "Thermal Simulation"],
    color: "#1657ff",
    explodeVal: 0.55,
    thumbBg: "linear-gradient(135deg, #dbeafe, #bfdbfe)",
    thumb: thumb02,
  },
  {
    num: "03",
    phase: "Phase 03",
    title: "Testing & Validation",
    duration: "Weeks 9–11",
    desc: "Ensure reliability, signal integrity, EMI/EMC safety, and compliance.",
    tags: ["Signal Integrity", "EMI/EMC Lab", "Stress Testing"],
    color: "#0ea5e9",
    explodeVal: 0.75,
    thumbBg: "linear-gradient(135deg, #e0f2fe, #bae6fd)",
    thumb: thumb03,
  },
  {
    num: "04",
    phase: "Phase 04",
    title: "Manufacturing",
    duration: "Weeks 12+",
    desc: "Prototype to production with quality control and supply chain management.",
    tags: ["DFM Optimization", "SMT Assembly", "Yield Control"],
    color: "#f97316",
    explodeVal: 0.3,
    thumbBg: "linear-gradient(135deg, #fff7ed, #fed7aa)",
    thumb: thumb04,
  },
];

const THUMB_ICONS = {
  "01": "✏️",
  "02": "⚙️",
  "03": "✅",
  "04": "🏭",
};

function StageThumbnail({ stage, isActive }) {
  return (
    <div
      style={{
        position: "relative",
        width: 92,
        height: 60,
        borderRadius: "0.6rem",
        overflow: "hidden",
        flexShrink: 0,
        background: stage.thumbBg,
        border: `1.5px solid ${
          isActive ? stage.color : "rgba(215, 231, 255, 0.9)"
        }`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.35rem",
        boxShadow: isActive
          ? `0 4px 14px ${stage.color}35`
          : "0 2px 6px rgba(15, 23, 42, 0.04)",
        transition: "all 0.25s ease",
      }}
    >
      {stage.thumb ? (
        <img
          src={stage.thumb}
          alt={stage.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        THUMB_ICONS[stage.num]
      )}
    </div>
  );
}

function ValidationOverlay({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.div
            initial={{ top: "12%" }}
            animate={{ top: ["12%", "88%", "12%"] }}
            transition={{ duration: 2.5, repeat: 2, ease: "linear" }}
            style={{
              position: "absolute",
              left: "6%",
              right: "6%",
              height: 2,
              background: "rgba(34, 197, 94, 0.85)",
              boxShadow:
                "0 0 14px rgba(34, 197, 94, 0.7), 0 0 28px rgba(34, 197, 94, 0.3)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "rgba(4, 24, 10, 0.95)",
              border: "1px solid rgba(34, 197, 94, 0.55)",
              borderRadius: "0.85rem",
              padding: "0.85rem 1.4rem",
              color: "#22c55e",
              fontSize: "0.9rem",
              fontWeight: 700,
              fontFamily: "'Space Grotesk', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              boxShadow: "0 6px 28px rgba(34, 197, 94, 0.35)",
            }}
          >
            <CheckCircle2 size={16} /> Quality Passed
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ConceptToProductionSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [activeStage, setActiveStage] = useState(1);
  const [showValidation, setShowValidation] = useState(false);
  const [hoveredLayer, setHoveredLayer] = useState(null);

  const currentStage = STAGES[activeStage] || STAGES[0];

  useEffect(() => {
    if (activeStage === 2) {
      const t = setTimeout(() => {
        setShowValidation(true);
        setTimeout(() => setShowValidation(false), 5500);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [activeStage]);

  const handleStageClick = useCallback((idx) => {
    setActiveStage(idx);
    setShowValidation(false);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="concept-to-production"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "auto",
        overflow: "hidden",
        paddingTop: "clamp(3.5rem, 5vw, 5rem)",
        paddingBottom: "clamp(2.5rem, 4vw, 4rem)",
        background: "transparent",
      }}
    >
      <div id="challenges" style={{ position: "absolute", top: 0, left: 0 }} />
      <EnterpriseBackground />

      <style>{`
        @media (max-width: 980px) {
          .pe-showcase-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .pe-canvas-col {
            height: 500px !important;
          }
        }
        @media (min-width: 820px) {
          .pe-main-h1 {
            white-space: nowrap !important;
          }
        }
      `}</style>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: 1440,
          marginInline: "auto",
          paddingInline: "clamp(1.5rem, 4vw, 4rem)",
        }}
      >
        {/* ══ TOP CENTER: H1 HEADER, PARAGRAPH, AND CTA ══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginBottom: "clamp(3rem, 4.5vw, 4.5rem)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Centered H1 Header in one clean single line */}
          <h1
            className="pe-main-h1"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.9rem, 3.5vw, 3.35rem)",
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: "0.01em",
              margin: "0 0 1.25rem 0",
              color: "#0b1220",
              width: "100%",
              maxWidth: "none",
              textAlign: "center",
            }}
          >
            From Concept to Production-Ready{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #1657ff 0%, #0ea5e9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline",
              }}
            >
              Products
            </span>
          </h1>

          {/* Centered descriptive paragraph */}
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(0.98rem, 1.25vw, 1.12rem)",
              lineHeight: 1.8,
              color: "#475569",
              fontWeight: 500,
              maxWidth: "48rem",
              margin: "0 0 2rem 0",
              textAlign: "center",
            }}
          >
            End-to-end product engineering that transforms ideas into reliable,
            scalable, and manufacturable solutions for enterprise and industrial needs.
          </p>


        </motion.div>

        {/* ══ 2-COLUMN SHOWCASE: LEFT (FIXED LARGE PRODUCT) | RIGHT (PROCESS FOCUS) ══ */}
        <div
          className="pe-showcase-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 1.1fr",
            gap: "clamp(2rem, 3.5vw, 4rem)",
            alignItems: "center",
          }}
        >
          {/* ── LEFT: FIXED LARGE 3D HARDWARE MODEL (ZERO CONTAINER IN BACKGROUND) ── */}
          <motion.div
            className="pe-canvas-col"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: "relative",
              width: "100%",
              height: "clamp(560px, 64vh, 640px)",
              minHeight: 560,
              background: "transparent",
              border: "none",
              boxShadow: "none",
              padding: 0,
              margin: 0,
              overflow: "visible",
            }}
          >
            <Canvas
              camera={{ position: [5.4, 3.8, 7.4], fov: 38 }}
              gl={{
                alpha: true,
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.15,
              }}
              shadows="soft"
              style={{
                background: "transparent",
                width: "100%",
                height: "100%",
                overflow: "visible",
              }}
            >
              <Suspense fallback={null}>
                <InteractiveHardwareModel
                  explodeProgress={currentStage.explodeVal}
                  activeStageIdx={activeStage}
                  onLayerHover={setHoveredLayer}
                />
              </Suspense>
            </Canvas>

            {/* Subtle Engineering Interaction Guide Bar */}
            <div
              style={{
                position: "absolute",
                bottom: "0.5rem",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "0.35rem 0.9rem",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.75)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(22, 87, 255, 0.15)",
                fontSize: "0.68rem",
                fontWeight: 700,
                color: "#64748b",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "0.08em",
                pointerEvents: "none",
                whiteSpace: "nowrap",
                boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
              }}
            >
              <span>DRAG TO ROTATE</span>
              <span style={{ color: "#cbd5e1" }}>•</span>
              <span>SCROLL TO ZOOM</span>
              <span style={{ color: "#cbd5e1" }}>•</span>
              <span>HOVER TO INSPECT</span>
            </div>

            {/* Validation overlay (triggers on Stage 03) */}
            <ValidationOverlay visible={showValidation} />

            {/* Layer hover badge */}
            <AnimatePresence>
              {hoveredLayer && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: "absolute",
                    top: "1.2rem",
                    left: "1.2rem",
                    padding: "0.5rem 0.95rem",
                    borderRadius: "0.65rem",
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid rgba(22, 87, 255, 0.28)",
                    fontSize: "0.78rem",
                    color: "#1657ff",
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk', sans-serif",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.08)",
                    pointerEvents: "none",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#1657ff",
                    }}
                  />
                  {hoveredLayer === "heatsink"
                    ? "Heatsink Lid (14 Extruded Fins)"
                    : hoveredLayer === "pcb"
                    ? "PCB Motherboard (SoC + Gold Traces)"
                    : "Base Chassis (Brushed Silver Aluminum)"}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── RIGHT: FOCUSED PROCESS PIPELINE CARDS (01 TO 04) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem",
              width: "100%",
              position: "relative",
            }}
          >
            {/* 4 Process Cards */}
            {STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <motion.div
                  key={stage.num}
                  onClick={() => handleStageClick(idx)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.99 }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "auto 1fr auto",
                    alignItems: "center",
                    gap: "1.1rem",
                    padding: "0.95rem 1.25rem",
                    borderRadius: "1rem",
                    cursor: "pointer",
                    background: isActive
                      ? "rgba(255, 255, 255, 0.98)"
                      : "rgba(255, 255, 255, 0.8)",
                    border: isActive
                      ? `1.5px solid ${stage.color}80`
                      : "1px solid rgba(215, 231, 255, 0.85)",
                    borderLeft: isActive
                      ? `4px solid ${stage.color}`
                      : "1px solid rgba(215, 231, 255, 0.85)",
                    boxShadow: isActive
                      ? `0 10px 28px ${stage.color}22, 0 2px 8px rgba(15, 23, 42, 0.06)`
                      : "0 2px 10px rgba(15, 23, 42, 0.03)",
                    transition:
                      "background 0.2s, border 0.2s, box-shadow 0.2s, border-left 0.2s",
                  }}
                >
                  {/* Number Badge */}
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 800,
                      padding: "0.42rem 0.62rem",
                      borderRadius: "0.55rem",
                      background: isActive ? stage.color : `${stage.color}15`,
                      color: isActive ? "white" : stage.color,
                      minWidth: "2.4rem",
                      textAlign: "center",
                      transition: "all 0.2s ease",
                      flexShrink: 0,
                    }}
                  >
                    {stage.num}
                  </div>

                  {/* Body: Title, Duration, Description, Deliverables Tags */}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        marginBottom: "0.2rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "1rem",
                          fontWeight: 700,
                          color: "#0b1220",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {stage.title}
                      </span>
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        color: "#475569",
                        lineHeight: 1.5,
                        fontWeight: 400,
                      }}
                    >
                      {stage.desc}
                    </div>
                  </div>

                  {/* Process Stage Thumbnail */}
                  <StageThumbnail stage={stage} isActive={isActive} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
