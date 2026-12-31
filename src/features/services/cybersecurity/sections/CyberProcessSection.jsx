import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { resolveAsset } from "@/assets/assetRegistry";
import { processContent } from "../components/cyberProcess.data";
import { ComplianceAuditCardVisual } from "../components/ComplianceAuditCardVisual";
import { PhaseDetailModal } from "../components/PhaseDetailModal";

const buildingCornerImg = resolveAsset(processContent.cornerImage);
/* ── 5-Stage Delivery Methodology Intelligence ──────────────── */
const phases = processContent.phases.map((phase) => (phase.image ? { ...phase, image: resolveAsset(phase.image) } : phase));

export default function CyberProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [detailModalPhase, setDetailModalPhase] = useState(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  /* Keyboard navigation for modal */
  useEffect(() => {
    if (detailModalPhase === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDetailModalPhase(null);
      if (e.key === "ArrowLeft") {
        setDetailModalPhase((prev) => (prev > 0 ? prev - 1 : phases.length - 1));
      }
      if (e.key === "ArrowRight") {
        setDetailModalPhase((prev) => (prev < phases.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [detailModalPhase]);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        background: "linear-gradient(180deg, #f8faff 0%, #edf4fe 40%, #f4f8fe 80%, #fbfdff 100%)",
        paddingBlock: "clamp(5.5rem, 8.5vw, 8.5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background Vector Bezier Wave Ribbons ── */}
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "55%",
          maxWidth: "800px",
          height: "auto",
          opacity: 0.8,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <path
          d="M -60 40 C 180 50, 280 200, 480 150 C 660 100, 780 220, 940 170"
          stroke="url(#processWave1)"
          strokeWidth="1.8"
        />
        <path
          d="M -80 90 C 160 100, 260 250, 460 200 C 640 150, 760 270, 920 220"
          stroke="url(#processWave2)"
          strokeWidth="1.3"
        />
        <defs>
          <linearGradient id="processWave1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="processWave2" x1="0%" y1="20%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#1657ff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
          </linearGradient>
        </defs>
      </svg>

      {/* ── Top-Right Modern Glass Corner Accent ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "35%",
          maxWidth: "480px",
          height: "280px",
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.35,
        }}
      >
        <img
          src={buildingCornerImg}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top right",
            maskImage: "linear-gradient(to bottom left, black 30%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to bottom left, black 30%, transparent 80%)",
          }}
        />
      </div>

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Section Header ── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "48rem",
            marginInline: "auto",
            marginBottom: "3.75rem",
          }}
        >
          {/* Heading: Our Cybersecurity Delivery Lifecycle */}
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)",
              fontWeight: 600,
              color: "#0b1220",
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              margin: "0 0 0.85rem 0",
            }}
          >
            {processContent.headingLine + " "}<span style={{ color: "#1657ff" }}>{processContent.headingAccent}</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.05rem",
              color: "#5b6472",
              margin: "0 auto",
              fontWeight: 500,
            }}
          >
            {processContent.description}
          </motion.p>
        </div>

        {/* ── 5 Connected Delivery Cards Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "1.25rem",
            position: "relative",
          }}
          className="cyber-lifecycle-grid"
        >
          {phases.map((phase, i) => {
            const isActive = activeStep === i;

            return (
              <motion.div
                key={phase.num}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  setActiveStep(i);
                }}
                className={`cyber-lifecycle-card ${isActive ? "is-active" : ""}`}
                style={{
                  position: "relative",
                  background: "linear-gradient(180deg, #050d22 0%, #030816 100%)",
                  borderRadius: "20px",
                  overflow: "visible",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                  border: isActive
                    ? "2px solid #1657ff"
                    : "1px solid rgba(22, 87, 255, 0.22)",
                  boxShadow: isActive
                    ? "0 22px 50px -10px rgba(22, 87, 255, 0.45), 0 0 26px rgba(22, 87, 255, 0.35)"
                    : "0 12px 30px -6px rgba(5, 12, 30, 0.35)",
                  transform: isActive && !reduceMotion ? "translateY(-8px)" : "translateY(0)",
                  transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease",
                  minHeight: "410px",
                }}
              >
                {/* ── Circular Connector Pill with Chevron (>) between Cards ── */}
                {i < phases.length - 1 && (
                  <div
                    className="cyber-lifecycle-connector"
                    style={{
                      position: "absolute",
                      right: "-17px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "#ffffff",
                      border: "1.5px solid #dce5ef",
                      boxShadow: "0 4px 12px rgba(15, 23, 42, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#1657ff",
                      zIndex: 10,
                      pointerEvents: "none",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 18l6-6-6-6"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}

                {/* Card Inner Wrapper for Proper Border Radius Clipping */}
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  {/* Top Image Half */}
                  <div
                    style={{
                      position: "relative",
                      height: "195px",
                      overflow: "hidden",
                      background: "#081226",
                    }}
                  >
                    {phase.isComplianceDoc ? (
                      <ComplianceAuditCardVisual />
                    ) : (
                      <img
                        src={phase.image}
                        alt={phase.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          transform: isActive ? "scale(1.08)" : "scale(1)",
                          transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                      />
                    )}

                    {/* Gradient wash from image into text area */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "55px",
                        background: "linear-gradient(to bottom, transparent 0%, #040a1d 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Bottom Text Content */}
                  <div
                    style={{
                      padding: "1.4rem 1.25rem 1.6rem 1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    <div>
                      {/* Big Phase Number */}
                      <div
                        style={{
                          fontSize: "1.65rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                          lineHeight: 1,
                          marginBottom: "0.5rem",
                        }}
                      >
                        {phase.num}
                      </div>

                      {/* Phase Title */}
                      <h3
                        style={{
                          fontSize: "1.02rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                          lineHeight: 1.25,
                          margin: "0 0 0.55rem 0",
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {phase.title}
                      </h3>

                      {/* Phase Description */}
                      <p
                        style={{
                          fontSize: "0.78rem",
                          lineHeight: 1.55,
                          color: "rgba(226, 232, 240, 0.78)",
                          margin: 0,
                        }}
                      >
                        {phase.description}
                      </p>
                    </div>

                    {/* Inspect Details Trigger Link */}
                    <div
                      style={{
                        marginTop: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: isActive ? "#38bdf8" : "rgba(148, 163, 184, 0.8)",
                        transition: "color 0.25s ease",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailModalPhase(i);
                      }}
                    >
                      <span>{processContent.phaseScopeLabel}</span>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Interactive Progress Timeline Bar (Underneath the 5 Cards) ── */}
        <div
          style={{
            marginTop: "3.75rem",
            maxWidth: "1080px",
            marginInline: "auto",
            position: "relative",
          }}
          className="cyber-timeline-track-wrap"
        >
          {/* Base Gray Rail */}
          <div
            style={{
              position: "relative",
              height: "2px",
              background: "#dce5ef",
              borderRadius: "999px",
            }}
          >
            {/* Active Blue Progress Fill */}
            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: "100%",
                background: "linear-gradient(90deg, #1657ff, #38bdf8)",
                borderRadius: "999px",
              }}
              animate={{
                width: `${(activeStep / (phases.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 5 Step Nodes on the Timeline Track */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
              marginTop: "-9px",
            }}
          >
            {phases.map((phase, idx) => {
              const isActive = activeStep === idx;
              const isPassed = activeStep >= idx;

              return (
                <div
                  key={phase.num}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                >
                  {/* Circle Node */}
                  <div
                    style={{
                      width: isActive ? 20 : 16,
                      height: isActive ? 20 : 16,
                      borderRadius: "50%",
                      background: isActive ? "#1657ff" : isPassed ? "#38bdf8" : "#ffffff",
                      border: isActive
                        ? "3px solid #ffffff"
                        : isPassed
                        ? "2.5px solid #1657ff"
                        : "2px solid #94a3b8",
                      boxShadow: isActive
                        ? "0 0 0 4px rgba(22, 87, 255, 0.25), 0 0 16px rgba(22, 87, 255, 0.6)"
                        : "none",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      marginTop: isActive ? -2 : 0,
                    }}
                  />

                  {/* Label Underneath Node */}
                  <span
                    style={{
                      marginTop: "0.85rem",
                      fontSize: "0.88rem",
                      fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      fontWeight: isActive ? 800 : 600,
                      color: isActive ? "#1657ff" : "#64748b",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {phase.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Focused Phase Detail Modal ── */}
      <AnimatePresence>
        {detailModalPhase !== null && (
          <PhaseDetailModal
            phase={phases[detailModalPhase]}
            phaseIndex={detailModalPhase}
            totalPhases={phases.length}
            onClose={() => setDetailModalPhase(null)}
            onPrev={() =>
              setDetailModalPhase((prev) => (prev > 0 ? prev - 1 : phases.length - 1))
            }
            onNext={() =>
              setDetailModalPhase((prev) => (prev < phases.length - 1 ? prev + 1 : 0))
            }
          />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1100px) {
          .cyber-lifecycle-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1.5rem !important;
          }
          .cyber-lifecycle-connector {
            display: none !important;
          }
        }
        @media (max-width: 720px) {
          .cyber-lifecycle-grid {
            grid-template-columns: 1fr !important;
          }
          .cyber-timeline-track-wrap {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
