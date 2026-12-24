import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import discoverImg from "../../../assets/images/deployment/discover.webp";
import architectImg from "../../../assets/images/deployment/architect.webp";
import assessImg from "../../../assets/images/deployment/assess.webp";
import validateImg from "../../../assets/images/deployment/validate.webp";
import integrateImg from "../../../assets/images/deployment/integrate.webp";
import optimizeImg from "../../../assets/images/deployment/optimize.webp";

export default function CloudMigrationLifecycle() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const stages = [
    {
      num: "01",
      label: "Assess",
      title: "Assess & Discover",
      image: discoverImg,
      description:
        "Review your current servers, apps, and databases to map dependencies and estimate exact cloud costs before moving.",
    },
    {
      num: "02",
      label: "Architect",
      title: "Foundation Setup",
      image: architectImg,
      description:
        "Set up your secure cloud accounts, private networks, user access rules, and encryption keys using Terraform.",
    },
    {
      num: "03",
      label: "Validate",
      title: "Pilot & Testing",
      image: assessImg,
      description:
        "Move a test workload first to verify speed, check reliability, and practice rollback steps before touching live systems.",
    },
    {
      num: "04",
      label: "Cutover",
      title: "Zero-Downtime Move",
      image: validateImg,
      description:
        "Sync live databases and switch user traffic smoothly to the cloud so your business stays online with zero data loss.",
    },
    {
      num: "05",
      label: "Modernize",
      title: "App Modernization",
      image: integrateImg,
      description:
        "Upgrade older applications with containers, Kubernetes (EKS / AKS), and automated CI/CD pipelines for faster updates.",
    },
    {
      num: "06",
      label: "Optimize",
      title: "Cost & Ongoing Care",
      image: optimizeImg,
      description:
        "Monitor performance 24/7, resize servers as traffic changes, and trim wasted spend every month.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="migration-lifecycle"
      style={{
        background: "linear-gradient(180deg, #f8faff 0%, #edf4fe 45%, #f4f8fe 80%, #ffffff 100%)",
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
          height: "auto",
          opacity: 0.7,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <path
          d="M -50 70 C 180 80, 290 220, 480 170 C 660 120, 780 240, 950 190"
          stroke="url(#lifecycleWaveGrad1)"
          strokeWidth="1.8"
        />
        <defs>
          <linearGradient id="lifecycleWaveGrad1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "48rem",
            marginInline: "auto",
            marginBottom: "3.75rem",
          }}
        >
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.3rem, 4.2vw, 3.6rem)",
              fontWeight: 800,
              color: "#0b1220",
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              fontFamily: "'Space Grotesk', sans-serif",
              margin: "0 0 1rem 0",
            }}
          >
            How We Move You to <span style={{ color: "#1657ff" }}>the Cloud</span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.68,
              color: "#5b6472",
              margin: "0 auto",
            }}
          >
            A clear 6-step process designed to move your systems safely with zero downtime and
            predictable monthly costs.
          </motion.p>
        </div>

        {/* ── 6 Sequential Delivery Cards ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "1rem",
            position: "relative",
          }}
          className="cloud-lifecycle-grid"
        >
          {stages.map((stage, idx) => {
            const isActive = activeStep === idx;

            return (
              <motion.div
                key={stage.num}
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveStep(idx)}
                style={{
                  position: "relative",
                  background: isActive
                    ? "linear-gradient(180deg, #050e24 0%, #030816 100%)"
                    : "#ffffff",
                  borderRadius: "18px",
                  padding: "1.65rem 1.25rem 1.5rem 1.25rem",
                  border: isActive
                    ? "2px solid #1657ff"
                    : "1px solid #e2e8f0",
                  boxShadow: isActive
                    ? "0 20px 45px -8px rgba(22, 87, 255, 0.4), 0 0 24px rgba(22, 87, 255, 0.25)"
                    : "0 8px 24px -4px rgba(15, 23, 42, 0.05)",
                  transform: isActive && !reduceMotion ? "translateY(-6px)" : "translateY(0)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  minHeight: "250px",
                  color: isActive ? "#ffffff" : "#0b1220",
                  transition: "all 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {/* Horizontal Chevron Connector between cards */}
                {idx < stages.length - 1 && (
                  <div
                    className="cloud-lifecycle-connector"
                    style={{
                      position: "absolute",
                      right: "-15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: "#ffffff",
                      border: "1.5px solid #dce5ef",
                      boxShadow: "0 2px 8px rgba(15, 23, 42, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#1657ff",
                      zIndex: 10,
                      pointerEvents: "none",
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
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

                <div>
                  {/* Stage Image Banner */}
                  <div
                    style={{
                      width: "100%",
                      height: "104px",
                      borderRadius: "12px",
                      overflow: "hidden",
                      marginBottom: "1rem",
                      background: isActive ? "#0b1c3d" : "#e2e8f0",
                    }}
                  >
                    <img
                      src={stage.image}
                      alt={stage.title}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>

                  {/* Stage Number */}
                  <div
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 900,
                      color: isActive ? "#38bdf8" : "#1657ff",
                      fontFamily: "'Space Grotesk', sans-serif",
                      lineHeight: 1,
                      marginBottom: "0.65rem",
                    }}
                  >
                    {stage.num}
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 800,
                      fontFamily: "'Space Grotesk', sans-serif",
                      lineHeight: 1.25,
                      margin: "0 0 0.5rem 0",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "0.84rem",
                      lineHeight: 1.58,
                      color: isActive ? "rgba(226, 232, 240, 0.85)" : "#475569",
                      margin: 0,
                    }}
                  >
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Interactive Progress Timeline Bar (Underneath) ── */}
        <div
          style={{
            marginTop: "3.5rem",
            maxWidth: "1080px",
            marginInline: "auto",
            position: "relative",
          }}
          className="cloud-timeline-wrap"
        >
          {/* Base Track Rail */}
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
                width: `${(activeStep / (stages.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 6 Step Nodes on the Timeline Track */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
              marginTop: "-9px",
            }}
          >
            {stages.map((stage, idx) => {
              const isActive = activeStep === idx;
              const isPassed = activeStep >= idx;

              return (
                <div
                  key={stage.num}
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
                      width: isActive ? 18 : 14,
                      height: isActive ? 18 : 14,
                      borderRadius: "50%",
                      background: isActive ? "#1657ff" : isPassed ? "#38bdf8" : "#ffffff",
                      border: isActive
                        ? "3px solid #ffffff"
                        : isPassed
                        ? "2px solid #1657ff"
                        : "2px solid #94a3b8",
                      boxShadow: isActive
                        ? "0 0 0 4px rgba(22, 87, 255, 0.25), 0 0 14px rgba(22, 87, 255, 0.6)"
                        : "none",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      marginTop: isActive ? -2 : 0,
                    }}
                  />

                  {/* Label Underneath Node */}
                  <span
                    style={{
                      marginTop: "0.85rem",
                      fontSize: "0.82rem",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: isActive ? 800 : 600,
                      color: isActive ? "#1657ff" : "#64748b",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .cloud-lifecycle-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1.5rem !important;
          }
          .cloud-lifecycle-connector {
            display: none !important;
          }
        }
        @media (max-width: 720px) {
          .cloud-lifecycle-grid {
            grid-template-columns: 1fr !important;
          }
          .cloud-timeline-wrap {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

