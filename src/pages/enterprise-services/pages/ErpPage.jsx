import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Cloud,
  Code2,
  Compass,
  Database,
  Factory,
  FolderKanban,
  GraduationCap,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  PackageCheck,
  PlugZap,
  Rocket,
  ShoppingCart,
  SlidersHorizontal,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  Wrench,
  ArrowRightLeft
} from "lucide-react";
import { BackgroundCubesGrid } from "../../../components/ui/background-cubes-grid";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
import officeHqImg from "../../../assets/images/contact/office-glass-hq.jpg";
import commandCenterImg from "../../../assets/images/contact/office-command-center.jpg";
import officeLabImg from "../../../assets/images/contact/office-innovation-lab.jpg";
import campusImg from "../../../assets/images/contact/hero-campus-4k.webp";
import journeyDashboardImg from "../../../assets/images/journey/journey-dashboard.jpg";
import journeyOfficeImg from "../../../assets/images/journey/journey-office.jpg";
import journeyCityImg from "../../../assets/images/journey/journey-city.jpg";
import discoverImg from "../../../assets/images/deployment/discover.webp";
import architectImg from "../../../assets/images/deployment/architect.webp";
import buildImg from "../../../assets/images/deployment/build.webp";
import validateImg from "../../../assets/images/deployment/validate.webp";
import deployImg from "../../../assets/images/deployment/deploy.webp";
import optimizeImg from "../../../assets/images/deployment/optimize.webp";
import integrateImg from "../../../assets/images/deployment/integrate.webp";
import smartGovImg from "../../../assets/images/customer-success/smart-government.webp";
import mfgImg from "../../../assets/images/customer-success/manufacturing.webp";
import healthcareImg from "../../../assets/images/customer-success/healthcare-ai.webp";
import gisImg from "../../../assets/images/customer-success/gis-intelligence.webp";
import eduImg from "../../../assets/images/cybersecurity/industries/industry-education.webp";
import whyOasysHqImg from "../../../assets/images/cybersecurity/why-oasys-hq.webp";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import ErpImplementationExperience from "../components/ErpImplementationExperience";

const ERP_CARD_VISUALS = [
  discoverImg,
  architectImg,
  buildImg,
  validateImg,
  deployImg,
  optimizeImg,
  integrateImg,
  journeyDashboardImg,
];

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";
const WHITE = "#ffffff";

const stats = [
  { n: "14+", l: "Years Industry Experience" },
  { n: "500+", l: "Clients" },
  { n: "600+", l: "Employees" },
  { n: "SAP", l: "Gold Partner" }
];

const services = [
  {
    icon: Compass,
    image: discoverImg,
    title: "ERP Consulting",
    body: "Review your current workflows, software, and goals before choosing or upgrading an ERP system."
  },
  {
    icon: Rocket,
    image: deployImg,
    title: "ERP Implementation",
    body: "Full ERP setup from planning and configuration through testing, training, launch, and ongoing support."
  },
  {
    icon: Code2,
    image: buildImg,
    title: "Custom ERP Development",
    body: "Build extra features and tools when standard ERP software does not cover your unique workflows."
  },
  {
    icon: SlidersHorizontal,
    image: architectImg,
    title: "ERP Customization",
    body: "Tailor your ERP workflows, approvals, and reports around how your teams actually work."
  },
  {
    icon: PlugZap,
    image: integrateImg,
    title: "ERP System Integration",
    body: "Connect your ERP with portals, databases, banking tools, and other business apps."
  },
  {
    icon: ArrowRightLeft,
    image: commandCenterImg,
    title: "ERP Migration",
    body: "Move your data safely from old legacy software or older ERP versions to a modern system."
  },
  {
    icon: LifeBuoy,
    image: optimizeImg,
    title: "ERP Support & Maintenance",
    body: "Post-launch helpdesk, troubleshooting, updates, and daily system administration."
  }
];

const platforms = [
  {
    icon: Layers,
    name: "SAP ERP",
    path: "/services/sap-solutions",
    body: "Full SAP setup, integrations, reporting, and support. Oasys has delivered SAP across government corporations, universities, and manufacturing companies."
  },
  {
    icon: Database,
    name: "Oracle ERP",
    path: "/services/erp-solutions/oracle-erp",
    body: "Oracle ERP consulting, setup, customization, user training, and ongoing support."
  },
  {
    icon: Cloud,
    name: "Zoho ERP",
    path: "/services/erp-solutions/zoho-erp",
    body: "Connected cloud apps for finance, inventory, sales, purchasing, and HR. We handle setup, customization, and support."
  },
  {
    icon: Boxes,
    name: "Odoo ERP",
    path: "/services/erp-solutions/odoo-erp",
    body: "Modular business apps for accounting, sales, inventory, manufacturing, HR, and projects. We handle setup, integration, and support."
  },
  {
    icon: Workflow,
    name: "Microsoft Dynamics",
    path: "/services/erp-solutions/microsoft-dynamics",
    body: "Connects finance, supply chain, sales, and operations inside the Microsoft ecosystem. We handle consulting, setup, and support."
  }
];

const modules = [
  {
    icon: Landmark,
    title: "Finance & Accounting",
    body: "Financial management, accounting, budgeting, and automated reporting."
  },
  {
    icon: ShoppingCart,
    title: "Procurement",
    body: "Purchase workflows, vendor approvals, and procurement tracking."
  },
  {
    icon: PackageCheck,
    title: "Inventory Management",
    body: "Real-time stock visibility, warehouse control, and material movement."
  },
  {
    icon: Users,
    title: "Human Resources & Payroll",
    body: "Employee records, attendance, HR processes, and compliant payroll."
  },
  {
    icon: TrendingUp,
    title: "Sales & Distribution",
    body: "Sales workflows, order processing, billing, and distribution tracking."
  },
  {
    icon: Truck,
    title: "Supply Chain Management",
    body: "End-to-end procurement, inventory, logistics, and vendor coordination."
  },
  {
    icon: Wrench,
    title: "Asset Management",
    body: "Asset records, utilization tracking, maintenance schedules, and lifecycle control."
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    body: "Project planning, milestone tracking, budgets, and operational reporting."
  }
];

const integrations = [
  "API Integration",
  "Legacy Application Integration",
  "CRM Integration",
  "Accounting Integration",
  "Payroll Integration",
  "Data Integration",
  "Third-Party Application Integration"
];

const steps = [
  { n: "01", image: discoverImg, t: "Requirement Assessment", b: "Understand business processes, current systems, operational requirements, and reporting needs." },
  { n: "02", image: architectImg, t: "Process Mapping", b: "Map existing workflows and identify areas requiring ERP configuration, integration, or custom development." },
  { n: "03", image: officeLabImg, t: "Solution Planning", b: "Define modules, implementation scope, integration points, data requirements, and project milestones." },
  { n: "04", image: buildImg, t: "Configuration & Customization", b: "Configure the ERP environment and implement approved business-specific workflows." },
  { n: "05", image: integrateImg, t: "Integration & Data Migration", b: "Connect required systems and migrate clean data from existing applications." },
  { n: "06", image: validateImg, t: "Testing & Validation", b: "Validate workflows, integrations, permissions, reports, and business processes." },
  { n: "07", image: deployImg, t: "User Training", b: "Train teams across departments on daily workflows and ERP usage." },
  { n: "08", image: optimizeImg, t: "Go-Live & Support", b: "Support launch and provide post-go-live technical assistance and maintenance." }
];

const industries = [
  {
    icon: Building2,
    image: smartGovImg,
    title: "Government & Public Sector",
    body: "ERP environments for finance, procurement, HR, materials, file lifecycle management, and citizen administration."
  },
  {
    icon: GraduationCap,
    image: eduImg,
    title: "Education",
    body: "ERP capabilities covering finance, student lifecycle, examinations, affiliation, assets, and campus operations."
  },
  {
    icon: Factory,
    image: mfgImg,
    title: "Manufacturing",
    body: "ERP support for finance, materials, production planning, quality checks, maintenance, and plant reporting."
  },
  {
    icon: Home,
    image: campusImg,
    title: "Real Estate",
    body: "ERP environments combining finance, materials, HR, file management, and property-specific workflows."
  },
  {
    icon: Truck,
    image: journeyCityImg,
    title: "Logistics & Supply Chain",
    body: "ERP capabilities connecting procurement, inventory, warehouses, dispatch, and distribution reporting."
  }
];

const cases = [
  {
    org: "Odisha State Civil Supplies Corporation",
    image: smartGovImg,
    body: "SAP ERP implemented at headquarters and all 30 district offices, covering FICO, MM, SD, and PP, with integration to external applications."
  },
  {
    org: "Biju Patnaik University of Technology",
    image: eduImg,
    body: "SAP ERP implemented at BPUT and 137 affiliated colleges, with FICO and connected portals for student, LMS, research, placement, and university operations."
  },
  {
    org: "Utkal University & Culture",
    image: campusImg,
    body: "SAP ERP implemented across the university and 75 affiliated colleges, covering finance and accounting, student lifecycle, affiliation, and examination."
  },
  {
    org: "Cuttack Development Authority",
    image: gisImg,
    body: "ERP implementation including Finance & Controlling, Material Management, File Lifecycle Management, Human Capital Management, and a custom Real Estate Management System."
  },
  {
    org: "NALCO",
    image: mfgImg,
    body: "SAP ERP used for budget control and capital expenditure monitoring, with integration between OMS applications and SAP."
  }
];

const reasons = [
  { t: "Broad Implementation Experience", b: "Proven work across government agencies, universities, factories, and private businesses." },
  { t: "SAP Gold Partner", b: "Oasys is an SAP Gold Partner with a strong track record of successful SAP rollouts." },
  { t: "End-to-End ERP Support", b: "One team for consulting, setup, integration, customization, migration, and daily support." },
  { t: "System Integration Experience", b: "Connects your ERP with portals, databases, and other tools your teams already use." },
  { t: "Large Delivery Team", b: "600+ staff serving 500+ clients across public and private sectors." },
  { t: "Multi-Site Operations", b: "Built for organizations with multiple offices, affiliated colleges, warehouses, or retail outlets." }
];

const dataControl = [
  "Centralized Business Data",
  "Management Dashboards",
  "Operational Reporting",
  "Role-Based Access",
  "Audit Trails",
  "Data Backups",
  "Integration Monitoring"
];

const faqs = [
  {
    q: "Is Oasys an ERP software development company in Bhubaneswar?",
    a: "Yes. Oasys Tech Solutions provides ERP consulting, setup, custom development, integration, migration, and support from Bhubaneswar."
  },
  {
    q: "What industries does Oasys cover with its ERP solutions?",
    a: "We serve government and public-sector agencies, universities, manufacturing, real estate, and logistics businesses."
  },
  {
    q: "Does Oasys provide ERP implementation services in Bhubaneswar?",
    a: "Yes. We handle everything from workflow review and setup to data migration, testing, user training, and ongoing support."
  },
  {
    q: "Which ERP platforms does Oasys work with?",
    a: "We work with SAP ERP, Oracle ERP, Zoho ERP, Odoo ERP, and Microsoft Dynamics ERP, depending on what fits your needs."
  },
  {
    q: "Does Oasys provide SAP ERP implementation services in India?",
    a: "Yes. Oasys has delivered SAP ERP across government departments, universities, and manufacturing companies in India."
  },
  {
    q: "Can ERP systems be integrated with existing software?",
    a: "Yes. We connect ERP systems with your existing portals, databases, CRM, payroll, accounting, and third-party tools."
  },
  {
    q: "Does Oasys provide ERP solutions for government and educational institutions?",
    a: "Yes. We have extensive experience delivering ERP and SAP systems for government bodies, universities, and affiliated colleges."
  },
  {
    q: "How much does ERP implementation cost in India?",
    a: "Cost depends on the platform, user count, modules, custom features, integrations, data migration, and support level. We provide a clear estimate after reviewing your requirements."
  }
];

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

function FadeUp({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const op = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex items-center overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24"
      style={{ minHeight: "min(760px, 95vh)" }}
    >
      <BackgroundCubesGrid
        className="absolute inset-0 w-full h-full"
        topColor="#cbe5fe"
        leftColor="#7cb9f7"
        rightColor="#4f9cf2"
        glowColor="#00d8ff"
        glow={0.85}
        amplitude={0.75}
        speed={7}
        idleRipples={true}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, rgba(255,255,255,0.45) 0%, rgba(226,240,254,0.55) 55%, rgba(191,219,254,0.7) 100%)"
        }}
      />

      <motion.div
        style={{ opacity: op, y }}
        className="relative z-10 mx-auto w-[min(1200px,calc(100%-3rem))] text-center flex flex-col items-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-bold text-[#0b1324]"
          style={{
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
            lineHeight: 1.08,
            letterSpacing: "-0.015em"
          }}
        >
          <span className="block">ERP Solutions &amp; Implementation</span>
          <span className="block mt-1" style={{ color: BLUE }}>
            Services in India
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-700"
        >
          Oasys builds and implements connected ERP systems that bring finance,
          supply chain, HR, and reporting together in one reliable platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#services" className="oasys-cta oasys-cta--primary">
            <span>Explore Our ERP Solutions</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#contact" className="oasys-cta oasys-cta--secondary">
            <span>Discuss Your Requirements</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function StatBar() {
  return (
    <section
      className="relative z-10 py-12"
      style={{
        background: `linear-gradient(135deg, ${BLUE} 0%, #0284c7 50%, ${ACCENT_BLUE} 100%)`,
        color: WHITE,
        boxShadow: "0 10px 30px rgba(0, 133, 184, 0.2)"
      }}
    >
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))] grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <FadeUp key={s.n} delay={i * 0.06}>
            <div className="border-l-2 border-white/30 pl-5">
              <strong
                className="block text-3xl sm:text-4xl font-bold leading-none text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {s.n}
              </strong>
              <span className="mt-2 block text-sm text-white/85 leading-snug">
                {s.l}
              </span>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

function NarrativeSection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: MIST }}>
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
            <h2
              className="lg:col-span-7 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] m-0"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Your Business Has the Data. The Challenge Is Getting It to Work Together.
            </h2>
            <p className="lg:col-span-5 text-base sm:text-lg leading-relaxed text-slate-600 m-0">
              As organizations grow, spreadsheets multiply, departments work in separate tools,
              inventory gets out of sync, and financial reports take weeks to reconcile.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-slate-900 shadow-[0_20px_50px_-12px_rgba(11,19,36,0.18)] ring-1 ring-slate-200/80">
              <ParallaxFrame distance={26} className="w-full">
                <img
                  src={journeyDashboardImg}
                  alt="Unified enterprise ERP data visibility"
                  className="h-[320px] sm:h-[420px] w-full scale-[1.08] object-cover block"
                  loading="lazy"
                />
              </ParallaxFrame>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent" />
            </div>

            <div className="grid gap-6 rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-sm lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p
                  className="text-xl sm:text-2xl font-bold leading-snug text-[#0b1324] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  &ldquo;Your data is fine. Your systems just aren&apos;t connected.&rdquo;
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                  Oasys builds ERP systems that connect finance, supply chain, HR, CRM,
                  and reporting into one unified workflow.
                </p>
              </div>
              <div className="lg:col-span-5">
                <p
                  className="pl-4 text-xs sm:text-sm leading-relaxed text-slate-600 m-0"
                  style={{ borderLeft: `3px solid ${BLUE}` }}
                >
                  According to Wolters Kluwer&apos;s 2025 Pulse of Finance report, 59.3% of Indian finance
                  leaders lack real-time visibility, 56.3% cite siloed data, and 48.5% rely on
                  time-consuming manual processes.
                </p>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="max-w-3xl mb-14">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ERP Services for Enterprise Operations
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              ERP projects involve more than installing software. Oasys supports every stage
              from planning and setup to integration and daily operations.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const isLastOdd = i === services.length - 1 && services.length % 3 === 1;
            return (
              <FadeUp
                key={s.title}
                delay={i * 0.04}
                className={isLastOdd ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <div
                  className={`group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/50 hover:shadow-lg ${isLastOdd ? "grid grid-cols-1 lg:grid-cols-12 items-center" : "flex flex-col"
                    }`}
                >
                  <div
                    className={`relative overflow-hidden bg-slate-900 ${isLastOdd ? "h-52 lg:h-60 lg:col-span-5" : "h-44 w-full"
                      }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent ring-1 ring-inset ring-white/30" />
                  </div>
                  <div className={`p-6 ${isLastOdd ? "lg:col-span-7 lg:p-8" : "flex-1"}`}>
                    <h3
                      className={`font-bold text-[#0b1324] mb-2 ${isLastOdd ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                        }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                      {s.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlatformsSection() {
  const [activePlatform, setActivePlatform] = useState(0);
  const current = platforms[activePlatform];

  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: NAVY }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0, 133, 184, 0.18) 0%, transparent 50%)"
        }}
      />

      <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ERP Platforms &amp; Enterprise Technologies
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed m-0">
              Oasys implements and supports leading enterprise ERP platforms tailored to your workflows.
            </p>
          </div>
        </FadeUp>

        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {platforms.map((p, i) => {
            const isActive = activePlatform === i;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setActivePlatform(i)}
                style={{ borderRadius: "9999px" }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${isActive
                    ? "bg-[#0085B8] text-white shadow-lg"
                    : "bg-white/[0.06] text-slate-300 border border-white/15 hover:bg-white/[0.12] hover:text-white"
                  }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] lg:grid-cols-12 items-center"
          >
            <div className="p-8 sm:p-12 lg:col-span-7">
              <h3
                className="text-2xl sm:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {current.name}
              </h3>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
                {current.body}
              </p>
              <Link
                to={current.path}
                className="oasys-cta oasys-cta--primary"
              >
                <span>Explore {current.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="h-64 sm:h-80 lg:h-full lg:col-span-5 overflow-hidden bg-slate-900">
              <img
                src={commandCenterImg}
                alt={current.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ModulesSection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: MIST }}>
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <h2
            className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            ERP Modules That Connect Core Business Functions
          </h2>
        </FadeUp>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <FadeUp key={m.title} delay={i * 0.04}>
              <OasysBrandFadeCard
                image={ERP_CARD_VISUALS[i % ERP_CARD_VISUALS.length]}
                title={m.title}
                description={m.body}
                imageHeight="h-36 sm:h-40"
              />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntegrationSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-5"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ERP Integration for Connected Business Systems
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 mb-5">
              An ERP system rarely works alone. Oasys integrates your ERP with existing
              applications, portals, databases, and third-party services.
            </p>
            <p className="text-sm sm:text-base font-medium text-[#0085B8] m-0">
              Our Odisha State Civil Supplies Corporation rollout connected SAP ERP with SCMS, P-PAS, and GTS through PI/PO.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <ParallaxFrame
            distance={20}
            className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-xl bg-slate-900 mb-8"
          >
            <img
              src={integrateImg}
              alt="Enterprise ERP systems integration architecture"
              className="h-[280px] sm:h-[360px] w-full scale-[1.06] object-cover block"
              loading="lazy"
            />
          </ParallaxFrame>
        </FadeUp>

        <FadeUp delay={0.12}>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {integrations.map((item, idx) => {
              const isLastOdd = idx === integrations.length - 1 && integrations.length % 4 === 3;
              return (
                <div
                  key={item}
                  style={{ borderRadius: "14px" }}
                  className={`flex items-center gap-3 rounded-xl border border-slate-200 bg-[#f4f7fc] px-4 py-3.5 text-sm font-semibold text-[#0b1324] transition-colors hover:border-[#0085B8]/50 hover:bg-white ${isLastOdd ? "lg:col-span-2" : ""
                    }`}
                >
                  <span className="oasys-bullet" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = steps[activeStep];

  return (
    <section className="relative py-20 lg:py-28" style={{ background: MIST }}>
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              A Structured ERP Implementation Process
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              Follow an 8-stage delivery journey from initial requirement discovery through validation, training, and live post-launch optimization.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-8">
          {steps.map((s, i) => {
            const isActive = activeStep === i;
            return (
              <button
                key={s.n}
                type="button"
                onClick={() => setActiveStep(i)}
                style={{ borderRadius: "14px" }}
                className={`rounded-xl py-3 px-2 text-center font-bold text-xs sm:text-sm transition-all duration-200 border ${isActive
                    ? "bg-[#0085B8] text-white border-[#0085B8] shadow-md"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#0085B8]/50"
                  }`}
              >
                {s.n}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.n}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg lg:grid-cols-12 items-center"
          >
            <div className="h-64 sm:h-80 lg:h-[360px] lg:col-span-6 overflow-hidden bg-slate-900">
              <img
                src={current.image}
                alt={current.t}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-8 sm:p-10 lg:col-span-6">
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#0b1324] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {current.t}
              </h3>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                {current.b}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1))}
                  style={{ borderRadius: "9999px" }}
                  className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0b1324] transition-colors hover:border-[#0085B8] hover:text-[#0085B8]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  style={{ borderRadius: "9999px" }}
                  className="rounded-full bg-[#0085B8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#006f99]"
                >
                  Next Step
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function IndustriesSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ERP Solutions for Different Industries
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Built for organizations operating complex workflows, multiple locations, and interconnected departments.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => {
            const isLastPair = i >= 3;
            return (
              <FadeUp
                key={ind.title}
                delay={i * 0.05}
                className={isLastPair && i === 3 ? "lg:col-span-2" : ""}
              >
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/50 hover:shadow-lg flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent ring-1 ring-inset ring-white/30" />
                  </div>
                  <div className="p-6 sm:p-7 flex-1">
                    <h3
                      className="text-xl font-bold text-[#0b1324] mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {ind.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                      {ind.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp>
          <div className="mt-10">
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Explore ERP Solutions by Industry</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function CasesSection() {
  return <ErpImplementationExperience projects={cases} />;
}

function WhySection() {
  return (
    <section className="py-20 lg:py-28" style={{ background: MIST }}>
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Choose Oasys for ERP Services?
          </h2>
        </FadeUp>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <FadeUp key={r.t} delay={i * 0.05}>
              <OasysBrandFadeCard
                image={ERP_CARD_VISUALS[i % ERP_CARD_VISUALS.length]}
                title={r.t}
                description={r.b}
                imageHeight="h-40 sm:h-44"
              />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function DataControlSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ERP Data, Reporting &amp; Access Control
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 m-0">
              A well-implemented ERP environment gives authorized teams reliable access
              to operational data while supporting audit-ready reporting and control.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dataControl.map((item, idx) => {
              const isLastOdd = idx === dataControl.length - 1 && dataControl.length % 4 === 3;
              return (
                <div
                  key={item}
                  style={{ borderRadius: "16px" }}
                  className={`flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#f4f7fc] px-5 py-4 text-sm font-semibold text-[#0b1324] transition-colors hover:border-[#0085B8]/50 hover:bg-white ${isLastOdd ? "lg:col-span-2" : ""
                    }`}
                >
                  <span className="oasys-bullet" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={faqs}
      background={MIST}
      subtitle="Answers to common questions about ERP consulting, implementation, integrations, and support."
      searchPlaceholder="Search ERP consulting, SAP, migration, or support..."
    />
  );
}

function ContactSection() {
  return (
    <OasysConsultationSection
      id="contact"
      title="Planning an ERP Implementation?"
      description="Whether you are evaluating a new ERP system, replacing legacy software, or connecting existing applications, Oasys can review your requirements and recommend the right approach."
      links={platforms}
      submitLabel="Discuss Your ERP Requirements"
      subjectPrefix="ERP enquiry"
    />
  );
}

export function ErpPage() {
  return (
    <>
      <Hero />
      <StatBar />
      <NarrativeSection />
      <ServicesSection />
      <PlatformsSection />
      <ModulesSection />
      <IntegrationSection />
      <ProcessSection />
      <IndustriesSection />
      <CasesSection />
      <WhySection />
      <DataControlSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

export default ErpPage;
