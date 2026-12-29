import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Pagination, Navigation, Keyboard, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import infraHeroImg from "../../../assets/images/infra/infra-hero.jpg";
import infraCloudImg from "../../../assets/images/infra/infra-cloud.jpg";
import infraDatacenterImg from "../../../assets/images/infra/infra-datacenter.jpg";
import infraNetworkImg from "../../../assets/images/infra/infra-network.jpg";
import infraNocImg from "../../../assets/images/infra/infra-noc.jpg";
import infraSecurityImg from "../../../assets/images/infra/infra-security.jpg";
import iotSmartCityImg from "../../../assets/images/iot/iot-smart-city.jpg";
import iotIrrigationImg from "../../../assets/images/iot/iot-irrigation.jpg";
import govImg from "../../../assets/images/customer-success/smart-government.webp";
import healthImg from "../../../assets/images/customer-success/healthcare-ai.webp";
import mfgImg from "../../../assets/images/customer-success/manufacturing.webp";
import logoDell from "../../../assets/images/infra/logos/dell.svg";
import logoHp from "../../../assets/images/infra/logos/hp.svg";
import logoCisco from "../../../assets/images/infra/logos/cisco.svg";
import logoMicrosoft from "../../../assets/images/infra/logos/microsoft.svg";
import logoOracle from "../../../assets/images/infra/logos/oracle.svg";
import logoSap from "../../../assets/images/infra/logos/sap.svg";
import logoSalesforce from "../../../assets/images/infra/logos/salesforce.svg";
import logoOdoo from "../../../assets/images/infra/logos/odoo.svg";
import logoAws from "../../../assets/images/infra/logos/aws.svg";
import logoZoho from "../../../assets/images/infra/logos/zoho.svg";
import "../enterprise.css";

/* Same design language as the GIS / IoT pages (cinematic hero, parallax photography, navy + soft-blue sections,
   underline form), told as a story: problem -> one answer -> services -> journey -> proof -> contact. */
const EASE = [0.22, 1, 0.36, 1];
const HEADING = { fontFamily: "var(--font-heading)" };
const CMS = "/api/v1/storage/assets/cms/";

/* ───────────────────────────── CONTENT (from the approved copy) ───────────────────────────── */

const EXPERIENCE = [
  { to: 14, suffix: "+", unit: "Years", label: "Technology and project delivery experience" },
  { to: 400, suffix: "+", unit: "Projects", label: "Completed across business and government environments" },
  { to: 200, suffix: "+", unit: "Clients", label: "Across government, PSU, institutional and enterprise sectors" },
  { text: "Level 5", unit: "CMMI DEV", label: "Process maturity for structured technology delivery" },
];

const ABOUT = [
  "Disconnected networks, isolated cloud environments, and unlinked surveillance systems drain resources, delay maintenance, and create blind spots across multi-location operations.",
  "Oasys eliminates tech fragmentation by bringing your entire IT ecosystem under one coordinated management umbrella. Whether you are running government departments, smart campuses, urban infrastructure, or enterprise hubs, our integrated infrastructure keeps your operations seamless and secure.",
  "Rooted in Bhubaneswar, we uniquely combine heavy IT infrastructure engineering with deep enterprise software and e-governance expertise to build truly future-ready foundations.",
];

/* Pages that do not exist yet point to the contact form; swap `href` once the service pages are live. */
const SERVICES = [
  {
    title: "Network and Infrastructure",
    body: "Network infrastructure services for government offices, campuses, public facilities and enterprises, covering connectivity, Wi-Fi, and integrated network environments.",
    cta: "Network Infrastructure Services",
    href: "#contact",
    image: infraNetworkImg,
    alt: "Engineer inspecting an enterprise core switching cabinet",
  },
  {
    title: "Cloud and Virtual Services",
    body: "Cloud infrastructure services that help organizations host, migrate, and manage applications while connecting cloud environments with existing systems.",
    cta: "Cloud and Virtual Services",
    href: "/cloud-computing",
    image: infraCloudImg,
    alt: "Architects planning a cloud environment",
  },
  {
    title: "Security and Data Protection",
    body: "Infrastructure security, backup and data protection solutions planned around organizational systems, users and operational requirements.",
    cta: "Cybersecurity and Data Protection",
    href: "/cybersecurity",
    image: infraSecurityImg,
    alt: "Access-controlled corridor beside a secure server room",
  },
  {
    title: "Surveillance and Command Centres",
    body: "CCTV surveillance solutions combining IP cameras, video management, remote monitoring and command-centre integration.",
    cta: "CCTV and Command Centre Solutions",
    href: "#contact",
    image: infraNocImg,
    alt: "Operators in a calm command centre",
  },
  {
    title: "IoT and Connected Infrastructure",
    body: "IoT infrastructure solutions that connect pumps, lights, sensors and field equipment with dashboards, alerts and remote controls.",
    cta: "IoT and Remote Monitoring",
    href: "/iot-solutions",
    image: iotSmartCityImg,
    alt: "Connected city lighting and sensors at dusk",
  },
  {
    title: "Support and Maintenance",
    body: "Managed IT services for infrastructure monitoring, system administration, technical maintenance and multi-location support.",
    cta: "Managed Infrastructure Support",
    href: "#contact",
    image: infraDatacenterImg,
    alt: "Neatly cabled server racks maintained by a support team",
  },
];

/* The brief gives the journey's title and span only; the six stages follow the scope named in the FAQ
   (assessment, design, implementation, integration, commissioning, maintenance). Please review the wording. */
const JOURNEY = [
  {
    title: "Requirement Assessment",
    tag: "Know your sites before choosing anything",
    desc: "We start with your locations, existing systems and operational needs, before anything is specified.",
    outcome: "A clear picture of locations, systems and needs",
    img: infraNetworkImg,
  },
  {
    title: "Solution Design",
    tag: "One coordinated plan across every layer",
    desc: "Network, cloud, security, surveillance and IoT are planned together as one coordinated environment.",
    outcome: "A design that covers every layer of the environment",
    img: infraCloudImg,
  },
  {
    title: "Implementation",
    tag: "Deployed location by location",
    desc: "Hardware, connectivity and platforms are deployed location by location, with technical assistance on site.",
    outcome: "Infrastructure installed with local technical support",
    img: infraDatacenterImg,
  },
  {
    title: "Integration",
    tag: "Connected to the systems you already run",
    desc: "Infrastructure is connected with your enterprise applications, databases, monitoring platforms and workflows.",
    outcome: "Infrastructure linked to your applications and monitoring",
    img: infraSecurityImg,
  },
  {
    title: "Commissioning",
    tag: "Live, tested and handed over",
    desc: "Systems go live, are checked working together and are handed over to the people who will run them.",
    outcome: "Systems running and owned by your team",
    img: infraNocImg,
  },
  {
    title: "Continuing Support",
    tag: "Looked after long after go-live",
    desc: "Maintenance, administration and issue resolution carry on after implementation.",
    outcome: "Support that continues beyond implementation",
    img: infraHeroImg,
  },
];

const WHY = [
  { image: govImg, title: "Government Project Experience", desc: "Experience working with Government of Odisha departments, PSUs, institutions and urban authorities." },
  { image: infraCloudImg, title: "Infrastructure and Application Expertise", desc: "Infrastructure can be integrated with enterprise applications, databases, monitoring platforms and operational workflows." },
  { image: iotSmartCityImg, title: "Multi-Location Delivery", desc: "Project experience across campuses, districts, public institutions, parks and urban locations." },
  { image: infraNocImg, title: "Continuing Technical Support", desc: "Support covering maintenance, administration, issue resolution and coordination after implementation." },
];

const PROJECTS = [
  {
    metric: "4",
    metricLabel: "campuses connected",
    title: "Connecting Four OUAT Campuses Through Integrated Wi-Fi Infrastructure",
    body: "Odisha University of Agriculture and Technology required campus connectivity across four geographically separated academic locations. Oasys implemented campus Wi-Fi infrastructure in Bhubaneswar, Chiplima, Bhawanipatna and Rangeilunda, supported by network deployment and location-level technical assistance. The core infrastructure is live across all four campuses, providing a connected foundation for academic and administrative operations.",
    image: infraNetworkImg,
    alt: "Campus network infrastructure",
  },
  {
    metric: "155",
    metricLabel: "cameras across four parks",
    title: "Building Connected Urban Infrastructure for Cuttack Development Authority",
    body: "Cuttack Development Authority required stronger monitoring and connected infrastructure across public parks and city locations. Oasys implemented cloud-based CCTV with 155 cameras across four parks, IoT-based lighting, traffic-signal infrastructure and digital billboard systems. Multiple systems are now live, supporting centralized visibility and more coordinated management of urban infrastructure.",
    image: iotSmartCityImg,
    alt: "Connected urban infrastructure at dusk",
  },
  {
    metric: "33",
    metricLabel: "pilot sites monitored in real time",
    title: "Enabling Real-Time Pump Monitoring for Odisha Lift Irrigation Corporation",
    body: "Odisha Lift Irrigation Corporation required better visibility into pump activity, power consumption and equipment health across remote Community Lift Irrigation Projects. Oasys deployed GSM-connected IoT devices with three-phase monitoring, remote controls, automated alerts and centralized web and mobile access. The documented pilot covered 33 sites and enabled real-time monitoring, equipment alerts and geo-tagged installation records.",
    image: iotIrrigationImg,
    alt: "Remote irrigation pump station with monitoring equipment",
  },
];

const INDUSTRIES = [
  { name: "Government and Public Sector", desc: "Infrastructure for departments, public services and administrative operations.", image: govImg },
  { name: "Education", desc: "Campus connectivity, ICT infrastructure, computing systems and surveillance.", image: infraNetworkImg },
  { name: "Healthcare and Social Services", desc: "Centralized monitoring and infrastructure for distributed institutions.", image: healthImg },
  { name: "Power, Energy and Irrigation", desc: "IoT monitoring, connected equipment and enterprise infrastructure.", image: iotIrrigationImg },
  { name: "Ports and Transportation", desc: "Operational systems, surveillance, access control and traffic infrastructure.", image: infraNocImg },
  { name: "Urban Development", desc: "CCTV, IoT lighting, command centres and connected public infrastructure.", image: iotSmartCityImg },
  { name: "Manufacturing and Industrial", desc: "Networks, servers, storage, surveillance and application infrastructure.", image: mfgImg },
];

const CLIENTS = [
  { name: "Cuttack Development Authority", mark: "CDA" },
  { name: "Odisha University of Agriculture and Technology", mark: "OUAT" },
  { name: "Odisha Lift Irrigation Corporation", mark: "OLIC" },
  { name: "Paradip Port Authority", mark: "PPA" },
  { name: "GRIDCO Limited", mark: "GR" },
  { name: "OPTCL", mark: "OP" },
  { name: "NALCO", mark: "NA" },
  { name: "State Election Commission, Odisha", mark: "SEC" },
  { name: "SSEPD Department", mark: "SS" },
  { name: "Biju Patnaik University of Technology", mark: "BPUT" },
  { name: "OMFED", mark: "OM" },
  { name: "Tata Sponge Iron Limited", mark: "TSIL" },
];

/* Partner marks: the brands' own logo artwork (Microsoft and AWS are simple drawn versions). Swap for approved partner-kit files when available. */
const PARTNERS = [
  { name: "Dell", logo: logoDell, label: "Dell" },
  { name: "HP", logo: logoHp },
  { name: "Cisco", logo: logoCisco, label: "Cisco" },
  { name: "Microsoft", logo: logoMicrosoft, label: "Microsoft" },
  { name: "Amazon Web Services", logo: logoAws },
  { name: "Oracle", logo: logoOracle, label: "Oracle" },
  { name: "SAP", logo: logoSap },
  { name: "Salesforce", logo: logoSalesforce, label: "Salesforce" },
  { name: "Odoo", logo: logoOdoo },
  { name: "Zoho", logo: logoZoho },
];

/* Real certificate logos already in the CMS */
const CREDENTIALS = [
  { code: "CMMI Level 5 DEV", img: `${CMS}20260818_160120_cmmi-5.webp` },
  { code: "CMMI Level 3 SVC", img: `${CMS}20260818_155721_20260806_172232_cmmi.webp` },
  { code: "ISO 9001", img: `${CMS}20260818_155901_20260806_172411_iso-9001.webp` },
  { code: "ISO 20000", img: `${CMS}20260818_160446_20001.webp` },
  { code: "ISO 27001", img: `${CMS}20260818_160427_27001.webp` },
  { code: "ISO 14001", img: `${CMS}20260818_160724_ISO_14001.webp` },
  { code: "NASSCOM", img: `${CMS}20260818_155927_20260807_103328_nasscom.webp` },
];

const FAQS = [
  {
    title: "What services are included in IT infrastructure management?",
    body: "IT infrastructure management can cover networks, cloud platforms, servers, storage, cybersecurity, surveillance, IoT systems, hardware deployment and continuing technical support.",
  },
  {
    title: "Does Oasys undertake end-to-end IT infrastructure projects?",
    body: "Yes. Depending on the project scope, Oasys can support requirement assessment, solution design, implementation, integration, commissioning and maintenance.",
  },
  {
    title: "Can Oasys implement infrastructure across multiple locations?",
    body: "Yes. Oasys has experience delivering infrastructure across campuses, districts, institutions, parks and city locations.",
  },
  {
    title: "Does Oasys provide CCTV, IoT and command-centre integration?",
    body: "Yes. Oasys can connect CCTV systems, IoT devices and field infrastructure with centralized dashboards, video management platforms and command centres.",
  },
  {
    title: "Does Oasys provide support after implementation?",
    body: "Yes. Support can include infrastructure monitoring, maintenance, system administration, issue resolution and multi-location technical assistance based on the agreed service scope.",
  },
];

const FORM_SERVICES = [
  "Network and Infrastructure",
  "Cloud and Virtual Services",
  "Security and Data Protection",
  "Surveillance and Command Centres",
  "IoT and Connected Infrastructure",
  "Support and Maintenance",
];

/* ───────────────────────────── MOTION HELPERS ───────────────────────────── */

function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Text that brightens as it travels through the reading zone of the viewport */
function Lit({ children, className = "", style, from = 0.26 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "start 52%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [from, 1]);
  return (
    <motion.div ref={ref} style={reduce ? style : { ...style, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

/* Photograph that drifts inside its frame while the frame is on screen, and opens up as it enters */
function ParallaxPhoto({ src, alt, className = "", rounded = "rounded-[28px]", drift = 9, reveal = true, eager = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [`-${drift}%`, `${drift}%`]);
  const inset = useTransform(scrollYProgress, [0, 0.28], [14, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 0.6}% ${v}% ${v * 0.6}% round 28px)`);
  return (
    <motion.div
      ref={ref}
      style={reduce || !reveal ? undefined : { clipPath: clip }}
      className={`relative overflow-hidden ${rounded} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1 + (drift * 2) / 100 + 0.04 }}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
    </motion.div>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function SectionTitle({ children, sub, light = false, center = false, className = "", mb = 0 }) {
  return (
    <ScrollReveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <div style={{ marginBottom: mb }}>
      <h2
        className={`m-0 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.08] ${light ? "text-white" : "text-[#0B2039]"}`}
        style={HEADING}
      >
        {children}
      </h2>
      {sub && (
        <p className={`mb-0 mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-slate-300" : "text-[#475569]"}`}>{sub}</p>
      )}
      </div>
    </ScrollReveal>
  );
}

/* ───────────────────────────── SECTIONS ───────────────────────────── */

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(smooth, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(smooth, [0, 0.8], [1, 0.1]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay: 0.12 + i * 0.1, ease: EASE },
  });
  return (
    <section
      ref={ref}
      aria-labelledby="infra-hero-heading"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#030812] pb-16 pt-32 text-white lg:pt-36"
    >
      <motion.img
        src={infraHeroImg}
        alt="Tier-III enterprise datacenter corridor"
        className="absolute inset-0 h-[114%] w-full object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,18,0.82) 0%, rgba(3,8,18,0.72) 55%, rgba(3,8,18,0.86) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44"
        style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.95) 0%, rgba(3,8,18,0) 100%)" }}
      />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center will-change-transform lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <motion.h1
            {...rise(0)}
            id="infra-hero-heading"
            className="m-0 font-bold text-white"
            style={{ ...HEADING, fontSize: "clamp(2.25rem, 3.6vw, 3rem)", lineHeight: 1.12, textWrap: "balance" }}
          >
            IT Infrastructure Management Services
            <span className="mt-2 block text-[#38bdf8]">for Public Sector and Enterprise</span>
          </motion.h1>
          <motion.p
            {...rise(1)}
            className="mb-0 mt-5 w-full max-w-4xl text-center text-[18px] font-normal leading-relaxed text-white/90"
          >
            Infrastructure planning, implementation and support for connected public and enterprise operations.
          </motion.p>
          <motion.p
            {...rise(2)}
            className="mb-0 mt-4 w-full max-w-4xl text-center text-[16px] font-normal leading-relaxed text-slate-300"
          >
            Compliance pressures, data vulnerabilities, and aging hardware expose critical public sector and enterprise projects to
            downtime and security threats. Oasys Tech Solutions delivers hardened, secure-by-design networks, surveillance, and cloud
            environments that guarantee uninterrupted operations.
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex justify-center">
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Discuss Your Requirement</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        {...rise(5)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55 md:flex"
      >
        Scroll
        <span className="relative block h-9 w-px overflow-hidden bg-white/20">
          <span className="infra-scrollcue absolute inset-x-0 top-0 h-3 bg-white/80" />
        </span>
      </motion.div>
    </section>
  );
}

/* Our Experience: big numerals on a navy band, divided by hairlines (no boxes) */
function Experience() {
  return (
    <section className="relative bg-[#030812] pb-20 pt-6 text-white lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.3em] text-[#38bdf8]" style={{ marginBottom: 40 }}>Our Experience</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => (
            <ScrollReveal key={e.unit} delay={i * 0.08} className="lg:border-l lg:border-white/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap" style={HEADING}>
                <span className="text-5xl font-bold tracking-tight sm:text-6xl">
                  {e.text ? e.text : <CountUp to={e.to} suffix={e.suffix} />}
                </span>
                <span className="text-xl font-semibold text-[#F58220] sm:text-2xl">{e.unit}</span>
              </div>
              <p className="mb-0 mt-3 max-w-[16rem] text-sm leading-relaxed text-slate-300">{e.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* The story: the problem and the one answer, read line by line next to a drifting photograph */
function About() {
  return (
    <section className="relative overflow-x-clip bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <h2 className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[44px] lg:leading-[1.08]" style={HEADING}>
                About Our IT Infrastructure Services
              </h2>
            </ScrollReveal>
            <ParallaxPhoto
              src={infraCloudImg}
              alt="Engineers coordinating one connected infrastructure environment"
              className="mt-10 aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(11,32,57,0.55)]"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-12 lg:col-span-7 lg:gap-20 lg:py-24">
          {ABOUT.map((p, i) => (
            <Lit
              key={i}
              className={i === 1 ? "text-[#0B2039]" : "text-[#475569]"}
              style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.75rem)", lineHeight: 1.45, fontWeight: i === 1 ? 600 : 400 }}
            >
              {p}
            </Lit>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceChapter({ s, i }) {
  const flip = i % 2 === 1;
  const internal = s.href.startsWith("/");
  const cta = (
    <>
      <span>{s.cta}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  const linkClass =
    "group mt-7 inline-flex items-center gap-2 border-b border-[#0085B5]/40 pb-1 text-[15px] font-semibold text-[#0085B5] transition-colors hover:border-[#0085B5] hover:text-[#0B2039]";
  return (
    <article className="grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ParallaxPhoto src={s.image} alt={s.alt} className="aspect-[16/11] w-full shadow-[0_40px_80px_-44px_rgba(11,32,57,0.6)]" />
      </div>
      <ScrollReveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div
          aria-hidden="true"
          className="select-none font-bold leading-none"
          style={{ ...HEADING, fontSize: "clamp(4.5rem, 8vw, 7.5rem)", color: "transparent", WebkitTextStroke: "1.5px rgba(0,133,181,0.5)" }}
        >
          {String(i + 1).padStart(2, "0")}
        </div>
        <div role="heading" aria-level={3} className="mt-4 font-bold tracking-tight text-[#0B2039]" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", lineHeight: 1.12 }}>
          {s.title}
        </div>
        <p className="mb-0 mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{s.body}</p>
        {internal ? (
          <Link to={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</Link>
        ) : (
          <a href={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</a>
        )}
      </ScrollReveal>
    </article>
  );
}

function Services() {
  return (
    <section id="services" className="relative overflow-x-clip bg-[#F5F8FC] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle>Our Core Services</SectionTitle>
        <div className="relative mt-6 lg:mt-10">
          {SERVICES.map((s, i) => (
            <ServiceChapter key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

const JOURNEY_SHAPE = "polygon(5% 11%, 7% 8.5%, 11% 7%, 74% 1.5%, 93% 0, 98% 3%, 100% 9%, 100% 84%, 97% 90%, 90% 96%, 80% 100%, 3% 100%, 0 97%, 1% 90%)";
const JOURNEY_ACCENT = "polygon(62% 0, 94% 0, 100% 0, 100% 12%, 96% 5%, 84% 2%, 70% 3%)";

/* Same process-step design used on the other service pages: numbered tracker, one detail panel, angled photo */
function Journey() {
  const [active, setActive] = useState(0);
  const cur = JOURNEY[active];
  return (
    <section id="journey" className="relative overflow-x-clip bg-[#070e18] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center sub="From Requirement Assessment to Continuing Support" mb={48}>
          Infrastructure <span className="text-[#38bdf8]">Implementation Journey</span>
        </SectionTitle>
        <div className="relative">
          <div role="tablist" aria-label="Implementation journey steps" className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {JOURNEY.map((w, i) => {
              const on = i === active;
              return (
                <button
                  key={w.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex cursor-pointer flex-col items-center gap-3 bg-transparent px-1 text-center"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${on ? "scale-110 border-[#0085B5] bg-[#0085B5] text-white shadow-[0_0_0_6px_rgba(0,133,181,0.18),0_12px_30px_-8px_rgba(0,133,181,0.7)]" : "border-white/15 bg-white/[0.04] text-slate-300 group-hover:border-white/40 group-hover:text-white"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`text-sm font-semibold leading-snug transition-colors duration-300 sm:text-[15px] ${on ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>{w.title}</span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-5 hidden h-px bg-white/10 lg:block">
            <span className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-all duration-700 ease-out" style={{ width: `${((active + 1) / JOURNEY.length) * 100}%` }} />
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div key={active} className="iot-step-in flex flex-col items-start gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F58220]">Step {String(active + 1).padStart(2, "0")} of {String(JOURNEY.length).padStart(2, "0")}</span>
            <div role="heading" aria-level={3} className="m-0 font-bold leading-tight tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(28px,3.4vw,42px)" }}>{cur.title}</div>
            <p className="m-0 font-medium leading-snug text-[#7dd3fc]" style={{ fontSize: "clamp(17px,1.5vw,21px)" }}>{cur.tag}</p>
            <p className="m-0 max-w-lg leading-relaxed text-slate-300" style={{ fontSize: 16 }}>{cur.desc}</p>
            <span className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-3 pr-4 text-sm font-semibold text-[#7dd3fc] ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
              Outcome: {cur.outcome}
            </span>
          </div>
          <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
            <div className="absolute inset-0" style={{ clipPath: JOURNEY_ACCENT, background: "linear-gradient(120deg,#F58220,#E06A0C)" }} aria-hidden="true" />
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0b1a2c]" style={{ clipPath: JOURNEY_SHAPE }}>
              {JOURNEY.map((w, i) => (
                <img
                  key={w.title}
                  src={w.img}
                  alt={i === active ? w.title : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_CSS = `
.wc { --wc-blue: #0085B5; --wc-orange: #F58220; --wc-navy: #10243A; --wc-text: #475569; --wc-border: #E2E8F0; }
.wc-wrap { position: relative; width: 100%; max-width: 1400px; margin-inline: auto; }
.wc-swiper { width: 100%; overflow: visible !important; padding: 8px 0 0; }
.wc-swiper .swiper-slide {
  width: min(1040px, 76vw); height: auto; border-radius: 12px; transform-origin: center;
  transition: filter .6s cubic-bezier(.65,0,.35,1), opacity .6s cubic-bezier(.65,0,.35,1), transform .6s cubic-bezier(.65,0,.35,1);
  filter: blur(16px) saturate(.6); opacity: .2; transform: scale(.8); z-index: 1; pointer-events: none; will-change: filter, opacity, transform;
}
.wc-swiper .swiper-slide-prev, .wc-swiper .swiper-slide-next { filter: blur(10px) saturate(.75); opacity: .4; transform: scale(.88); z-index: 2; }
.wc-swiper .swiper-slide-active { filter: none; opacity: 1; transform: scale(1); z-index: 10; pointer-events: auto; }
.wc-card { display: grid; grid-template-columns: 48fr 52fr; min-height: 440px; background: #fff; border: 1px solid var(--wc-border); border-radius: 12px; overflow: hidden; box-shadow: 0 18px 40px -22px rgba(16, 36, 58, .25); }
.wc-img { position: relative; min-width: 0; background: #dfe6ee; }
.wc-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; }
.wc-content { display: flex; flex-direction: column; justify-content: center; padding: 32px 36px; }
.wc-title { font-family: var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif); font-size: clamp(1.6rem, 2.2vw, 1.95rem); font-weight: 700; line-height: 1.2; color: var(--wc-navy); margin: 0 0 16px; }
.wc-desc { font-family: var(--font-body, Calibri, 'Segoe UI', Arial, sans-serif); font-size: 16px; line-height: 1.6; color: var(--wc-text); margin: 0 0 24px; }
.wc-track { height: 3px; border-radius: 2px; background: var(--wc-border); margin-top: 24px; overflow: hidden; }
.wc-fill { height: 100%; background: var(--wc-orange); }
.wc-nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 30; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fff; color: var(--wc-navy); border: 1px solid var(--wc-border); box-shadow: 0 2px 8px rgba(16, 36, 58, .12); cursor: pointer; transition: background .2s, color .2s, border-color .2s; }
.wc-nav:hover { background: var(--wc-navy); color: #fff; border-color: var(--wc-navy); }
.wc-nav:focus-visible { outline: 3px solid var(--wc-blue); outline-offset: 3px; }
.wc-prev { left: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-next { right: max(8px, calc(50% - min(1040px, 76vw) / 2 - 72px)); }
.wc-dots { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 24px; }
.wc-dots .swiper-pagination-bullet { width: 8px; height: 8px; margin: 0 !important; border-radius: 999px; background: #CBD5E1; opacity: 1; transition: width .3s, background .3s; }
.wc-dots .swiper-pagination-bullet-active { width: 28px; background: var(--wc-blue); }
@media (max-width: 1023px) { .wc-swiper .swiper-slide { width: min(760px, 80vw); } .wc-prev { left: 8px; } .wc-next { right: 8px; } }
@media (max-width: 767px) {
  .wc-wrap { overflow: hidden; padding-bottom: 64px; }
  .wc-swiper .swiper-slide { width: 100%; }
  .wc-swiper .swiper-slide:not(.swiper-slide-active) { visibility: hidden; }
  .wc-card { grid-template-columns: 1fr; min-height: 0; }
  .wc-img { aspect-ratio: 16 / 9; }
  .wc-content { padding: 24px; }
  .wc-nav { top: auto; bottom: 0; transform: none; }
  .wc-prev { left: calc(50% - 116px); } .wc-next { right: calc(50% - 116px); }
  .wc-dots { position: absolute; left: 0; right: 0; bottom: 16px; margin: 0; }
}
@media (prefers-reduced-motion: reduce) { .wc-swiper .swiper-slide { transition: none; } }
`;

/* Same centre-focused carousel used on the Product Engineering page: sharp active card, blurred neighbours */
function Why() {
  const reduce = useReducedMotion();
  return (
    <section
      className="wc relative overflow-hidden"
      aria-label="Why organizations choose Oasys"
      style={{ background: "#F3F6F9", paddingTop: "clamp(3rem, 5vw, 3.5rem)", paddingBottom: "clamp(3rem, 5vw, 3.5rem)" }}
    >
      <style>{WHY_CSS}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0,133,181,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,133,181,0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="relative z-[2] w-full">
        <ScrollReveal className="flex flex-col items-center px-6 text-center" ><div style={{ paddingBottom: "clamp(2rem, 3.5vw, 2.75rem)" }}>
          <h2
            className="m-0 max-w-[54rem]"
            style={{ ...HEADING, fontSize: "clamp(2.1rem, 4.2vw, 3.5rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.035em", color: "#10243A" }}
          >
            Why Organizations <span style={{ color: "#0085B5" }}>Choose Oasys</span>
          </h2>
        </div></ScrollReveal>

        <div className="wc-wrap">
          <button type="button" className="wc-nav wc-prev why-prev-btn" aria-label="Previous reason">
            <ChevronLeft size={22} strokeWidth={2.2} />
          </button>
          <button type="button" className="wc-nav wc-next why-next-btn" aria-label="Next reason">
            <ChevronRight size={22} strokeWidth={2.2} />
          </button>
          <Swiper
            className="wc-swiper"
            modules={[Autoplay, Pagination, Navigation, Keyboard, A11y]}
            slidesPerView="auto"
            centeredSlides
            loop
            loopAdditionalSlides={2}
            spaceBetween={32}
            speed={600}
            grabCursor
            keyboard={{ enabled: true }}
            autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ nextEl: ".why-next-btn", prevEl: ".why-prev-btn" }}
            pagination={{ clickable: true, el: ".wc-dots" }}
            onInit={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
            onSlideChange={(sw) => sw.slides.forEach((el) => el.setAttribute("aria-hidden", el.classList.contains("swiper-slide-active") ? "false" : "true"))}
          >
            {WHY.map((w, i) => (
              <SwiperSlide key={w.title}>
                <article className="wc-card">
                  <div className="wc-img">
                    <img src={w.image} alt={w.title} loading="lazy" />
                  </div>
                  <div className="wc-content">
                    <div role="heading" aria-level={3} className="wc-title">{w.title}</div>
                    <p className="wc-desc" style={{ marginBottom: 0 }}>{w.desc}</p>
                    <div className="wc-track" role="progressbar" aria-valuemin={1} aria-valuemax={WHY.length} aria-valuenow={i + 1} aria-label={`Reason ${i + 1} of ${WHY.length}`}>
                      <div className="wc-fill" style={{ width: `${((i + 1) / WHY.length) * 100}%` }} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="wc-dots" />
        </div>
      </div>
    </section>
  );
}

/* Each project is a full-width chapter: a drifting photograph, a huge number, then the story */
function ProjectChapter({ p, i }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["-9%", "9%"]);
  const numY = useTransform(smooth, [0, 1], ["14%", "-14%"]);
  return (
    <article ref={ref} className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#030812] text-white">
      <motion.img
        src={p.image}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-[122%] w-full -translate-y-[8%] object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.96) 0%, rgba(3,8,18,0.7) 45%, rgba(3,8,18,0.35) 100%)" }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-12 lg:items-end lg:gap-14 lg:px-8 lg:py-20">
        <motion.div style={reduce ? undefined : { y: numY }} className="lg:col-span-4">
          <div className="font-bold leading-none tracking-tighter text-white" style={{ ...HEADING, fontSize: "clamp(5.5rem, 14vw, 12rem)" }}>
            {p.metric}
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F58220]">
            <span className="h-px w-10 bg-[#F58220]" />
            {p.metricLabel}
          </div>
        </motion.div>
        <ScrollReveal className="lg:col-span-8">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">Project {String(i + 1).padStart(2, "0")}</div>
          <div role="heading" aria-level={3} className="mt-3 max-w-3xl font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)", lineHeight: 1.12 }}>
            {p.title}
          </div>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{p.body}</p>
          <Link
            to="/case-studies"
            className="group mt-7 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-semibold text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:px-8 lg:pb-16 lg:pt-32">
        <SectionTitle>Selected IT Infrastructure Projects</SectionTitle>
      </div>
      <div className="flex flex-col">
        {PROJECTS.map((p, i) => (
          <ProjectChapter key={p.title} p={p} i={i} />
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <Link to="/case-studies" className="oasys-cta oasys-cta--primary">
          <span>View All Infrastructure Projects</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* Same photo-fade cards used for sectors on the other service pages */
function Industries() {
  return (
    <section className="relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28" style={{ background: "linear-gradient(180deg,#ffffff 0%,#F5F8FC 150px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={48}>
          Industries <span className="text-[#0085B5]">We Serve</span>
        </SectionTitle>
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.name} delay={(i % 4) * 0.05} className={`h-full ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"}`}>
              <OasysBrandFadeCard image={ind.image} alt={ind.name} title={ind.name} description={ind.desc} imageHeight="h-36 sm:h-40" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Endless logo strip: pauses on hover, fades at both edges */
function Marquee({ children, reverse = false, duration = 50, repeat = 1 }) {
  return (
    <div className="infra-marquee overflow-hidden">
      <div className={`infra-marquee__track ${reverse ? "is-reverse" : ""}`} style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={k === 1 ? "true" : undefined}>
            {Array.from({ length: repeat }, (_, r) => (
              <div key={r} className="flex shrink-0 items-center gap-6">{children}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientLogo({ c }) {
  return (
    <div className="infra-logo flex h-[76px] shrink-0 items-center gap-4 rounded-2xl border border-[#0B2039]/10 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      {c.logo ? (
        <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-10 w-auto max-w-[120px] shrink-0 object-contain" />
      ) : (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white" style={{ ...HEADING, background: "linear-gradient(135deg,#0085B5,#0F2A45)" }}>
          {c.mark}
        </span>
      )}
      <span className="whitespace-nowrap text-[16px] font-bold text-[#0B2039]" style={HEADING}>{c.name}</span>
    </div>
  );
}

function Clients() {
  const half = Math.ceil(CLIENTS.length / 2);
  return (
    <section className="relative overflow-hidden py-14 lg:py-16" style={{ background: "linear-gradient(180deg,#F5F8FC 0%,#ffffff 30%,#ffffff 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-48 w-[72%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(0,133,181,0.1), rgba(0,133,181,0) 100%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={32}>
          Organizations <span className="text-[#0085B5]">We Have Worked With</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-4" aria-label={CLIENTS.map((c) => c.name).join(", ")}>
        <Marquee duration={58}>{CLIENTS.slice(0, half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
        <Marquee reverse duration={64}>{CLIENTS.slice(half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
      </div>
    </section>
  );
}

function PartnerLogo({ p }) {
  return (
    <div className="infra-logo flex h-[84px] min-w-[190px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#0B2039]/8 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      <img src={p.logo} alt={p.name} loading="lazy" className="max-h-9 w-auto max-w-[120px] object-contain" />
      {p.label && <span className="text-[15px] font-semibold text-[#475569]" style={HEADING}>{p.label}</span>}
    </div>
  );
}

function CredentialLogo({ c }) {
  return (
    <div className="infra-logo flex shrink-0 flex-col items-center gap-3">
      <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-white p-3 shadow-[0_14px_32px_-20px_rgba(11,32,57,0.5)] ring-1 ring-[#0B2039]/6">
        <img src={c.img} alt={`${c.code} certification`} loading="lazy" className="h-full w-full object-contain" />
      </span>
      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B2039]">{c.code}</span>
    </div>
  );
}

function Credentials() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 lg:pb-16" style={{ background: "linear-gradient(180deg,#ffffff 0%,#EAF3FA 30%,#EAF3FA 78%,#F4F9FE 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 h-60 w-[60%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(245,130,32,0.08), rgba(245,130,32,0) 100%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 pt-14 lg:px-8">
        <SectionTitle center mb={48}>
          Technology Partners <span className="text-[#0085B5]">and Certifications</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-10">
        <Marquee duration={56}>{PARTNERS.map((p) => <PartnerLogo key={p.name} p={p} />)}</Marquee>
        <Marquee reverse duration={50} repeat={2}>{CREDENTIALS.map((c) => <CredentialLogo key={c.code} c={c} />)}</Marquee>
      </div>
    </section>
  );
}

/* Required-service dropdown with a checklist */
function ServiceDropdown({ selected, setSelected, invalid }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const toggle = (s) => setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 text-left text-sm outline-none transition focus:border-black ${invalid ? "border-[#d33]" : "border-black/20"}`}
      >
        <span className={selected.length ? "text-[#0B2039]" : "text-black/50"}>
          {selected.length ? (selected.length === 1 ? selected[0] : `${selected.length} services selected`) : "Required Service *"}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-multiselectable="true"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-0 right-0 top-full z-20 mb-0 mt-2 list-none rounded-2xl border border-black/10 bg-white p-2 shadow-[0_30px_60px_-30px_rgba(11,32,57,0.5)]"
          >
            {FORM_SERVICES.map((s) => {
              const on = selected.includes(s);
              return (
                <li key={s} role="option" aria-selected={on}>
                  <button
                    type="button"
                    onClick={() => toggle(s)}
                    className="flex w-full items-center gap-3 rounded-xl bg-transparent px-3 py-2.5 text-left text-sm text-[#0B2039] transition-colors hover:bg-[#EAF3FA]"
                  >
                    <span
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors"
                      style={{ background: on ? "#0085B5" : "#fff", borderColor: on ? "#0085B5" : "rgba(0,0,0,0.25)" }}
                    >
                      {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                    </span>
                    {s}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Contact() {
  const [selected, setSelected] = useState([]);
  const [invalid, setInvalid] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!selected.length) {
      setInvalid(true);
      return;
    }
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`IT Infrastructure enquiry: ${selected.join(", ")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Organization: ${form.get("company")}
Official email: ${form.get("email")}
Phone: ${form.get("phone")}
Required service: ${selected.join(", ")}

Brief requirement:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  const field = "border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black";
  return (
    <section id="contact" className="relative overflow-x-clip bg-[#F5F8FC] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-8">
        <div>
          <SectionTitle mb={24}>Planning an IT Infrastructure Project?</SectionTitle>
          <ScrollReveal delay={0.08}>
            <p className="m-0 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Whether you are connecting multiple locations, modernizing infrastructure or implementing surveillance and IoT systems, Oasys can help define and deliver the right solution.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact-form" className="oasys-cta oasys-cta--primary">
                <span>Discuss Your Requirement</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:info@oasystspl.com?subject=${encodeURIComponent("Request: Oasys IT Infrastructure Brochure")}`}
                className="oasys-cta oasys-cta--secondary"
              >
                Download Infrastructure Brochure
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <form id="contact-form" onSubmit={submit} className="grid gap-6 scroll-mt-28">
            <div className="grid gap-6 md:grid-cols-2">
              <input name="name" required placeholder="Name *" className={field} />
              <input name="company" required placeholder="Organization *" className={field} />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <input name="email" type="email" required placeholder="Official Email *" className={field} />
              <input name="phone" placeholder="Phone Number" className={field} />
            </div>
            <div>
              <ServiceDropdown selected={selected} setSelected={(v) => { setSelected(v); setInvalid(false); }} invalid={invalid} />
              {invalid && <p className="mb-0 mt-2 text-xs text-[#d33]">Please choose at least one service.</p>}
            </div>
            <textarea name="requirements" rows={4} required placeholder="Brief Requirement *" className={`${field} resize-y`} />
            <button type="submit" className="oasys-cta oasys-cta--primary mt-2 self-start">
              <span>Discuss Your Requirement</span>
              <span className="circle">→</span>
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ItInfraPage() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || window.__oasysLenis) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <div style={{ backgroundColor: "#fbf9f5", color: "#111420" }} className="relative min-h-screen">
      <style>{`
        @keyframes infra-scrollcue { 0% { transform: translateY(-110%); } 100% { transform: translateY(300%); } }
        .infra-scrollcue { animation: infra-scrollcue 1.9s cubic-bezier(.65,0,.35,1) infinite; }
        @keyframes infra-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .infra-marquee { -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); }
        .infra-marquee__track { display: flex; width: max-content; animation: infra-marquee 55s linear infinite; }
        .infra-logo { transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s ease; }
        .infra-logo:hover { transform: translateY(-4px); }
        .infra-marquee__track.is-reverse { animation-direction: reverse; animation-duration: 62s; }
        .infra-marquee:hover .infra-marquee__track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .infra-scrollcue, .infra-marquee__track { animation: none; }
          .infra-marquee { overflow-x: auto; }
        }
      `}</style>
      <Hero />
      <Experience />
      <About />
      <Services />
      <Journey />
      <Why />
      <Projects />
      <Industries />
      <Clients />
      <Credentials />
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28" style={{ background: "linear-gradient(180deg,#F4F9FE 0%,rgba(244,249,254,0) 100%)" }} />
        <OasysFaqSection
          faqs={FAQS}
          subtitle="Clear answers on scope, multi-location delivery, CCTV and IoT integration, and support after implementation."
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24" style={{ background: "linear-gradient(0deg,#F5F8FC 0%,rgba(245,248,252,0) 100%)" }} />
      </div>
      <Contact />
    </div>
  );
}

export default ItInfraPage;
