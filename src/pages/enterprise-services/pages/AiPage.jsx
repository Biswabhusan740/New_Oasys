import { useState, useRef, useEffect } from "react";
import Lenis from "lenis";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence
} from "motion/react";
import {
  ArrowRight,
  Download,
  Plus,
  Minus,
  CheckCircle2,
  Database,
  Video,
  MessageSquare,
  Mic,
  ShieldCheck,
  ScanFace,
  Layers,
  Cpu,
  Monitor,
  X,
  Send,
  Sparkles,
  Activity,
  ChevronRight,
  FileText,
  BarChart3,
  Workflow,
  ArrowUpRight,
  Lock,
  Server,
  Eye,
  Globe,
  Terminal,
  Check
} from "lucide-react";
import LiquidGlassHero from "../../../components/enterprise-ai/LiquidGlassHero";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_artificial_intelligence from "@/content/pages/services/artificial-intelligence.json";
import { resolveAsset } from "@/assets/assetRegistry";
import aiTopologyImg from "../../../assets/images/ai-architecture-topology.webp";
const C = {
  bgWhite: "#ffffff",
  bgIvory: "#fbf9f5",
  // warm alabaster/ivory
  bgPorcelain: "#f5efe6",
  // soft luxury cream
  bgMist: "#eef4fb",
  // subtle high-tech ice-blue mist
  bgSlateMist: "#f0f4f9",
  // architectural light slate
  bgChampagne: "#f6f2eb",
  // warm stone champagne
  ink: "#111420",
  // deep obsidian ink
  inkSecondary: "#232838",
  // dark slate
  body: "#475569",
  // readable slate body
  muted: "#7c8497",
  // caption & indices
  blue: "#1657ff",
  // signature brand royal blue
  blueSoft: "#eff4ff",
  teal: "#0284c7",
  // cerulean
  amber: "#c88a2c",
  // warm amber
  emerald: "#059669",
  rule: "#e2dcce",
  // refined hairline separator
  ruleSubtle: "#ede8df"
};
const ARCHITECTURE_TIERS_CONSOLE = [
  {
    tierId: "tier-1",
    num: "TIER 01",
    title: "Data Ingestion & Enterprise Connectors",
    subtitle: "Unified Ingestion across Public Portals, Enterprise Databases & Hardware",
    icon: Layers,
    protocols: ["RTSP 30fps", "SAP RFC", "REST / gRPC", "Apache Kafka", "MQTT IoT"],
    description: "Ingests raw organizational assets, video streams, and operational feeds while maintaining complete data isolation and encryption in transit.",
    components: [
      { name: "Government Policies & PDF Circulars", type: "Document Corpus", tag: "3,420+ Indexed Docs" },
      { name: "SAP S/4HANA & Enterprise Databases", type: "Transactional Data", tag: "Read-Only Connector" },
      { name: "Distributed CCTV & RTSP Video Feeds", type: "Computer Vision", tag: "140+ Stream Feeds" },
      { name: "Citizen Portals & Departmental APIs", type: "Live Telemetry", tag: "0ms Egress Air-Gap" }
    ]
  },
  {
    tierId: "tier-2",
    num: "TIER 02",
    title: "Oasys Core AI Engine",
    subtitle: "Private Model Hosting, Vector Search & Video Analytics",
    icon: Cpu,
    protocols: ["Milvus Vector DB", "TensorRT Engine", "Odia/Hindi Whisper", "Verified RAG"],
    description: "The central intelligence layer: runs document search, speech recognition, and video analytics with strict accuracy controls.",
    components: [
      { name: "Document Search & RAG Engine", type: "Smart Search", tag: "100% Source Cited" },
      { name: "YOLOv11 Edge Vision & VMS Processing", type: "Video Analytics", tag: "<18ms Per Frame" },
      { name: "Multilingual Speech STT & TTS Pipeline", type: "Voice AI", tag: "11+ Indian Languages" },
      { name: "3D Anti-Spoof Biometric Verification", type: "Identity Check", tag: "99.8% Accuracy" }
    ]
  },
  {
    tierId: "tier-3",
    num: "TIER 03",
    title: "User Apps & Governance Layer",
    subtitle: "Audited Citizen Portals, Command Dashboards & Automated Workflows",
    icon: Monitor,
    protocols: ["Role-Based Access", "ISO 27001", "DPDP Act 2023", "Full Audit Log"],
    description: "Delivers verified answers to citizens, operators, and leaders through clear interfaces with human oversight.",
    components: [
      { name: "Citizen Web, WhatsApp & IVR Assistants", type: "Public Access", tag: "450k+ Queries Handled" },
      { name: "Urban Command & Control Room Cockpit", type: "Leadership Dashboard", tag: "Live Updates" },
      { name: "Automated Ticket Triage & ERP Escalation", type: "Workflow Engine", tag: "62% Backlog Drop" },
      { name: "Verified Audit & Compliance Log", type: "Governance", tag: "100% Traceable" }
    ]
  }
];
const aiPage = page_artificial_intelligence;
const sec = (id) => getSection(aiPage, "artificial-intelligence-" + id);
const withImage = (items) => items.map((item) => ({ ...item, image: resolveAsset(item.image) }));
const heroContent = sec("hero");
const impact = sec("impact");
const outcomes = sec("outcomes");
const servicesContent = sec("services");
const governmentContent = sec("government");
const enterpriseContent = sec("enterprise");
const industriesContent = sec("industries");
const deliveryContent = sec("delivery");
const governanceContent = sec("governance");
const whyContent = sec("why-oasys");
const caseStudiesContent = sec("case-studies");
const faqContent = sec("faq");
const ctaContent = sec("cta");
const consultationForm = sec("consultation-form");
const OUTCOMES_DATA = withImage(outcomes.items);
const SERVICES = withImage(servicesContent.items);
const INDUSTRIES = withImage(industriesContent.items);
const DELIVERY_PHASES = deliveryContent.items;
const GOVERNANCE_ITEMS = governanceContent.items;
const WHY_OASYS = whyContent.items;
const CASE_STUDIES = withImage(caseStudiesContent.items);
const FAQS = faqContent.items.map((f) => ({ q: f.question, a: f.answer }));
function PreviewCanvas({ item, accent }) {
  const isBlue = accent === "blue";
  const accentColor = isBlue ? "#1657ff" : "#0284c7";
  const badgeBg = isBlue ? "bg-blue-50 text-[#1657ff] border-blue-200" : "bg-sky-50 text-[#0284c7] border-sky-200";
  return <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-6 shadow-sm">
    {
      /* Daylight Header Strip */
    }
    <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          {item.category}
        </span>
      </div>
      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${badgeBg}`}>
        {item.metric}
      </span>
    </div>

    {
      /* Simulated Telemetry / Wireframe Stage */
    }
    <div className="mt-5 space-y-4">
      {
        /* Input Trigger */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#64748B]">
          <Terminal className="h-3.5 w-3.5" style={{ color: accentColor }} />
          <span>SIMULATED OPERATIONAL INTAKE</span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-[#1E293B]">
          &ldquo;{item.prompt}&rdquo;
        </p>
      </div>

      {
        /* Visual Analytics Graphic */
      }
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2 text-[11px] font-mono font-bold text-[#64748B]">
          <span>ENGINE STREAM TELEMETRY</span>
          <span className="text-emerald-600">STATE: VERIFIED // ACTIVE</span>
        </div>

        <div className="mt-3">
          {item.visualType === "chat-voice" && <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-[#1657ff]" />
              <div className="flex flex-1 items-center gap-1">
                {[40, 75, 30, 90, 60, 100, 45, 80, 60, 30, 85, 45, 95, 55, 35, 70].map((h, i) => <span
                  key={i}
                  className="w-1 rounded-full bg-[#1657ff]/40"
                  style={{ height: `${h * 0.22}px` }}
                />)}
              </div>
              <span className="font-mono text-[10px] text-[#64748B]">0.18s</span>
            </div>
            <div className="text-[11px] text-[#64748B]">
              Audio Packet: 16kHz PCM &bull; Noise Floor: -48dB &bull; Transcribed 100%
            </div>
          </div>}

          {item.visualType === "doc-search" && <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
              <FileText className="h-4 w-4" style={{ color: accentColor }} />
              <span>Hybrid Semantic Vector Search (Cosine Similarity: 0.94)</span>
            </div>
            <div className="flex gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Chunk #184
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Confidence: 99.2%
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700">
                Source Verified
              </span>
            </div>
          </div>}

          {item.visualType === "vision" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Eye className="h-4 w-4 text-emerald-600" />
                <span>Real-time YOLO Bounding Boxes (30 FPS)</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">Node #SDC-04</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">RESOLUTION</span>
                <span className="font-bold text-[#0F172A]">1920x1080</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">LATENCY</span>
                <span className="font-bold text-emerald-600">18ms</span>
              </div>
              <div className="rounded bg-slate-50 p-1.5 border border-slate-200">
                <span className="text-[#64748B] block text-[9px]">DETECTIONS</span>
                <span className="font-bold text-[#1657ff]">14 Objects</span>
              </div>
            </div>
          </div>}

          {item.visualType === "identity" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <ScanFace className="h-4 w-4 text-[#1657ff]" />
                <span>3D Anti-Spoof Liveness Authentication</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">MATCH: 99.8%</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Biometric hash encrypted &bull; 0ms cloud egress &bull; SDC local node</span>
            </div>
          </div>}

          {item.visualType === "dashboard" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <BarChart3 className="h-4 w-4 text-[#0284c7]" />
                <span>Live Database Connector (SAP HANA / Postgres)</span>
              </div>
              <span className="font-mono text-[11px] text-[#0284c7] font-bold">LIVE SYNC</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-[#0284c7] rounded-full" style={{ width: "74%" }} />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
              <span>Query Exec: 42ms</span>
              <span>Payload: 1,480 Records</span>
            </div>
          </div>}

          {item.visualType === "workflow" && <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0F172A]">
                <Workflow className="h-4 w-4 text-[#1657ff]" />
                <span>Autonomous SLA Trigger & Escalation</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">ROUTED</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Notification delivered to nodal officer &bull; Auto-ticket logged</span>
            </div>
          </div>}
        </div>
      </div>

      {
        /* Structured Output */
      }
      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-500">
          <span>VERIFIED OASYS INTELLIGENCE OUTPUT</span>
          <span className="text-blue-600 font-semibold">ROLE-AUTH OK</span>
        </div>
        <p className="mt-2 text-xs font-medium leading-relaxed text-[#0F172A]">
          {item.response}
        </p>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-200/60 pt-2 text-[10px] font-mono text-[#64748B]">
          <Check className="h-3 w-3 text-emerald-600" />
          <span>{item.sourceTag}</span>
        </div>
      </div>
    </div>
  </div>;
}
function ParallaxFrame({ children, distance = 24, className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={reduceMotion ? undefined : { y, willChange: "transform" }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AiPage() {
  const reduceMotion = useReducedMotion();
  const [activeOutcome, setActiveOutcome] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [activeTier, setActiveTier] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const impactRef = useRef(null);
  const { scrollYProgress: impactScroll } = useScroll({
    target: impactRef,
    offset: ["start end", "end start"]
  });
  const smoothImpact = useSpring(impactScroll, { stiffness: 55, damping: 24, mass: 0.65 });
  const impactImageY = useTransform(smoothImpact, [0, 1], [-32, 32]);
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);
  return <div
    style={{
      backgroundColor: C.bgIvory,
      color: C.ink,
      fontFeatureSettings: '"cv02", "cv03", "cv04", "cv11"'
    }}
    className="relative min-h-screen"
  >
    {
      /* ── SECTION 01: HERO SECTION (PRESERVED INTACT) ── */
    }
    <LiquidGlassHero
      title={
        <>
          <span style={{ display: "block" }}>{heroContent.headingLine}</span>
          <span style={{ display: "block", color: "#ffffff", marginTop: "0.2rem" }}>
            {heroContent.headingAccent}
          </span>
        </>
      }
      subtitle={heroContent.description}
      cta={heroContent.cta}
    />

    {
      /* ── SECTION 02: FROM AI POSSIBILITIES TO OPERATIONAL IMPACT (STORYTELLING SIMULATOR) ── */
    }
    <section
      ref={impactRef}
      style={{ background: C.bgWhite }}
      className="relative overflow-hidden border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {
          /* Top Editorial 2-Column Spread */
        }
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl lg:leading-[1.12]">
              {impact.heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#475569]">
              {impact.paragraphs[0]}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {impact.paragraphs[1]}
            </p>
          </motion.div>

          {/* Clean Photographic Window (No Floating Badges or Small Text) */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-slate-900 shadow-lg border border-slate-200/70">
              <motion.img
                src={resolveAsset(impact.image.src)}
                alt={impact.image.alt}
                style={{ y: reduceMotion ? 0 : impactImageY }}
                className="h-[360px] w-full object-cover scale-105"
              />
            </div>
          </div>
        </div>

        {/* ── Compact Tile Cards for Business Outcomes ── */}
        <div className="mt-14 border-t border-slate-200 pt-12">
          <h3
            className="text-2xl sm:text-3xl font-bold text-[#0b1324] mb-8"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {outcomes.heading}
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OUTCOMES_DATA.map((item, idx) => {
              const isLastOdd = idx === OUTCOMES_DATA.length - 1 && OUTCOMES_DATA.length % 3 === 1;
              return (
                <ScrollReveal
                  key={item.num}
                  delay={idx * 0.05}
                  y={20}
                  className={isLastOdd ? "sm:col-span-2 lg:col-span-3" : ""}
                >
                  <div
                    className={`group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/50 hover:shadow-md ${isLastOdd ? "grid grid-cols-1 lg:grid-cols-12 items-center" : "flex flex-col"
                      }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-slate-900 ${isLastOdd ? "h-52 lg:h-60 lg:col-span-5" : "h-44 w-full"
                        }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1324]/35 via-transparent to-transparent" />
                    </div>
                    <div className={`p-6 ${isLastOdd ? "lg:col-span-7 lg:p-8" : "flex-1"}`}>
                      <h4
                        className={`font-bold text-[#0b1324] leading-snug ${isLastOdd ? "text-xl sm:text-2xl" : "text-lg"
                          }`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed m-0">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 03: OUR AI SERVICES (INTERACTIVE CAPABILITY MATRIX) ── */
    }
    <section
      id="services"
      style={{ background: C.bgPorcelain }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
            {servicesContent.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            {servicesContent.description}
          </p>
        </ScrollReveal>

        {
          /* Interactive Split Layout */
        }
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {
            /* Left: Active Service Visual Preview */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl bg-white shadow-xl border border-[#e2dcce]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-[400px] w-full overflow-hidden"
                >
                  <img
                    src={SERVICES[activeService].image}
                    alt={SERVICES[activeService].title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/25 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h4
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {SERVICES[activeService].title}
                    </h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ParallaxFrame>
          </div>

          {
            /* Right: Service Index */
          }
          <div className="space-y-3 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = activeService === idx;
              return <motion.div
                key={service.num}
                onClick={() => setActiveService(idx)}
                className={`cursor-pointer rounded-xl p-6 transition-all duration-200 border-l-4 ${isActive ? "bg-white border-[#1657ff] shadow-md" : "bg-transparent border-transparent hover:bg-white/60"}`}
              >
                <h3 className="text-xl font-bold text-[#111420]">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] m-0">
                  {service.desc}
                </p>
              </motion.div>;
            })}
          </div>
        </div>

        {
          /* Anchored Consultation Strip */
        }
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#e2dcce] pt-12 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-bold text-[#111420]">
              {servicesContent.consultation.heading}
            </h3>
            <p className="mt-1 text-base text-[#475569]">
              {servicesContent.consultation.description}
            </p>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary shrink-0"
          >
            <span>{servicesContent.consultation.buttonLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>

    {/* ── SECTION 04: AI FOR GOVERNMENT & PUBLIC INSTITUTIONS (CLEAN VISUAL CARDS) ── */}
    <section className="py-20 lg:py-28" style={{ background: "#f4f7fc" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <ScrollReveal className="lg:col-span-7">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {governmentContent.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl">
              {governmentContent.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {governmentContent.items.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06} y={18}>
                  <div
                    className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs"
                  >
                    <h3
                      className="text-base font-bold text-[#0b1324] mb-1.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <div className="lg:col-span-5">
            <ParallaxFrame distance={26} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <img
                src={resolveAsset(governmentContent.image.src)}
                alt={governmentContent.image.alt}
                className="h-[440px] w-full scale-[1.08] object-cover block"
                loading="lazy"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>
    </section>

    {/* ── SECTION 05: AI FOR ENTERPRISE OPERATIONS (CLEAN VISUAL CARDS) ── */}
    <section className="py-20 lg:py-28 text-white" style={{ background: "#0b1324" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ParallaxFrame distance={26} className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
              <img
                src={resolveAsset(enterpriseContent.image.src)}
                alt={enterpriseContent.image.alt}
                className="h-[440px] w-full scale-[1.08] object-cover block"
                loading="lazy"
              />
            </ParallaxFrame>
          </div>

          <ScrollReveal className="lg:col-span-7 order-1 lg:order-2">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {enterpriseContent.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
              {enterpriseContent.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {enterpriseContent.items.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 0.06} y={18}>
                  <div
                    className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                  >
                    <h3
                      className="text-base font-bold text-white mb-1.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed m-0">
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 06: INDUSTRIES WE SERVE (MAGAZINE SPREAD) ── */
    }
    <section
      style={{ background: C.bgIvory }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            {industriesContent.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            {industriesContent.description}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {
            /* Left: Active Industry Photorealistic Showcase */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl bg-white shadow-lg border border-[#e2dcce]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-[360px] w-full overflow-hidden"
                >
                  <img
                    src={INDUSTRIES[activeIndustry].image}
                    alt={INDUSTRIES[activeIndustry].name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h4 className="text-2xl font-bold">
                      {INDUSTRIES[activeIndustry].name}
                    </h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ParallaxFrame>
          </div>

          {
            /* Right: Minimal Index List */
          }
          <div className="divide-y divide-[#e2dcce] border-y border-[#e2dcce] lg:col-span-7">
            {INDUSTRIES.map((ind, idx) => {
              const isActive = activeIndustry === idx;
              return <div
                key={ind.name}
                onClick={() => setActiveIndustry(idx)}
                className={`cursor-pointer py-6 transition-colors duration-150 ${isActive ? "bg-white/80 px-6 -mx-6 rounded-lg" : "hover:bg-white/40"}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${isActive ? "text-[#1657ff]" : "text-[#7c8497]"}`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#111420]">
                      {ind.name}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${isActive ? "text-[#1657ff] rotate-90" : "text-[#7c8497]"}`}
                  />
                </div>
                {isActive && <p className="mt-3 pl-9 text-sm leading-relaxed text-[#475569]">
                  {ind.summary}
                </p>}
              </div>;
            })}
          </div>
        </div>
      </div>
    </section>

    {/* ── SECTION 07: OUR AI DELIVERY PROCESS (STORYTELLING JOURNEY WITH REALISTIC AI LAB IMAGERY) ── */}
    <section
      style={{ background: C.bgWhite }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            {deliveryContent.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            {deliveryContent.description}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={26} className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-200">
              <img
                src={resolveAsset(deliveryContent.image.src)}
                alt={deliveryContent.image.alt}
                className="h-[440px] w-full scale-[1.08] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-xl font-bold text-white">
                  {DELIVERY_PHASES[activePhase].title}
                </h4>
              </div>
            </ParallaxFrame>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {DELIVERY_PHASES.map((phase, idx) => {
              const isActive = activePhase === idx;
              return <motion.div
                key={phase.step}
                onClick={() => setActivePhase(idx)}
                className={`cursor-pointer rounded-2xl p-6 sm:p-7 transition-all duration-200 border ${isActive ? "bg-[#f4f7fc] border-[#0085B8] shadow-md ring-1 ring-[#0085B8]/15" : "bg-white border-slate-200 hover:border-slate-300"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${isActive ? "bg-[#0085B8] text-white shadow-xs" : "bg-slate-100 text-slate-600"}`}
                    >
                      {phase.step}
                    </span>
                    <h3
                      className="text-lg sm:text-xl font-bold text-[#0b1324] m-0"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {phase.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isActive ? "text-[#0085B8] rotate-90" : "text-slate-400"}`}
                  />
                </div>

                <p className="mt-3 text-base leading-relaxed text-slate-600 m-0">
                  {phase.summary}
                </p>

              </motion.div>;
            })}
          </div>
        </div>
      </div>
    </section>

    {
      /* ── SECTION 09: RESPONSIBLE, SECURE AND GOVERNED AI (LIVING TRUST FRAMEWORK) ── */
    }
    < section
      style={{ background: C.bgWhite }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-4xl">
            {governanceContent.heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            {governanceContent.description}
          </p>
        </div>

        {
          /* Living Trust Framework with Realistic Boardroom Audit Imagery */
        }
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {
            /* Left: Realistic AI Governance Audit Photograph */
          }
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ParallaxFrame distance={26} className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-200">
              <img
                src={resolveAsset(governanceContent.image.src)}
                alt={governanceContent.image.alt}
                className="h-[440px] w-full scale-[1.08] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/90 via-[#111420]/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="text-xl font-bold text-white">
                  {governanceContent.imageTitle}
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/20 pt-3 text-xs text-slate-200">
                  {governanceContent.imagePoints.map((point) => <div key={point}>{point}</div>)}
                </div>
              </div>
            </ParallaxFrame>
          </div>

          {
            /* Right: 6 Governance Principle Cards */
          }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {GOVERNANCE_ITEMS.map((pillar, pIdx) => <ScrollReveal key={pillar.num} delay={pIdx * 0.05} y={18}><div
              className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all hover:border-[#1657ff] hover:bg-white hover:shadow-sm"
            >
              <h3 className="text-base font-bold text-[#111420]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {pillar.desc}
              </p>
            </div></ScrollReveal>)}
          </div>
        </div>
      </div>
    </section >

    {
      /* ── SECTION 10: WHY ORGANIZATIONS CHOOSE OASYS (STAT SPREAD WITH CINEMATIC VR BACKGROUND) ── */
    }
    < section className="relative overflow-hidden border-b border-slate-800/80 bg-[#060812] py-24 lg:py-32 text-white" >
      {
        /* Realistic Cinematic VR Creator Background Image (Matching User Reference) */
      }
      < ParallaxFrame distance={40} className="absolute inset-0 z-0 pointer-events-none" >
        <img
          src={resolveAsset(whyContent.backgroundImage.src)}
          alt={whyContent.backgroundImage.alt}
          className="h-full w-full scale-[1.1] object-cover object-right sm:object-[75%_center] opacity-80 lg:opacity-90"
        />
        {
          /* Subtle Ambient Studio Overlays for Perfect Readability & Visual Depth */
        }
        <div className="absolute inset-0 bg-gradient-to-r from-[#060812]/95 via-[#060812]/75 to-[#060812]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060812] via-transparent to-[#060812]/90" />
        <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl pointer-events-none" />
        <div className="absolute right-10 bottom-1/4 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-3xl pointer-events-none" />
      </ParallaxFrame >

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {whyContent.headingLine + " "}<br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
              {whyContent.headingAccent}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl font-normal">
            {whyContent.description}
          </p>
        </ScrollReveal>

        {
          /* Stat & Capabilities Grid with Sleek Floating Cards inspired by Reference */
        }
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_OASYS.map((item, idx) => {
            return <ScrollReveal key={idx} delay={idx * 0.06} y={24}><div
              className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1d]/70 p-7 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-purple-500/50 hover:bg-[#0d1527]/85 hover:shadow-[0_20px_50px_rgba(168,85,247,0.22)]"
            >
              {item.hexAccent && <div className="absolute -right-8 -top-8 w-32 h-32 border border-purple-500/30 rounded-3xl rotate-45 pointer-events-none bg-purple-600/5 group-hover:border-purple-400/50 transition-colors" />}

              <h3 className="text-lg font-bold text-white group-hover:text-purple-100 transition-colors">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90 font-normal">
                {item.desc}
              </p>
            </div></ScrollReveal>;
          })}
        </div>

        {
          /* Brochure Action Strip */
        }
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#0a0f1d]/85 p-8 backdrop-blur-xl sm:flex-row sm:items-center shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white">
              {whyContent.brochure.heading}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {whyContent.brochure.description}
            </p>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>{whyContent.brochure.buttonLabel}</span>
          </button>
        </div>
      </div>
    </section >

    {/* ── SECTION 11: DEPLOYED AI CASE STUDIES (SHOWCASE GALLERY) ── */}
    < section
      style={{ background: C.bgMist }}
      className="border-b border-[#e2dcce] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
              {caseStudiesContent.heading}
            </h2>
          </div>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--secondary"
          >
            <span>{caseStudiesContent.allButtonLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </ScrollReveal>

        {
          /* Featured Case Study Hero Split */
        }
        <div className="mt-14 rounded-3xl border border-[#e2dcce] bg-white p-8 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCaseStudy}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-[380px] w-full"
                >
                  <img
                    src={CASE_STUDIES[activeCaseStudy].image}
                    alt={CASE_STUDIES[activeCaseStudy].title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                    <div>
                      <span className="font-mono text-xs text-[#38bdf8] font-bold">
                        {CASE_STUDIES[activeCaseStudy].client}
                      </span>
                      <div className="text-xl font-bold">
                        {CASE_STUDIES[activeCaseStudy].metricLabel}
                      </div>
                    </div>
                    <span className="font-mono text-3xl font-black text-white">
                      {CASE_STUDIES[activeCaseStudy].metric}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-2xl font-bold text-[#111420]">
                {CASE_STUDIES[activeCaseStudy].title}
              </h3>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    {caseStudiesContent.labels.need}
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].need}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    {caseStudiesContent.labels.solution}
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].solution}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#111420]">
                    {caseStudiesContent.labels.value}
                  </h4>
                  <p className="mt-1 text-sm text-[#475569]">
                    {CASE_STUDIES[activeCaseStudy].value}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setIsConsultationOpen(true)}
                  className="oasys-cta oasys-cta--secondary"
                >
                  <span>{caseStudiesContent.briefButtonLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {
            /* Case Study Thumbnails Navigation */
          }
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#ede8df] pt-8 sm:grid-cols-5">
            {CASE_STUDIES.map((study, idx) => {
              const isActive = activeCaseStudy === idx;
              return <button
                key={study.id}
                onClick={() => setActiveCaseStudy(idx)}
                style={{ borderRadius: "16px" }}
                className={`rounded-2xl p-4 text-left transition-all ${isActive ? "bg-[#0085B8]/10 border-2 border-[#0085B8] shadow-xs" : "bg-slate-50 border border-slate-200/60 hover:bg-slate-100"}`}
              >
                <h4 className="text-sm font-bold text-[#0b1324] line-clamp-1">
                  {study.client}
                </h4>
              </button>;
            })}
          </div>
        </div>
      </div>
    </section >

    {/* ── SECTION 12: FREQUENTLY ASKED QUESTIONS ── */}
    <OasysFaqSection
      faqs={FAQS}
      background={C.bgIvory}
      searchPlaceholder={faqContent.searchPlaceholder}
    />

    {
      /* ── SECTION 13: FINAL CONVERSION SECTION (WARM LUXURY GRADIENT) ── */
    }
    < section
      style={{
        background: "linear-gradient(180deg, #f5efe6 0%, #ede3d5 100%)"
      }}
      className="py-24 lg:py-32"
    >
      <ScrollReveal className="mx-auto max-w-5xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#111420] sm:text-5xl">
          {ctaContent.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#475569]">
          {ctaContent.description}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>{ctaContent.primaryLabel}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIsConsultationOpen(true)}
            className="oasys-cta oasys-cta--secondary"
          >
            <Download className="h-4 w-4" />
            <span>{ctaContent.secondaryLabel}</span>
          </button>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 border-t border-[#e2dcce] pt-8 text-xs font-mono text-[#7c8497]">
          {ctaContent.badges.map((badge) => <div key={badge} className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#059669]" />
            <span>{badge}</span>
          </div>)}
        </div>
      </ScrollReveal>
    </section >

    {
      /* ── INTERACTIVE CONSULTATION MODAL ── */
    }
    < AnimatePresence >
      {isConsultationOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsConsultationOpen(false)}
          className="absolute inset-0 bg-[#111420]/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl"
        >
          <div className="pointer-events-none absolute inset-0 z-0">
            <img
              src={resolveAsset(consultationForm.backgroundImage)}
              alt=""
              aria-hidden="true"
              style={{
                maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 85%)",
                WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 48%, rgba(0,0,0,0) 85%)",
              }}
              className="h-full w-full object-cover object-top opacity-[0.16]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/90 to-white" />
          </div>

          <button
            onClick={() => setIsConsultationOpen(false)}
            aria-label={consultationForm.closeLabel}
            className="absolute right-5 top-5 z-20 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative z-10">
            <div className="border-b border-slate-200/70 pb-5 text-center px-6">
              <h3
                className="text-2xl font-bold text-[#0b1324]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {consultationForm.title}
              </h3>
            </div>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-[#0b1324]">
                    {consultationForm.fields[0].label}
                  </label>
                  <input
                    type={consultationForm.fields[0].type}
                    placeholder={consultationForm.fields[0].placeholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0b1324]">
                    {consultationForm.fields[1].label}
                  </label>
                  <input
                    type={consultationForm.fields[1].type}
                    placeholder={consultationForm.fields[1].placeholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0b1324]">
                  {consultationForm.fields[2].label}
                </label>
                <input
                  type={consultationForm.fields[2].type}
                  placeholder={consultationForm.fields[2].placeholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0085B8] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    alert(consultationForm.successMessage);
                    setIsConsultationOpen(false);
                  }}
                  className="oasys-cta oasys-cta--primary w-full"
                >
                  <span>{consultationForm.submitLabel}</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>}
    </AnimatePresence >
  </div >;
}
