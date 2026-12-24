import { useState } from "react";
import { motion } from "motion/react";

/* ══════════════════════════════════════════════════════════════════════════
   SECTION 3: WHY CHOOSE OASYS — DELIVERING RELIABLE SOFTWARE SOLUTIONS
   • 100% Exact Replica of User-Provided Design Reference
   • Left Column:
     - Eyebrow: — WHY CHOOSE OASYS (blue line + bold blue uppercase)
     - Headline: Delivering Reliable Software Solutions ("Reliable" in blue)
     - Subtitle paragraph
     - 3-Column Metrics: 10+ Years Experience | 100% Lifecycle Coverage | 24/7 Support Available
     - Blue horizontal dash
     - Callout Card: A Complete Software Journey (with solid blue left border)
   • Right Column:
     - 5-Stage Ascending Staircase of Skewed Photo Slices
     - Columns ascend with (4 - i) * 28px offset
     - Headers: 01 Align & Plan, 02 Build & Integrate, 03 Test & Assure, 04 Deploy, 05 Maintain & Support
     - Connecting vertical indicator pin lines
     - Ascending blue progress line with 5 white/blue milestone nodes and top-right arrow (↗)
     - Panel 3: Inset test checklist (Functionality, Performance, Security, Reliability)
     - Panel 4: Inset cloud deploy indicator (Deploying... 100%)
     - Decorative dot matrix wave in background
   ══════════════════════════════════════════════════════════════════════════ */

const STEPS = [
  {
    num: "01",
    title: "Align & Plan",
    desc: "Understand your business goals and plan the right software.",
    image: "/services/challenge-requirements-team.jpg",
    alt: "Software requirements board with sticky notes and project planning",
  },
  {
    num: "02",
    title: "Build & Integrate",
    desc: "Write clean, scalable code and connect it with your existing tools.",
    image: "/services/challenge-architecture-triple-monitor.jpg",
    alt: "Developer writing clean code on a vertical monitor",
  },
  {
    num: "03",
    title: "Test & Assure",
    desc: "Test speed, security, and reliability before anything goes live.",
    image: "/services/challenge-test-assure.jpg",
    alt: "Quality assurance test suite checking features, speed, and security",
  },
  {
    num: "04",
    title: "Deploy",
    desc: "Launch smoothly with minimal downtime and zero disruption.",
    image: "/services/cloud-infrastructure.webp",
    alt: "Automated cloud launch with zero downtime",
  },
  {
    num: "05",
    title: "Maintain & Support",
    desc: "Keep your software secure, updated, and running around the clock.",
    image: "/services/challenge-maintenance-hub.webp",
    alt: "24/7 support dashboard with live uptime monitoring",
  },
];

export default function SoftwareDeliveryApproachSection() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section
      id="why-choose-oasys"
      style={{
        position: "relative",
        width: "100%",
        background: "#ffffff",
        color: "#0b1220",
        overflow: "hidden",
        paddingTop: "clamp(4.5rem, 7vh, 6.5rem)",
        paddingBottom: "clamp(5rem, 8vh, 7.5rem)",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Space Grotesk', 'Inter', sans-serif",
      }}
    >
      {/* ═══ 1. DECORATIVE BACKGROUND WAVE DOTS (BOTTOM RIGHT) ═══ */}
      <div
        style={{
          position: "absolute",
          bottom: "-6%",
          right: "-2%",
          width: "520px",
          height: "280px",
          pointerEvents: "none",
          opacity: 0.18,
          zIndex: 0,
        }}
      >
        <svg
          viewBox="0 0 520 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%" }}
        >
          <defs>
            <pattern
              id="dotPatternDelivery"
              x="0"
              y="0"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.3" fill="#1657ff" />
            </pattern>
          </defs>
          <path
            d="M0 200 C 140 140, 260 260, 390 180 C 450 140, 490 90, 520 60 L 520 280 L 0 280 Z"
            fill="url(#dotPatternDelivery)"
          />
        </svg>
      </div>

      {/* ═══ 2. MAIN SECTION CONTAINER ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4.5vw, 3.5rem)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(340px, 1fr) minmax(580px, 1.55fr)",
            gap: "clamp(2.5rem, 4.5vw, 5rem)",
            alignItems: "center",
          }}
          className="sd-delivery-grid"
        >
          {/* ════ LEFT COLUMN: WHY CHOOSE OASYS EDITORIAL CONTENT ════ */}
          <div style={{ maxWidth: "520px" }}>
            {/* Main Headline */}
            <h2
              style={{
                fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.035em",
                color: "#0b1220",
                margin: "0 0 1.15rem 0",
              }}
            >
              Delivering <span style={{ color: "#1657ff" }}>Reliable</span>
              <br />
              Software Solutions
            </h2>

            {/* Subtitle Paragraph */}
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                lineHeight: 1.65,
                color: "#475569",
                margin: "0 0 2.2rem 0",
              }}
            >
              A clear, step-by-step delivery process that turns your requirements into fast,
              secure software — and keeps it running smoothly.
            </p>

            {/* ── 3-COLUMN METRICS ROW ── */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                maxWidth: "460px",
                marginBottom: "2.4rem",
              }}
            >
              {/* Metric 1 */}
              <div>
                <div
                  style={{
                    fontSize: "clamp(1.9rem, 2.5vw, 2.3rem)",
                    fontWeight: 800,
                    color: "#1657ff",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  10+
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#64748b",
                    marginTop: "0.4rem",
                  }}
                >
                  Years Experience
                </div>
              </div>

              {/* Divider 1 */}
              <div style={{ width: 1, height: 42, background: "#e2e8f0" }} />

              {/* Metric 2 */}
              <div>
                <div
                  style={{
                    fontSize: "clamp(1.9rem, 2.5vw, 2.3rem)",
                    fontWeight: 800,
                    color: "#1657ff",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  100%
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#64748b",
                    marginTop: "0.4rem",
                  }}
                >
                  Lifecycle Coverage
                </div>
              </div>

              {/* Divider 2 */}
              <div style={{ width: 1, height: 42, background: "#e2e8f0" }} />

              {/* Metric 3 */}
              <div>
                <div
                  style={{
                    fontSize: "clamp(1.9rem, 2.5vw, 2.3rem)",
                    fontWeight: 800,
                    color: "#1657ff",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  24/7
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#64748b",
                    marginTop: "0.4rem",
                  }}
                >
                  Support Available
                </div>
              </div>
            </div>

            {/* Blue accent dash before callout */}
            <div
              style={{
                width: 22,
                height: 2.5,
                background: "#1657ff",
                marginBottom: "1rem",
              }}
            />

            {/* ── CALLOUT BOX (WITH SOLID BLUE ACCENT BAR) ── */}
            <div
              style={{
                position: "relative",
                padding: "1.3rem 1.65rem",
                borderRadius: "14px",
                background:
                  "linear-gradient(135deg, rgba(22, 87, 255, 0.04) 0%, rgba(56, 189, 248, 0.07) 100%)",
                borderLeft: "4px solid #1657ff",
                boxShadow: "0 4px 20px rgba(22, 87, 255, 0.05)",
              }}
            >
              <h4
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 750,
                  color: "#0b1220",
                  margin: "0 0 0.35rem 0",
                  letterSpacing: "-0.01em",
                }}
              >
                A Complete Software Journey
              </h4>
              <p
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                  color: "#475569",
                  margin: 0,
                }}
              >
                From early planning to long-term support, we build software that performs well,
                scales easily, and adapts as your business grows.
              </p>
            </div>
          </div>

          {/* ════ RIGHT COLUMN: 5-STAGE ASCENDING STAIRCASE WITH EXACT PHOTO SLICES & LINE ════ */}
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingTop: "1rem",
              paddingBottom: "2rem",
            }}
          >
            {/* ── 5 STAIRCASE COLUMNS ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "12px",
                alignItems: "start",
                position: "relative",
                zIndex: 2,
              }}
            >
              {STEPS.map((step, idx) => {
                const isHovered = hoveredIdx === idx;
                // Staircase offset via layout paddingTop so the SVG line below never overlaps Card 01/02
                const columnTopOffset = (4 - idx) * 24;

                return (
                  <div
                    key={step.num}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      paddingTop: `${columnTopOffset}px`,
                      transition: "padding-top 0.35s ease",
                    }}
                  >
                    {/* Header + Pin Container */}
                    <div
                      style={{
                        position: "relative",
                        paddingBottom: "1.2rem",
                        textAlign: "left",
                        minHeight: "82px",
                      }}
                    >
                      {/* Step Number + Title */}
                      <div
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 750,
                          color: "#0b1220",
                          marginBottom: "0.25rem",
                          display: "flex",
                          alignItems: "baseline",
                          gap: "0.3rem",
                          flexWrap: "wrap",
                        }}
                      >
                        <span style={{ color: "#0085B8", fontWeight: 800 }}>{step.num}</span>
                        <span>{step.title}</span>
                      </div>

                      {/* Step Description */}
                      <p
                        style={{
                          fontSize: "0.68rem",
                          lineHeight: 1.35,
                          color: "#64748b",
                          margin: 0,
                        }}
                      >
                        {step.desc}
                      </p>

                      {/* Blue Vertical Indicator Pin Line */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: "1.5px",
                          height: "14px",
                          background: "#0085B8",
                          opacity: 0.8,
                        }}
                      />
                    </div>

                    {/* Skewed Photographic Panel */}
                    <motion.div
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "230px",
                        borderRadius: "14px",
                        overflow: "hidden",
                        border: "3px solid #ffffff",
                        boxShadow: isHovered
                          ? "0 20px 40px -8px rgba(0, 133, 184, 0.35), 0 0 0 2px #0085B8"
                          : "0 10px 24px -6px rgba(15, 42, 69, 0.14)",
                        cursor: "pointer",
                        transform: "rotate(0deg)",
                        transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                        zIndex: isHovered ? 12 : 2,
                      }}
                      whileHover={{ scale: 1.03 }}
                    >
                      {/* Clean unskewed image aligned to Z-axis 0deg */}
                      <img
                        src={step.image}
                        alt={step.alt}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "center",
                          transform: "scale(1.04)",
                          filter: isHovered ? "brightness(1.04)" : "brightness(0.96)",
                          transition: "filter 0.3s ease",
                        }}
                      />

                      {/* Special Inset Checklist for Stage 03 (Test & Assure) matching reference */}
                      {idx === 2 && (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            background: "rgba(5, 12, 28, 0.72)",
                            padding: "0.5rem",
                            transform: "rotate(0deg)",
                            zIndex: 4,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.35rem",
                              width: "100%",
                              paddingLeft: "0.4rem",
                            }}
                          >
                            {["Functionality", "Performance", "Security", "Reliability"].map(
                              (item) => (
                                <div
                                  key={item}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.35rem",
                                    color: "#ffffff",
                                    fontSize: "0.68rem",
                                    fontWeight: 700,
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#22c55e",
                                      fontSize: "0.78rem",
                                      fontWeight: 900,
                                    }}
                                  >
                                    ✓
                                  </span>
                                  <span>{item}</span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}

                      {/* Special Inset Cloud Deploy for Stage 04 (Deploy) matching reference */}
                      {idx === 3 && (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            background: "rgba(5, 12, 28, 0.72)",
                            padding: "0.5rem",
                            transform: "rotate(0deg)",
                            zIndex: 4,
                          }}
                        >
                          <div style={{ textAlign: "center" }}>
                            <svg
                              width="26"
                              height="26"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#38bdf8"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              style={{ margin: "0 auto 0.25rem" }}
                            >
                              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                              <path d="M12 12v9" />
                              <path d="m8 16 4-4 4 4" />
                            </svg>
                            <div
                              style={{
                                fontSize: "0.68rem",
                                fontWeight: 750,
                                color: "#ffffff",
                                marginBottom: "0.3rem",
                              }}
                            >
                              Deploying...
                            </div>
                            <div
                              style={{
                                width: "64px",
                                height: "3px",
                                background: "rgba(255,255,255,0.2)",
                                borderRadius: "2px",
                                overflow: "hidden",
                                margin: "0 auto",
                              }}
                            >
                              <div
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  background: "#22c55e",
                                }}
                              />
                            </div>
                            <div
                              style={{
                                fontSize: "0.6rem",
                                color: "#38bdf8",
                                marginTop: "0.2rem",
                                fontWeight: 700,
                              }}
                            >
                              100%
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Glass Sheen */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: isHovered
                            ? "linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, transparent 60%)"
                            : "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 70%)",
                          pointerEvents: "none",
                        }}
                      />
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* ── ASCENDING STEPPED PROGRESS LINE WITH 5 NODES & ARROWHEAD (↗) ── */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "130px",
                marginTop: "-84px",
                zIndex: 3,
                pointerEvents: "none",
              }}
            >
              <svg
                viewBox="0 0 680 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "100%", height: "100%", overflow: "visible" }}
              >
                {/* Parallel Stepped Ascending Line (equidistant 26px below all 5 cards) */}
                <path
                  d="M 24 118 L 68 110 L 204 86 L 340 62 L 476 38 L 612 14 L 658 6"
                  stroke="#0085B8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Arrowhead at top-right (↗) */}
                <path
                  d="M 647 2 L 662 5 L 652 16"
                  stroke="#F16a22"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="#F16a22"
                />

                {/* 5 Milestone Circles aligned under each column */}
                {[
                  { cx: 68, cy: 110 },
                  { cx: 204, cy: 86 },
                  { cx: 340, cy: 62 },
                  { cx: 476, cy: 38 },
                  { cx: 612, cy: 14 },
                ].map((node, i) => {
                  const isNodeActive = hoveredIdx === i;
                  return (
                    <g key={i}>
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isNodeActive ? "9.5" : "8"}
                        fill="#ffffff"
                        stroke={isNodeActive ? "#F16a22" : "#0085B8"}
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="3.5"
                        fill={isNodeActive ? "#F16a22" : "#0085B8"}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1024px) {
          .sd-delivery-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
