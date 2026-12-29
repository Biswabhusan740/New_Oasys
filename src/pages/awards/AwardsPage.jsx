import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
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
    title: "Statewide Grievance Portal Recognition",
    org: "State Department of Public Grievance Redressal",
    summary:
      "Recognized for building multilingual AI support systems handling 450,000+ citizen requests in Odia, Hindi, and English across 30 districts.",
    metric: "450k+ Queries",
    highlight: "18-Second Routing",
  },
  {
    title: "Academic Record Verification Citation",
    org: "State University & 75 Affiliated Colleges",
    summary:
      "Honored for OCR and verification software that checks 120,000+ marksheets with 99.4% accuracy, preventing counterfeit certificates.",
    metric: "99.4% Precision",
    highlight: "Zero Breaches",
  },
  {
    title: "High-Availability Architecture Award",
    org: "Enterprise Technology Consortium",
    summary:
      "Commended for keeping 99.99% uptime across high-volume billing, ERP accounting sync, and supply chain tracking platforms.",
    metric: "99.99% Uptime",
    highlight: "Tier-3 QA Gates",
  },
];

/* Real photographs for the section backgrounds: drop bg-1 … bg-4 (.webp/.jpg/.png) into src/assets/images/awards/.
   bg-1 hero, bg-2 certifications, bg-3 journey, bg-4 citations. Until a photo exists the SVG backdrop below is used. */
const BG_PHOTOS = import.meta.glob("../../assets/images/awards/bg-*.{webp,jpg,jpeg,png}", { eager: true, import: "default" });
const bgPhoto = (n) => Object.entries(BG_PHOTOS).find(([k]) => new RegExp(`/bg-${n}\\.`).test(k))?.[1];

/* Full-bleed photographic backdrop with smooth parallax (transform-only, spring-smoothed).
   Photos are real files you supply: src/assets/images/awards/bg-1 … bg-4 (.webp/.jpg/.png).
   Until a photo exists the section shows only a plain, soft brand-blue wash (no generated artwork). */
function SvgBackdrop({ variant = 0, strength = 60 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.7 });
  const y = useTransform(smooth, [0, 1], [-strength * 1.1, strength * 1.1]);
  const photo = bgPhoto((variant % 4) + 1);
  if (!photo) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
      style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)" }}
    >
      <motion.img src={photo} alt="" loading="lazy" decoding="async" style={{ y, willChange: "transform" }} className="absolute left-0 top-[-14%] h-[128%] w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(234,244,251,0.86) 0%, rgba(234,244,251,0.6) 45%, rgba(234,244,251,0.86) 100%)" }} />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   SMOOTH PARALLAX & FADE-IN CARD WRAPPER
   ────────────────────────────────────────────────────────────────────────── */
function ParallaxCard({ children, offset = 18, delay = 0, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    mass: 0.6,
  });
  const y = useTransform(smooth, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, willChange: "transform" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   3D LIGHT CERTIFICATE PEDESTAL (Upload-ready Placeholder, No Scanner)
   ────────────────────────────────────────────────────────────────────────── */
function LightHolographicPedestal({ cred }) {
  const [hovered, setHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(y / rect.height) * 10,
      y: (x / rect.width) * 10,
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
        y: hovered ? -6 : 0,
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      style={{
        perspective: "1000px",
        boxShadow: hovered
          ? `0 26px 52px -14px ${cred.theme.accentGlow}, 0 10px 24px -8px rgba(0,0,0,0.06)`
          : "0 18px 42px -12px rgba(15, 23, 42, 0.08)",
      }}
      className={`group relative w-full max-w-[420px] select-none overflow-hidden rounded-[28px] border bg-white p-4 transition-all duration-300 sm:p-5 ${cred.theme.cardBorder}`}
    >
      {/* Certificate mat: tall frame so portrait or landscape scans both show in full */}
      <div
        className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-white to-[#f3f8fc] ring-1 ring-slate-200/80"
        role="img"
        aria-label={`${cred.title} certificate`}
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 0 0 6px #fff, inset 0 0 0 7px rgba(148,163,184,0.35)" }} />
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, transparent, ${cred.theme.accentLight}, transparent)` }} />
        {cred.certificate ? (
          <img src={cred.certificate} alt={`${cred.title} certificate`} className="relative h-full w-full object-contain p-4" loading="lazy" />
        ) : (
          <div className="absolute inset-5 rounded-xl border border-dashed border-slate-300/90" />
        )}
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   ARCHITECTURAL LIGHT DISPLAY STAGE (Zero Negative Offsets)
   ────────────────────────────────────────────────────────────────────────── */
function LightDisplayStage({ cred, heroVariant = false }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center p-6 sm:p-8">
      {/* Soft Luminous Ambient Glow */}
      <div
        style={{
          background: `radial-gradient(circle, ${cred.theme.accentGlow} 0%, transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 blur-3xl"
      />

      {/* Concentric Architectural Frame */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/60 shadow-sm backdrop-blur-md">
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute right-0 top-0 h-[360px] w-[360px] rounded-full border opacity-15"
        />
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute right-6 top-6 h-[240px] w-[240px] rounded-full border opacity-20"
        />
        <div
          style={{ borderColor: cred.theme.accentLight }}
          className="absolute right-12 top-12 h-[140px] w-[140px] rounded-full border opacity-25"
        />
      </div>

      {/* The Certificate Pedestal Card */}
      <LightHolographicPedestal cred={cred} />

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
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden overscroll-contain bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-modal-title"
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div className="p-6 sm:p-10">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2
                id="credential-modal-title"
                className="m-0 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]"
              >
                {cred.title}
                <span
                  className="mt-1 block text-[20px] font-bold leading-[1.3] md:text-[22px]"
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
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[16px] font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              aria-label="Close dialog"
            >
              ✕
            </button>
          </div>

          {/* Badge Showcase Card */}
          <div
            className={`relative mb-6 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b ${cred.theme.badgeHalo} p-6`}
          >
            <img
              src={cred.badge}
              alt={`${cred.title} badge`}
              className="relative z-10 h-32 w-32 object-contain filter drop-shadow-md"
            />
            <div className="relative z-10 mt-3 text-[16px] font-bold text-slate-900">
              Certified Entity: OASYS Tech Solutions Pvt. Ltd.
            </div>
            <div className="relative z-10 mt-1 text-center text-[14px] font-normal leading-[1.6] text-slate-600">
              Audited Scope: {cred.scope}
            </div>
          </div>

          {/* Narrative Overview */}
          <p className="mb-6 text-[16px] font-normal leading-[1.6] text-slate-700">
            {cred.dialogDesc}
          </p>

          {/* Key Empirical Metrics */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {cred.stats.map((s, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 text-center ${cred.theme.statsBg}`}
              >
                <div className="text-[14px] font-normal leading-[1.4] text-slate-600">
                  {s.label}
                </div>
                <div
                  className="mt-1 text-[20px] font-bold leading-[1.25] md:text-[22px]"
                  style={{ color: cred.theme.accent }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Source Verification Link */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px] font-normal leading-[1.6] text-slate-700">
            <span dangerouslySetInnerHTML={{ __html: cred.dialogSource }} />
          </div>

          {/* Action Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-slate-900 px-6 py-3 text-[16px] font-bold text-white transition-colors hover:bg-slate-800"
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
      className="relative w-full bg-[#eaf4fb] text-slate-900 font-sans overflow-x-hidden min-h-screen"
    >
      {/* ── ARCHITECTURAL LIGHT GRID & WARM PEARL GRADIENTS ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Radiant Subtle Ambient Gradients in Light Edition (Zero negative offsets) */}
      <div className="pointer-events-none absolute left-0 top-10 h-[700px] w-[700px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-3xl" />
      <div className="absolute top-[600px] right-10 w-[650px] h-[650px] bg-gradient-to-br from-blue-200/15 via-sky-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[1800px] left-10 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-200/15 via-teal-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-32 pb-16">
        {/* ══════════════════════════════════════════════════════════════════
            1. PROLOGUE: GRAND HERO STORYTELLING SECTION
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16"
        >
          <SvgBackdrop variant={0} strength={50} />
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
              className="mb-8 max-w-xl text-[18px] font-normal leading-[1.6] text-slate-700"
            >
              For over 14 years, OASYS Tech Solutions has delivered reliable
              digital governance and enterprise software backed by top
              international quality and security certifications.
            </motion.p>

            {/* Direct Action Links (smooth scroll to sections) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-12 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("credentials")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="oasys-cta oasys-cta--primary cursor-pointer"
              >
                <span>Explore Accreditations</span>
                <span className="text-lg leading-none">↓</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("success-journey")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="oasys-cta oasys-cta--secondary cursor-pointer"
              >
                <span>The 14-Year Journey</span>
                <ArrowUpRight className="h-4 w-4 text-slate-600" />
              </button>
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
          className="relative isolate py-16"
        >
          <SvgBackdrop variant={1} strength={70} />
          <div className="max-w-3xl mb-12">
            <h2 className="mb-4 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
              The Standards Behind the Work.
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
              Explore each international recognition, the operational rigor it
              guarantees, and the independent audit benchmarks behind our
              delivery.
            </p>
          </div>

          {/* The Three Storytelling Chapters */}
          <div className="space-y-20">
            {CREDENTIALS.map((cred) => (
              <motion.article
                key={cred.id}
                id={cred.anchor}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Visual Stage */}
                <div
                  className={`lg:col-span-6 flex justify-center ${cred.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <ParallaxCard offset={26} className="flex w-full justify-center">
                    <LightDisplayStage cred={cred} />
                  </ParallaxCard>
                </div>

                {/* Narrative Details */}
                <div
                  className={`lg:col-span-6 ${cred.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <h3 className="mb-2 text-[24px] font-bold leading-[1.24] tracking-tight text-slate-900 md:text-[28px]">
                    {cred.title}
                    <span
                      className="mt-1 block text-[20px] font-bold md:text-[22px]"
                      style={{ color: cred.theme.accent }}
                    >
                      {cred.subtitle}
                    </span>
                  </h3>

                  <p className="mb-4 text-[16px] font-bold italic text-slate-600">
                    "{cred.tagline}"
                  </p>

                  <p className="mb-6 text-[16px] font-normal leading-[1.6] text-slate-700">
                    {cred.description}
                  </p>

                  {/* Discipline and Focus Card in Crisp Light Glass */}
                  <div
                    className={`mb-6 grid grid-cols-1 gap-4 rounded-2xl border bg-white p-5 shadow-sm sm:grid-cols-2 ${cred.theme.cardBorder}`}
                  >
                    <div>
                      <div className="mb-1 text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Core Discipline
                      </div>
                      <div className="text-[16px] font-bold text-slate-900">
                        {cred.discipline}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        Operational Focus
                      </div>
                      <div className="text-[16px] font-bold text-slate-900">
                        {cred.focus}
                      </div>
                    </div>
                  </div>

                  {/* Audit Inspection Button */}
                  <button
                    type="button"
                    onClick={() => setActiveDialog(cred.id)}
                    className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-[16px] font-bold text-slate-900 shadow-sm transition-all hover:border-slate-400 hover:bg-slate-50"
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
          className="relative isolate py-16"
        >
          <SvgBackdrop variant={2} strength={70} />
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="mb-4 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
              The 14-Year Success Journey.
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
              A chronological ascent from foundational engineering rigor to the
              world's highest tier of software maturity and statewide civic
              deployments.
            </p>
          </div>

          {/* Timeline Cards Grid (Parallax + Fade-In Reveal) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SUCCESS_JOURNEY.map((m, idx) => (
              <ParallaxCard key={idx} offset={14} delay={idx * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl border bg-gradient-to-b p-7 shadow-md transition-shadow duration-300 hover:shadow-xl ${m.colorScheme}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className="rounded-full border bg-white/90 px-3 py-1 text-[12px] font-bold uppercase tracking-wider shadow-xs"
                        style={{ color: m.accent }}
                      >
                        {m.year}
                      </span>
                    </div>

                    <h3 className="mb-3 text-[20px] font-bold leading-[1.3] text-slate-900 md:text-[22px]">
                      {m.title}
                    </h3>
                    <p className="mb-5 text-[16px] font-normal leading-[1.6] text-slate-600">
                      {m.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 border-t border-slate-200/60 pt-4 text-[14px] font-normal text-slate-700">
                    <span className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: m.accent }}
                      />
                      <span>{m.badge}</span>
                    </span>
                    <span className="text-[14px] font-normal text-slate-600">
                      {m.stats}
                    </span>
                  </div>
                </div>
              </ParallaxCard>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            5. ACT III: HONORS & CITATIONS OF IMPACT
            ══════════════════════════════════════════════════════════════════ */}
        <section className="relative isolate py-16">
          <SvgBackdrop variant={3} strength={60} />
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
                Institutional Citations of Impact
              </h2>
            </div>
            <p className="mt-4 max-w-md text-[16px] font-normal leading-[1.6] text-slate-600 md:mt-0">
              Honors awarded for high-concurrency public systems, citizen query
              latency reduction, and tamper-proof academic credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CITATIONS.map((c, i) => (
              <ParallaxCard key={i} offset={16} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                  <div>
                    <div className="mb-3 flex items-center justify-end">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-bold text-slate-600">
                        {c.highlight}
                      </span>
                    </div>
                    <h3 className="mb-1 text-[20px] font-bold leading-[1.3] text-slate-900 md:text-[22px]">
                      {c.title}
                    </h3>
                    <div className="mb-4 text-[14px] font-normal text-slate-500">
                      {c.org}
                    </div>
                    <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
                      {c.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-[14px] font-normal text-slate-500">
                      Verified Metric
                    </span>
                    <span className="text-[16px] font-bold text-slate-900">
                      {c.metric}
                    </span>
                  </div>
                </div>
              </ParallaxCard>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            6. SOURCE & AUDIT VERIFICATION NOTICE
            ══════════════════════════════════════════════════════════════════ */}
        <aside className="mb-12 mt-2 flex flex-col items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-[16px] font-normal leading-[1.6] text-slate-600 shadow-xs sm:flex-row sm:p-8">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-100 text-[16px] font-bold text-blue-800">
            ℹ
          </div>
          <div>
            <strong className="mb-1 block text-[16px] font-bold text-slate-900">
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
          className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-8 shadow-2xl"
        >
          {/* Subtle Golden Ambient Radial Halo (Zero negative offsets) */}
          <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative z-10 max-w-xl text-center lg:text-left">
            <h2
              id="cta-title"
              className="mb-3 text-[28px] font-bold leading-[1.18] tracking-tight text-white md:text-[36px]"
            >
              Let's Build What's Next. <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
                With Proven Quality & Security.
              </span>
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-300">
              Work with a CMMI Level 5 and ISO-certified engineering partner for
              your core software and cloud platforms.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="oasys-cta oasys-cta--primary"
            >
              Connect with OASYS →
            </Link>
            <Link
              to="/technology"
              className="oasys-cta oasys-cta--secondary-inverse"
            >
              Explore Tech Stack
            </Link>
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
