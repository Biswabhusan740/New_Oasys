import { useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import cloudImg from "../../../assets/images/journey/journey-cloud.jpg";
import deployImg from "../../../assets/images/deployment/deploy.webp";
import dashImg from "../../../assets/images/journey/journey-dashboard.jpg";
import archImg from "../../../assets/images/blog/architecture-lens.webp";
import secImg from "../../../assets/images/cybersecurity/cloud-security.jpg";
import opsImg from "../../../assets/images/blog/sovereign-ai-center.webp";

/* ── Spotlight Card with Full-Bleed Top Visual & Floating Icon ──────── */
function SpotlightCard({ service, index, inView, reduceMotion }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: 0.08 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? {} : { y: -6, transition: { duration: 0.25 } }}
      style={{
        position: "relative",
        background: "#ffffff",
        borderRadius: "20px",
        border: isHovered ? "1px solid rgba(0, 133, 184, 0.45)" : "1px solid #e2e8f0",
        boxShadow: isHovered
          ? "0 22px 50px -10px rgba(0, 133, 184, 0.16), 0 4px 16px -2px rgba(15, 23, 42, 0.04)"
          : "0 8px 24px -4px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.02)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      {/* ── Top Photographic Banner ── */}
      <div style={{ position: "relative", height: "180px", overflow: "hidden", background: "#0b1324" }}>
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: isHovered ? "scale(1.06)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(11, 19, 36, 0.55) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        {/* Floating Icon Badge */}
        <div
          style={{
            position: "absolute",
            bottom: "0.9rem",
            left: "1.5rem",
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(0, 133, 184, 0.22)",
            boxShadow: "0 6px 16px rgba(11, 19, 36, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0085B8",
            zIndex: 2,
          }}
        >
          {service.icon}
        </div>
      </div>

      {/* ── React-Bits Dynamic Cursor Spotlight Glow ── */}
      {isHovered && !reduceMotion && (
        <div
          style={{
            position: "absolute",
            top: mousePos.y - 120,
            left: mousePos.x - 120,
            width: 240,
            height: 240,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 133, 184, 0.14) 0%, transparent 70%)",
            filter: "blur(30px)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      )}

      {/* Card Body */}
      <div style={{ position: "relative", zIndex: 1, padding: "1.5rem 1.65rem 1.85rem" }}>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.22rem",
            fontWeight: 800,
            color: "#0b1220",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.025em",
            lineHeight: 1.25,
            margin: "0 0 0.65rem 0",
          }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.94rem",
            lineHeight: 1.65,
            color: "#475569",
            margin: 0,
          }}
        >
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CORE CLOUD SERVICES SUITE SECTION
   ══════════════════════════════════════════════════════════════════ */
export default function CloudServicesSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const services = [
    {
      title: "Cloud Setup & Strategy",
      image: cloudImg,
      description:
        "Build a clean, secure cloud foundation across AWS, Azure, or GCP using automated Terraform templates and built-in safety rules.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Zero-Downtime Migration",
      image: deployImg,
      description:
        "Move apps, virtual machines, and databases from your current servers to the cloud safely without interrupting daily business.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M17.5 19H6a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 9.2a5 5 0 0 1 .5 9.8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m9 15 3-3 3 3M12 12v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Cloud Cost Optimization",
      image: dashImg,
      description:
        "Stop paying for unused cloud capacity. We right-size servers, remove idle resources, and apply cloud discount plans automatically.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Kubernetes & DevOps",
      image: archImg,
      description:
        "Modernize older apps into containers managed with Kubernetes (EKS / AKS / GKE) and automated CI/CD release pipelines.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: "Cloud Security & Compliance",
      image: secImg,
      description:
        "Keep cloud data safe with strict user access controls, AWS KMS / Azure Key Vault encryption, and continuous compliance checks.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "24/7 Managed Cloud Operations",
      image: opsImg,
      description:
        "Round-the-clock monitoring, automated backups, security patching, and fast incident response by certified cloud engineers.",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        background: "#ffffff",
        paddingBlock: "clamp(5.5rem, 8.5vw, 8.5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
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
            Our Cloud <span style={{ color: "#1657ff" }}>Services</span>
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
            Complete cloud services designed to give your business high reliability, clear pricing,
            and room to grow.
          </motion.p>
        </div>

        {/* ── 3×2 Spotlight Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.75rem",
          }}
          className="cloud-services-spotlight-grid"
        >
          {services.map((service, idx) => (
            <SpotlightCard
              key={service.title}
              service={service}
              index={idx}
              inView={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .cloud-services-spotlight-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .cloud-services-spotlight-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

