import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/* Asset imports for bundler optimization */
import cloudSecImg from "@/assets/images/cybersecurity/cloud-security.jpg";
import appSecImg from "@/assets/images/cybersecurity/threat-dashboard.jpg";
import endpointSecImg from "@/assets/images/cybersecurity/security-operations-center.jpg";

/* ── 3 Core Capabilities Data (Clean, No Icons) ─────────────── */
const capabilities = [
  {
    id: "cloud",
    title: "Cloud Security",
    metric: "99.99% UPTIME",
    desc: "Multi-cloud workload protection, access controls, container security, automated checks, and cloud DDoS defense built for zero downtime.",
    image: cloudSecImg,
    telemetry: "CSPM • MULTI-CLOUD ACTIVE",
    tags: ["Multi-Cloud", "CSPM", "Container Guard", "DDoS Shield"],
  },
  {
    id: "app",
    title: "Web & Application Security",
    metric: "OWASP TOP 10 HARDENED",
    desc: "Complete VAPT (Vulnerability Assessment & Penetration Testing), secure code audits, Web Application Firewall (WAF) optimization, and proactive API threat protection.",
    image: appSecImg,
    telemetry: "VAPT • ZERO DAY TRIAGE",
    tags: ["Full VAPT", "OWASP Top 10", "WAF Rules", "API Armor"],
  },
  {
    id: "endpoint",
    title: "Endpoint Security",
    metric: "SUB-SECOND ISOLATION",
    desc: "Modern endpoint protection, smart threat detection, zero-day blocking, and live device compliance checks across your organization.",
    image: endpointSecImg,
    telemetry: "EDR/XDR • 24/7 SOC MESH",
    tags: ["XDR / EDR", "Behavioral AI", "Zero-Day Shield", "Asset Lockdown"],
  },
];

/* ── Minimalist Clean Card (No Floating Pills, No Icons) ────── */
function CapabilityCard({ cap, index, inView, reduceMotion }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.12 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        borderRadius: "1.25rem",
        background: "linear-gradient(180deg, rgba(14, 28, 58, 0.65) 0%, rgba(9, 19, 42, 0.75) 100%)",
        border: `1px solid ${isHovered ? "rgba(79, 209, 255, 0.38)" : "rgba(79, 209, 255, 0.14)"}`,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: isHovered
          ? "0 22px 48px -12px rgba(10, 30, 80, 0.55), 0 0 25px rgba(22, 87, 255, 0.2)"
          : "0 10px 30px rgba(4, 10, 25, 0.45)",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ── Top Visual Window: Pure image with gradient fade (No buttons, No icons) ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 195,
          overflow: "hidden",
          background: "#061026",
        }}
      >
        <img
          src={cap.image}
          alt={cap.title}
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: isHovered ? "scale(1.06)" : "scale(1)",
            filter: "brightness(0.95) contrast(1.05)",
          }}
        />

        {/* Gradient vignette into card body */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(9, 19, 42, 0.92) 0%, rgba(9, 19, 42, 0.2) 60%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* ── Card Content ── */}
      <div
        style={{
          padding: "1.6rem 1.6rem 1.6rem",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        <div>
          {/* Title */}
          <h3
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
              lineHeight: 1.3,
              margin: "0 0 0.75rem",
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              letterSpacing: "-0.02em",
              transition: "color 0.25s ease",
              color: isHovered ? "#4fd1ff" : "#ffffff",
            }}
          >
            {cap.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: "0.94rem",
              lineHeight: 1.65,
              color: "#cbd5e1",
              margin: 0,
            }}
          >
            {cap.desc}
          </p>
        </div>
      </div>

      {/* Subtle top-edge accent highlight line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "15%",
          right: "15%",
          height: 1,
          background: isHovered
            ? "linear-gradient(90deg, transparent, #4fd1ff, transparent)"
            : "linear-gradient(90deg, transparent, rgba(79, 209, 255, 0.2), transparent)",
          transition: "background 0.4s ease",
          pointerEvents: "none",
        }}
      />
    </motion.div>
  );
}

/* ── Main Cyber Services Section (Dark Bluish Aesthetic) ─────── */
export default function CyberServicesSection() {
  const sectionRef   = useRef(null);
  const inView       = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        /* Rich dark-bluish gradient background */
        background: "linear-gradient(175deg, #07132b 0%, #0b1c3d 40%, #091734 75%, #050e22 100%)",
        color: "#ffffff",
        position: "relative",
        paddingTop: "6.5rem",
        paddingBottom: "6.5rem",
        overflow: "hidden",
      }}
    >
      {/* ── Deep Ambient Blue Atmosphere ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        {/* Royal blue glow center top */}
        <div
          style={{
            position: "absolute",
            top: "-5%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 850,
            height: 480,
            borderRadius: "50%",
            filter: "blur(140px)",
            opacity: 0.32,
            background: "radial-gradient(ellipse, #1657ff 0%, transparent 70%)",
          }}
        />

        {/* Cyan glow bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "5%",
            width: 600,
            height: 500,
            borderRadius: "50%",
            filter: "blur(140px)",
            opacity: 0.22,
            background: "radial-gradient(circle, #4fd1ff 0%, transparent 70%)",
          }}
        />

        {/* Deep sky glow middle left */}
        <div
          style={{
            position: "absolute",
            top: "35%",
            left: "0%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            filter: "blur(130px)",
            opacity: 0.2,
            background: "radial-gradient(circle, #0091ff 0%, transparent 70%)",
          }}
        />

        {/* Subtle grid lines */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.05,
            backgroundImage: `
              linear-gradient(rgba(79, 209, 255, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(79, 209, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* ── Main Container ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "min(100% - 3rem, 1280px)",
          marginInline: "auto",
        }}
      >
        {/* ── Section Header (No floating pill badge) ── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 760,
            marginInline: "auto",
            marginBottom: "4.5rem",
          }}
        >
          {/* Heading */}
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)",
              fontWeight: 600,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              lineHeight: 1.16,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              margin: "0 0 1.1rem",
            }}
          >
            Fortifying Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ffffff 30%, #4fd1ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Digital Presence
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.7,
              color: "#94a3b8",
              margin: 0,
            }}
          >
            Comprehensive managed cyber defense across infrastructure, applications, and endpoints.
          </motion.p>
        </div>

        {/* ── 3-Column Minimalist Cards Grid (No Icons) ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "2rem",
            alignItems: "stretch",
          }}
        >
          {capabilities.map((cap, i) => (
            <CapabilityCard
              key={cap.id}
              cap={cap}
              index={i}
              inView={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
