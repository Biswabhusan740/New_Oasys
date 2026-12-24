import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ══════════════════════════════════════════════════════════════════════════
   COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES — 4K HIGH-DEFINITION SHOWCASE
   • Full rich photographic images with complete background
   • Expanded dimensions (16:10 widescreen studio layout)
   • 28px Corner Radius with specular glass border & soft ambient shadow
   • Ultra-smooth hardware-accelerated AnimatePresence transitions
   • Clean White with Blue Gradient Background
   • Interactive Left Nav with expandable deliverables & SLAs
   ══════════════════════════════════════════════════════════════════════════ */

const SERVICES = [
  {
    id: "web-dev",
    num: "01",
    label: "Web Application Development",
    title: "Web Application Development",
    subtitle: "Custom Business Web Platforms",
    desc: "Building custom web apps that simplify daily work, connect your teams, and serve your customers online.",
    image: "/services/web-development-terminal.webp",
    alt: "Developer workstation displaying web application development code terminal",
    accent: "#1657ff",
    tags: ["React 19 / Next.js", "TypeScript", "Modular Frontend", "Global Edge CDN"],
    metric: "Sub-50ms Page Response",
    badge: "FULL STACK WEB APPS",
  },
  {
    id: "mobile-dev",
    num: "02",
    label: "Mobile Application Development",
    title: "Mobile Application Development",
    subtitle: "Native iOS & Android Apps",
    desc: "Building reliable, easy-to-use mobile apps for iOS and Android that your customers enjoy using.",
    image: "/services/mobile-development-iphone.webp",
    alt: "Titanium iPhone running a custom mobile app",
    accent: "#7c3aed",
    tags: ["Swift / SwiftUI", "Kotlin", "Biometric Login", "Offline Sync"],
    metric: "Smooth 60 FPS Speed",
    badge: "NATIVE IOS & ANDROID",
  },
  {
    id: "api-dev",
    num: "03",
    label: "API Development & Integration",
    title: "API Development & Integration",
    subtitle: "Fast, Reliable System Connections",
    desc: "Building secure APIs that let your apps, websites, and business tools share data automatically.",
    image: "/services/api-gateway-terminal.webp",
    alt: "High-speed API gateway and connected service diagram",
    accent: "#0ea5e9",
    tags: ["REST & GraphQL", "gRPC", "OAuth 2.0", "Event Queues"],
    metric: "Under 15ms Response",
    badge: "FAST API GATEWAY",
  },
  {
    id: "cloud-dev",
    num: "04",
    label: "Cloud-Based Development",
    title: "Cloud-Based Development",
    subtitle: "Scalable Cloud Software",
    desc: "Using cloud platforms to build software that stays fast, accessible from anywhere, and ready to grow.",
    image: "/services/cloud-infrastructure.webp",
    alt: "Cloud server data center and container infrastructure",
    accent: "#06b6d4",
    tags: ["AWS / Azure / GCP", "Kubernetes", "Serverless", "Built-In Security"],
    metric: "99.999% Cloud Uptime",
    badge: "CLOUD-NATIVE CLUSTER",
  },
  {
    id: "legacy-modernization",
    num: "05",
    label: "Legacy System Modernization",
    title: "Legacy System Modernization",
    subtitle: "System Upgrades & Cloud Migration",
    desc: "Upgrading outdated software to improve speed, tighten security, and make future updates much easier.",
    image: "/services/legacy-modernization.webp",
    alt: "Older mainframe upgraded into modern modular cloud servers",
    accent: "#f59e0b",
    tags: ["Modular Upgrade", "Step-by-Step Migration", "Live Data Sync", "Security Hardening"],
    metric: "Zero-Downtime Switch",
    badge: "SYSTEM MODERNIZATION",
  },
  {
    id: "maintenance-support",
    num: "06",
    label: "Software Maintenance & Support",
    title: "Software Maintenance & Support",
    subtitle: "24/7 Reliability & Updates",
    desc: "Providing ongoing support, security patches, and regular updates so your software stays dependable.",
    image: "/services/sre-maintenance-support.webp",
    alt: "24/7 support operations hub with live uptime monitoring",
    accent: "#16a34a",
    tags: ["24/7 Monitoring", "Regular Patching", "Performance Tracking", "15-Min Response SLA"],
    metric: "99.999% Uptime SLA",
    badge: "24/7 SUPPORT HUB",
  },
];

export default function SoftwareIndustriesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  const handleSelect = useCallback((idx) => {
    setActiveIdx(idx);
  }, []);

  return (
    <section
      id="software-development-services"
      style={{
        position: "relative",
        width: "100%",
        background: "linear-gradient(180deg, #ffffff 0%, #f8faff 45%, #eff6ff 100%)",
        color: "#0b1220",
        overflow: "hidden",
        paddingTop: "clamp(6rem, 9.5vh, 8.5rem)",
        paddingBottom: "clamp(5.5rem, 9vh, 8.5rem)",
        scrollMarginTop: "120px",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Space Grotesk', 'Inter', sans-serif",
      }}
    >
      {/* ═══ 1. AMBIENT BACKGROUND SOFT GLOW (ZERO GRID) ═══ */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(22, 87, 255, 0.06) 0%, rgba(56, 189, 248, 0.03) 50%, transparent 75%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ═══ 2. MAIN SECTION WRAPPER ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 5vw, 4rem)",
        }}
      >
        {/* ── HEADER BLOCK ── */}
        <div style={{ maxWidth: "860px", marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
          {/* Main Headline */}
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.015em",
              color: "#0b1220",
              margin: "0 0 0.85rem 0",
            }}
          >
            End-to-End Software{" "}
            <span style={{ color: "#0085B8" }}>
              Development Solutions
            </span>
          </h2>

          <p
            style={{
              fontSize: "clamp(0.98rem, 1.2vw, 1.12rem)",
              lineHeight: 1.65,
              color: "#475569",
              margin: 0,
            }}
          >
            Practical software engineering built to grow with your business. Hover or click any service
            to see how it works.
          </p>
        </div>

        {/* ── 2-COLUMN SHOWCASE: INTERACTIVE LIST (LEFT) & 4K EXPANDED IMAGE (RIGHT) ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(360px, 1fr) minmax(480px, 1.35fr)",
            gap: "clamp(2.5rem, 5vw, 5.5rem)",
            alignItems: "center",
          }}
          className="sd-services-showcase-grid"
        >
          {/* ════ LEFT COLUMN: INTERACTIVE ACCORDION NAV ════ */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SERVICES.map((item, idx) => {
              const isActive = idx === activeIdx;

              return (
                <div
                  key={item.id}
                  style={{
                    position: "relative",
                    borderBottom: "1px solid rgba(22, 87, 255, 0.08)",
                    paddingBlock: isActive ? "1.5rem" : "1.15rem",
                    transition: "padding 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {/* Interactive Header Row */}
                  <div
                    onClick={() => handleSelect(idx)}
                    onMouseEnter={() => handleSelect(idx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1.1rem",
                      cursor: "pointer",
                      userSelect: "none",
                    }}
                  >
                    {/* Monospace Index Number */}
                    <span
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 800,
                        fontFamily: "monospace",
                        color: isActive ? "#1657ff" : "#94a3b8",
                        letterSpacing: "0.08em",
                        transition: "color 0.25s ease",
                        minWidth: "26px",
                      }}
                    >
                      {item.num}
                    </span>

                    {/* Beacon Dot Indicator */}
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: isActive ? "#1657ff" : "transparent",
                        border: `1.5px solid ${isActive ? "#1657ff" : "#cbd5e1"}`,
                        flexShrink: 0,
                        transition: "all 0.25s ease",
                        boxShadow: isActive ? "0 0 10px rgba(22, 87, 255, 0.6)" : "none",
                      }}
                    />

                    {/* Service Title */}
                    <motion.h3
                      animate={{
                        x: isActive ? 6 : 0,
                        color: isActive ? "#0b1220" : "#64748b",
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      style={{
                        fontSize: "clamp(1.18rem, 1.65vw, 1.55rem)",
                        fontWeight: isActive ? 750 : 600,
                        letterSpacing: "-0.025em",
                        margin: 0,
                        flex: 1,
                      }}
                    >
                      {item.title}
                    </motion.h3>
                  </div>

                  {/* ── UNFOLDING CONTENT ── */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: "hidden", paddingLeft: "3.2rem" }}
                      >
                        <div style={{ paddingTop: "0.75rem", paddingBottom: "0.25rem" }}>
                          {/* Description */}
                          <p
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.95rem",
                              lineHeight: 1.65,
                              color: "#334155",
                              margin: 0,
                              maxWidth: "560px",
                            }}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* ════ RIGHT COLUMN: 4K HIGH-DEFINITION IMAGE WITH BACKGROUND & CORNER RADIUS ════ */}
          <div
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Soft Ambient Radial Backlight behind the frame */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "95%",
                height: "95%",
                borderRadius: "36px",
                background:
                  "radial-gradient(circle, rgba(22, 87, 255, 0.16) 0%, rgba(56, 189, 248, 0.06) 50%, transparent 75%)",
                filter: "blur(60px)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            {/* ── EXPANDED 4K IMAGE FRAME WITH CORNER RADIUS & CLEAN PRESENTATION ── */}
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "820px",
                aspectRatio: "16 / 10",
                minHeight: "460px",
                borderRadius: "26px",
                overflow: "hidden",
                border: "1px solid rgba(22, 87, 255, 0.14)",
                boxShadow:
                  "0 30px 80px -15px rgba(22, 87, 255, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.9) inset, 0 10px 30px rgba(11, 18, 32, 0.08)",
                background: "#080e1a",
                zIndex: 2,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                  }}
                >
                  {/* Full Photographic 4K Image with its Complete Background */}
                  <img
                    src={current.image}
                    alt={current.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                      display: "block",
                      imageRendering: "-webkit-optimize-contrast",
                    }}
                  />
                  {/* Subtle edge specular reflection */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "inherit",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      pointerEvents: "none",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 980px) {
          .sd-services-showcase-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
