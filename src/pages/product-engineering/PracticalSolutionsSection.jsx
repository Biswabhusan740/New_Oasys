import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";

/* ══════════════════════════════════════════════════════════════════════════
   COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES — APPLE-STYLE HARDWARE SHOWCASE
   - Tag: End-to-End Software Development Solutions
   - Title: COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES
   - Photorealistic High-Definition Photography for all 6 Services:
     • Web Application -> Real React Terminal & Code Workstation
     • Mobile Application -> Real Natural Titanium iPhone with Enterprise iOS App
     • API Development -> Real High-Throughput API Gateway Terminal
     • Cloud Development -> Real High-Tech Cloud Computing Data Center
     • Legacy Modernization -> Real Vintage Mainframe to Modular Cloud Server
     • Maintenance & Support -> Real 24/7 SRE Mission Control Operations Center
   ══════════════════════════════════════════════════════════════════════════ */

const SERVICES_DATA = [
  {
    id: "web",
    num: "01",
    label: "Web Application Development",
    title: "Web Application Development.",
    desc: "Building fast, custom web apps designed around your daily workflows and customer needs.",
    image: "/services/web-development-terminal.webp",
    alt: "Developer workstation displaying React code terminal and Vite development server",
    railModes: [
      { id: "react", label: "React & Next.js", title: "Modular Component Code", icon: "react" },
      { id: "speed", label: "PageSpeed 100/100", title: "Fast Global Page Loads", icon: "speed" },
      { id: "desktop", label: "Desktop & Responsive", title: "Works on Every Screen", icon: "desktop" },
      { id: "security", label: "SSL Security", title: "Encrypted Data Protection", icon: "security" },
      { id: "api_link", label: "Modular Design", title: "Flexible Service Layers", icon: "network" },
    ],
  },
  {
    id: "mobile",
    num: "02",
    label: "Mobile Application Development",
    title: "Mobile Application Development.",
    desc: "Building fast, easy-to-use iOS and Android apps that work reliably anywhere.",
    image: "/services/mobile-development-iphone.webp",
    alt: "Natural Titanium iPhone displaying a modern iOS mobile app",
    railModes: [
      { id: "ios", label: "Native iOS / Swift", title: "Clean iOS Design", icon: "apple" },
      { id: "android", label: "Android / Kotlin", title: "Smooth Android Experience", icon: "android" },
      { id: "biometric", label: "Biometric Security", title: "Face ID & Fingerprint Login", icon: "biometric" },
      { id: "offline", label: "Offline Sync", title: "Works Offline & Syncs Later", icon: "offline" },
      { id: "push", label: "Push Notifications", title: "Real-Time User Alerts", icon: "push" },
    ],
  },
  {
    id: "api",
    num: "03",
    label: "API Development & Integration",
    title: "API Development & Integration.",
    desc: "Building secure APIs so your apps, websites, and business tools share data automatically.",
    image: "/services/api-gateway-terminal.webp",
    alt: "API gateway terminal with JSON data and network monitoring",
    railModes: [
      { id: "rest", label: "RESTful Gateway", title: "OpenAPI Standard", icon: "network" },
      { id: "graphql", label: "GraphQL APIs", title: "Flexible Data Queries", icon: "graphql" },
      { id: "grpc", label: "Fast Microservices", title: "Low-Latency Data Transfer", icon: "lightning" },
      { id: "oauth", label: "OAuth 2.0 / JWT", title: "Secure Token Login", icon: "security" },
      { id: "webhook", label: "Event Queues", title: "Real-Time Data Events", icon: "broadcast" },
    ],
  },
  {
    id: "cloud",
    num: "04",
    label: "Cloud-Based Development",
    title: "Cloud-Based Development.",
    desc: "Using AWS, Azure, and Google Cloud to build reliable software that scales with your demand.",
    image: "/services/cloud-infrastructure.webp",
    alt: "Cloud computing data center server infrastructure",
    railModes: [
      { id: "aws", label: "Multi-Cloud Setup", title: "AWS, Azure & Google Cloud", icon: "cloud" },
      { id: "k8s", label: "Kubernetes Clusters", title: "Automated Container Scaling", icon: "k8s" },
      { id: "serverless", label: "Serverless Computing", title: "Pay-As-You-Go Functions", icon: "lightning" },
      { id: "autoscale", label: "Auto-Scaling", title: "Handles Traffic Spikes Easily", icon: "speed" },
      { id: "security", label: "Cloud Security", title: "Built-In Cloud Protection", icon: "security" },
    ],
  },
  {
    id: "legacy",
    num: "05",
    label: "Legacy System Modernization",
    title: "Legacy System Modernization.",
    desc: "Upgrading outdated software to improve speed, security, and compatibility with modern tools.",
    image: "/services/legacy-modernization.webp",
    alt: "Upgrade from older computer mainframe to modern cloud servers",
    railModes: [
      { id: "strangler", label: "Phased Rollout", title: "Zero-Downtime Migration", icon: "network" },
      { id: "decouple", label: "Modular Split", title: "Break Up Older Monoliths", icon: "desktop" },
      { id: "db_mig", label: "Cloud DB Migration", title: "Live Database Sync", icon: "cloud" },
      { id: "cicd", label: "Automated CI/CD", title: "Automated Testing & Releases", icon: "speed" },
      { id: "perf", label: "Faster Performance", title: "Major Speed Improvements", icon: "lightning" },
    ],
  },
  {
    id: "support",
    num: "06",
    label: "Software Maintenance & Support",
    title: "Software Maintenance & Support.",
    desc: "Providing ongoing support, updates, and monitoring to keep your software fast and secure.",
    image: "/services/sre-maintenance-support.webp",
    alt: "24/7 support operations center with monitoring screens",
    railModes: [
      { id: "uptime", label: "99.999% SLA Uptime", title: "Guaranteed High Uptime", icon: "heartbeat" },
      { id: "mttr", label: "15-Min Response SLA", title: "Fast Issue Recovery", icon: "speed" },
      { id: "cve", label: "Zero Known Flaws", title: "Proactive Security Updates", icon: "security" },
      { id: "apm", label: "Live Monitoring", title: "Real-Time Health Tracking", icon: "network" },
      { id: "hotfix", label: "Fast Patch Releases", title: "Updates With Zero Downtime", icon: "desktop" },
    ],
  },
];

function ModeIcon({ type, size = 18 }) {
  switch (type) {
    case "desktop":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case "speed":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 14 4-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(0 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "security":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      );
    case "apple":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-2 .6-2.65 1.35-.58.67-.99 1.74-.88 2.76 1.02.08 2.05-.51 2.6-1.26z" />
        </svg>
      );
    case "android":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="3" />
          <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
        </svg>
      );
    case "biometric":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4" />
          <path d="M5 19.5C5.5 18 6 15 6 12c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2.5-.5 5-1.5 7" />
          <path d="M12 10a2 2 0 0 0-2 2c0 2 1 4 2 5.5" />
        </svg>
      );
    case "push":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
      );
    case "cloud":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.5 19H6a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 9.2a5 5 0 0 1 .5 9.8Z" />
        </svg>
      );
    case "network":
    case "graphql":
    case "k8s":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <circle cx="4" cy="6" r="2" />
          <circle cx="20" cy="6" r="2" />
          <circle cx="4" cy="18" r="2" />
          <circle cx="20" cy="18" r="2" />
          <line x1="6" y1="7" x2="10" y2="10" />
          <line x1="18" y1="7" x2="14" y2="10" />
          <line x1="6" y1="17" x2="10" y2="14" />
          <line x1="18" y1="17" x2="14" y2="14" />
        </svg>
      );
    case "heartbeat":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "lightning":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
}

export default function PracticalSolutionsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [expandedIdx, setExpandedIdx] = useState(null); // Hidden by default; opens on clicking (+)
  const [activeRailIdx, setActiveRailIdx] = useState(0);
  const sectionRef = useRef(null);

  const activeService = SERVICES_DATA[selectedIdx];
  const activeRailMode = activeService.railModes[activeRailIdx] || activeService.railModes[0];

  const handleTogglePill = useCallback((idx) => {
    setSelectedIdx(idx);
    setActiveRailIdx(0);
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  }, []);

  // ── Scroll-Linked Parallax on the Section ──
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const smoothParallaxY = useSpring(scrollParallaxY, { stiffness: 80, damping: 26 });
  const bgFloatY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  // ── Interactive 3D Cursor Parallax on the Device Showcase ──
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6.5, -6.5]), { stiffness: 120, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9.5, 9.5]), { stiffness: 120, damping: 22 });
  const moveX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 22 });
  const moveY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 22 });

  const handlePointerMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  const handlePointerLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const handlePrev = useCallback(() => {
    setSelectedIdx((prev) => (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
    setActiveRailIdx(0);
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIdx((prev) => (prev + 1) % SERVICES_DATA.length);
    setActiveRailIdx(0);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sd-services"
      style={{
        position: "relative",
        width: "100%",
        background: "#000000",
        color: "#ffffff",
        overflow: "hidden",
        paddingTop: "2.5rem",
        paddingBottom: "3rem",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Space Grotesk', sans-serif",
      }}
    >
      {/* ═══ 1. SECTION HEADER ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 4rem)",
          marginBottom: "1.25rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(2rem, 3.8vw, 3.4rem)",
            fontWeight: 800,
            letterSpacing: "0.01em",
            lineHeight: 1.15,
            margin: 0,
            textAlign: "center",
            background: "linear-gradient(135deg, #ffffff 10%, #38bdf8 50%, #1657ff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: "inline-block",
            textShadow: "0 0 35px rgba(22, 87, 255, 0.35)",
          }}
        >
          COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES
        </h2>
      </div>

      {/* ═══ 2. MAIN 3-ZONE APPLE-STYLE LAYOUT ═══ */}
      <div
        style={{
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 4rem)",
          display: "grid",
          gridTemplateColumns: "minmax(330px, 430px) 70px 1fr",
          alignItems: "start",
          gap: "clamp(1rem, 2.5vw, 3rem)",
          position: "relative",
          zIndex: 10,
        }}
      >

        {/* ── ZONE 1: LEFT CONTROLS (NAV CHEVRONS, SERVICE PILLS & DESCRIPTION CARD) ── */}
        <div style={{ display: "flex", gap: "1.2rem", alignItems: "flex-start" }}>
          {/* Vertical Up / Down Navigation Chevrons on Far Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", paddingTop: "0.5rem" }}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Service"
              style={{
                width: "32px",
                height: "32px",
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
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.25)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Service"
              style={{
                width: "32px",
                height: "32px",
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
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.25)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          {/* Feature Pills Column & Floating Description Card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: "100%" }}>
            {SERVICES_DATA.map((service, idx) => {
              const isActive = selectedIdx === idx;
              const isExpanded = expandedIdx === idx;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleTogglePill(idx)}
                  style={{
                    border: "none",
                    outline: "none",
                    cursor: "pointer",
                    padding: "0.6rem 1.25rem 0.6rem 0.85rem",
                    borderRadius: "999px",
                    background: "rgba(255, 255, 255, 0.11)",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    fontSize: "0.94rem",
                    fontWeight: 600,
                    letterSpacing: "0em",
                    backdropFilter: "blur(20px)",
                    boxShadow: isExpanded
                      ? "0 0 0 1px rgba(255, 255, 255, 0.4), 0 4px 18px rgba(0, 0, 0, 0.5)"
                      : isActive
                        ? "0 0 0 1px rgba(255, 255, 255, 0.2)"
                        : "none",
                    transition: "all 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
                    width: "fit-content",
                  }}
                  onMouseEnter={(e) => {
                    if (!isExpanded) e.currentTarget.style.background = "rgba(255, 255, 255, 0.18)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isExpanded) e.currentTarget.style.background = "rgba(255, 255, 255, 0.11)";
                  }}
                  title={isExpanded ? "Click to hide content" : "Click to view content"}
                >
                  {/* Apple-Style Pill Icon: Minus (-) when expanded, Plus (+) when hidden */}
                  {isExpanded ? (
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        background: "#ffffff",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
                      }}
                    >
                      <svg
                        width="9"
                        height="9"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000000"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  ) : (
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        border: "1.5px solid rgba(255, 255, 255, 0.8)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="9"
                        height="9"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  )}
                  <span>{service.label}</span>
                </button>
              );
            })}

            {/* Bottom Dark Frosted Glass Description Card — ONLY SHOWN ON CLICKING PLUS (+) */}
            <AnimatePresence>
              {expandedIdx !== null && (
                <motion.div
                  key={SERVICES_DATA[expandedIdx].id}
                  initial={{ opacity: 0, y: 14, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    marginTop: "1.2rem",
                    maxWidth: "390px",
                    padding: "1.45rem 1.65rem",
                    borderRadius: "24px",
                    background: "rgba(24, 24, 26, 0.88)",
                    backdropFilter: "blur(40px)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "0 24px 48px rgba(0, 0, 0, 0.6)",
                    position: "relative",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedIdx(null)}
                    aria-label="Hide Content"
                    style={{
                      position: "absolute",
                      top: "14px",
                      right: "14px",
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: "rgba(255, 255, 255, 0.12)",
                      border: "none",
                      color: "rgba(255, 255, 255, 0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.24)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)")}
                    title="Hide content"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.94rem",
                      lineHeight: 1.58,
                      color: "rgba(255, 255, 255, 0.78)",
                      letterSpacing: "0em",
                      paddingRight: "1.5rem",
                    }}
                  >
                    <strong style={{ color: "#ffffff", fontWeight: 700, marginRight: "0.4rem" }}>
                      {SERVICES_DATA[expandedIdx].title}
                    </strong>
                    {SERVICES_DATA[expandedIdx].desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── ZONE 2: MIDDLE INTERACTION RAIL (ALIGNED TO REAL DEVICE) ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.25rem",
            paddingTop: "0.25rem",
            zIndex: 15,
          }}
        >
          {activeService.railModes.map((mode, modeIdx) => {
            const isActive = activeRailIdx === modeIdx;

            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveRailIdx(modeIdx)}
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
                  transition: "background 0.22s, color 0.22s, transform 0.2s",
                  boxShadow: isActive ? "0 4px 20px rgba(255, 255, 255, 0.4)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.9)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = "rgba(255, 255, 255, 0.45)";
                }}
                title={mode.label}
              >
                <ModeIcon type={mode.icon} size={20} />
              </button>
            );
          })}
        </div>

        {/* ── ZONE 3: RIGHT 3D MODEL SHOWCASE (BIG HEROIC SIZE WITH 3D PARALLAX) ── */}
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            position: "relative",
            width: "100%",
            height: "clamp(540px, 70vh, 760px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            perspective: "1400px",
            y: smoothParallaxY,
            willChange: "transform",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{
                opacity: 0,
                scale: 0.90,
                y: 35,
                rotateY: 6,
                filter: "blur(12px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                rotateY: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 1.03,
                y: -20,
                filter: "blur(8px)",
              }}
              transition={{
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transformStyle: "preserve-3d",
                x: moveX,
                y: moveY,
                rotateX: rotateX,
                rotateY: rotateY,
                willChange: "transform",
              }}
            >
              {/* High-Resolution 3D Model Display — Expanded Heroic Scale */}
              <motion.img
                src={activeService.image}
                alt={activeService.alt}
                style={{
                  width: "100%",
                  maxWidth: "960px",
                  maxHeight: "clamp(520px, 68vh, 740px)",
                  objectFit: "contain",
                  display: "block",
                  transform: "translateZ(30px)",
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
