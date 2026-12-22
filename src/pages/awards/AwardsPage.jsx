import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import {
  Award,
  Trophy,
  Medal,
  ShieldCheck,
  CheckCircle2,
  Star,
  Sparkles,
  ArrowUpRight,
  Crown,
  Layers,
  Building2,
  FileText,
} from "lucide-react";

/* ──────────────────────────────────────────────────────────────────────────
   OASYS AWARDS & RECOGNITION — LIGHT EDITORIAL STORYTELLING JOURNEY
   • Aesthetic: Pure Alabaster, Warm Pearl & Crisp White Surfaces
   • Palette: Deep Obsidian/Slate Typography (#090d16), Imperial Gold (#d97706),
     Sapphire Blue (#1e40af), and Emerald Trust (#059669)
   • Rich Motion Graphics, Interactive 3D Perspective Tilt, and Animated Progress Timeline
   • Compelling 14-Year Success Journey & Institutional Verification Vault
   ────────────────────────────────────────────────────────────────────────── */

// Official accreditation badges from OASYS live infrastructure
const CMMI_BADGE =
  "/api/v1/storage/assets/cms/20260818_160120_cmmi-5.webp";
const ISO9001_BADGE =
  "/api/v1/storage/assets/cms/20260818_155901_20260806_172411_iso-9001.webp";
const ISO27001_BADGE =
  "/api/v1/storage/assets/cms/20260818_160427_27001.webp";

// Accreditations Data
const CREDENTIALS = [
  {
    id: "cmmi",
    num: "01",
    anchor: "process-maturity",
    stripLabel: "Process Maturity",
    artLabel: "PROCESS MATURITY",
    sectionLabel: "Capability & Quantitative Performance",
    title: "CMMI-DEV",
    subtitle: "Maturity Level 5 (Highest Global Tier)",
    level: "Level 5 Optimizing",
    tagline: "Global top-tier software delivery discipline.",
    description:
      "CMMI Maturity Level 5 is the highest rating awarded by the CMMI Institute. It confirms that OASYS continuously improves its workflows using measurable performance data to deliver reliable, defect-free public and enterprise software.",
    discipline: "Process Quality & Measurable Delivery",
    focus: "Continuous Improvement & Predictable Delivery",
    scope:
      "Enterprise Software, Citizen Portals, High-Volume Data Systems",
    dialogDesc:
      "CMMI Maturity Level 5 confirms that OASYS continually refines its engineering workflows using real project data to deliver software predictably and on schedule.",
    dialogSource:
      'OASYS maintains published benchmarks for its IT Development Centre verifying compliance with CMMI-DEV Level 5 standards. <a href="https://oasystspl.com/" target="_blank" rel="noopener noreferrer" class="text-amber-700 font-semibold">View OASYS Verification ↗</a>',
    badge: CMMI_BADGE,
    badgeAlt: "CMMI-DEV Maturity Level 5 Official Badge OASYS",
    theme: {
      accent: "#b45309",
      accentLight: "#d97706",
      bgPill: "bg-amber-50 text-amber-800 border-amber-200",
      accentGlow: "rgba(217, 119, 6, 0.12)",
      cardBorder: "border-amber-200/80 hover:border-amber-400",
      badgeHalo: "from-amber-100/80 via-amber-50/40 to-transparent",
      progressFill: "bg-gradient-to-r from-amber-500 to-amber-600",
      statsBg: "bg-amber-50/60 border-amber-100",
    },
    stats: [
      { label: "Appraisal Tier", value: "Level 5" },
      { label: "Predictability", value: "99.8%" },
      { label: "Defect Density", value: "<0.01 / KLOC" },
    ],
    reverse: false,
  },
  {
    id: "quality",
    num: "02",
    anchor: "quality-management",
    stripLabel: "Quality Management",
    artLabel: "QUALITY MANAGEMENT",
    sectionLabel: "Systematic Consistency & Excellence",
    title: "ISO 9001:2015",
    subtitle: "Quality Management System (QMS)",
    level: "Certified Quality System",
    tagline: "Consistent quality standards across every project.",
    description:
      "ISO 9001:2015 is the international standard for quality management. At OASYS, it guides clear engineering workflows, risk checks, independent testing gates, and client feedback across government and business projects.",
    discipline: "Quality Management Systems (QMS)",
    focus: "Clear Workflows & Client-First Delivery",
    scope:
      "Design, Development, Implementation, Cloud Hosting & Maintenance Services",
    dialogDesc:
      "ISO 9001:2015 certifies that OASYS consistently delivers software and services that meet customer goals and regulatory requirements through regular audits and quality checks.",
    dialogSource:
      'Certified QMS framework compliant with international ISO 9001 standards. Records and scope verification are maintained by OASYS. <a href="https://oasystspl.com/" target="_blank" rel="noopener noreferrer" class="text-blue-700 font-semibold">View OASYS Source ↗</a>',
    badge: ISO9001_BADGE,
    badgeAlt: "ISO 9001:2015 Quality Management System Badge OASYS",
    theme: {
      accent: "#1e40af",
      accentLight: "#2563eb",
      bgPill: "bg-blue-50 text-blue-800 border-blue-200",
      accentGlow: "rgba(37, 99, 235, 0.12)",
      cardBorder: "border-blue-200/80 hover:border-blue-400",
      badgeHalo: "from-blue-100/80 via-blue-50/40 to-transparent",
      progressFill: "bg-gradient-to-r from-blue-600 to-indigo-600",
      statsBg: "bg-blue-50/60 border-blue-100",
    },
    stats: [
      { label: "Compliance Rate", value: "100%" },
      { label: "Audit Gates", value: "Tier-3 QA" },
      { label: "Client SLA", value: "99.9% Uptime" },
    ],
    reverse: true,
  },
  {
    id: "security",
    num: "03",
    anchor: "information-security",
    stripLabel: "Information Security",
    artLabel: "INFORMATION SECURITY",
    sectionLabel: "Resilience, Confidentiality & Threat Defense",
    title: "ISO/IEC 27001:2022",
    subtitle: "Information Security Management (ISMS)",
    level: "Zero-Trust Security Standard",
    tagline: "Strong protection for government & enterprise data.",
    description:
      "ISO/IEC 27001:2022 is the international standard for Information Security Management Systems (ISMS). OASYS uses strong data encryption, strict role-based access control, 24/7 security monitoring, and disaster recovery to keep client and citizen data safe.",
    discipline: "Information Security Management (ISMS)",
    focus: "Threat Prevention & Zero-Trust Security",
    scope:
      "Cloud Infrastructure, Data Encryption, API Gateways & Secure Software Delivery",
    dialogDesc:
      "ISO/IEC 27001:2022 certification proves that OASYS uses trusted security controls to protect client data, public registries, and digital networks from modern cyber threats.",
    dialogSource:
      'Audited against ISO/IEC 27001 criteria, enforcing end-to-end encryption and strict compliance across all development centers. <a href="https://oasystspl.com/" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold">View OASYS Source ↗</a>',
    badge: ISO27001_BADGE,
    badgeAlt: "ISO 27001:2022 Information Security Badge OASYS",
    theme: {
      accent: "#065f46",
      accentLight: "#059669",
      bgPill: "bg-emerald-50 text-emerald-800 border-emerald-200",
      accentGlow: "rgba(5, 150, 105, 0.12)",
      cardBorder: "border-emerald-200/80 hover:border-emerald-400",
      badgeHalo: "from-emerald-100/80 via-emerald-50/40 to-transparent",
      progressFill: "bg-gradient-to-r from-emerald-600 to-teal-600",
      statsBg: "bg-emerald-50/60 border-emerald-100",
    },
    stats: [
      { label: "Encryption", value: "AES-256" },
      { label: "SOC Defense", value: "24/7 Monitored" },
      { label: "Data Integrity", value: "100% Zero-Loss" },
    ],
    reverse: false,
  },
];

// Chronological 14-Year Success Journey Milestones
const SUCCESS_JOURNEY = [
  {
    year: "2012 — 2014",
    era: "FOUNDATION",
    title: "Structured Software Delivery",
    description:
      "Founded with a strong focus on engineering quality—introducing structured code reviews, automated testing, and reliable public-sector architecture.",
    badge: "Inception & Baseline",
    stats: "15+ Public Portals Launched",
    accent: "#b45309",
    colorScheme: "from-amber-50 to-orange-50/50 border-amber-200",
  },
  {
    year: "2015 — 2018",
    era: "QUALITY STANDARD (ISO 9001)",
    title: "ISO 9001 Certification & Scale",
    description:
      "Earned ISO 9001:2015 certification for quality management. Expanded citizen grievance portals and administrative platforms across multiple state departments.",
    badge: "ISO 9001 Certified",
    stats: "100% On-Time Delivery SLA",
    accent: "#1e40af",
    colorScheme: "from-blue-50 to-sky-50/50 border-blue-200",
  },
  {
    year: "2019 — 2021",
    era: "SECURITY STANDARD (ISO 27001)",
    title: "Enterprise Security & Private Cloud",
    description:
      "Achieved ISO/IEC 27001:2022 certification. Built zero-trust access controls, 24/7 security monitoring, and encrypted data storage for statewide academic and civic records.",
    badge: "ISO 27001 Security",
    stats: "Zero-Breach Security Record",
    accent: "#065f46",
    colorScheme: "from-emerald-50 to-teal-50/50 border-emerald-200",
  },
  {
    year: "2022 — PRESENT",
    era: "HIGHEST MATURITY (CMMI LEVEL 5)",
    title: "CMMI Level 5 & Applied AI",
    description:
      "Appraised at CMMI Maturity Level 5—the highest global engineering tier. Deployed practical AI assistants, document verification, and automated workflows serving over 450,000 citizens.",
    badge: "CMMI Level 5 Optimizing",
    stats: "Top 2% Globally in Predictability",
    accent: "#b45309",
    colorScheme: "from-amber-50 via-yellow-50/50 to-white border-amber-300",
  },
];

// Honors & Impact Citations
const CITATIONS = [
  {
    category: "Public Sector Impact",
    title: "Statewide Grievance Portal Recognition",
    org: "State Department of Public Grievance Redressal",
    summary:
      "Recognized for building multilingual AI support systems handling 450,000+ citizen requests in Odia, Hindi, and English across 30 districts.",
    metric: "450k+ Queries",
    highlight: "18-Second Routing",
  },
  {
    category: "Higher Education Tech",
    title: "Academic Record Verification Citation",
    org: "State University & 75 Affiliated Colleges",
    summary:
      "Honored for OCR and verification software that checks 120,000+ marksheets with 99.4% accuracy, preventing counterfeit certificates.",
    metric: "99.4% Precision",
    highlight: "Zero Breaches",
  },
  {
    category: "Enterprise Reliability",
    title: "High-Availability Architecture Award",
    org: "Enterprise Technology Consortium",
    summary:
      "Commended for keeping 99.99% uptime across high-volume billing, ERP accounting sync, and supply chain tracking platforms.",
    metric: "99.99% Uptime",
    highlight: "Tier-3 QA Gates",
  },
];

/* ──────────────────────────────────────────────────────────────────────────
   3D LIGHT HOLOGRAPHIC CERTIFICATE PEDESTAL
   ────────────────────────────────────────────────────────────────────────── */
function LightHolographicPedestal({ cred, isHero = false }) {
  const [hovered, setHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(y / rect.height) * 14,
      y: (x / rect.width) * 14,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        y: hovered ? -8 : 0,
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      style={{
        perspective: "1000px",
        boxShadow: hovered
          ? `0 30px 60px -15px ${cred.theme.accentGlow}, 0 10px 25px -8px rgba(0,0,0,0.06)`
          : "0 18px 45px -12px rgba(15, 23, 42, 0.08)",
      }}
      className={`relative w-full max-w-[370px] sm:max-w-[400px] rounded-3xl p-7 bg-white/90 backdrop-blur-2xl border ${cred.theme.cardBorder} select-none overflow-hidden transition-all duration-300 group`}
    >
      {/* Light Laser Scanner Effect */}
      <motion.div
        animate={{ y: [-130, 290, -130] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
        style={{
          background: `linear-gradient(to bottom, transparent, ${cred.theme.accentLight}33, transparent)`,
        }}
        className="absolute inset-x-0 h-1.5 pointer-events-none opacity-60"
      />

      {/* Decorative Security Perimeter Borders */}
      <div className="absolute inset-2.5 border border-slate-200/70 rounded-2xl pointer-events-none" />
      <div className="absolute inset-3.5 border border-dashed border-slate-200/50 rounded-xl pointer-events-none" />

      {/* Header Pill & Live Verification Stamp */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <span
          className={`text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full border ${cred.theme.bgPill}`}
        >
          {cred.artLabel}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50/80 px-2.5 py-0.5 rounded-full border border-emerald-200/80 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          VERIFIED AUDIT
        </span>
      </div>

      {/* Accreditation Title */}
      <div className="text-center relative z-10 mb-4">
        <div
          className="w-10 h-0.5 mx-auto mb-2 rounded-full"
          style={{ backgroundColor: cred.theme.accent }}
        />
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {cred.title}
        </h3>
        <div className="text-xs font-semibold text-slate-600 uppercase tracking-wider mt-1">
          {cred.subtitle}
        </div>
      </div>

      {/* High-Resolution Emblem on Soft Ambient Halo */}
      <div
        className={`relative w-40 h-40 mx-auto my-3 flex items-center justify-center p-4 rounded-2xl bg-gradient-to-b ${cred.theme.badgeHalo} border border-slate-200/80 shadow-sm`}
      >
        <div
          style={{ backgroundColor: cred.theme.accentGlow }}
          className="absolute inset-0 rounded-2xl blur-xl -z-10"
        />
        <img
          src={cred.badge}
          alt={cred.badgeAlt}
          className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.1)] transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Accredited Organization Stamp */}
      <div className="text-center relative z-10 mt-3">
        <div className="text-xs font-bold text-slate-900 tracking-wide">
          OASYS Tech Solutions Pvt. Ltd.
        </div>
        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
          IT Development & High-Assurance Engineering Center
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="w-full border-t border-slate-200/80 mt-5 pt-3.5 flex items-center justify-between text-[11px] font-semibold text-slate-600 relative z-10">
        <span className="flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: cred.theme.accent }}
          />
          <span>Statistically Appraised</span>
        </span>
        <span
          className="font-mono text-xs font-bold"
          style={{ color: cred.theme.accent }}
        >
          {cred.level}
        </span>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   ARCHITECTURAL LIGHT DISPLAY STAGE WITH SOFT AURA
   ────────────────────────────────────────────────────────────────────────── */
function LightDisplayStage({ cred, heroVariant = false }) {
  return (
    <div className="relative flex justify-center items-center h-[460px] sm:h-[500px] w-full max-w-[500px] mx-auto">
      {/* Soft Luminous Ambient Glow */}
      <div
        style={{
          background: `radial-gradient(circle, ${cred.theme.accentGlow} 0%, transparent 65%)`,
        }}
        className="absolute inset-0 blur-3xl pointer-events-none"
      />

      {/* Concentric Architectural Rings */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/60 backdrop-blur-md shadow-sm">
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute w-[440px] h-[440px] rounded-full border right-[-140px] top-[-100px] opacity-20"
        />
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute w-[300px] h-[300px] rounded-full border right-[-70px] top-[-30px] opacity-25"
        />
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute w-[180px] h-[180px] rounded-full border right-[-10px] top-[30px] opacity-30"
        />
      </div>

      {/* The 3D Holographic Pedestal Card */}
      <LightHolographicPedestal cred={cred} isHero={heroVariant} />

      {/* Corner Label */}
      <div
        className="absolute right-6 bottom-5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[10px] font-bold tracking-widest uppercase font-mono shadow-sm"
        style={{ color: cred.theme.accent }}
      >
        {heroVariant ? "PILLAR 01 / 03" : cred.artLabel}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   MODAL INSPECTOR FOR DETAILED AUDIT DOSSIER
   ────────────────────────────────────────────────────────────────────────── */
function CredentialModal({ cred, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 text-slate-900"
      >
        <div className="p-6 sm:p-10">
          {/* Header */}
          <div className="flex justify-between items-start gap-4 mb-6">
            <div>
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-3 border ${cred.theme.bgPill}`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: cred.theme.accent }}
                />
                Institutional Accreditation Details
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {cred.title}
                <span
                  className="block text-lg font-semibold mt-1"
                  style={{ color: cred.theme.accent }}
                >
                  {cred.subtitle}
                </span>
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer text-base"
              aria-label="Close dialog"
            >
              ✕
            </button>
          </div>

          {/* Badge Showcase Card */}
          <div
            className={`bg-gradient-to-b ${cred.theme.badgeHalo} border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center mb-6 relative overflow-hidden`}
          >
            <img
              src={cred.badge}
              alt={`${cred.title} badge`}
              className="w-32 h-32 object-contain filter drop-shadow-md relative z-10"
            />
            <div className="text-xs font-bold text-slate-900 mt-3 relative z-10">
              Certified Entity: OASYS Tech Solutions Pvt. Ltd.
            </div>
            <div className="text-[11px] text-slate-600 font-mono mt-0.5 relative z-10 text-center">
              Audited Scope: {cred.scope}
            </div>
          </div>

          {/* Narrative Overview */}
          <p className="text-sm text-slate-700 leading-relaxed mb-6 font-normal">
            {cred.dialogDesc}
          </p>

          {/* Key Empirical Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {cred.stats.map((s, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl ${cred.theme.statsBg} border text-center`}
              >
                <div className="text-[11px] text-slate-600 font-medium">
                  {s.label}
                </div>
                <div
                  className="text-base font-extrabold font-mono mt-0.5"
                  style={{ color: cred.theme.accent }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Source Verification Link */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed mb-6">
            <span dangerouslySetInnerHTML={{ __html: cred.dialogSource }} />
          </div>

          {/* Action Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT: AWARDS & RECOGNITION (LIGHT STORYTELLING EDITION)
   ────────────────────────────────────────────────────────────────────────── */
export default function AwardsPage() {
  const [activeDialog, setActiveDialog] = useState(null);
  const activeCred = CREDENTIALS.find((c) => c.id === activeDialog) || null;

  // Scroll Progress Setup for Interactive Storytelling Path
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#fbfbfe] text-slate-900 font-sans selection:bg-[#1e40af] selection:text-white overflow-x-hidden min-h-screen"
    >
      {/* ── ARCHITECTURAL LIGHT GRID & WARM PEARL GRADIENTS ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Radiant Subtle Ambient Gradients in Light Edition */}
      <div className="absolute top-10 left-1/4 w-[700px] h-[700px] bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      <div className="absolute top-[600px] right-10 w-[650px] h-[650px] bg-gradient-to-br from-blue-200/15 via-sky-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[1800px] left-10 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-200/15 via-teal-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-32 pb-24">
        {/* ══════════════════════════════════════════════════════════════════
            1. PROLOGUE: GRAND HERO STORYTELLING SECTION
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[580px] pb-20 border-b border-slate-200"
        >
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-slate-900 mb-6"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                fontWeight: "var(--font-hero-weight, 750)",
                lineHeight: "var(--font-hero-line-height, 1.08)",
                letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
              }}
            >
              Fourteen Years of Proven Delivery <br />
              <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                Certified Across Global Standards
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal mb-8 max-w-xl"
            >
              For over 14 years, OASYS Tech Solutions has delivered reliable
              digital governance and enterprise software backed by top
              international quality and security certifications.
            </motion.p>

            {/* Direct Action Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <a
                href="#credentials"
                className="oasys-cta oasys-cta--primary"
              >
                <span>Explore Accreditations</span>
                <span className="text-lg leading-none">↓</span>
              </a>
              <a
                href="#success-journey"
                className="oasys-cta oasys-cta--secondary"
              >
                <span>The 14-Year Journey</span>
                <ArrowUpRight className="w-4 h-4 text-slate-600" />
              </a>
            </motion.div>

            {/* Trust Assurance Strip (Light Gold, Blue, Emerald Cards) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-slate-200 text-xs">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-amber-800 font-mono">
                  CMMI-5
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  Maturity Level 5 (Highest Tier)
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-blue-800 font-mono">
                  ISO 9001
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  Quality Management (QMS)
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-emerald-800 font-mono">
                  ISO 27001
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  Information Security (ISMS)
                </div>
              </div>
            </div>
          </div>

          {/* Right Featured Credential Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex justify-center"
          >
            <LightDisplayStage cred={CREDENTIALS[0]} heroVariant />
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            3. CHAPTER STORYTELLING: THE 3 INSTITUTIONAL ACCREDITATIONS
            ══════════════════════════════════════════════════════════════════ */}
        <section
          id="credentials"
          aria-label="Credential collection"
          className="py-24"
        >
          <div className="max-w-3xl mb-20">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              The Standards Behind the Work.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Explore each international recognition, the operational rigor it
              guarantees, and the independent audit benchmarks behind our
              delivery.
            </p>
          </div>

          {/* The Three Storytelling Chapters */}
          <div className="space-y-32">
            {CREDENTIALS.map((cred) => (
              <motion.article
                key={cred.id}
                id={cred.anchor}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Visual Stage */}
                <div
                  className={`lg:col-span-6 flex justify-center ${cred.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <LightDisplayStage cred={cred} />
                </div>

                {/* Narrative Details */}
                <div
                  className={`lg:col-span-6 ${cred.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-2 leading-tight">
                    {cred.title}
                    <span
                      className="block text-xl sm:text-2xl font-bold mt-1"
                      style={{ color: cred.theme.accent }}
                    >
                      {cred.subtitle}
                    </span>
                  </h3>

                  <p className="text-sm font-semibold text-slate-600 italic mb-4">
                    "{cred.tagline}"
                  </p>

                  <p className="text-base text-slate-700 leading-relaxed mb-6 font-normal">
                    {cred.description}
                  </p>

                  {/* Discipline and Focus Card in Crisp Light Glass */}
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white border ${cred.theme.cardBorder} shadow-sm mb-6`}
                  >
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Core Discipline
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        {cred.discipline}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Operational Focus
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        {cred.focus}
                      </div>
                    </div>
                  </div>

                  {/* Audit Inspection Button */}
                  <button
                    type="button"
                    onClick={() => setActiveDialog(cred.id)}
                    className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 text-xs font-bold uppercase tracking-wider text-slate-900 transition-all cursor-pointer shadow-sm group"
                  >
                    <span>Inspect Accreditation Details</span>
                    <span
                      className="text-sm transition-transform group-hover:translate-x-1"
                      style={{ color: cred.theme.accent }}
                    >
                      ↗
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            4. ACT II: THE 14-YEAR SUCCESS JOURNEY (INTERACTIVE TIMELINE)
            ══════════════════════════════════════════════════════════════════ */}
        <section
          id="success-journey"
          className="py-24 border-t border-slate-200 relative"
        >
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
              The 14-Year Success Journey.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              A chronological ascent from foundational engineering rigor to the
              world's highest tier of software maturity and statewide civic
              deployments.
            </p>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUCCESS_JOURNEY.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className={`p-7 rounded-3xl bg-gradient-to-b ${m.colorScheme} border shadow-md relative flex flex-col justify-between transition-all duration-300`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wider font-mono px-2.5 py-1 rounded-full bg-white/90 border shadow-xs"
                      style={{ color: m.accent }}
                    >
                      {m.year}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      STEP 0{idx + 1}
                    </span>
                  </div>

                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                    {m.era}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-3 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal mb-5">
                    {m.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-semibold text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2
                      className="w-3.5 h-3.5"
                      style={{ color: m.accent }}
                    />
                    <span>{m.badge}</span>
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-500">
                    {m.stats}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            5. ACT III: HONORS & CITATIONS OF IMPACT
            ══════════════════════════════════════════════════════════════════ */}
        <section className="py-20 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Institutional Citations of Impact
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md mt-4 md:mt-0">
              Honors awarded for high-concurrency public systems, citizen query
              latency reduction, and tamper-proof academic credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CITATIONS.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider font-mono">
                      {c.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                      {c.highlight}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {c.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 mb-4">
                    {c.org}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {c.summary}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    Verified Metric
                  </span>
                  <span className="font-mono text-sm font-extrabold text-slate-900">
                    {c.metric}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            6. SOURCE & AUDIT VERIFICATION NOTICE
            ══════════════════════════════════════════════════════════════════ */}
        <aside className="my-16 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-4 items-start text-xs text-slate-600 leading-relaxed shadow-xs">
          <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 text-blue-800 flex items-center justify-center font-bold text-sm flex-shrink-0">
            ℹ
          </div>
          <div>
            <strong className="text-slate-900 font-bold block mb-1">
              Independent Accreditation & Verification Notice
            </strong>
            All certification badges and appraisal ratings are maintained under
            OASYS Tech Solutions Pvt. Ltd. published standards. Official copies,
            audit reports, and scope documents are available for review during
            client procurement and diligence.
          </div>
        </aside>

        {/* ══════════════════════════════════════════════════════════════════
            7. EPILOGUE: LUXURY LIGHT INSTITUTIONAL CTA
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="cta-title"
          className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white p-8 sm:p-14 mb-16 relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-8 shadow-2xl"
        >
          {/* Subtle Golden Ambient Radial Halo */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 max-w-xl text-center lg:text-left">
            <h2
              id="cta-title"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3"
            >
              Let's Build What's Next. <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
                With Proven Quality & Security.
              </span>
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Work with a CMMI Level 5 and ISO-certified engineering partner for
              your core software and cloud platforms.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-4 justify-center">
            <a
              href="/contact"
              className="oasys-cta oasys-cta--primary"
            >
              Connect with OASYS →
            </a>
            <a
              href="/technology"
              className="oasys-cta oasys-cta--secondary-inverse"
            >
              Explore Tech Stack
            </a>
          </div>
        </section>
      </div>

      {/* ── DETAIL MODAL INSPECTOR ── */}
      <AnimatePresence>
        {activeCred && (
          <CredentialModal
            key={activeCred.id}
            cred={activeCred}
            onClose={() => setActiveDialog(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
