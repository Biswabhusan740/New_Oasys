import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* Asset imports for enterprise cybersecurity imagery */
import discoverImg from "@/assets/images/deployment/discover.webp";
import assessImg from "@/assets/images/deployment/assess.webp";
import architectImg from "@/assets/images/deployment/architect.webp";
import buildImg from "@/assets/images/deployment/build.webp";
import integrateImg from "@/assets/images/deployment/integrate.webp";
import validateImg from "@/assets/images/deployment/validate.webp";
import deployImg from "@/assets/images/deployment/deploy.webp";
import optimizeImg from "@/assets/images/deployment/optimize.webp";
import aiMonitoringImg from "@/assets/images/cybersecurity/cyber-monitoring-ai.jpg";
import cloudSecImg from "@/assets/images/cybersecurity/cloud-security.jpg";
import socImg from "@/assets/images/cybersecurity/security-operations-center.jpg";
import threatImg from "@/assets/images/cybersecurity/threat-dashboard.jpg";

/* ══════════════════════════════════════════════════════════════════
   STRATEGY DATA: 12 ENTERPRISE CYBERSECURITY TIERS
   ══════════════════════════════════════════════════════════════════ */
const strategies = [
  {
    number: "01",
    title: "Proactive Security Monitoring",
    tag: "24/7 SOC",
    tagColor: "#22c55e",
    description:
      "Continuous visibility across networks, applications, and endpoints with real-time threat intelligence and intelligent detection mechanisms.",
    image: aiMonitoringImg,
  },
  {
    number: "02",
    title: "Vulnerability Assessment & Penetration Testing",
    tag: "VAPT",
    tagColor: "#1657ff",
    description:
      "Structured ethical hacking and vulnerability evaluations to expose hidden architectural flaws before adversaries exploit them.",
    image: assessImg,
  },
  {
    number: "03",
    title: "Incident Response & Disaster Recovery",
    tag: "RAPID TRIAGE",
    tagColor: "#f97316",
    description:
      "Rapid-response team isolates the threat, stops spread, and restores critical data under strict timelines.",
    image: architectImg,
  },
  {
    number: "04",
    title: "Trusted Cybersecurity Partner",
    tag: "ZERO-TRUST",
    tagColor: "#8b5cf6",
    description:
      "Deep technical governance with evolving defense practices to reduce attack surfaces, ensure regulatory compliance, and safeguard enterprise trust.",
    image: integrateImg,
  },
  {
    number: "05",
    title: "Scalable Security Solutions",
    tag: "ELASTIC DEFENSE",
    tagColor: "#0284c7",
    description:
      "Future-ready cybersecurity architectures that scale elastically as your digital footprint and cloud workloads expand.",
    image: buildImg,
  },
  {
    number: "06",
    title: "Strengthen Your Security with Oasys",
    tag: "360° HARDENING",
    tagColor: "#1657ff",
    description:
      "Partner with Oasys to fortify your perimeter, safeguard data, and build resilient defense postures with continuous monitoring.",
    image: optimizeImg,
  },
  {
    number: "07",
    title: "Proactive Threat Hunting",
    tag: "AI SENTRY",
    tagColor: "#22c55e",
    description:
      "Machine-learning behavioural analytics correlating anomalies across all cloud, on-prem, and hybrid network endpoints.",
    image: threatImg,
  },
  {
    number: "08",
    title: "Multi-Cloud Workload Armor",
    tag: "CSPM SHIELD",
    tagColor: "#1657ff",
    description:
      "Zero-downtime micro-segmentation, Terraform guardrails, and compliance policy enforcement across AWS, Azure, and Google Cloud.",
    image: cloudSecImg,
  },
  {
    number: "09",
    title: "24/7 SOC Monitoring Network",
    tag: "SIEM & XDR",
    tagColor: "#f97316",
    description:
      "Centralized log ingestion and digital forensics war room mobilization ready for sub-second threat containment.",
    image: socImg,
  },
  {
    number: "10",
    title: "Post-Quantum Cryptography",
    tag: "QUANTUM PROOF",
    tagColor: "#8b5cf6",
    description:
      "NIST-standardized lattice-based key exchange algorithms defending state secrets and long-life archives against decryption.",
    image: validateImg,
  },
  {
    number: "11",
    title: "Continuous Identity Governance",
    tag: "IAM / PAM",
    tagColor: "#0284c7",
    description:
      "Just-in-time credential access, biometric FIDO2 authentication, and automated session isolation across high-privilege domains.",
    image: deployImg,
  },
  {
    number: "12",
    title: "Regulatory Audit Compliance",
    tag: "CERT-IN / DPDP",
    tagColor: "#1657ff",
    description:
      "Verifiable attestation dossiers guaranteeing full compliance with India's DPDP Act 2023, ISO 27001:2022, and SOC 2 Type II.",
    image: discoverImg,
  },
];

/* 4 Columns with 3 Cards each */
const col1 = [strategies[0], strategies[1], strategies[2]];
const col2 = [strategies[3], strategies[4], strategies[5]];
const col3 = [strategies[6], strategies[7], strategies[8]];
const col4 = [strategies[9], strategies[10], strategies[11]];

/* ── Strategy Card Component ────────────────────────────────── */
function StrategyCard({ item }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "3/4",
        minHeight: "330px",
        overflow: "hidden",
        borderRadius: "1.25rem",
        boxShadow: hovered
          ? "0 20px 40px -10px rgba(22, 87, 255, 0.35), 0 0 24px rgba(56, 189, 248, 0.25)"
          : "0 10px 25px -5px rgba(15, 23, 42, 0.15)",
        cursor: "pointer",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          transform: hovered ? "scale(1.08)" : "scale(1)",
          transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      {/* Atmospheric Contrast Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(3, 7, 24, 0.94) 0%, rgba(3, 7, 24, 0.45) 45%, rgba(3, 7, 24, 0.1) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Bottom Content Body */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          insetInline: 0,
          padding: "1.25rem",
          zIndex: 2,
        }}
      >
        <h3
          style={{
            fontSize: "1.02rem",
            fontWeight: 600,
            lineHeight: 1.3,
            color: hovered ? "#38bdf8" : "#ffffff",
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            letterSpacing: "-0.015em",
            margin: "0 0 0.45rem",
            transition: "color 0.25s ease",
          }}
        >
          {item.title}
        </h3>

        {/* Animated Description Drawer */}
        <div
          style={{
            maxHeight: hovered ? "6rem" : "0",
            opacity: hovered ? 1 : 0,
            overflow: "hidden",
            transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              lineHeight: 1.55,
              color: "rgba(226, 232, 240, 0.9)",
              margin: 0,
              fontWeight: 400,
            }}
          >
            {item.description}
          </p>
        </div>
      </div>

      {/* Glowing Neon Border on Hover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "1.25rem",
          border: hovered
            ? "1.5px solid rgba(56, 189, 248, 0.65)"
            : "1.5px solid rgba(255, 255, 255, 0.12)",
          boxShadow: hovered ? "inset 0 0 24px rgba(56, 189, 248, 0.2)" : "none",
          transition: "all 0.3s ease",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

/* ── Parallax Column Component ──────────────────────────────── */
const Column = ({ items, y, topOffset, columnClass = "" }) => {
  return (
    <motion.div
      className={columnClass}
      style={{
        y,
        top: topOffset,
        position: "relative",
        display: "flex",
        height: "100%",
        width: "25%",
        minWidth: "250px",
        flexDirection: "column",
        gap: "clamp(1rem, 2vw, 2.5rem)",
      }}
    >
      {items.map((item, i) => (
        <StrategyCard key={`${item.number}-${i}`} item={item} />
      ))}
    </motion.div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   MASTER SECTION: OLIVIER LAROSE PARALLAX MATRIX
   ══════════════════════════════════════════════════════════════════ */
export default function CyberStrategiesSection() {
  const gallery = useRef(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  /* Parallax scroll progress linked to gallery container */
  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;

  /* Differential Parallax Speeds matching exact Olivier Larose / Skiper30 specs */
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);

  useEffect(() => {
    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="strategies"
      style={{
        position: "relative",
        background: "linear-gradient(180deg, #edf4ff 0%, #d8e8fe 25%, #e6f1fe 55%, #edf5ff 85%, #f7faff 100%)",
        color: "#0b1220",
        overflow: "hidden",
        paddingTop: "6.5rem",
        paddingBottom: "5.5rem",
      }}
    >
      {/* Background Ambient Grid & Radial Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          backgroundImage:
            "linear-gradient(rgba(22, 87, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 87, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 850,
          height: 480,
          borderRadius: "50%",
          filter: "blur(130px)",
          opacity: 0.28,
          background: "radial-gradient(ellipse, #1657ff 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── Section Header ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          maxWidth: "52rem",
          marginInline: "auto",
          marginBottom: "3.5rem",
          paddingInline: "1.5rem",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          style={{
            fontSize: "clamp(2.3rem, 4.4vw, 3.8rem)",
            fontWeight: 600,
            color: "#0b1220",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            margin: "0 0 1rem",
          }}
        >
          Cutting-Edge{" "}
          <span
            style={{
              color: "#1657ff",
              textShadow: "0 0 28px rgba(22, 87, 255, 0.25)",
            }}
          >
            Cybersecurity
          </span>{" "}
          Strategies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.7,
            color: "#475569",
            margin: "0 auto",
            maxWidth: "42rem",
          }}
        >
          Multi-tiered safeguards and customized intelligence frameworks engineered to outmaneuver modern threat actors, secure critical assets, and ensure zero-trust compliance.
        </motion.p>
      </div>

      {/* Responsive Breakpoint Overrides for Mobile / Tablet */}
      <style>{`
        @media (max-width: 640px) {
          .parallax-col-3, .parallax-col-4 {
            display: none !important;
          }
          .parallax-gallery-container {
            gap: 1rem !important;
            padding-inline: 1rem !important;
            height: 150vh !important;
          }
        }
        @media (min-width: 641px) and (max-width: 1024px) {
          .parallax-col-4 {
            display: none !important;
          }
          .parallax-gallery-container {
            gap: 1.25rem !important;
            padding-inline: 1.5rem !important;
            height: 160vh !important;
          }
        }
      `}</style>

      {/* ══════════════════════════════════════════════════════════
          OLIVIER LAROSE 4-COLUMN PARALLAX GALLERY
          ══════════════════════════════════════════════════════════ */}
      <div
        ref={gallery}
        className="parallax-gallery-container"
        style={{
          position: "relative",
          boxSizing: "border-box",
          display: "flex",
          height: "175vh",
          gap: "clamp(1rem, 2vw, 2.5rem)",
          overflow: "hidden",
          paddingInline: "clamp(1rem, 2.5vw, 3rem)",
          width: "100%",
          maxWidth: "1680px",
          marginInline: "auto",
          zIndex: 1,
        }}
      >
        <Column
          items={col1}
          y={y}
          topOffset="-45%"
          columnClass="parallax-col-1"
        />
        <Column
          items={col2}
          y={y2}
          topOffset="-95%"
          columnClass="parallax-col-2"
        />
        <Column
          items={col3}
          y={y3}
          topOffset="-45%"
          columnClass="parallax-col-3"
        />
        <Column
          items={col4}
          y={y4}
          topOffset="-75%"
          columnClass="parallax-col-4"
        />
      </div>
    </section>
  );
}
