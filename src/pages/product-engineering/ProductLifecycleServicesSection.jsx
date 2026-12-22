import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Edit3,
  Cpu,
  Layers,
  Factory,
  RotateCw,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

/* ══════════════════════════════════════════════════════════
   5 LIFECYCLE SERVICES STAGES
   Exact match to the user reference mockup
   ══════════════════════════════════════════════════════════ */
const LIFECYCLE_STAGES = [
  {
    id: "01",
    num: "01",
    title: "Concept & Design",
    description: "Turn rough product ideas into clear technical plans and specs.",
    color: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.15)",
    badgeBorder: "rgba(56, 189, 248, 0.4)",
    glowColor: "#0284c7",
    icon: <Edit3 size={13} />,
    image: "/product-engineering/lifecycle_01_concept.jpg",
    fallbackImage: "/assets/images/concept-to-production/thumb_01_concept.jpg",
  },
  {
    id: "02",
    num: "02",
    title: "Engineering & Development",
    description: "Design and build reliable hardware, firmware, and embedded systems.",
    color: "#06b6d4",
    badgeBg: "rgba(6, 182, 212, 0.15)",
    badgeBorder: "rgba(6, 182, 212, 0.4)",
    glowColor: "#0891b2",
    icon: <Cpu size={13} />,
    image: "/product-engineering/lifecycle_02_engineering.jpg",
    fallbackImage: "/assets/images/concept-to-production/thumb_02_engineering.jpg",
  },
  {
    id: "03",
    num: "03",
    title: "Prototyping & Testing",
    description: "Build working prototypes and test them for speed, safety, and durability.",
    color: "#a855f7",
    badgeBg: "rgba(168, 85, 247, 0.15)",
    badgeBorder: "rgba(168, 85, 247, 0.4)",
    glowColor: "#9333ea",
    icon: <Layers size={13} />,
    image: "/product-engineering/lifecycle_03_testing.jpg",
    fallbackImage: "/assets/images/concept-to-production/thumb_03_testing.jpg",
  },
  {
    id: "04",
    num: "04",
    title: "Manufacturing Support",
    description: "Prepare designs and factory workflows for smooth, high-quality production.",
    color: "#fb923c",
    badgeBg: "rgba(251, 146, 60, 0.15)",
    badgeBorder: "rgba(251, 146, 60, 0.4)",
    glowColor: "#ea580c",
    icon: <Factory size={13} />,
    image: "/product-engineering/lifecycle_04_manufacturing.jpg",
    fallbackImage: "/assets/images/concept-to-production/thumb_04_manufacturing.jpg",
  },
  {
    id: "05",
    num: "05",
    title: "Product Lifecycle Management",
    description: "Maintain, update, and improve your product throughout its life on the market.",
    color: "#2dd4bf",
    badgeBg: "rgba(45, 212, 191, 0.15)",
    badgeBorder: "rgba(45, 212, 191, 0.4)",
    glowColor: "#0d9488",
    icon: <RotateCw size={13} />,
    image: "/product-engineering/lifecycle_05_plm.jpg",
    fallbackImage: "/assets/images/concept-to-production/thumb_05_scale.jpg",
  },
];

/* ══════════════════════════════════════════════════════════
   TOP-LEFT BACKGROUND CAD SCHEMATIC: ROBOTIC ARM
   ══════════════════════════════════════════════════════════ */
function BackgroundCADRobotArm() {
  return (
    <div
      style={{
        position: "absolute",
        top: "-10px",
        left: "2%",
        width: "clamp(260px, 22vw, 360px)",
        height: "clamp(180px, 16vw, 260px)",
        pointerEvents: "none",
        opacity: 0.18,
        zIndex: 0,
      }}
    >
      <svg viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        {/* Base */}
        <rect x="30" y="200" width="80" height="24" rx="4" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="6 3" />
        <rect x="45" y="176" width="50" height="24" rx="3" stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="70" cy="164" r="14" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="70" cy="164" r="5" fill="#38bdf8" />
        {/* Upper Arm */}
        <line x1="70" y1="150" x2="135" y2="75" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="135" cy="75" r="12" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="135" cy="75" r="4" fill="#38bdf8" />
        {/* Forearm */}
        <line x1="145" y1="80" x2="225" y2="120" stroke="#38bdf8" strokeWidth="1.8" />
        <circle cx="225" cy="120" r="9" stroke="#38bdf8" strokeWidth="1.4" />
        {/* Gripper */}
        <path d="M 234 114 L 255 102 M 234 126 L 255 138" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" />
        {/* Dimension guide */}
        <path d="M 70 140 A 60 60 0 0 1 120 75" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="3 3" />
        <text x="75" y="60" fill="#38bdf8" fontSize="8" fontFamily="'Space Grotesk', monospace">R 1450 mm</text>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   TOP-RIGHT BACKGROUND CAD SCHEMATIC: ISOMETRIC EXPLODED DEVICE
   ══════════════════════════════════════════════════════════ */
function BackgroundCADExplodedDevice() {
  return (
    <div
      style={{
        position: "absolute",
        top: "-10px",
        right: "2%",
        width: "clamp(260px, 22vw, 360px)",
        height: "clamp(180px, 16vw, 260px)",
        pointerEvents: "none",
        opacity: 0.18,
        zIndex: 0,
      }}
    >
      <svg viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        {/* Top Cover Isometric Plate */}
        <polygon points="150,30 240,75 150,120 60,75" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 2" />
        <line x1="60" y1="75" x2="60" y2="85" stroke="#38bdf8" strokeWidth="1" />
        <line x1="240" y1="75" x2="240" y2="85" stroke="#38bdf8" strokeWidth="1" />
        <line x1="150" y1="120" x2="150" y2="130" stroke="#38bdf8" strokeWidth="1" />
        {/* Floating Heatsink */}
        <polygon points="150,70 230,110 150,150 70,110" stroke="#38bdf8" strokeWidth="1.2" />
        {/* PCB Layer */}
        <polygon points="150,110 230,150 150,190 70,150" stroke="#38bdf8" strokeWidth="1.4" fill="rgba(56, 189, 248, 0.04)" />
        <circle cx="150" cy="150" r="8" fill="#38bdf8" opacity="0.6" />
        {/* Bottom Chassis */}
        <polygon points="150,150 240,195 150,235 60,195" stroke="#38bdf8" strokeWidth="1.4" />
        <line x1="60" y1="195" x2="60" y2="210" stroke="#38bdf8" strokeWidth="1.4" />
        <line x1="240" y1="195" x2="240" y2="210" stroke="#38bdf8" strokeWidth="1.4" />
        <line x1="150" y1="235" x2="150" y2="245" stroke="#38bdf8" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MASTER PRODUCT LIFECYCLE SERVICES SECTION COMPONENT
   ══════════════════════════════════════════════════════════ */
export default function ProductLifecycleServicesSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      ref={sectionRef}
      id="lifecycle-services"
      style={{
        position: "relative",
        width: "100%",
        paddingTop: "clamp(5rem, 8vw, 7.5rem)",
        paddingBottom: "clamp(5.5rem, 9vw, 8.5rem)",
        background:
          "radial-gradient(ellipse 90% 65% at 50% 38%, rgba(22, 87, 255, 0.28) 0%, rgba(14, 165, 233, 0.1) 45%, rgba(2, 6, 23, 0.98) 78%, #020617 100%), #020617",
        overflow: "hidden",
      }}
    >
      {/* ── 1. TECHNICAL BLUEPRINT GRID BACKGROUND ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          zIndex: 0,
        }}
      />

      {/* ── 2. FAINT CAD VECTOR SCHEMATICS (TOP LEFT & TOP RIGHT) ── */}
      <BackgroundCADRobotArm />
      <BackgroundCADExplodedDevice />

      {/* ── 3. MAIN SECTION CONTAINER ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1380px",
          marginInline: "auto",
          paddingInline: "clamp(1.2rem, 3.5vw, 3.5rem)",
        }}
      >
        {/* ══ HEADER BLOCK ══ */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "clamp(3rem, 5vw, 4.2rem)",
          }}
        >
          {/* Main Headline: Matching user reference image typography */}
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2.1rem, 4.2vw, 3.6rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              margin: "0 0 1rem 0",
              maxWidth: "56rem",
            }}
          >
            Product Engineering Services <br />
            <span
              style={{
                background: "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline",
              }}
            >
              Across the Entire Product{" "}
            </span>
            <span
              style={{
                background: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline",
              }}
            >
              Lifecycle
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(0.92rem, 1.2vw, 1.05rem)",
              lineHeight: 1.6,
              color: "rgba(203, 225, 255, 0.75)",
              maxWidth: "42rem",
              margin: 0,
              fontWeight: 500,
            }}
          >
            End-to-end engineering expertise to transform ideas into scalable, reliable, and
            market-ready products.
          </motion.p>
        </div>

        {/* ══ 5 PIPELINE CARDS ROW WITH INTER-CARD ARROWS ══ */}
        <style>{`
          .pe-services-row {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.85rem;
            position: relative;
            align-items: stretch;
          }
          @media (max-width: 1180px) {
            .pe-services-row {
              grid-template-columns: repeat(3, 1fr) !important;
              gap: 1.25rem !important;
            }
            .pe-inter-arrow {
              display: none !important;
            }
          }
          @media (max-width: 768px) {
            .pe-services-row {
              grid-template-columns: 1fr !important;
              gap: 1.5rem !important;
            }
            .pe-inter-arrow {
              display: none !important;
            }
          }
        `}</style>

        <div className="pe-services-row">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isHovered = hoveredIndex === idx;

            return (
              <div key={stage.id} style={{ position: "relative", display: "flex", flexDirection: "column" }}>
                {/* The Service Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  whileHover={{ y: -6 }}
                  style={{
                    position: "relative",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    background: "rgba(6, 18, 48, 0.68)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: isHovered
                      ? `1.5px solid ${stage.color}`
                      : "1px solid rgba(56, 189, 248, 0.22)",
                    borderRadius: "1.15rem",
                    padding: "0.85rem",
                    boxShadow: isHovered
                      ? `0 20px 45px rgba(0, 0, 0, 0.7), 0 0 25px ${stage.glowColor}40`
                      : "0 14px 35px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.08)",
                    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                    overflow: "hidden",
                  }}
                >
                  {/* Top Photographic Stage Image (16:9 ratio with rounded frame) */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 10",
                      borderRadius: "0.8rem",
                      overflow: "hidden",
                      marginBottom: "1rem",
                      background: "rgba(2, 6, 23, 0.8)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <img
                      src={stage.image}
                      alt={stage.title}
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to high-res bundled asset if newly generated image isn't loaded yet
                        e.currentTarget.src = stage.fallbackImage;
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: isHovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.4s ease",
                      }}
                    />
                    {/* Subtle gradient vignette over the photo */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, transparent 65%, rgba(6, 18, 48, 0.8) 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Number & Icon Pill Badge: e.g. [ ✏️ 01 ] */}
                  <div style={{ marginBottom: "0.75rem" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.22rem 0.65rem",
                        borderRadius: 999,
                        background: stage.badgeBg,
                        border: `1px solid ${stage.badgeBorder}`,
                        color: stage.color,
                        fontSize: "0.74rem",
                        fontWeight: 800,
                        fontFamily: "'Space Grotesk', monospace",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {stage.icon}
                      <span>{stage.num}</span>
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                      fontWeight: 800,
                      color: "#ffffff",
                      lineHeight: 1.3,
                      marginBottom: "0.55rem",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {stage.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "0.78rem",
                      lineHeight: 1.55,
                      color: "rgba(203, 225, 255, 0.72)",
                      fontWeight: 500,
                      margin: "0 0 1.25rem 0",
                      flex: 1,
                    }}
                  >
                    {stage.description}
                  </p>

                  {/* Bottom Accent Colored Glow Bar */}
                  <div
                    style={{
                      width: "100%",
                      height: 3,
                      borderRadius: 2,
                      background: stage.color,
                      boxShadow: isHovered ? `0 0 10px ${stage.color}` : "none",
                      transition: "box-shadow 0.25s ease",
                    }}
                  />
                </motion.div>

                {/* Connecting Right Arrow Badge between adjacent cards */}
                {idx < LIFECYCLE_STAGES.length - 1 && (
                  <div
                    className="pe-inter-arrow"
                    style={{
                      position: "absolute",
                      right: "-14px",
                      top: "52%",
                      transform: "translateY(-50%)",
                      zIndex: 8,
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "rgba(6, 18, 48, 0.95)",
                      border: "1.5px solid rgba(56, 189, 248, 0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#93c5fd",
                      boxShadow: "0 4px 14px rgba(0, 0, 0, 0.6), 0 0 10px rgba(56, 189, 248, 0.25)",
                    }}
                  >
                    <ArrowRight size={13} strokeWidth={2.4} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ══ 4. CONTINUOUS IMPROVEMENT LOOPBACK TRACK ══ */}
        <style>{`
          @media (max-width: 960px) {
            .pe-loopback-track {
              display: none !important;
            }
          }
        `}</style>
        <div className="pe-loopback-track" style={{ position: "relative", width: "100%", marginTop: "1.2rem" }}>
          {/* Loopback SVG connecting line */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 70,
            }}
          >
            <svg
              viewBox="0 0 1200 70"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                width: "100%",
                height: "100%",
                overflow: "visible",
              }}
            >
              {/* Dropdown line from Card 5, horizontal loop heading left, and curve back up into Card 1 */}
              <path
                d="M 1080 0 L 1080 28 Q 1080 48 1060 48 L 140 48 Q 120 48 120 28 L 120 0"
                stroke="#1657ff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="6 4"
                opacity="0.85"
              />

              {/* Directional arrow pointing UP into Card 1 */}
              <polygon points="120,0 114,14 126,14" fill="#38bdf8" />

              {/* Directional arrow pointing LEFT on the return line */}
              <polygon points="350,48 362,42 362,54" fill="#38bdf8" />
              <polygon points="850,48 862,42 862,54" fill="#38bdf8" />
            </svg>

            {/* Centered Glowing Pill: [ 🔄 Continuous Improvement ] */}
            <div
              style={{
                position: "absolute",
                top: 48,
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 6,
              }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "0.5rem 1.45rem",
                  borderRadius: 999,
                  background: "rgba(6, 18, 48, 0.95)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1.5px solid #1657ff",
                  boxShadow:
                    "0 0 25px rgba(22, 87, 255, 0.55), inset 0 0 14px rgba(22, 87, 255, 0.25), 0 8px 24px rgba(0, 0, 0, 0.6)",
                  color: "#ffffff",
                  fontSize: "0.82rem",
                  fontWeight: 800,
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: "0.02em",
                  cursor: "default",
                  whiteSpace: "nowrap",
                }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <RotateCw size={14} color="#38bdf8" strokeWidth={2.4} />
                </motion.div>
                <span>Continuous Improvement</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

