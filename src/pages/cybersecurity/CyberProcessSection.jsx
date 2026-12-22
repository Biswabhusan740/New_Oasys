import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";

/* ── 4K Photorealistic Lifecycle Phase Images ────────────────── */
import phase1Img from "@/assets/images/cybersecurity/lifecycle-01-assessment.jpg";
import phase2Img from "@/assets/images/cybersecurity/lifecycle-02-testing.jpg";
import phase3Img from "@/assets/images/cybersecurity/lifecycle-03-hardening.jpg";
import phase4Img from "@/assets/images/cybersecurity/lifecycle-04-monitoring.jpg";
import buildingCornerImg from "@/assets/images/cybersecurity/why-oasys-hq.jpg";

/* ── 5-Stage Delivery Methodology Intelligence ──────────────── */
const phases = [
  {
    num: "01",
    label: "Assessment",
    title: "Risk Assessment",
    description:
      "Identify, analyze, and prioritize security risks across your digital landscape.",
    image: phase1Img,
    badge: "THREAT MODELING",
    includes: [
      "External & Internal Attack Surface Discovery",
      "Adversary Threat Vector & Kill-Chain Modeling",
      "Regulatory Compliance Gap Analysis (CERT-In, ISO)",
      "Cloud Infrastructure & IAM Permission Auditing",
      "Microsegmentation & Trust-Boundary Review",
    ],
    deliverables: [
      "Executive Cybersecurity Risk Scorecard",
      "Prioritized CVE Vulnerability Risk Matrix",
      "Technical Remediation & Hardening Roadmap",
      "Attack Surface Topology Map",
    ],
    impact:
      "Provides full visibility over exposed assets and sets an empirical baseline for defense prioritisation.",
  },
  {
    num: "02",
    label: "Testing",
    title: "Security Testing",
    description:
      "Validate defenses through VAPT, vulnerability analysis, and controlled simulations.",
    image: phase2Img,
    badge: "PENETRATION TESTING",
    includes: [
      "Black-Box, Gray-Box & White-Box Penetration Testing",
      "OWASP Top 10 & API Security Vulnerability Testing",
      "Static & Dynamic Code Analysis (SAST / DAST)",
      "Privilege Escalation & Lateral Movement Validation",
      "Social Engineering & Phishing Resilience Exercises",
    ],
    deliverables: [
      "Proof-of-Concept Exploit Demonstration Logs",
      "CVSS v3.1 Severity Scored Bug Register",
      "Zero-Day & Business Logic Flaw Analysis",
      "Developer-Ready Remediation Playbooks",
    ],
    impact:
      "Validates resilience against active zero-day attacks and stops exploitable flaws before deployment.",
  },
  {
    num: "03",
    label: "Hardening",
    title: "Implementation & Hardening",
    description:
      "Deploy, configure, and strengthen systems with zero-trust security controls.",
    image: phase3Img,
    badge: "ZERO-TRUST SECURITY",
    includes: [
      "Zero-Trust Architecture & Micro-Segmentation Setup",
      "IAM, PAM & Multi-Factor Authentication Lockdown",
      "CIS Benchmark Golden Image & Host Hardening",
      "Next-Gen Firewall (NGFW) & WAF Profile Optimization",
      "Automated Patching & Container Runtime Defenses",
    ],
    deliverables: [
      "Zero-Trust Policy Enforcement Matrix",
      "Hardened Server & Infrastructure Golden Configs",
      "WAF & DDoS Mitigation Profile Rulesets",
      "Post-Hardening Verification Attestation",
    ],
    impact:
      "Eliminates misconfigurations and reduces lateral attacker movement risk to near-zero.",
  },
  {
    num: "04",
    label: "Monitoring",
    title: "Monitoring & Incident Response",
    description:
      "24/7 threat monitoring, real-time detection, and rapid containment.",
    image: phase4Img,
    badge: "24/7/365 SOC MONITORING",
    includes: [
      "24/7/365 Security Operations Center (SOC) Vigilance",
      "Cloud-Native SIEM & XDR Alert Monitoring",
      "AI-Powered Behavioral Anomaly & Ransomware Detection",
      "Automated Playbook Execution & Endpoint Quarantine",
      "Dedicated Incident Response War-Room Activation",
    ],
    deliverables: [
      "Real-Time Security Dashboard Access",
      "Mean-Time-To-Detect (MTTD) Under 5 Minutes",
      "Digital Forensics & Root-Cause Incident Reports",
      "Monthly Threat Intelligence & Trend Briefings",
    ],
    impact:
      "Sub-second automated containment halts ransomware and malicious implants before disruption occurs.",
  },
  {
    num: "05",
    label: "Governance",
    title: "Compliance & Governance",
    description:
      "Ensure regulatory compliance, security audits, and continuous governance.",
    badge: "GOVERNANCE & AUDIT",
    /* Rendered with realistic Compliance Audit Checklist */
    isComplianceDoc: true,
    includes: [
      "ISO/IEC 27001:2022 Implementation & Pre-Audit",
      "SOC 2 Type I & Type II Attestation Preparation",
      "CERT-In Empaneled Compliance Verification",
      "GDPR, DPDP Act 2023 & HIPAA Data Privacy Safeguards",
      "Board-Level Cyber Risk & Governance Advisory",
    ],
    deliverables: [
      "Regulatory Audit-Ready Compliance Dossier",
      "Formal Third-Party Attestation Certificates",
      "Executive Board Briefing & Risk Summary",
      "Continuous Compliance Monitoring Schedule",
    ],
    impact:
      "Guarantees regulatory compliance, protects brand reputation, and accelerates enterprise client onboarding.",
  },
];

/* ── Realistic 4K Compliance Audit Document Card (Phase 05) ──── */
function ComplianceAuditCardVisual() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #091326 0%, #0d1e3d 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "1rem",
      }}
    >
      {/* Background ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 70%)",
          filter: "blur(25px)",
        }}
      />

      {/* Realistic Clipboard Sheet */}
      <div
        style={{
          position: "relative",
          width: "92%",
          background: "#ffffff",
          borderRadius: "8px",
          padding: "1.25rem 1.15rem 1.15rem 1.15rem",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
          transform: "rotate(1.5deg)",
        }}
      >
        {/* Silver metal clip at top */}
        <div
          style={{
            position: "absolute",
            top: -10,
            left: "50%",
            transform: "translateX(-50%)",
            width: "55px",
            height: "16px",
            background: "linear-gradient(180deg, #94a3b8 0%, #64748b 100%)",
            borderRadius: "4px 4px 2px 2px",
            border: "1px solid #cbd5e1",
            boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 20, height: 3, background: "#334155", borderRadius: 2 }} />
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "#0f172a",
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            textAlign: "center",
            borderBottom: "1.5px solid #e2e8f0",
            paddingBottom: "0.5rem",
            marginBottom: "0.65rem",
            letterSpacing: "-0.01em",
          }}
        >
          Compliance Audit
        </div>

        {/* Checklist */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {[
            { label: "ISO 27001", checked: true },
            { label: "CERT-In", checked: true },
            { label: "DPDP", checked: true },
            { label: "SOC 2", checked: true },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                fontSize: "0.74rem",
                fontWeight: 700,
                color: "#1e293b",
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              }}
            >
              <div
                style={{
                  width: 15,
                  height: 15,
                  borderRadius: "3px",
                  background: "#22c55e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "10px",
                  fontWeight: 600,
                  boxShadow: "0 1px 3px rgba(34, 197, 94, 0.4)",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Diagonal Executive Pen */}
        <div
          style={{
            position: "absolute",
            right: "-12px",
            bottom: "8px",
            width: "75px",
            height: "6px",
            background: "linear-gradient(90deg, #0f172a 0%, #334155 70%, #94a3b8 100%)",
            borderRadius: "999px",
            transform: "rotate(-32deg)",
            boxShadow: "2px 4px 8px rgba(0,0,0,0.35)",
            border: "0.5px solid rgba(255,255,255,0.4)",
          }}
        />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FOCUSED DETAIL MODAL (Opens on Card Click or Inspect)
   ══════════════════════════════════════════════════════════════════ */
function PhaseDetailModal({ phase, phaseIndex, totalPhases, onClose, onPrev, onNext }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(3, 7, 18, 0.78)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(100%, 860px)",
          background: "#081226",
          borderRadius: "20px",
          border: "1px solid rgba(79, 209, 255, 0.3)",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.75), 0 0 50px rgba(22, 87, 255, 0.25)",
          overflow: "hidden",
          color: "#ffffff",
        }}
      >
        {/* Modal Header Bar */}
        <div
          style={{
            padding: "1.5rem 2rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "linear-gradient(90deg, rgba(22, 87, 255, 0.18) 0%, transparent 100%)",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.68rem",
                fontWeight: 600,
                color: "#38bdf8",
                letterSpacing: "0.16em",
                fontFamily: "monospace",
                textTransform: "uppercase",
                marginBottom: "0.25rem",
              }}
            >
              PHASE {phase.num} // {phase.badge}
            </div>
            <h3
              style={{
                fontSize: "1.65rem",
                fontWeight: 600,
                color: "#ffffff",
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                margin: 0,
              }}
            >
              {phase.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239, 68, 68, 0.25)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)")}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "1.75rem 2rem", maxHeight: "72vh", overflowY: "auto" }}>
          <p style={{ fontSize: "0.98rem", lineHeight: 1.65, color: "rgba(226, 232, 240, 0.9)", margin: "0 0 1.75rem 0" }}>
            {phase.description}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "2rem" }} className="cyber-modal-grid">
            {/* Includes list */}
            <div>
              <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "#38bdf8", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 0.85rem 0", fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}>
                Our Assessment Includes
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {phase.includes.map((inc, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "start", gap: "0.65rem", fontSize: "0.84rem", color: "#cbd5e1", lineHeight: 1.5 }}>
                    <span style={{ color: "#38bdf8", fontWeight: 600, marginTop: "1px" }}>•</span>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables list */}
            <div>
              <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "#22c55e", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 0.85rem 0", fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}>
                Expected Deliverables
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {phase.deliverables.map((del, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "start", gap: "0.65rem", fontSize: "0.84rem", color: "#cbd5e1", lineHeight: 1.5 }}>
                    <span style={{ color: "#22c55e", fontWeight: 600, marginTop: "1px" }}>✓</span>
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Banner */}
          {phase.impact && (
            <div
              style={{
                marginTop: "1.75rem",
                padding: "1rem 1.25rem",
                borderRadius: "10px",
                background: "rgba(22, 87, 255, 0.12)",
                border: "1px solid rgba(79, 209, 255, 0.25)",
                fontSize: "0.84rem",
                color: "#93c5fd",
                lineHeight: 1.6,
              }}
            >
              <strong style={{ color: "#ffffff" }}>Defense Outcome: </strong>
              {phase.impact}
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div
          style={{
            padding: "1.25rem 2rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(4, 9, 22, 0.6)",
          }}
        >
          {/* Previous / Next buttons */}
          <div style={{ display: "flex", gap: "0.65rem" }}>
            <button
              type="button"
              onClick={onPrev}
              style={{
                padding: "0.55rem 1rem",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              ← Previous Phase
            </button>
            <button
              type="button"
              onClick={onNext}
              style={{
                padding: "0.55rem 1rem",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Next Phase →
            </button>
          </div>

          {/* Action CTA */}
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("/contact");
            }}
            style={{
              padding: "0.65rem 1.4rem",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #1657ff 0%, #0070f3 100%)",
              border: "none",
              color: "#ffffff",
              fontSize: "0.84rem",
              fontWeight: 600,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(22, 87, 255, 0.4)",
            }}
          >
            Initiate Phase Assessment →
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN DELIVERY METHODOLOGY SECTION COMPONENT
   Matches exact layout from uploaded screenshot:
   • 5 Dark Cards in a horizontal row
   • Circular connector pills with chevron (>) between cards
   • Active card highlighting (blue border + shadow)
   • Interactive Progress Timeline Bar underneath
   • Fluid responsive stacking
   ══════════════════════════════════════════════════════════════════ */
export default function CyberProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [detailModalPhase, setDetailModalPhase] = useState(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  /* Keyboard navigation for modal */
  useEffect(() => {
    if (detailModalPhase === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDetailModalPhase(null);
      if (e.key === "ArrowLeft") {
        setDetailModalPhase((prev) => (prev > 0 ? prev - 1 : phases.length - 1));
      }
      if (e.key === "ArrowRight") {
        setDetailModalPhase((prev) => (prev < phases.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [detailModalPhase]);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        background: "linear-gradient(180deg, #f8faff 0%, #edf4fe 40%, #f4f8fe 80%, #fbfdff 100%)",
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
          maxWidth: "800px",
          height: "auto",
          opacity: 0.8,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <path
          d="M -60 40 C 180 50, 280 200, 480 150 C 660 100, 780 220, 940 170"
          stroke="url(#processWave1)"
          strokeWidth="1.8"
        />
        <path
          d="M -80 90 C 160 100, 260 250, 460 200 C 640 150, 760 270, 920 220"
          stroke="url(#processWave2)"
          strokeWidth="1.3"
        />
        <defs>
          <linearGradient id="processWave1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="processWave2" x1="0%" y1="20%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#1657ff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
          </linearGradient>
        </defs>
      </svg>

      {/* ── Top-Right Modern Glass Corner Accent ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "35%",
          maxWidth: "480px",
          height: "280px",
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.35,
        }}
      >
        <img
          src={buildingCornerImg}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top right",
            maskImage: "linear-gradient(to bottom left, black 30%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to bottom left, black 30%, transparent 80%)",
          }}
        />
      </div>

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Section Header ── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "48rem",
            marginInline: "auto",
            marginBottom: "3.75rem",
          }}
        >
          {/* Heading: Our Cybersecurity Delivery Lifecycle */}
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)",
              fontWeight: 600,
              color: "#0b1220",
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              margin: "0 0 0.85rem 0",
            }}
          >
            Our Cybersecurity Delivery <span style={{ color: "#1657ff" }}>Lifecycle</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.05rem",
              color: "#5b6472",
              margin: "0 auto",
              fontWeight: 500,
            }}
          >
            From assessment to continuous protection.
          </motion.p>
        </div>

        {/* ── 5 Connected Delivery Cards Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "1.25rem",
            position: "relative",
          }}
          className="cyber-lifecycle-grid"
        >
          {phases.map((phase, i) => {
            const isActive = activeStep === i;

            return (
              <motion.div
                key={phase.num}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  setActiveStep(i);
                }}
                className={`cyber-lifecycle-card ${isActive ? "is-active" : ""}`}
                style={{
                  position: "relative",
                  background: "linear-gradient(180deg, #050d22 0%, #030816 100%)",
                  borderRadius: "20px",
                  overflow: "visible",
                  display: "flex",
                  flexDirection: "column",
                  cursor: "pointer",
                  border: isActive
                    ? "2px solid #1657ff"
                    : "1px solid rgba(22, 87, 255, 0.22)",
                  boxShadow: isActive
                    ? "0 22px 50px -10px rgba(22, 87, 255, 0.45), 0 0 26px rgba(22, 87, 255, 0.35)"
                    : "0 12px 30px -6px rgba(5, 12, 30, 0.35)",
                  transform: isActive && !reduceMotion ? "translateY(-8px)" : "translateY(0)",
                  transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease",
                  minHeight: "410px",
                }}
              >
                {/* ── Circular Connector Pill with Chevron (>) between Cards ── */}
                {i < phases.length - 1 && (
                  <div
                    className="cyber-lifecycle-connector"
                    style={{
                      position: "absolute",
                      right: "-17px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "#ffffff",
                      border: "1.5px solid #dce5ef",
                      boxShadow: "0 4px 12px rgba(15, 23, 42, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#1657ff",
                      zIndex: 10,
                      pointerEvents: "none",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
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

                {/* Card Inner Wrapper for Proper Border Radius Clipping */}
                <div
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  {/* Top Image Half */}
                  <div
                    style={{
                      position: "relative",
                      height: "195px",
                      overflow: "hidden",
                      background: "#081226",
                    }}
                  >
                    {phase.isComplianceDoc ? (
                      <ComplianceAuditCardVisual />
                    ) : (
                      <img
                        src={phase.image}
                        alt={phase.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                          transform: isActive ? "scale(1.08)" : "scale(1)",
                          transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                      />
                    )}

                    {/* Gradient wash from image into text area */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "55px",
                        background: "linear-gradient(to bottom, transparent 0%, #040a1d 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Bottom Text Content */}
                  <div
                    style={{
                      padding: "1.4rem 1.25rem 1.6rem 1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    <div>
                      {/* Big Phase Number */}
                      <div
                        style={{
                          fontSize: "1.65rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                          lineHeight: 1,
                          marginBottom: "0.5rem",
                        }}
                      >
                        {phase.num}
                      </div>

                      {/* Phase Title */}
                      <h3
                        style={{
                          fontSize: "1.02rem",
                          fontWeight: 600,
                          color: "#ffffff",
                          fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                          lineHeight: 1.25,
                          margin: "0 0 0.55rem 0",
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {phase.title}
                      </h3>

                      {/* Phase Description */}
                      <p
                        style={{
                          fontSize: "0.78rem",
                          lineHeight: 1.55,
                          color: "rgba(226, 232, 240, 0.78)",
                          margin: 0,
                        }}
                      >
                        {phase.description}
                      </p>
                    </div>

                    {/* Inspect Details Trigger Link */}
                    <div
                      style={{
                        marginTop: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: isActive ? "#38bdf8" : "rgba(148, 163, 184, 0.8)",
                        transition: "color 0.25s ease",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDetailModalPhase(i);
                      }}
                    >
                      <span>Phase Scope</span>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Interactive Progress Timeline Bar (Underneath the 5 Cards) ── */}
        <div
          style={{
            marginTop: "3.75rem",
            maxWidth: "1080px",
            marginInline: "auto",
            position: "relative",
          }}
          className="cyber-timeline-track-wrap"
        >
          {/* Base Gray Rail */}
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
                width: `${(activeStep / (phases.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 5 Step Nodes on the Timeline Track */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
              marginTop: "-9px",
            }}
          >
            {phases.map((phase, idx) => {
              const isActive = activeStep === idx;
              const isPassed = activeStep >= idx;

              return (
                <div
                  key={phase.num}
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
                      width: isActive ? 20 : 16,
                      height: isActive ? 20 : 16,
                      borderRadius: "50%",
                      background: isActive ? "#1657ff" : isPassed ? "#38bdf8" : "#ffffff",
                      border: isActive
                        ? "3px solid #ffffff"
                        : isPassed
                        ? "2.5px solid #1657ff"
                        : "2px solid #94a3b8",
                      boxShadow: isActive
                        ? "0 0 0 4px rgba(22, 87, 255, 0.25), 0 0 16px rgba(22, 87, 255, 0.6)"
                        : "none",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      marginTop: isActive ? -2 : 0,
                    }}
                  />

                  {/* Label Underneath Node */}
                  <span
                    style={{
                      marginTop: "0.85rem",
                      fontSize: "0.88rem",
                      fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      fontWeight: isActive ? 800 : 600,
                      color: isActive ? "#1657ff" : "#64748b",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {phase.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Focused Phase Detail Modal ── */}
      <AnimatePresence>
        {detailModalPhase !== null && (
          <PhaseDetailModal
            phase={phases[detailModalPhase]}
            phaseIndex={detailModalPhase}
            totalPhases={phases.length}
            onClose={() => setDetailModalPhase(null)}
            onPrev={() =>
              setDetailModalPhase((prev) => (prev > 0 ? prev - 1 : phases.length - 1))
            }
            onNext={() =>
              setDetailModalPhase((prev) => (prev < phases.length - 1 ? prev + 1 : 0))
            }
          />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1100px) {
          .cyber-lifecycle-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1.5rem !important;
          }
          .cyber-lifecycle-connector {
            display: none !important;
          }
        }
        @media (max-width: 720px) {
          .cyber-lifecycle-grid {
            grid-template-columns: 1fr !important;
          }
          .cyber-timeline-track-wrap {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
