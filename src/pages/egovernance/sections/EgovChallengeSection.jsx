import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

/* ── 8 Art-Directed Enterprise Domains (Symmetric 45° Sectors, Clockwise from Top 12:00) ── */
const SECTORS = [
  {
    id: "command",
    title: "Government Command",
    subTitle: ["Unified state operations", "& decision support"],
    headline: "Statewide Command & Control Operations",
    description:
      "Unified crisis management, multi-departmental dispatch, and integrated situational awareness telemetry powering public administration across 45M+ citizens.",
    kpis: [
      { value: "4.2m", label: "Incident Response SLA" },
      { value: "99.98%", label: "Mission Uptime" },
      { value: "30+", label: "Civic Agencies Linked" },
    ],
    color: "#2563EB",        // Royal Blue
    colorLight: "#93C5FD",
    colorGlow: "rgba(37, 99, 235, 0.65)",
    image: "/assets/images/enterprise/government-command-india.webp",
    imgBounds: { x: 145, y: -45, width: 640, height: 360 },
  },
  {
    id: "education",
    title: "Education",
    subTitle: ["Digital learning &", "academic management"],
    headline: "Digital Classroom & University Technology Ecosystem",
    description:
      "Next-generation smart classrooms, campus-wide IoT connectivity, digital credential verification, scholarship disbursement, and AI-enabled learning across 12,000+ institutions.",
    kpis: [
      { value: "12,000+", label: "Connected Institutions" },
      { value: "4.8M", label: "Verified Student Profiles" },
      { value: "Instant", label: "Credential Verification" },
    ],
    color: "#10B981",        // Emerald Green
    colorLight: "#6EE7B7",
    colorGlow: "rgba(16, 185, 129, 0.65)",
    image: "/assets/images/enterprise/digital-education-classroom.jpg",
    imgBounds: { x: 420, y: 15, width: 680, height: 383 },
  },
  {
    id: "healthcare",
    title: "Healthcare",
    subTitle: ["Smart hospital &", "patient services"],
    headline: "Modern Smart Hospital Command Center & Clinical Telemetry",
    description:
      "State-of-the-art hospital command operations linking 420+ facilities, electronic health records, real-time bed & ICU telemetry, ambulance GPS dispatch, and digital clinical registries.",
    kpis: [
      { value: "420+", label: "Connected District Hospitals" },
      { value: "1.8s", label: "Registry Lookup SLA" },
      { value: "99.9%", label: "Clinical Data Integrity" },
    ],
    color: "#E11D48",        // Radiant Crimson
    colorLight: "#FDA4AF",
    colorGlow: "rgba(225, 29, 72, 0.65)",
    image: "/assets/images/enterprise/hospital-healthcare-command-center.webp",
    imgBounds: { x: 480, y: 265, width: 710, height: 400 },
  },
  {
    id: "urban",
    title: "Urban Services",
    subTitle: ["Smart cities, municipal", "& public services"],
    headline: "Integrated Smart Cities & Municipal Governance",
    description:
      "Unified municipal operations command, intelligent traffic management, smart utilities monitoring, and automated property registration across metropolitan zones.",
    kpis: [
      { value: "3.2M+", label: "Smart Meters Connected" },
      { value: "65%", label: "Traffic Congestion SLA" },
      { value: "100%", label: "Digital Civic Services" },
    ],
    color: "#D97706",        // Amber Gold
    colorLight: "#FDE68A",
    colorGlow: "rgba(217, 119, 6, 0.65)",
    image: "/assets/images/enterprise/urban-services-smart-city.webp",
    imgBounds: { x: 355, y: 504, width: 684, height: 385 },
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    subTitle: ["Secure, scalable", "and resilient cloud"],
    headline: "Sovereign Enterprise Hybrid Cloud Architecture",
    description:
      "Mission-critical multi-region hybrid compute, automated zero-trust partitioning, and tier-IV compliant government cloud infrastructure with zero egress latency.",
    kpis: [
      { value: "0ms", label: "Cross-Border Egress" },
      { value: "Tier IV", label: "Compliance Benchmark" },
      { value: "3.2x", label: "Workload Density Gain" },
    ],
    color: "#0284C7",        // Deep Sky Blue
    colorLight: "#7DD3FC",
    colorGlow: "rgba(2, 132, 199, 0.65)",
    image: "/assets/images/enterprise/cloud-datacenter-racks.webp",
    imgBounds: { x: 200, y: 635, width: 530, height: 298 },
  },
  {
    id: "cyber",
    title: "Cybersecurity",
    subTitle: ["Threat detection &", "secure governance"],
    headline: "24/7 Security Operations & Autonomous Threat Defense",
    description:
      "AI-driven SOC telemetry monitoring state digital infrastructure against advanced persistent threats with micro-segmented perimeter containment.",
    kpis: [
      { value: "12ms", label: "Anomaly Detection" },
      { value: "100%", label: "Zero-Trust Verified" },
      { value: "450M+", label: "Daily Filtered Incursions" },
    ],
    color: "#06B6D4",        // Electric Cyan
    colorLight: "#67E8F9",
    colorGlow: "rgba(6, 182, 212, 0.65)",
    image: "/assets/images/enterprise/cybersecurity-soc-center.webp",
    imgBounds: { x: -97, y: 517, width: 660, height: 371 },
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    subTitle: ["Industry 4.0 &", "smart factory solutions"],
    headline: "Industry 4.0 Smart Factory & Advanced Industrial Robotics",
    description:
      "Autonomous robotic assembly lines, high-frequency SCADA telemetry, edge AI predictive maintenance, and real-time OEE analytics transforming state manufacturing corridors.",
    kpis: [
      { value: "42%", label: "Downtime Reduction" },
      { value: "1.4M", label: "Telemetry Events/Sec" },
      { value: "99.95%", label: "Industrial Bus Reliability" },
    ],
    color: "#EA580C",        // Industrial Orange
    colorLight: "#FDBA74",
    colorGlow: "rgba(234, 88, 12, 0.65)",
    image: "/assets/images/enterprise/manufacturing-smart-factory.webp",
    imgBounds: { x: -30, y: 265, width: 710, height: 400 },
  },
  {
    id: "citizen",
    title: "Citizen Services",
    subTitle: ["Seamless, inclusive &", "accessible services"],
    headline: "Single-Window Public Delivery & Self-Service Kiosks",
    description:
      "Unified entitlement infrastructure delivering 240+ verified public services with sub-second biometric lookup, digital fee payments, and transparent SMS tracking.",
    kpis: [
      { value: "18M+", label: "Transactions Processed" },
      { value: "88%", label: "Wait-Time Reduction" },
      { value: "240+", label: "Services Digitized" },
    ],
    color: "#7C3AED",        // Royal Violet
    colorLight: "#C4B5FD",
    colorGlow: "rgba(124, 58, 237, 0.65)",
    image: "/assets/images/enterprise/india-command-control-center.webp",
    imgBounds: { x: -80, y: 55, width: 620, height: 348 },
  },
];

/* ── Precise Symmetrical Geometry (ViewBox 930x930) ── */
const CX      = 465;
const CY      = 465;
const R_INNER = 180; // Circular Hub perimeter
const LADY_R  = 135; // Size for Lady Justice medallion with clean white spacer ring
const R_OUTER = 460; // Outer perimeter
const R_TEXT  = 246; // Radial center for real text (inner pocket of wedge for optimal photo clearance)
const NUM     = 8;
const DEG     = 360 / NUM; // Exactly 45°
const GAP     = 2.4;       // Angular separation gap between wedges

function polar(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function annularWedge(cx, cy, rInner, rOuter, startAngle, endAngle) {
  let sweep = endAngle - startAngle;
  if (sweep < 0) sweep += 360;
  const p1 = polar(cx, cy, rOuter, startAngle);
  const p2 = polar(cx, cy, rOuter, endAngle);
  const p3 = polar(cx, cy, rInner, endAngle);
  const p4 = polar(cx, cy, rInner, startAngle);
  const large = sweep > 180 ? 1 : 0;
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)} Z`;
}

export default function EgovChallengeSection() {
  const ref          = useRef(null);
  const inView       = useInView(ref, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const navigate     = useNavigate();

  const [activeId, setActiveId] = useState("command");
  const activeIndex = SECTORS.findIndex((s) => s.id === activeId);
  const activeSeg   = SECTORS[activeIndex] || SECTORS[0];

  return (
    <>
      <style>{`
        @keyframes ambientGlow {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(-20px, -15px) scale(1.05);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        .oasys-challenge-section {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding-top: clamp(2.5rem, 4vw, 4.5rem);
          padding-bottom: clamp(3.5rem, 5vw, 5.5rem);
          background:
            radial-gradient(
              circle at 12% 18%,
              rgba(10, 102, 255, 0.12) 0%,
              rgba(10, 102, 255, 0.06) 18%,
              transparent 42%
            ),
            radial-gradient(
              circle at 88% 82%,
              rgba(30, 144, 255, 0.08) 0%,
              rgba(30, 144, 255, 0.04) 22%,
              transparent 45%
            ),
            radial-gradient(
              circle at 85% 15%,
              rgba(80, 170, 255, 0.06) 0%,
              transparent 35%
            ),
            linear-gradient(
              180deg,
              #FCFDFF 0%,
              #F8FAFD 45%,
              #F4F8FE 100%
            );
          font-family: var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif);
        }

        .oasys-challenge-section::before {
          content: "";
          position: absolute;
          width: 700px;
          height: 700px;
          left: -220px;
          top: -220px;
          background: radial-gradient(
            circle,
            rgba(18, 118, 255, 0.10) 0%,
            rgba(18, 118, 255, 0.04) 45%,
            transparent 75%
          );
          filter: blur(90px);
          z-index: 0;
          pointer-events: none;
          animation: ambientGlow 22s ease-in-out infinite;
        }

        .oasys-challenge-section::after {
          content: "";
          position: absolute;
          width: 600px;
          height: 600px;
          right: -180px;
          bottom: -180px;
          background: radial-gradient(
            circle,
            rgba(88, 170, 255, 0.10) 0%,
            rgba(88, 170, 255, 0.04) 45%,
            transparent 75%
          );
          filter: blur(90px);
          z-index: 0;
          pointer-events: none;
          animation: ambientGlow 28s ease-in-out infinite reverse;
        }

        @media (max-width: 1100px) {
          .oasys-gov-layout {
            flex-direction: column-reverse !important;
            gap: 3.5rem !important;
          }
          .oasys-gov-left {
            width: 100% !important;
            max-width: 640px !important;
            margin: 0 auto !important;
          }
          .oasys-gov-wheel-box {
            width: 100% !important;
            max-width: 620px !important;
            margin: 0 auto !important;
          }
        }
        @media (max-width: 640px) {
          .oasys-gov-wheel-box {
            max-width: 380px !important;
          }
        }

        /* Eliminate all browser selection squares / focus outlines on SVG wedges */
        .oasys-gov-wheel-box svg,
        .oasys-gov-wheel-box svg *,
        .oasys-gov-wheel-box path,
        .oasys-gov-wheel-box g,
        .oasys-gov-wheel-box image {
          outline: none !important;
          -webkit-tap-highlight-color: transparent !important;
          user-select: none !important;
          -webkit-user-select: none !important;
        }

        .oasys-gov-wheel-box *:focus,
        .oasys-gov-wheel-box *:focus-visible,
        .oasys-gov-wheel-box *:active {
          outline: none !important;
          box-shadow: none !important;
        }
      `}</style>

      <section
        ref={ref}
        id="challenges"
        className="oasys-challenge-section"
      >
        {/* Subtle 2.5% Premium Noise Texture (Soft-Light Blend) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/noise.png')",
            backgroundSize: "220px",
            backgroundRepeat: "repeat",
            backgroundBlendMode: "soft-light",
            opacity: 0.025,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div
          className="oasys-gov-layout"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "clamp(3rem, 6vw, 6.5rem)",
            width: "min(100% - 4rem, 1420px)",
            marginInline: "auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* ══════════════════════════════════════════════════════
              LEFT CONTENT PANEL (Clean Editorial Enterprise Layout)
             ══════════════════════════════════════════════════════ */}
          <div
            className="oasys-gov-left"
            style={{
              flex: "0 0 auto",
              width: "clamp(340px, 42%, 520px)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSeg.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              >
                {/* Large 54px Heading */}
                <h2
                  style={{
                    fontSize: "clamp(2.4rem, 3.8vw, 3.4rem)",
                    fontWeight: 700,
                    color: "#0f172a",
                    letterSpacing: "-0.035em",
                    lineHeight: 1.1,
                    margin: 0,
                    marginBottom: "1.5rem",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {activeSeg.headline}
                </h2>

                {/* 18px Body Description */}
                <p
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 400,
                    lineHeight: 1.75,
                    color: "#475569",
                    margin: 0,
                  }}
                >
                  {activeSeg.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ══════════════════════════════════════════════════════
              RIGHT: Exact Symmetrical Digital Governance Wheel
             ══════════════════════════════════════════════════════ */}
          <div
            className="oasys-gov-wheel-box"
            style={{
              flex: 1,
              position: "relative",
              minWidth: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "780px",
                aspectRatio: "1 / 1",
                filter: "drop-shadow(0 20px 48px rgba(15, 23, 42, 0.10))",
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            >
              <svg
                viewBox="0 0 930 930"
                style={{
                  width: "100%",
                  height: "100%",
                  overflow: "visible",
                  display: "block",
                  outline: "none",
                  userSelect: "none",
                  WebkitUserSelect: "none",
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                <defs>
                  {/* Clip Path for Reduced-Size Lady Justice Centerpiece */}
                  <clipPath id="clip-lady-justice">
                    <circle cx={CX} cy={CY} r={LADY_R} />
                  </clipPath>

                  {/* Clip Paths & Radial Gradients for 8 Symmetric Sectors */}
                  {SECTORS.map((seg, i) => {
                    const midAngle   = -90 + i * DEG;
                    const startAngle = midAngle - DEG / 2 + GAP / 2;
                    const endAngle   = midAngle + DEG / 2 - GAP / 2;
                    const wedgePath  = annularWedge(CX, CY, R_INNER, R_OUTER, startAngle, endAngle);
                    const textP      = polar(CX, CY, R_TEXT, midAngle);

                    return (
                      <React.Fragment key={`defs-${seg.id}`}>
                        <clipPath id={`clip-wedge-${seg.id}`}>
                          <path d={wedgePath} />
                        </clipPath>

                        {/* Rich Enterprise Dark Gradient with Signature Color Glow (Fallback when no image) */}
                        <radialGradient
                          id={`wedgeGrad-${seg.id}`}
                          cx={textP.x}
                          cy={textP.y}
                          r="220"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor={seg.color} stopOpacity="0.28" />
                          <stop offset="45%" stopColor="#0a1526" stopOpacity="0.94" />
                          <stop offset="100%" stopColor="#060c18" stopOpacity="1" />
                        </radialGradient>
                      </React.Fragment>
                    );
                  })}
                </defs>

                {/* ══ 8 Perfectly Symmetrical Curved Wedges ══ */}
                {SECTORS.map((seg, i) => {
                  const isSelected = activeId === seg.id;

                  /* 45° Symmetrical Geometry */
                  const midAngle   = -90 + i * DEG;
                  const startAngle = midAngle - DEG / 2 + GAP / 2;
                  const endAngle   = midAngle + DEG / 2 - GAP / 2;

                  /* 8px outward radial expansion on hover/selection */
                  const rad  = (midAngle * Math.PI) / 180;
                  const popX = Math.cos(rad) * 8.0;
                  const popY = Math.sin(rad) * 8.0;

                  const wedgePath = annularWedge(CX, CY, R_INNER, R_OUTER, startAngle, endAngle);
                  const textP     = polar(CX, CY, R_TEXT, midAngle);

                  return (
                    <motion.g
                      key={seg.id}
                      animate={
                        isSelected && !reduceMotion
                          ? { x: popX, y: popY, scale: 1.025 }
                          : { x: 0, y: 0, scale: 1 }
                      }
                      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                      style={{
                        transformOrigin: `${CX}px ${CY}px`,
                        outline: "none",
                        userSelect: "none",
                      }}
                    >
                      {/* Wedge Surface: Renders user image if provided, or sleek enterprise gradient */}
                      {seg.image ? (
                        <g clipPath={`url(#clip-wedge-${seg.id})`}>
                          <image
                            href={seg.image}
                            x={seg.imgBounds ? seg.imgBounds.x : CX - R_OUTER}
                            y={seg.imgBounds ? seg.imgBounds.y : CY - R_OUTER}
                            width={seg.imgBounds ? seg.imgBounds.width : R_OUTER * 2}
                            height={seg.imgBounds ? seg.imgBounds.height : R_OUTER * 2}
                            preserveAspectRatio="xMidYMid slice"
                            style={{ pointerEvents: "none" }}
                          />
                        </g>
                      ) : (
                        <path
                          d={wedgePath}
                          fill={`url(#wedgeGrad-${seg.id})`}
                          style={{ pointerEvents: "none" }}
                        />
                      )}

                      {/* Subtle Active Highlight Tint in Sector Brand Color */}
                      {isSelected && (
                        <path
                          d={wedgePath}
                          fill={seg.color}
                          fillOpacity={0.16}
                          style={{
                            pointerEvents: "none",
                            transition: "fill-opacity 0.3s ease",
                          }}
                        />
                      )}

                      {/* Signature Brand Color Glow & Outer Border on Hover/Click */}
                      <path
                        d={wedgePath}
                        fill="none"
                        stroke={isSelected ? seg.color : "rgba(255, 255, 255, 0.12)"}
                        strokeWidth={isSelected ? 3.5 : 1}
                        strokeLinejoin="round"
                        style={{
                          pointerEvents: "none",
                          filter: isSelected
                            ? `drop-shadow(0 0 16px ${seg.colorGlow}) drop-shadow(0 8px 20px rgba(15, 23, 42, 0.3))`
                            : "none",
                          transition: "stroke 0.35s ease, filter 0.35s ease",
                        }}
                      />

                      {/* ══ DEDICATED TRANSPARENT HIT TARGET ══
                          Intercepts 100% of mouse enter, move, and click events across the entire wedge polygon! */}
                      <path
                        d={wedgePath}
                        fill="transparent"
                        style={{
                          cursor: "pointer",
                          pointerEvents: "all",
                          outline: "none",
                          boxShadow: "none",
                          WebkitTapHighlightColor: "transparent",
                          userSelect: "none",
                          WebkitUserSelect: "none",
                        }}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveId(seg.id)}
                        onClick={() => setActiveId(seg.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={seg.title}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setActiveId(seg.id);
                          }
                        }}
                      />
                    </motion.g>
                  );
                })}

                {/* ══ Center Showcase: Lady Justice with Blurry Bluish Background ══ */}
                <g style={{ userSelect: "none", pointerEvents: "none" }}>
                  {/* Clean White Center Ring separating the segments from the center medallion */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={R_INNER}
                    fill="#ffffff"
                  />

                  {/* Soft Blue Ambient Glow around Lady Justice Medallion */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={LADY_R + 3}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="5"
                    strokeOpacity="0.3"
                    style={{ filter: "blur(5px)" }}
                  />

                  {/* Lady Justice Centerpiece with Blurry Bluish Background */}
                  <g clipPath="url(#clip-lady-justice)">
                    <image
                      href="/egov/images/lady-justice-blue-blur.webp"
                      x={CX - LADY_R}
                      y={CY - LADY_R}
                      width={LADY_R * 2}
                      height={LADY_R * 2}
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </g>

                  {/* Clean Subtle Inner Blue Rim */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={LADY_R}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeOpacity="0.6"
                  />
                </g>
              </svg>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
