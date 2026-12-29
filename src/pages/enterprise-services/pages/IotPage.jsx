import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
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
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Droplets,
  Factory,
  LayoutDashboard,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  Radio,
  Workflow,
} from "lucide-react";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import iotHeroImg from "../../../assets/images/iot/iot-hero.jpg";
import iotIrrigationImg from "../../../assets/images/iot/iot-irrigation.jpg";
import iotSmartCityImg from "../../../assets/images/iot/iot-smart-city.jpg";
import iotScadaImg from "../../../assets/images/iot/iot-scada.jpg";
import iotFleetImg from "../../../assets/images/iot/iot-fleet.jpg";
import iotEdgeImg from "../../../assets/images/iot/iot-edge.jpg";
import dashImg from "../../../assets/images/journey/journey-dashboard.jpg";
import infraNocImg from "../../../assets/images/infra/infra-noc.jpg";
import infraNetworkImg from "../../../assets/images/infra/infra-network.jpg";
import mfgImg from "../../../assets/images/customer-success/manufacturing.webp";
import smartGovImg from "../../../assets/images/customer-success/smart-government.webp";
import logoDell from "../../../assets/images/infra/logos/dell.svg";
import logoHp from "../../../assets/images/infra/logos/hp.svg";
import logoCisco from "../../../assets/images/infra/logos/cisco.svg";
import logoMicrosoft from "../../../assets/images/infra/logos/microsoft.svg";
import logoAws from "../../../assets/images/infra/logos/aws.svg";
import logoOracle from "../../../assets/images/infra/logos/oracle.svg";
import logoSap from "../../../assets/images/infra/logos/sap.svg";
import "./IotChevron.css";
import "../enterprise.css";

/* Same brand system as the GIS / IT Infrastructure pages (navy + soft blue, orange accent, parallax photography),
   told as a field-to-platform story: connect -> understand -> monitor -> prove -> deliver. */
const EASE = [0.22, 1, 0.36, 1];
const HEADING = { fontFamily: "var(--font-heading)" };
const CMS = "/api/v1/storage/assets/cms/";

/* ───────────────────────────── CONTENT (from the approved copy) ───────────────────────────── */

const EXPERIENCE = [
  { to: 14, suffix: "+", unit: "Years", label: "Technology delivery experience" },
  { to: 33, unit: "Locations", label: "Covered under the OLIC IoT pilot" },
  { to: 4, unit: "CDA Parks", label: "Operating with live IoT-based lighting solutions" },
  { text: "Government", unit: "Focus", label: "Experience across public-sector and multi-location projects" },
];

const ABOUT = [
  "Organizations with distributed equipment often depend on manual inspections, delayed reports and disconnected systems. This limits visibility and makes faults harder to identify.",
  "Oasys connects physical assets with sensors, communication networks and centralized applications. Our IoT solutions help teams monitor operations, receive alerts, control equipment and use field data more effectively.",
  "We work with government departments, utilities, urban authorities, industrial organizations and institutions that need reliable visibility across multiple locations.",
];

const SERVICES = [
  { title: "Industrial IoT and Equipment Monitoring", body: "Connect pumps, motors, electrical systems and operational equipment for real-time status, usage and fault monitoring.", image: iotScadaImg },
  { title: "Smart Irrigation and Pump Automation", body: "Monitor pump health, energy consumption and water delivery while enabling centralized scheduling and remote operational control.", image: iotIrrigationImg },
  { title: "Smart Lighting and Energy Monitoring", body: "Manage connected lighting assets through automated schedules, equipment-status alerts and centralized energy monitoring.", image: iotSmartCityImg },
  { title: "Remote Monitoring and Control", body: "Give authorized teams a unified view of distributed assets through web and mobile dashboards, alerts and remote commands.", image: dashImg },
  { title: "RFID and Connected Access", body: "Use RFID, QR, ANPR and connected access devices to improve asset identification, vehicle movement and controlled entry workflows.", image: iotFleetImg },
  { title: "IoT Platforms and System Integration", body: "Integrate sensors, gateways, communication networks, dashboards and existing applications into one manageable environment.", image: iotEdgeImg },
];

const BENTO_SPANS = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const WHY = [
  { icon: Layers, label: "Field-to-Platform", title: "Field-to-Platform Capability", desc: "We bring together devices, connectivity, applications, dashboards and operational support." },
  { icon: Landmark, label: "Government Experience", title: "Government Project Experience", desc: "Our teams understand multi-location deployment, reporting, coordination and public-sector implementation requirements." },
  { icon: Workflow, label: "Integration", title: "Infrastructure and Application Integration", desc: "Oasys combines infrastructure expertise with software and system integration capabilities." },
  { icon: LifeBuoy, label: "Operational Support", title: "Ongoing Operational Support", desc: "We support deployed systems through monitoring, issue management, field coordination and maintenance planning." },
];

const PROJECTS = [
  {
    tab: "OLIC",
    metric: "33",
    metricLabel: "lift irrigation sites",
    title: "Giving OLIC Real-Time Visibility Across 33 Lift Irrigation Sites",
    body: "Odisha Lift Irrigation Corporation needed better visibility into pumps operating across distributed Community Lift Irrigation Projects. Oasys implemented industrial three-phase monitoring, GSM and MQTT connectivity, a centralized portal, mobile access, operational alerts and remote pump controls. The 33-site pilot created a unified view of pump health, energy consumption, water dispatch and field asset status.",
    image: iotIrrigationImg,
    alt: "Remote lift irrigation pump station with monitoring equipment",
  },
  {
    tab: "CDA lighting",
    metric: "4",
    metricLabel: "CDA parks, live",
    title: "Making Park Lighting Smarter Across Four CDA Parks",
    body: "Cuttack Development Authority required a more connected way to operate and monitor lighting infrastructure across multiple public parks. Oasys implemented IoT-based lighting solutions with centralized operational visibility and remote monitoring. The systems are live across four parks, giving teams a more structured way to oversee lighting assets and identify operational issues.",
    image: iotSmartCityImg,
    alt: "Connected park and street lighting at dusk",
  },
  {
    tab: "CDA cameras",
    metric: "155",
    metricLabel: "cloud-connected cameras",
    title: "Centralizing 155 Cloud-Connected Cameras for CDA",
    body: "CDA needed to monitor surveillance infrastructure distributed across four public parks without relying only on individual on-site systems. Oasys deployed 155 cloud-connected cameras within a centralized monitoring environment. The live solution provides stronger cross-location visibility and simplifies the management of connected surveillance assets.",
    image: infraNocImg,
    alt: "Operators watching a centralized monitoring wall",
  },
];

const INDUSTRIES = [
  { name: "Government and Public Sector", desc: "Connected infrastructure for departments, development authorities and public-service organizations.", image: smartGovImg },
  { name: "Water and Irrigation", desc: "Remote pump monitoring, automation, energy tracking and water-delivery visibility.", image: iotIrrigationImg },
  { name: "Urban Development", desc: "Smart lighting, connected public spaces, digital infrastructure and centralized monitoring.", image: iotSmartCityImg },
  { name: "Power and Utilities", desc: "Monitoring solutions for electrical equipment, energy usage and distributed operational assets.", image: iotScadaImg },
  { name: "Ports and Transportation", desc: "RFID, vehicle identification, access automation and connected infrastructure monitoring.", image: iotFleetImg },
  { name: "Manufacturing and Industry", desc: "Industrial IoT solutions for equipment visibility, asset monitoring and operational alerts.", image: mfgImg },
  { name: "Education and Institutions", desc: "Connected campuses, infrastructure monitoring and centrally managed facilities.", image: infraNetworkImg },
];

const PROCESS = [
  { title: "Assess", desc: "Understand the assets, field conditions, connectivity and operational objectives.", img: iotIrrigationImg },
  { title: "Plan", desc: "Define the use case, deployment scope, responsibilities and success criteria.", img: dashImg },
  { title: "Design", desc: "Select suitable devices, sensors, gateways, communication methods and platform architecture.", img: iotEdgeImg },
  { title: "Connect", desc: "Install and configure field equipment, networking and secure data communication.", img: iotFleetImg },
  { title: "Integrate", desc: "Bring device data, dashboards, alerts and existing applications into one operating environment.", img: iotScadaImg },
  { title: "Support", desc: "Monitor performance, coordinate field issues and support the solution after deployment.", img: iotSmartCityImg },
];

const CLIENTS = [
  { name: "Odisha Lift Irrigation Corporation", mark: "OLIC" },
  { name: "Cuttack Development Authority", mark: "CDA" },
  { name: "Odisha University of Agriculture and Technology", mark: "OUAT" },
  { name: "GRIDCO Limited", mark: "GR" },
  { name: "OPTCL", mark: "OP" },
  { name: "Paradip Port Authority", mark: "PPA" },
];

const PARTNERS = [
  { name: "Dell", logo: logoDell, label: "Dell" },
  { name: "HP", logo: logoHp, label: "HP" },
  { name: "Cisco", logo: logoCisco, label: "Cisco" },
  { name: "Microsoft", logo: logoMicrosoft, label: "Microsoft" },
  { name: "AWS", logo: logoAws },
  { name: "Oracle", logo: logoOracle, label: "Oracle" },
  { name: "SAP", logo: logoSap },
];

/* Real certificate logos already in the CMS. Reconfirm certificate validity and logo permissions before launch. */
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
  { title: "What IoT solutions does Oasys provide?", body: "Oasys provides equipment monitoring, pump automation, smart lighting, RFID-based workflows, connected surveillance, dashboards, alerts and IoT system integration." },
  { title: "Can existing equipment be connected to an IoT platform?", body: "In many cases, yes. We first assess the equipment, control panels, data availability, operating environment and connectivity before recommending a suitable integration approach." },
  { title: "Which IoT communication technologies do you support?", body: "Depending on the project, Oasys can work with GSM/GPRS, MQTT, LoRaWAN, local networking and cloud-connected architectures. The final selection depends on coverage, data volume and field conditions." },
  { title: "Can the system support multiple locations?", body: "Yes. IoT platforms can provide role-based access, location-wise dashboards, device status, alerts and reports for assets distributed across multiple sites." },
  { title: "Does Oasys provide support after implementation?", body: "Yes. Support can include device monitoring, issue tracking, field coordination, application assistance and maintenance based on the agreed project scope." },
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

/* Photograph that drifts inside its frame while on screen and opens up as it enters */
function ParallaxPhoto({ src, alt, className = "", rounded = "rounded-[28px]", drift = 9 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [`-${drift}%`, `${drift}%`]);
  const inset = useTransform(scrollYProgress, [0, 0.28], [14, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 0.6}% ${v}% ${v * 0.6}% round 28px)`);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { clipPath: clip }} className={`relative overflow-hidden ${rounded} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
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

/* ───────────────────────────── HERO: field -> platform ───────────────────────────── */

const FIELD_NODES = [
  { Icon: Droplets, y: 86, label: "Pumps" },
  { Icon: Lightbulb, y: 220, label: "Lighting" },
  { Icon: Factory, y: 354, label: "Industrial assets" },
];

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(smooth, [0, 1], ["0%", "-9%"]);
  const fade = useTransform(smooth, [0, 0.8], [1, 0.1]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay: 0.12 + i * 0.1, ease: EASE },
  });
  return (
    <section ref={ref} aria-labelledby="iot-hero-heading" className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#030812] pb-16 pt-32 text-white lg:pt-36">
      <motion.img
        src={iotHeroImg}
        alt="Industrial IoT edge gateways beside a control room overlooking solar arrays and water infrastructure"
        className="absolute inset-0 h-[114%] w-full object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,18,0.82) 0%, rgba(3,8,18,0.72) 55%, rgba(3,8,18,0.88) 100%)" }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-44" style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.95) 0%, rgba(3,8,18,0) 100%)" }} />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center will-change-transform lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <motion.h1
            {...rise(0)}
            id="iot-hero-heading"
            className="m-0 font-bold text-white"
            style={{ ...HEADING, fontSize: "clamp(2.25rem, 3.6vw, 3rem)", lineHeight: 1.12, textWrap: "balance" }}
          >
            IoT Solutions for Government and Enterprise
            <span className="mt-2 block text-[#38bdf8]">
              Connect Field Operations with Real-Time Intelligence
            </span>
          </motion.h1>
          <motion.p {...rise(1)} className="mb-0 mt-5 w-full max-w-4xl text-center text-[18px] font-normal leading-relaxed text-white/90">
            Monitor equipment, control distributed assets and respond faster with integrated IoT solutions from Oasys.
          </motion.p>
          <motion.p {...rise(2)} className="mb-0 mt-4 w-full max-w-4xl text-center text-[16px] font-normal leading-relaxed text-slate-300">
            We design and implement connected infrastructure for government departments, utilities, public institutions and enterprises across Odisha and India. From sensors and field devices to dashboards, alerts and support, Oasys brings every layer together.
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Discuss Your IoT Requirement</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#projects" className="oasys-cta oasys-cta--secondary-inverse">
              <span>Explore Our IoT Projects</span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────────── SECTIONS ───────────────────────────── */

function Experience() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.3em] text-[#0085B5]" style={{ marginBottom: 36 }}>Our IoT Experience</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => (
            <ScrollReveal key={e.unit} delay={i * 0.08} className="lg:border-l lg:border-[#0B2039]/12 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap text-[#0B2039]" style={HEADING}>
                <span className="text-5xl font-bold tracking-tight sm:text-6xl">{e.text ? e.text : <CountUp to={e.to} suffix={e.suffix} />}</span>
                <span className="text-xl font-semibold text-[#F58220] sm:text-2xl">{e.unit}</span>
              </div>
              <p className="mb-0 mt-3 max-w-[16rem] text-sm leading-relaxed text-[#475569]">{e.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="relative overflow-x-clip bg-white py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-7">
          <ScrollReveal>
            <h2 className="m-0 text-[28px] font-bold text-[#0F2A45] sm:text-[36px] lg:leading-[1.15]" style={HEADING}>
              About Our <span className="text-[#0085B5]">IoT Solutions</span>
            </h2>
          </ScrollReveal>
          <div className="mt-8 flex flex-col gap-6 lg:gap-8">
            {ABOUT.map((p, i) => (
              <Lit key={i} className={i === 1 ? "text-[#0F2A45]" : "text-[#475569]"} style={{ fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)", lineHeight: 1.6, fontWeight: i === 1 ? 700 : 400 }}>
                {p}
              </Lit>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <ParallaxPhoto src={iotEdgeImg} alt="Weatherproof field gateway connecting equipment to a central platform" className="aspect-[4/5] w-full shadow-[0_32px_70px_-30px_rgba(15,42,69,0.4)]" />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative overflow-x-clip py-20 lg:py-24" style={{ background: "linear-gradient(180deg,#ffffff 0%,#F5F8FC 140px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle mb={48}>
          Our <span className="text-[#0085B5]">IoT Services</span>
        </SectionTitle>
        <div className="grid auto-rows-[minmax(340px,auto)] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((s, idx) => {
            const isBig = idx === 0;
            return (
              <ScrollReveal key={s.title} delay={(idx % 3) * 0.05} className={BENTO_SPANS[idx]}>
                <article className="group relative h-full w-full overflow-hidden rounded-[24px] bg-[#071324] shadow-[0_18px_48px_-18px_rgba(11,32,57,0.38)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow] duration-500 ease-out transform-gpu hover:-translate-y-1 hover:shadow-[0_28px_60px_-18px_rgba(0,133,181,0.45)]">
                  <img src={s.image} alt={s.title} loading="lazy" className="block h-full w-full transform-gpu object-cover object-center transition-transform duration-700 ease-out [backface-visibility:hidden] group-hover:scale-105" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(4,12,24,0.14) 0%, rgba(4,12,24,0.34) 40%, rgba(4,12,24,0.92) 100%)" }} />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 24%, transparent 50%)" }} />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  <div className={`absolute inset-0 flex flex-col justify-end ${isBig ? "p-7 sm:p-9" : "p-6"}`}>
                    <span className="mb-2.5 inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[12px] font-bold tracking-[0.12em] text-[#bae6fd] backdrop-blur-md">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div
                      role="heading"
                      aria-level={3}
                      className={`m-0 tracking-tight text-white ${isBig ? "text-[24px] leading-[1.24] md:text-[28px]" : "text-[20px] leading-[1.28] md:text-[22px]"}`}
                      style={{ ...HEADING, fontWeight: 700, textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
                    >
                      {s.title}
                    </div>
                    <p className={`mb-0 mt-2 text-[16px] font-normal leading-[1.6] text-slate-200/95 ${isBig ? "max-w-xl" : ""}`} style={{ textShadow: "0 1px 10px rgba(0,0,0,0.55)" }}>
                      {s.body}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Morphing chevron → image + text rollout card (moved from Leadership page) */
const WHY_IMG = [iotEdgeImg, smartGovImg, dashImg, infraNocImg];
const WHY_TONES = [
  ["#F4A95C", "#E8832A", "#B95F18"],
  ["#5BB6E0", "#2F86B3", "#1E5F85"],
  ["#2A4670", "#142845", "#08111F"],
  ["#4C86AC", "#245A7E", "#153B57"],
];
const _K = 16, _N = 64, _M = _K + _N;
const _pt = (x, y) => [x, y];
const _bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
};
function _leafHalf() {
  const a = [_pt(300, 0), _pt(282, 130), _pt(205, 158), _pt(92, 190)];
  const b = [_pt(92, 190), _pt(30, 208), _pt(0, 232), _pt(0, 260)];
  const out = [[100, 50]];
  for (let i = 1; i <= _K; i++) out.push([100, 50 - (50 * i) / _K]);
  for (let j = 1; j <= _N; j++) {
    const s = (j / _N) * 2;
    const [x, y] = s <= 1 ? _bez(...a, s) : _bez(...b, s - 1);
    out.push([x / 3, y / 5.2]);
  }
  return out;
}
function _cardHalf(W = 640, H = 410, r = 30) {
  const segs = [];
  const line = (x0, y0, x1, y1) => segs.push({ len: Math.hypot(x1 - x0, y1 - y0), at: (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t] });
  const arc = (cx, cy, a0, a1) => segs.push({ len: Math.abs(a1 - a0) * r, at: (t) => [cx + r * Math.cos(a0 + (a1 - a0) * t), cy + r * Math.sin(a0 + (a1 - a0) * t)] });
  line(W, H / 2, W, r);
  arc(W - r, r, 0, -Math.PI / 2);
  line(W - r, 0, r, 0);
  arc(r, r, -Math.PI / 2, -Math.PI);
  line(0, r, 0, H / 2);
  const total = segs.reduce((s, g) => s + g.len, 0);
  const out = [];
  for (let i = 0; i <= _M; i++) {
    let d = (i / _M) * total;
    let g = 0;
    while (g < segs.length - 1 && d > segs[g].len) { d -= segs[g].len; g++; }
    const [x, y] = segs[g].at(Math.min(1, d / segs[g].len));
    out.push([(x / W) * 100, (y / H) * 100]);
  }
  return out;
}
const _poly = (half) => {
  const lower = half.slice(1, -1).reverse().map(([x, y]) => [x, 100 - y]);
  return "polygon(" + [...half, ...lower].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",") + ")";
};
const IOT_SHAPE_LEAF = _poly(_leafHalf());
const IOT_SHAPE_CARD = _poly(_cardHalf());

function Why() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="relative overflow-hidden py-16 lg:py-20"
      style={{
        background: "linear-gradient(180deg, #F5F8FC 0%, #ffffff 22%, #ffffff 78%, #F5F8FC 100%)",
        "--tk-leaf": IOT_SHAPE_LEAF,
        "--tk-card": IOT_SHAPE_CARD,
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={40}>
          Why Organizations <span className="text-[#0085B5]">Choose Oasys</span>
        </SectionTitle>
        <div className={`iot-tk-row ${active >= 0 ? "has-on" : ""}`}>
          {WHY.map((w, i) => {
            const [c0, c1, c2] = WHY_TONES[i % WHY_TONES.length];
            const on = i === active;
            const num = String(i + 1).padStart(2, "0");
            return (
              <button
                key={w.title}
                type="button"
                className={`iot-tk-leaf ${on ? "is-on" : ""}`}
                style={{ "--c0": c0, "--c1": c1, "--c2": c2 }}
                aria-expanded={on}
                onClick={() => setActive(on ? -1 : i)}
              >
                <span className="iot-tk-shape" aria-hidden="true" />
                <span className="iot-tk-closed">
                  <span className="iot-tk-closed__n">{num}</span>
                  <span className="iot-tk-closed__l">{w.label}</span>
                </span>
                <span className="iot-tk-open">
                  <span className="iot-tk-media">
                    <img src={WHY_IMG[i]} alt={w.title} loading="lazy" />
                  </span>
                  <span className="iot-tk-body">
                    <span className="iot-tk-num">{num}</span>
                    <span className="iot-tk-title">{w.title}</span>
                    <span className="iot-tk-desc">{w.desc}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Three live projects, each told in full, one after another */
function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#071324] py-20 text-white lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 40% at 85% 0%, rgba(0,133,181,0.28), transparent 70%), radial-gradient(40% 30% at 0% 100%, rgba(245,130,32,0.12), transparent 70%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center mb={56}>
          Selected <span className="text-[#38bdf8]">IoT Projects</span>
        </SectionTitle>
        <div className="flex flex-col gap-10 lg:gap-14">
          {PROJECTS.map((p, i) => (
            <ScrollReveal key={p.tab}>
              <div className="grid overflow-hidden rounded-[28px] bg-white/[0.04] ring-1 ring-white/10 lg:grid-cols-12">
                <div className={`relative min-h-[300px] lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <ParallaxPhoto src={p.image} alt={p.alt} rounded="rounded-none" drift={6} className="absolute inset-0 h-full w-full" />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.85) 0%, rgba(3,8,18,0.1) 60%)" }} />
                  <div className="absolute bottom-6 left-7 right-7">
                    <div className="font-bold leading-none tracking-tighter text-white" style={{ ...HEADING, fontSize: "clamp(4rem, 7vw, 6rem)" }}>{p.metric}</div>
                    <div className="mt-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F58220]">
                      <span className="h-px w-8 bg-[#F58220]" />
                      {p.metricLabel}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">Project {String(i + 1).padStart(2, "0")}</div>
                  <div role="heading" aria-level={3} className="mt-3 font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", lineHeight: 1.14 }}>
                    {p.title}
                  </div>
                  <div style={{ paddingTop: 20 }}>
                    <p className="m-0 text-base leading-relaxed text-slate-300 sm:text-[17px]">{p.body}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-semibold transition-colors hover:border-[#F58220] hover:text-[#F58220]"
            style={{ color: "#ffffff" }}
          >
            <span>Discuss a Similar Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28" style={{ background: "linear-gradient(180deg,#071324 0%,#F5F8FC 160px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={48}>
          Industries <span className="text-[#0085B5]">We Serve</span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.name} delay={(i % 4) * 0.05} className={i < 3 ? "lg:col-span-4" : "lg:col-span-3"}>
              <article tabIndex={0} className="iot-tile group relative min-h-[380px] overflow-hidden rounded-[26px] bg-[#071324] shadow-[0_20px_44px_-24px_rgba(11,32,57,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-[#0085B5]">
                <img src={ind.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110" />
                <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(4,12,24,0.94) 0%, rgba(4,12,24,0.45) 55%, rgba(4,12,24,0.1) 100%)" }} />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="absolute inset-x-0 bottom-0 p-6 pt-24">
                  <div role="heading" aria-level={3} className="font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "1.3rem", lineHeight: 1.2 }}>{ind.name}</div>
                  <div style={{ paddingTop: 10 }}><p className="m-0 text-[15px] leading-relaxed text-slate-200">{ind.desc}</p></div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Same process-step design used across the service pages: numbered tracker, one detail panel, angled photo */
const PROCESS_SHAPE = "polygon(5% 11%, 7% 8.5%, 11% 7%, 74% 1.5%, 93% 0, 98% 3%, 100% 9%, 100% 84%, 97% 90%, 90% 96%, 80% 100%, 3% 100%, 0 97%, 1% 90%)";
const PROCESS_ACCENT = "polygon(62% 0, 94% 0, 100% 0, 100% 12%, 96% 5%, 84% 2%, 70% 3%)";

function Process() {
  const [active, setActive] = useState(0);
  const cur = PROCESS[active];
  return (
    <section id="process" className="relative overflow-x-clip bg-[#070e18] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center mb={48}>
          How We Deliver <span className="text-[#38bdf8]">IoT Projects</span>
        </SectionTitle>
        <div className="relative">
          <div role="tablist" aria-label="IoT delivery steps" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS.map((w, i) => {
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
                  <span className={`text-[16px] font-semibold leading-snug transition-colors duration-300 ${on ? "text-white" : "text-slate-300 group-hover:text-white"}`}>{w.title}</span>
                  <span className={`text-[13.5px] font-normal leading-relaxed transition-colors duration-300 ${on ? "text-slate-200" : "text-slate-400"}`}>{w.desc}</span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-5 hidden h-px bg-white/10 lg:block">
            <span className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-all duration-700 ease-out" style={{ width: `${((active + 1) / PROCESS.length) * 100}%` }} />
          </div>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-[920px] px-4 py-6 lg:mt-16 lg:px-8">
          <div className="relative mx-auto aspect-[16/9] w-full">
            {/* Back vibrant blue layered card (top-right offset) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px] transition-transform duration-700 ease-out"
              style={{
                background: "linear-gradient(145deg, #2b82d9 0%, #155aa8 55%, #0e3f7c 100%)",
                transform: "translate(18px, -16px) skewX(-5deg) rotate(1.6deg)",
                boxShadow: "0 28px 60px -20px rgba(0, 110, 210, 0.45)",
              }}
            />
            {/* Bottom-right warm orange edge accent layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px]"
              style={{
                background: "linear-gradient(135deg, rgba(245,130,32,0) 45%, rgba(245,130,32,0.92) 85%, #ff9933 100%)",
                transform: "translate(10px, 8px) skewX(-5deg) rotate(-0.8deg)",
                boxShadow: "0 24px 48px -22px rgba(245, 130, 32, 0.55)",
              }}
            />
            {/* Main crisp rounded skewed glass photo card */}
            <div
              className="relative z-10 h-full w-full overflow-hidden rounded-[32px] border-[1.5px] border-white/75 bg-[#0b1a2c] shadow-[0_34px_80px_-20px_rgba(0,0,0,0.88)]"
              style={{ transform: "skewX(-5deg)" }}
            >
              {PROCESS.map((w, i) => (
                <img
                  key={w.title}
                  src={w.img}
                  alt={i === active ? w.title : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-[1.12] opacity-100" : "scale-[1.18] opacity-0"}`}
                  style={{ transform: "skewX(5deg) scale(1.12)" }}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.8) 0%, rgba(3,8,18,0.12) 48%, rgba(3,8,18,0) 100%)" }}
              />
              <div
                className="absolute bottom-6 left-8 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#070e18]/72 px-4 py-2 text-[14px] font-bold tracking-[0.06em] text-[#F58220] backdrop-blur-md"
                style={{ transform: "skewX(5deg)" }}
              >
                <span>Step {String(active + 1).padStart(2, "0")} of {String(PROCESS.length).padStart(2, "0")}</span>
                <span className="text-white/40">·</span>
                <span className="text-white">{cur.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee({ children, reverse = false, duration = 50, repeat = 1 }) {
  return (
    <div className="iot-marquee overflow-hidden">
      <div className={`iot-marquee__track ${reverse ? "is-reverse" : ""}`} style={{ animationDuration: `${duration}s` }}>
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
    <div className="iot-logo flex min-h-[88px] w-full items-center gap-4 rounded-2xl border border-[#0F2A45]/10 bg-white px-5 py-4 shadow-[0_12px_30px_-22px_rgba(15,42,69,0.28)] transition-all duration-300 hover:border-[#0085B5]/40 hover:shadow-[0_20px_40px_-20px_rgba(15,42,69,0.24)]">
      {c.logo ? (
        <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-11 w-auto max-w-[100px] shrink-0 object-contain" />
      ) : (
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white shadow-[0_6px_16px_-6px_rgba(0,133,181,0.55)]"
          style={{ ...HEADING, background: "linear-gradient(135deg,#0085B5,#0F2A45)" }}
        >
          {c.mark}
        </span>
      )}
      <span className="text-left text-[16px] font-bold leading-snug text-[#0F2A45]" style={HEADING}>
        {c.name}
      </span>
    </div>
  );
}

function Clients() {
  return (
    <section
      className="relative overflow-hidden py-14 lg:py-16"
      style={{ background: "linear-gradient(180deg, #f3f8fc 0%, #f8fbfe 45%, #ffffff 100%)" }}
    >
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <SectionTitle center mb={36}>
          Organizations <span className="text-[#0085B5]">Served by Oasys</span>
        </SectionTitle>
        <ScrollReveal>
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={CLIENTS.map((c) => c.name).join(", ")}
          >
            {CLIENTS.map((c) => (
              <ClientLogo key={c.name} c={c} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function PartnerLogo({ p }) {
  return (
    <div className="iot-logo flex h-[84px] min-w-[190px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#0B2039]/8 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      <img src={p.logo} alt={p.name} loading="lazy" className="max-h-9 w-auto max-w-[120px] object-contain" />
      {p.label && <span className="text-[15px] font-semibold text-[#475569]" style={HEADING}>{p.label}</span>}
    </div>
  );
}

function CredentialLogo({ c }) {
  return (
    <div className="iot-logo flex shrink-0 flex-col items-center gap-3">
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
        <SectionTitle
          center
          mb={44}
          sub="Our IoT solutions are supported by experience across infrastructure, cloud platforms, networking, databases, applications and cybersecurity."
        >
          Technology Partners <span className="text-[#0085B5]">and Certifications</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-10">
        <Marquee duration={50} repeat={2}>{PARTNERS.map((p) => <PartnerLogo key={p.name} p={p} />)}</Marquee>
        <Marquee reverse duration={50} repeat={2}>{CREDENTIALS.map((c) => <CredentialLogo key={c.code} c={c} />)}</Marquee>
      </div>
    </section>
  );
}

function Contact() {
  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent("IoT enquiry from the Oasys website");
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Organization: ${form.get("company")}
Email: ${form.get("email")}
Phone: ${form.get("phone")}

Details:
${form.get("details")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };
  const field = "border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-[#38bdf8]";
  return (
    <section id="contact" className="relative overflow-hidden bg-[#071324] py-24 text-white lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 60% at 15% 0%, rgba(0,133,181,0.32), transparent 70%), radial-gradient(40% 50% at 100% 100%, rgba(245,130,32,0.14), transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-8">
        <div>
          <SectionTitle light mb={24}>
            Let&rsquo;s Connect <span className="text-[#38bdf8]">Your Operations</span>
          </SectionTitle>
          <ScrollReveal delay={0.08}>
            <p className="m-0 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Turn distributed equipment and field operations into a centrally monitored, data-driven environment with Oasys IoT solutions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact-form" className="oasys-cta oasys-cta--primary">
                <span>Talk to Our IoT Team</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:info@oasystspl.com?subject=${encodeURIComponent("Request a Consultation: Oasys IoT")}`}
                className="oasys-cta oasys-cta--secondary !border-white/30 !bg-white/5 !text-white hover:!bg-white/15"
              >
                Request a Consultation
              </a>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={0.1}>
          <form id="contact-form" onSubmit={submit} className="grid scroll-mt-28 gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input name="name" required placeholder="Name *" className={field} />
              <input name="company" required placeholder="Organization *" className={field} />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <input name="email" type="email" required placeholder="Email *" className={field} />
              <input name="phone" placeholder="Phone" className={field} />
            </div>
            <textarea name="details" rows={4} required placeholder="Details *" className={`${field} resize-y`} />
            <button type="submit" className="oasys-cta oasys-cta--primary mt-2 self-start">
              <span>Talk to Our IoT Team</span>
              <span className="circle">→</span>
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function IotPage() {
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
        @keyframes iot-flow { to { stroke-dashoffset: -22; } }
        .iot-flow { animation: iot-flow 1.6s linear infinite; }
        @keyframes iot-blink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
        .iot-blink { animation: iot-blink 2.4s ease-in-out infinite; }
        @keyframes iot-bar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.78); } }
        .iot-bar { transform-box: fill-box; transform-origin: bottom; animation: iot-bar 3.2s ease-in-out infinite; }
        .iot-link-line { background: repeating-linear-gradient(90deg, #0085B5 0 6px, transparent 6px 12px); background-size: 12px 1px; animation: iot-line 1.2s linear infinite; }
        @keyframes iot-line { to { background-position: 12px 0; } }
        .iot-tile__d { max-height: 0; opacity: 0; margin-top: 0; overflow: hidden; transition: max-height .5s cubic-bezier(.22,1,.36,1), opacity .4s ease, margin-top .4s ease; }
        .iot-tile:hover .iot-tile__d, .iot-tile:focus-within .iot-tile__d { max-height: 140px; opacity: 1; margin-top: 10px; }
        @media (hover: none) { .iot-tile__d { max-height: none; opacity: 1; margin-top: 10px; } }
        @keyframes iot-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .iot-marquee { -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); }
        .iot-marquee__track { display: flex; width: max-content; animation: iot-marquee 55s linear infinite; }
        .iot-marquee__track.is-reverse { animation-direction: reverse; }
        .iot-marquee:hover .iot-marquee__track { animation-play-state: paused; }
        .iot-logo { transition: transform .4s cubic-bezier(.22,1,.36,1); }
        .iot-logo:hover { transform: translateY(-4px); }
        @media (prefers-reduced-motion: reduce) {
          .iot-flow, .iot-blink, .iot-bar, .iot-link-line, .iot-marquee__track { animation: none; }
          .iot-marquee { overflow-x: auto; }
        }
      `}</style>
      <Hero />
      <Experience />
      <About />
      <Services />
      <Why />
      <Projects />
      <Industries />
      <Process />
      <Clients />
      <Credentials />
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28" style={{ background: "linear-gradient(180deg,#F4F9FE 0%,rgba(244,249,254,0) 100%)" }} />
        <OasysFaqSection faqs={FAQS} subtitle="Clear answers on connecting existing equipment, communication options, multi-location support and what happens after go-live." />
      </div>
      <Contact />
    </div>
  );
}

export default IotPage;
