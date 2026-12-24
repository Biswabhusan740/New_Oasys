import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ══════════════════════════════════════════════════════════════════════════
   COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES — TAP-TO-CENTER GLASS CARDS
   • Real attached photographic assets linked directly into each glass card (16:9)
   • No mock SVGs — 100% authentic engineering & product photography
   • Tap-to-Center 3D Coverflow:
     - Tapping ANY card immediately glides it smoothly to the DEAD CENTER
     - Flanking cards scale down and shift left/right with realistic 3D perspective
     - Fully controllable via direct card tap, Left/Right arrows, and bottom pills
   • Best-in-class Liquid Glass styling:
     - Deep frosted glass blur (26px)
     - Specular reflection sheen
     - Glowing cyan / blue accent outline on the centered active card
   • Structured Content: Image on top, detailed content below
   ══════════════════════════════════════════════════════════════════════════ */

const SERVICES = [
  {
    id: "web",
    num: "01",
    shortTitle: "Web Apps",
    title: "Web Application Development",
    desc: "Building fast, custom web apps tailored to your business workflows, internal teams, and customers.",
    image: "/services/challenge-architecture-triple-monitor.jpg",
    alt: "Developer workstation displaying React code terminal and multi-monitor development server",
    color: "#1657ff",
    deliverables: ["React 19 & Next.js", "Fast Page Loads", "Clean TypeScript Code"],
    metric: "Faster Build Cycles",
    icon: "laptop",
  },
  {
    id: "mobile",
    num: "02",
    shortTitle: "Mobile Apps",
    title: "Mobile Application Development",
    desc: "Building native and cross-platform iOS and Android apps that work smoothly even with poor or offline connections.",
    image: "/services/mobile-development-iphone.webp",
    alt: "Titanium iPhone displaying a modern iOS mobile app",
    color: "#7c3aed",
    deliverables: ["Native iOS & Swift", "Android & Kotlin", "Biometric Face ID Login"],
    metric: "4.9★ App Store Rating",
    icon: "smartphone",
  },
  {
    id: "api",
    num: "03",
    shortTitle: "APIs & Integration",
    title: "API Development & Integration",
    desc: "Creating secure APIs that connect your apps, cloud tools, and business systems so data stays in sync automatically.",
    image: "/services/challenge-cloud-tech-stack.webp",
    alt: "Cloud computing setup and API connection diagram",
    color: "#0ea5e9",
    deliverables: ["REST & GraphQL APIs", "Encrypted Data Transfer", "Connected Services"],
    metric: "<15ms API Response",
    icon: "network",
  },
  {
    id: "cloud",
    num: "04",
    shortTitle: "Cloud Solutions",
    title: "Cloud-Based Development",
    desc: "Using AWS, Azure, or Google Cloud to build dependable software that automatically adjusts as your traffic grows.",
    image: "/services/cloud-infrastructure.webp",
    alt: "Modern cloud server data center and container infrastructure",
    color: "#06b6d4",
    deliverables: ["Kubernetes Clusters", "Serverless Functions", "Automatic Scaling"],
    metric: "99.99% Uptime SLA",
    icon: "cloud",
  },
  {
    id: "legacy",
    num: "05",
    shortTitle: "Modernization",
    title: "Legacy System Modernization",
    desc: "Upgrading older software into modern, modular cloud systems that are faster, safer, and much easier to maintain.",
    image: "/services/challenge-requirements-team.jpg",
    alt: "Engineering team upgrading legacy software into modern cloud services",
    color: "#f97316",
    deliverables: ["Modular Architecture", "Zero-Downtime Switch", "Security Upgrades"],
    metric: "Zero Downtime Cutover",
    icon: "refresh",
  },
  {
    id: "maintenance",
    num: "06",
    shortTitle: "Support & SRE",
    title: "Software Maintenance & Support",
    desc: "Providing 24/7 technical support, routine updates, security patches, and live monitoring to keep your software running smoothly.",
    image: "/services/challenge-maintenance-hub.webp",
    alt: "24/7 support hub with monitoring screens showing 99.98% uptime",
    color: "#10b981",
    deliverables: ["24/7 Live Monitoring", "Automatic Failover", "Fast SLA Support"],
    metric: "99.999% SLA Uptime",
    icon: "shield",
  },
];

function ServiceIcon({ type, size = 18, color = "currentColor" }) {
  switch (type) {
    case "laptop":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="2" y1="20" x2="22" y2="20" />
        </svg>
      );
    case "smartphone":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      );
    case "network":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="6" height="6" rx="1" />
          <rect x="16" y="2" width="6" height="6" rx="1" />
          <rect x="9" y="16" width="6" height="6" rx="1" />
          <path d="M5 8v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
          <line x1="12" y1="13" x2="12" y2="16" />
        </svg>
      );
    case "cloud":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
      );
    case "refresh":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
      );
    case "shield":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    default:
      return null;
  }
}

export default function SoftwareServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES[activeIdx];

  const handleSelect = useCallback((idx) => {
    setActiveIdx(idx);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : SERVICES.length - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev < SERVICES.length - 1 ? prev + 1 : 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  // Preload all real service photos
  useEffect(() => {
    SERVICES.forEach((service) => {
      const img = new Image();
      img.src = service.image;
    });
  }, []);

  return (
    <section
      id="sd-services"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "clamp(850px, 98vh, 1150px)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#07111F",
        color: "#ffffff",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Space Grotesk', 'Inter', sans-serif",
        paddingBlock: "clamp(3.5rem, 5vh, 5.5rem)",
      }}
    >
      {/* ═══ 1. AMBIENT CINEMATIC BACKDROP (CROSSFADES WITH ACTIVE SERVICE) ═══ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={activeService.id}
            src={activeService.image}
            alt={activeService.alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.24) blur(18px) saturate(1.15)",
              transform: "translateZ(0) scale(1.08)",
            }}
          />
        </AnimatePresence>

        {/* Ambient Dark Gradient Wash */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(7, 17, 31, 0.45) 0%, rgba(7, 17, 31, 0.95) 75%)",
          }}
        />

        {/* Subtle dot grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)",
            backgroundSize: "32px 32px",
            opacity: 0.6,
          }}
        />
      </div>

      {/* ═══ 2. SECTION HEADER (TOP) ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          maxWidth: "1440px",
          width: "100%",
          margin: "0 auto",
          paddingInline: "clamp(1.5rem, 5vw, 4.5rem)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Main Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          style={{
            fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.035em",
            margin: "0 0 0.75rem 0",
            color: "#ffffff",
          }}
        >
          End-to-End Software{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #1657ff 0%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "inline",
            }}
          >
            Development Solutions
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          style={{
            fontSize: "clamp(0.92rem, 1.15vw, 1.05rem)",
            lineHeight: 1.6,
            color: "rgba(255, 255, 255, 0.76)",
            margin: 0,
            maxWidth: "640px",
          }}
        >
          Tap any card to bring it to the center and explore what we build, key deliverables,
          and how it helps your team.
        </motion.p>
      </div>

      {/* ═══ 3. CENTER-STAGE 3D COVERFLOW: BEST-IN-CLASS GLASS CARDS ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 6,
          width: "100%",
          maxWidth: "1480px",
          margin: "0 auto",
          paddingInline: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "clamp(480px, 54vh, 580px)",
          perspective: 1400,
          overflow: "visible",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {SERVICES.map((service, idx) => {
            const offset = idx - activeIdx;
            const isActive = offset === 0;

            // Compute exact horizontal offset, scale, opacity, and rotation
            let xOffset = offset * 380;
            let scale = 1;
            let opacity = 1;
            let rotateY = 0;
            let zIndex = 10;

            if (offset === 0) {
              xOffset = 0;
              scale = 1;
              opacity = 1;
              rotateY = 0;
              zIndex = 30;
            } else if (offset === -1) {
              xOffset = -380;
              scale = 0.86;
              opacity = 0.65;
              rotateY = 12;
              zIndex = 20;
            } else if (offset === 1) {
              xOffset = 380;
              scale = 0.86;
              opacity = 0.65;
              rotateY = -12;
              zIndex = 20;
            } else if (offset === -2) {
              xOffset = -720;
              scale = 0.74;
              opacity = 0.35;
              rotateY = 18;
              zIndex = 10;
            } else if (offset === 2) {
              xOffset = 720;
              scale = 0.74;
              opacity = 0.35;
              rotateY = -18;
              zIndex = 10;
            } else {
              xOffset = offset * 420;
              scale = 0.65;
              opacity = 0;
              zIndex = 1;
            }

            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => handleSelect(idx)}
                initial={false}
                animate={{
                  x: xOffset,
                  scale: scale,
                  opacity: opacity,
                  rotateY: rotateY,
                  zIndex: zIndex,
                }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 28,
                }}
                style={{
                  position: "absolute",
                  width: "clamp(310px, 34vw, 440px)",
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  margin: 0,
                  cursor: isActive ? "default" : "pointer",
                  transformStyle: "preserve-3d",
                  userSelect: "none",
                  pointerEvents: Math.abs(offset) > 2 ? "none" : "auto",
                  outline: "none",
                }}
              >
                {/* ══ LIQUID GLASS CARD CONTAINER ══ */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: "24px",
                    background: isActive
                      ? `linear-gradient(145deg, ${service.color}35 0%, rgba(10, 20, 36, 0.88) 100%)`
                      : "rgba(10, 20, 36, 0.75)",
                    backdropFilter: "blur(26px)",
                    WebkitBackdropFilter: "blur(26px)",
                    border: isActive
                      ? `2px solid ${service.color}`
                      : "1px solid rgba(255, 255, 255, 0.16)",
                    boxShadow: isActive
                      ? `0 30px 70px -15px rgba(0, 0, 0, 0.8), 0 0 35px ${service.color}45, inset 0 1px 1px 0 rgba(255, 255, 255, 0.25)`
                      : "0 20px 40px -15px rgba(0, 0, 0, 0.6), inset 0 1px 1px 0 rgba(255, 255, 255, 0.15)",
                    padding: "1.15rem",
                    overflow: "hidden",
                    textAlign: "left",
                    transition:
                      "border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease",
                  }}
                >
                  {/* Glass Specular Reflection Highlight */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 40%, transparent 80%)",
                      pointerEvents: "none",
                      borderRadius: "24px",
                    }}
                  />

                  {/* ── CARD TOP: REAL ATTACHED WORKSPACE IMAGE ── */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16/9.6",
                      borderRadius: "16px",
                      overflow: "hidden",
                      background: "#07111F",
                      boxShadow: "0 6px 20px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    <img
                      src={service.image}
                      alt={service.alt}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        imageRendering: "-webkit-optimize-contrast",
                        transition: "transform 0.45s ease",
                        transform: isActive ? "scale(1.03)" : "scale(1)",
                      }}
                    />

                    {/* Gradient shade on bottom of image for badge readability */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(7, 17, 31, 0.72) 0%, transparent 50%)",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Floating Service Pill (Top-Left of Image) */}
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        padding: "0.28rem 0.65rem",
                        borderRadius: 999,
                        background: "rgba(7, 17, 31, 0.85)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        border: `1px solid ${isActive ? service.color : "rgba(255, 255, 255, 0.2)"}`,
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: "#ffffff",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: service.color,
                          boxShadow: `0 0 8px ${service.color}`,
                        }}
                      />
                      <span>SERVICE {service.num}</span>
                    </div>

                    {/* Floating Icon (Top-Right of Image) */}
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        width: 32,
                        height: 32,
                        borderRadius: "10px",
                        background: "rgba(7, 17, 31, 0.85)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isActive ? service.color : "rgba(255, 255, 255, 0.85)",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
                      }}
                    >
                      <ServiceIcon
                        type={service.icon}
                        size={17}
                        color={isActive ? service.color : "#ffffff"}
                      />
                    </div>
                  </div>

                  {/* ── CARD BOTTOM: CONTENT BELOW THE IMAGE ── */}
                  <div style={{ marginTop: "1rem", position: "relative", zIndex: 2 }}>
                    {/* Service Title */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "0.35rem",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "clamp(1.15rem, 1.4vw, 1.35rem)",
                          fontWeight: 750,
                          color: "#ffffff",
                          margin: 0,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {service.title}
                      </h3>
                      {isActive && (
                        <span
                          style={{
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                            color: service.color,
                            background: `${service.color}25`,
                            padding: "0.2rem 0.55rem",
                            borderRadius: "6px",
                            border: `1px solid ${service.color}50`,
                          }}
                        >
                          CENTERED
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: "0.82rem",
                        lineHeight: 1.55,
                        color: "rgba(255, 255, 255, 0.78)",
                        margin: "0 0 0.85rem 0",
                      }}
                    >
                      {service.desc}
                    </p>

                    {/* Deliverable Tags */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        marginBottom: "0.85rem",
                      }}
                    >
                      {service.deliverables.map((item, itemIdx) => (
                        <span
                          key={itemIdx}
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            color: isActive
                              ? "rgba(255, 255, 255, 0.95)"
                              : "rgba(255, 255, 255, 0.65)",
                            background: isActive
                              ? "rgba(255, 255, 255, 0.1)"
                              : "rgba(255, 255, 255, 0.05)",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            padding: "0.18rem 0.55rem",
                            borderRadius: "6px",
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Metric Bar */}
                    <div
                      style={{
                        paddingTop: "0.75rem",
                        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.45rem",
                          fontSize: "0.76rem",
                          fontWeight: 700,
                          color: service.color,
                        }}
                      >
                        <span style={{ color: "#22c55e" }}>✓</span>
                        <span>{service.metric}</span>
                      </div>

                      <span
                        style={{
                          fontSize: "0.68rem",
                          color: isActive ? service.color : "rgba(255, 255, 255, 0.45)",
                          fontWeight: 600,
                        }}
                      >
                        {isActive ? "Active in Center" : "Tap to center →"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ═══ 4. NAVIGATION CONTROLS & PIPELINE RAIL (BOTTOM) ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1080px",
          width: "100%",
          margin: "0 auto",
          paddingInline: "clamp(1.5rem, 4vw, 3rem)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.2rem",
        }}
      >
        {/* Step Indicator Pills linked by guideline */}
        <div
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Connector Line Behind */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "6%",
              right: "6%",
              height: "2px",
              background: "rgba(255, 255, 255, 0.14)",
              transform: "translateY(-50%)",
              zIndex: 1,
            }}
          >
            {/* Animated Progress Fill */}
            <motion.div
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #1657ff, #38bdf8)",
                borderRadius: 999,
                boxShadow: "0 0 12px rgba(56, 189, 248, 0.7)",
              }}
              animate={{
                width: `${(activeIdx / (SERVICES.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 6 Stage Pills */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIdx;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  style={{
                    position: "relative",
                    background: isActive
                      ? `${service.color}35`
                      : "rgba(7, 17, 31, 0.85)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: isActive
                      ? `1.8px solid ${service.color}`
                      : "1px solid rgba(255, 255, 255, 0.16)",
                    borderRadius: "999px",
                    padding: "0.45rem 0.95rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    cursor: "pointer",
                    outline: "none",
                    boxShadow: isActive
                      ? `0 0 20px ${service.color}60`
                      : "0 4px 12px rgba(0, 0, 0, 0.4)",
                    transform: isActive ? "scale(1.06)" : "scale(1)",
                    transition: "all 0.25s ease",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      color: isActive ? service.color : "rgba(255, 255, 255, 0.45)",
                    }}
                  >
                    {service.num}
                  </span>
                  <span
                    style={{
                      fontSize: "0.76rem",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.75)",
                    }}
                    className="sd-service-pill-text"
                  >
                    {service.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Previous / Next Arrow Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.75)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
              transition: "all 0.22s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.borderColor = "#38bdf8";
              e.currentTarget.style.boxShadow = "0 0 18px rgba(56, 189, 248, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.18)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.4)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <span
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              color: "rgba(255, 255, 255, 0.55)",
            }}
          >
            SERVICE <span style={{ color: "#38bdf8" }}>{activeIdx + 1}</span> / {SERVICES.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.75)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
              transition: "all 0.22s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.borderColor = "#38bdf8";
              e.currentTarget.style.boxShadow = "0 0 18px rgba(56, 189, 248, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.18)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.4)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .sd-service-pill-text {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}