import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import {
  Sparkles,
  ArrowUpRight,
  Clock,
  Lock,
  Activity,
  ShieldCheck,
} from "lucide-react";

// Verified Photorealistic Assets
import caseStudyHeroImg from "../../assets/images/ai-case-studies-preview.jpg";
import commandCenterImg from "../../assets/images/contact/office-command-center.jpg";
import aiTopologyImg from "../../assets/images/ai-architecture-topology.jpg";
import aiDeliveryImg from "../../assets/images/ai-delivery-lifecycle.jpg";
import aiGovernanceImg from "../../assets/images/ai-governance-audit.jpg";
import dashImg from "../../assets/images/journey/journey-dashboard.jpg";
import smartGovImg from "../../assets/images/customer-success/smart-government.jpg";
import socImg from "../../assets/images/cybersecurity/security-operations-center.jpg";
import mfgImg from "../../assets/images/customer-success/manufacturing.jpg";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
   DEPLOYED PLATFORM UI MOCKUP CARDS (EDITORIAL STUDIO SHOWCASE)
───────────────────────────────────────────────────────────────────────────── */
const PARALLAX_SCREENS = [
  // ── TRACK 01: Sovereign & Public Administration ──
  [
    {
      id: "portal-2026",
      domain: "SOVEREIGN CITIZEN PLATFORM",
      title: "TRANSFORMACIÓN DIGITAL // STATE CITIZEN SINGLE WINDOW",
      subtitle: "Unified Citizen Welfare & Scheme Knowledge Engine",
      themeAccent: "#7C3AED",
      badgeColor: "bg-purple-600",
      metricPrimary: "3,420+",
      metricLabel: "INDEXED NOTIFICATIONS",
      status: "BHUBANESWAR SDC",
      image: smartGovImg,
      accentBadge: "Role-Verified",
      countdown: { days: "00", hours: "14", mins: "32" },
      chips: [
        { name: "Odia & Hindi", color: "border-purple-400/40 text-purple-200" },
        { name: "Aadhaar DBT", color: "border-blue-400/40 text-blue-200" },
        { name: "100% Citations", color: "border-emerald-400/40 text-emerald-200" },
      ],
      footerAction: "Sovereign e-Governance Hub",
    },
    {
      id: "command-vms",
      domain: "URBAN CCTV & SURVEILLANCE",
      title: "REAL-TIME PERIMETER & CROWD TELEMETRY VMS",
      subtitle: "Edge YOLOv11 Ingestion Across 140 Distributed RTSP Nodes",
      themeAccent: "#059669",
      badgeColor: "bg-emerald-600",
      metricPrimary: "30 FPS",
      metricLabel: "SUB-20ms STREAM",
      status: "140 CAMERAS",
      image: commandCenterImg,
      accentBadge: "Edge Inference",
      countdown: { days: "24/7", hours: "00", mins: "18" },
      chips: [
        { name: "Density: 2.4/m²", color: "border-emerald-400/40 text-emerald-200" },
        { name: "ANPR Plate OCR", color: "border-cyan-400/40 text-cyan-200" },
        { name: "Zero Cloud Egress", color: "border-blue-400/40 text-blue-200" },
      ],
      footerAction: "Smart City Command Console",
    },
    {
      id: "compliance-boardroom",
      domain: "SOVEREIGN COMPLIANCE",
      title: "CRYPTOGRAPHIC AUDIT & LEGAL GOVERNANCE LEDGER",
      subtitle: "DPDP Act 2023 & ISO/IEC 27001 Regulatory Verification",
      themeAccent: "#0284C7",
      badgeColor: "bg-sky-600",
      metricPrimary: "ISO 27001",
      metricLabel: "CERT-IN AUDITED",
      status: "VERIFIED",
      image: aiGovernanceImg,
      accentBadge: "DPDP 2023",
      countdown: { days: "Q3", hours: "100%", mins: "Pass" },
      chips: [
        { name: "Sealed Logs", color: "border-sky-400/40 text-sky-200" },
        { name: "RBAC Enclaves", color: "border-indigo-400/40 text-indigo-200" },
        { name: "On-Prem Residency", color: "border-emerald-400/40 text-emerald-200" },
      ],
      footerAction: "State Governance Registry",
    },
  ],

  // ── TRACK 02: Enterprise Velocity & Data Infrastructure ──
  [
    {
      id: "sap-copilot",
      domain: "ENTERPRISE VELOCITY & ERP",
      title: "DISRUPTIVE AI AGENTS // SAP S/4HANA AUTONOMOUS COPILOT",
      subtitle: "Natural-Language OData Inventory & Financial Requisition Automation",
      themeAccent: "#EA580C",
      badgeColor: "bg-orange-600",
      metricPrimary: "5.4×",
      metricLabel: "TURNOVER VELOCITY",
      status: "SAP GOLD LINK",
      image: dashImg,
      accentBadge: "Live RFC Link",
      countdown: { days: "12", hours: "Pending", mins: "₹48.2L" },
      chips: [
        { name: "RFC Read-Only", color: "border-orange-400/40 text-orange-200" },
        { name: "Audit Trail", color: "border-amber-400/40 text-amber-200" },
        { name: "Sub-Second Query", color: "border-emerald-400/40 text-emerald-200" },
      ],
      footerAction: "Enterprise ERP Control Room",
    },
    {
      id: "datacenter-enclave",
      domain: "MODULAR AI COMPUTE",
      title: "HIGH-THROUGHPUT VECTOR ENCLAVE & GPU BLADES",
      subtitle: "State Data Center Air-Gapped Dedicated Inference Racks",
      themeAccent: "#2563EB",
      badgeColor: "bg-blue-600",
      metricPrimary: "0ms",
      metricLabel: "EXTERNAL EGRESS",
      status: "TIER-3 SDC",
      image: aiTopologyImg,
      accentBadge: "Local Enclave",
      countdown: { days: "99.99%", hours: "SLA", mins: "Active" },
      chips: [
        { name: "Milvus pgvector", color: "border-blue-400/40 text-blue-200" },
        { name: "TensorRT LLM", color: "border-cyan-400/40 text-cyan-200" },
        { name: "AES-256 HSM", color: "border-indigo-400/40 text-indigo-200" },
      ],
      footerAction: "SDC Modular Infrastructure",
    },
    {
      id: "case-studies-hub",
      domain: "EXECUTIVE MIS & BI",
      title: "STATEWIDE OPERATIONS COCKPIT & CITIZEN MIS",
      subtitle: "Real-Time Multi-Departmental Resolution Intelligence & SLA Tracking",
      themeAccent: "#9333EA",
      badgeColor: "bg-purple-600",
      metricPrimary: "10M+",
      metricLabel: "CITIZENS REACHED",
      status: "SECRETARIAT",
      image: caseStudyHeroImg,
      accentBadge: "MIS Dispatch",
      countdown: { days: "94.2%", hours: "SLA", mins: "3.4d Save" },
      chips: [
        { name: "30 Districts", color: "border-purple-400/40 text-purple-200" },
        { name: "Auto-Triage", color: "border-pink-400/40 text-pink-200" },
        { name: "CM Dashboard", color: "border-blue-400/40 text-blue-200" },
      ],
      footerAction: "Executive Leadership Cockpit",
    },
  ],

  // ── TRACK 03: Industrial Safety & Biometric Identity ──
  [
    {
      id: "ehs-factory",
      domain: "INDUSTRIAL EHS SAFETY",
      title: "WORKPLACE HAZARD RADAR // COMPUTER VISION PPE SENTRY",
      subtitle: "Zero-Latency Hardhat, Safety Vest & Thermal Intrusion Monitoring",
      themeAccent: "#DC2626",
      badgeColor: "bg-red-600",
      metricPrimary: "98.7%",
      metricLabel: "PPE COMPLIANCE",
      status: "PLANT 2 SHIFT A",
      image: mfgImg,
      accentBadge: "Sub-18ms Alert",
      countdown: { days: "0", hours: "LTI", mins: "1,200 Shift" },
      chips: [
        { name: "Ear-Defenders", color: "border-red-400/40 text-red-200" },
        { name: "Incursion Zone", color: "border-amber-400/40 text-amber-200" },
        { name: "Haptic Alerts", color: "border-orange-400/40 text-orange-200" },
      ],
      footerAction: "Manufacturing EHS Console",
    },
    {
      id: "biometric-auth",
      domain: "SMART IDENTITY & ACCESS",
      title: "3D ANTI-SPOOF BIOMETRIC AUTHENTICATION GATEWAY",
      subtitle: "High-Throughput Turnstile Attendance & Campus Access Verification",
      themeAccent: "#4F46E5",
      badgeColor: "bg-indigo-600",
      metricPrimary: "99.8%",
      metricLabel: "VERIFICATION ACCURACY",
      status: "GATEWAY 01",
      image: socImg,
      accentBadge: "Anti-Spoof 3D",
      countdown: { days: "45", hours: "/min", mins: "180ms" },
      chips: [
        { name: "Passive Liveness", color: "border-indigo-400/40 text-indigo-200" },
        { name: "Encrypted Hash", color: "border-sky-400/40 text-sky-200" },
        { name: "Shift Roster Sync", color: "border-emerald-400/40 text-emerald-200" },
      ],
      footerAction: "Institutional Security Matrix",
    },
    {
      id: "ai-lifecycle",
      domain: "PRODUCTION MLOPS",
      title: "END-TO-END MODEL ENGINEERING & SPEECH LABS",
      subtitle: "Acoustic Tuning & Quantized LLM Fine-Tuning Labs for Indic Languages",
      themeAccent: "#D97706",
      badgeColor: "bg-amber-600",
      metricPrimary: "<350ms",
      metricLabel: "SPEECH LATENCY",
      status: "CONTINUOUS ML",
      image: aiDeliveryImg,
      accentBadge: "11+ Languages",
      countdown: { days: "3 Wks", hours: "PoV", mins: "Prod" },
      chips: [
        { name: "Whisper ASR", color: "border-amber-400/40 text-amber-200" },
        { name: "Odia & Hindi", color: "border-orange-400/40 text-orange-200" },
        { name: "Air-Gapped", color: "border-emerald-400/40 text-emerald-200" },
      ],
      footerAction: "AI Engineering Studio",
    },
  ],
];

export default function IsometricAiParallaxShowcase() {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Balanced, gentle parallax translation for compact cards
  const col1Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-50, 50]);
  const col2Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [60, -60]);
  const col3Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-40, 50]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#070B14] py-20 lg:py-28 text-white"
    >
      {/* Deep Studio Ambient Lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(124,58,237,0.18),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_120%,rgba(22,87,255,0.14),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />

      {/* ── Top Editorial Header (Clean & Centered, No Option Switchers) ── */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/40 px-3.5 py-1 text-xs font-bold text-purple-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span className="font-mono uppercase tracking-wider">
              DEPLOYED PLATFORMS // EDITORIAL STUDIO
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
            Engineered for Real-World Production Environments
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-400 max-w-2xl">
            Explore live operational interfaces, sovereign RAG knowledge bases, urban CCTV video grids, and ERP copilot systems deployed by Oasys across India.
          </p>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────────────
          EDITORIAL STUDIO HORIZON (FIXED 24° PITCH, ZERO NEGATIVE SPACING)
         ───────────────────────────────────────────────────────────────────────────── */}
      <div
        className="relative mt-12 lg:mt-16 w-full overflow-hidden"
        style={{ perspective: "3400px" }}
      >
        {/* Soft edge gradient masks */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-16 bg-gradient-to-b from-[#070B14] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-16 bg-gradient-to-t from-[#070B14] to-transparent" />

        {/* 3D Tilted Plane: Completely Centered within Standard Container, No Negative Margins */}
        <div
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 [transform-style:preserve-3d] py-6 sm:py-8"
          style={{
            transform: reduceMotion
              ? "none"
              : "rotateX(24deg) rotateZ(-12deg) scale(1.02)",
          }}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {/* ── TRACK 01 (Left Column) ── */}
            <motion.div style={{ y: col1Y }} className="space-y-6 lg:space-y-8">
              {PARALLAX_SCREENS[0].map((screen) => (
                <ReferenceStyleScreenCard key={screen.id} screen={screen} />
              ))}
            </motion.div>

            {/* ── TRACK 02 (Middle Column - Counter Movement) ── */}
            <motion.div style={{ y: col2Y }} className="space-y-6 lg:space-y-8">
              {PARALLAX_SCREENS[1].map((screen) => (
                <ReferenceStyleScreenCard key={screen.id} screen={screen} />
              ))}
            </motion.div>

            {/* ── TRACK 03 (Right Column) ── */}
            <motion.div style={{ y: col3Y }} className="space-y-6 lg:space-y-8">
              {PARALLAX_SCREENS[2].map((screen) => (
                <ReferenceStyleScreenCard key={screen.id} screen={screen} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Bottom Proof Strip ── */}
      <div className="relative mx-auto mt-12 max-w-7xl px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-slate-800 pt-8 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#1657ff]" />
            <span>SOVEREIGN DATA RESIDENCY // ZERO 3RD-PARTY CLOUD EGRESS</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-emerald-400" />
            <span>SUB-SECOND EDGE &amp; RAG INFERENCE BENCHMARKS</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-purple-400" />
            <span>ISO 27001 &bull; CERT-IN &bull; DPDP ACT 2023 COMPLIANT</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SUB-COMPONENT: COMPACT REFERENCE-STYLE SCREEN MOCKUP CARD
   Optimized dimensions so that all text, metrics, countdowns, and chips are
   100% visible and well-proportioned without any clipping.
───────────────────────────────────────────────────────────────────────────── */
function ReferenceStyleScreenCard({ screen }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      className="group relative overflow-hidden rounded-2xl border border-slate-700/60 bg-[#0C1220] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7),0_8px_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-slate-500 hover:shadow-[0_30px_70px_-10px_rgba(124,58,237,0.3)]"
    >
      {/* ── Top Window Bar ── */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0A0E1A] px-4 py-2.5 text-white">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500/80" />
          <span className="h-2 w-2 rounded-full bg-amber-500/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-[9px] font-bold text-slate-400 tracking-wider truncate max-w-[170px]">
            {screen.domain}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[9px] font-bold text-slate-300">
            {screen.status}
          </span>
        </div>
      </div>

      {/* ── Main Canvas (Compact & 100% Content Visible) ── */}
      <div className="relative min-h-[300px] w-full overflow-hidden p-4 sm:p-5 text-white flex flex-col justify-between">
        {/* Ambient Glow & Subtle Background Image */}
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full blur-3xl opacity-35"
          style={{ backgroundColor: screen.themeAccent }}
        />
        <div className="absolute inset-0 opacity-20 mix-blend-luminosity pointer-events-none">
          <img
            src={screen.image}
            alt={screen.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Top Badges Strip */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] font-black uppercase text-white shadow-md ${screen.badgeColor}`}
          >
            {screen.accentBadge}
          </span>

          <div className="flex items-center gap-1 font-mono text-[11px] font-bold text-slate-300">
            <Clock className="h-3 w-3 text-slate-400" />
            <span>LIVE BATCH</span>
          </div>
        </div>

        {/* Center: Title & Subtitle */}
        <div className="relative z-10 my-auto py-2.5">
          <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white leading-snug drop-shadow-md">
            {screen.title}
          </h3>
          <p className="mt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed line-clamp-2">
            {screen.subtitle}
          </p>

          {/* Compact Countdown & Metric Blocks */}
          <div className="mt-3.5 flex items-center gap-2.5">
            {/* Metric Box */}
            <div className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-md">
              <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400 font-bold">
                {screen.metricLabel}
              </span>
              <span className="font-mono text-sm sm:text-base font-black text-white">
                {screen.metricPrimary}
              </span>
            </div>

            {/* Countdown Box */}
            <div className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-md">
              <span className="block font-mono text-[8px] uppercase tracking-wider text-slate-400 font-bold">
                ACTIVE CADENCE
              </span>
              <div className="flex items-center gap-1 font-mono text-xs font-black text-white">
                <span className="rounded bg-black/40 px-1 py-0.5">{screen.countdown.days}</span>
                <span className="text-white/40">:</span>
                <span className="rounded bg-black/40 px-1 py-0.5">{screen.countdown.hours}</span>
                <span className="text-white/40">:</span>
                <span className="rounded bg-black/40 px-1 py-0.5">{screen.countdown.mins}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Chips */}
        <div className="relative z-10 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
          {screen.chips.map((chip, idx) => (
            <span
              key={idx}
              className={`rounded-md bg-slate-900/80 px-2 py-0.5 font-mono text-[9px] font-bold border backdrop-blur-sm ${chip.color}`}
            >
              &bull; {chip.name}
            </span>
          ))}
        </div>
      </div>

      {/* ── Bottom Operational Action Strip ── */}
      <div className="flex items-center justify-between border-t border-slate-800 bg-[#0A0E1A] px-4 py-2.5">
        <div>
          <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-slate-500 block">
            VERIFIED DEPLOYMENT
          </span>
          <span className="text-[11px] font-bold text-slate-200">
            {screen.footerAction}
          </span>
        </div>

        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-slate-300 group-hover:bg-[#1657ff] group-hover:text-white transition-colors">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </motion.div>
  );
}
