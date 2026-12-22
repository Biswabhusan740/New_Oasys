import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import ProductWorkflowFlow from "../../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../../components/AccordionGallery";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import useSiena from "../../../common/customHooks/useSiena";
import { images } from "../data/site";
import "../enterprise.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ORANGE = "#F16a22";
const MIST = "#f4f7fc";

const DEFAULT_WORKFLOW_IMAGES = [
  images.meeting,
  images.office,
  images.data,
  images.servers,
  images.operations,
  images.finance,
  images.infra,
];

const DEFAULT_INDUSTRY_IMAGES = [
  images.factory,
  images.warehouse,
  images.logistics,
  images.meeting,
  images.finance,
  images.egov,
];

const DEFAULT_ADVANTAGE_IMAGES = [
  images.finance,
  images.office,
  images.servers,
  images.data,
  images.warehouse,
];

const DEFAULT_SERVICE_IMAGES = [
  images.meeting,
  images.office,
  images.infra,
  images.servers,
  images.data,
  images.operations,
  images.finance,
  images.factoryPeople,
];

function RevealSlide({ children, className = "", style = {}, delay = 0, x = 0, y = 22 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ErpVisualTemplate({
  data,
  visuals,
  heroTitleTop,
  heroTitleAccent,
  heroPrimaryCta,
  platformsHeading,
  platformsCaption,
  challengesHeading,
  aiHeading,
  industriesHeading,
  faqSubtitle,
  contactHeading,
  contactSubtitle,
  contactServices,
  contactSelectLabel,
  submitLabel,
}) {
  const heroRef = useRef(null);
  const serviceRailRef = useRef(null);
  const { layer } = useSiena();

  const [activePlatform, setActivePlatform] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [activeCapability, setActiveCapability] = useState(0);
  const [activeAi, setActiveAi] = useState(0);
  const [activeReason, setActiveReason] = useState(0);

  // Exact original hero parallax behavior from ErpPlatformTemplate.jsx
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });
  const heroMediaY = useTransform(smoothHero, [0, 1], ["0%", "20%"]);
  const heroTextY = useTransform(smoothHero, [0, 1], ["0px", "-30px"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.75], [1, 0.2]);

  const scrollServices = (dir) => {
    if (!serviceRailRef.current) return;
    serviceRailRef.current.scrollBy({
      left: dir * 340,
      behavior: "smooth",
    });
  };

  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `${data.name} enquiry: ${form.get("service")}`
    );
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company")}\nPhone: ${form.get("phone")}\n\nRequirements:\n${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  const platformVisual = visuals?.platforms || data.image;
  const aiVisual = visuals?.ai || images.ai;
  const whyOasysVisual = visuals?.whyOasys || visuals?.platforms || data.image;
  const capabilitiesVisual = visuals?.capabilitiesVisual || visuals?.ai || data.image;

  const workflowSteps = (data.approach || []).map((step, idx) => ({
    num: String(idx + 1).padStart(2, "0"),
    title: step.title,
    sub: "",
    desc: step.body,
    action: "",
    img:
      visuals?.workflow?.[idx] ||
      DEFAULT_WORKFLOW_IMAGES[idx % DEFAULT_WORKFLOW_IMAGES.length],
  }));

  const industryItems = (data.industries || []).map((ind, idx) => ({
    image:
      visuals?.industries?.[idx] ||
      DEFAULT_INDUSTRY_IMAGES[idx % DEFAULT_INDUSTRY_IMAGES.length],
    label: ind.title,
    description: ind.body,
    link: "#contact",
  }));

  const advantageImages = visuals?.advantages || DEFAULT_ADVANTAGE_IMAGES;
  const serviceImages = visuals?.services || DEFAULT_SERVICE_IMAGES;
  const selectedPlatform = data.platforms?.[activePlatform];

  return (
    <div className="bg-white text-[#0b1324] overflow-x-clip">
      {/* ── 1. ORIGINAL HERO SECTION (REVERTED TO MATCH ErpPlatformTemplate) ── */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-[#070e18] px-6 pt-32 pb-20 text-center text-white sm:pt-36 sm:pb-24"
      >
        <motion.img
          src={data.image}
          alt={data.imageAlt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 will-change-transform"
          style={{ y: heroMediaY, scale: 1.12 }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 35%, rgba(0, 133, 184, 0.28) 0%, rgba(7, 14, 24, 0.8) 55%, #070e18 100%)",
          }}
          aria-hidden="true"
        />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        >
          <div style={layer(8)}>
            <h1
              className="font-bold text-white"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize:
                  "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                lineHeight: 1.08,
                letterSpacing: "-0.015em",
              }}
            >
              <span className="block">{heroTitleTop}</span>
              <span className="block mt-1" style={{ color: "#38bdf8" }}>
                {heroTitleAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-200">
              {data.intro}
            </p>
          </div>

          <div
            style={layer(12)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>{heroPrimaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="oasys-cta oasys-cta--secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── 2. THE ADVANTAGE — COMPACT OasysBrandFadeCard BENTO ── */}
      <section className="shell py-16 lg:py-20">
        <RevealSlide className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2
            className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            The <span style={{ color: BLUE }}>{data.name}</span> Advantage
          </h2>
          <p className="m-0 max-w-md text-sm sm:text-base text-slate-600">
            Built to unify finance, approvals, and multi-entity operations without manual workarounds.
          </p>
        </RevealSlide>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {data.advantages.map((item, idx) => (
            <RevealSlide
              key={item.title}
              delay={idx * 0.05}
              className={idx < 3 ? "md:col-span-2" : "md:col-span-3"}
            >
              <OasysBrandFadeCard
                image={advantageImages[idx % advantageImages.length]}
                title={item.title}
                description={item.body}
                imageHeight={idx < 3 ? "h-36 sm:h-40" : "h-32 sm:h-36"}
              />
            </RevealSlide>
          ))}
        </div>
      </section>

      {/* ── 3. CHOOSE YOUR PLATFORM — SYNCED PHOTO + SELECTOR (ErpImplementationExperience Pattern) ── */}
      {data.platforms && (
        <section className="py-16 lg:py-20" style={{ background: MIST }}>
          <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <RevealSlide x={-20} y={0} className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-2.5 right-3 w-32 h-14 rounded-tr-2xl"
                  style={{ backgroundColor: ORANGE }}
                />
                <div className="relative overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-lg">
                  <div
                    className="aspect-[4/3] overflow-hidden"
                    style={{
                      clipPath: "polygon(0 5%, 100% 0%, 100% 100%, 0% 100%)",
                    }}
                  >
                    <img
                      src={platformVisual}
                      alt={`${data.name} enterprise operations`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="bg-[#0B2039] px-5 py-4 text-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedPlatform?.title}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div
                          className="text-[11px] font-bold uppercase tracking-wider mb-1"
                          style={{ color: ORANGE }}
                        >
                          {selectedPlatform?.title}
                        </div>
                        <p className="m-0 text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {selectedPlatform?.meta || platformsCaption}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </RevealSlide>

            <div className="lg:col-span-7">
              <RevealSlide className="mb-6">
                <h2
                  className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {platformsHeading}
                </h2>
                <p className="mt-2.5 mb-0 text-sm sm:text-base text-slate-600 max-w-xl">
                  {platformsCaption}
                </p>
              </RevealSlide>

              <div className="flex flex-col gap-2.5">
                {data.platforms.map((item, idx) => {
                  const isActive = idx === activePlatform;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActivePlatform(idx)}
                      aria-expanded={isActive}
                      className={`w-full text-left rounded-xl border px-5 py-4 transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                        isActive
                          ? "bg-[#FFF3E8] border-[#F16a22]"
                          : "bg-white border-[#E1E8EF] hover:bg-[#EFF6FC]"
                      }`}
                    >
                      <span
                        className="text-lg font-bold leading-none pt-0.5 shrink-0"
                        style={{ color: isActive ? ORANGE : BLUE }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-base font-semibold text-[#0B2039]">
                          {item.title}
                        </div>
                        <p className="m-0 mt-1 text-sm text-[#475569] leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 4. CHALLENGES — COMPACT JOURNEY RAIL (NO WALL OF CARDS) ── */}
      <section className="shell py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <RevealSlide className="lg:col-span-4">
            <h2
              className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {challengesHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Where most teams get slowed down—and how structured ERP workflows clear the bottleneck.
            </p>
            <div className="mt-6 rounded-2xl bg-[#F4F7FC] border border-[#E1E8EF] p-5">
              <div
                className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: ORANGE }}
              >
                0{activeChallenge + 1} · Focus Area
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={data.challenges[activeChallenge]?.title}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-base font-bold text-[#0B2039] mb-1.5">
                    {data.challenges[activeChallenge]?.title}
                  </div>
                  <p className="m-0 text-sm text-slate-600 leading-relaxed">
                    {data.challenges[activeChallenge]?.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </RevealSlide>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {data.challenges.map((c, idx) => {
              const active = idx === activeChallenge;
              return (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => setActiveChallenge(idx)}
                  onMouseEnter={() => setActiveChallenge(idx)}
                  className="w-full text-left py-4 px-2 sm:px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer hover:bg-[#F4F7FC]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="text-sm font-bold shrink-0"
                      style={{ color: active ? ORANGE : BLUE }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-base sm:text-lg font-semibold truncate ${
                        active ? "text-[#0B2039]" : "text-slate-700"
                      }`}
                    >
                      {c.title}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform"
                    style={{
                      color: active ? ORANGE : "#94a3b8",
                      transform: active ? "translateX(3px)" : "none",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. OUR SERVICES — 3D STACKED SPOTLIGHT & UNCLUTTERED CAPABILITY TABS ── */}
      <section
        id="services"
        className="py-16 lg:py-20 text-white"
        style={{ background: NAVY }}
      >
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Clean Editorial Service Index (Titles only — zero clutter) */}
            <div className="lg:col-span-5">
              <RevealSlide className="mb-6">
                <h2
                  className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-white"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Our {data.name} Services
                </h2>
                <p className="m-0 mt-2.5 text-sm sm:text-base text-slate-300">
                  End-to-end delivery from readiness assessment to ongoing support.
                </p>
              </RevealSlide>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {data.services.map((item, idx) => {
                  const isActive = idx === activeService;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveService(idx)}
                      onMouseEnter={() => setActiveService(idx)}
                      className="w-full text-left py-3.5 px-2 flex items-center justify-between gap-4 transition-colors cursor-pointer hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="text-xs font-bold shrink-0"
                          style={{ color: isActive ? ORANGE : "#38bdf8" }}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-sm sm:text-base font-semibold truncate transition-colors ${
                            isActive ? "text-white" : "text-slate-300"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform"
                        style={{
                          color: isActive ? ORANGE : "#64748b",
                          transform: isActive ? "translateX(3px)" : "none",
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: 3D Stacked Card Showcase */}
            <div className="lg:col-span-7">
              <div
                className="relative mx-auto max-w-[600px] h-[410px] sm:h-[430px]"
                style={{ perspective: "1200px" }}
              >
                {[2, 1, 0].map((offset) => {
                  const idx = (activeService + offset) % data.services.length;
                  const item = data.services[idx];
                  const isFront = offset === 0;
                  return (
                    <motion.div
                      key={`${idx}-${isFront ? "front" : "back"}`}
                      initial={
                        isFront
                          ? { opacity: 0, x: 40, scale: 0.96, rotateY: -6 }
                          : false
                      }
                      animate={{
                        opacity: isFront ? 1 : offset === 1 ? 0.55 : 0.25,
                        y: offset * -14,
                        x: offset * 12,
                        scale: 1 - offset * 0.05,
                        rotateY: offset * -2,
                        zIndex: 10 - offset,
                      }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-2xl overflow-hidden border border-white/15 bg-[#070e18] shadow-2xl flex flex-col"
                    >
                      <div className="relative h-[56%] overflow-hidden">
                        <img
                          src={serviceImages[idx % serviceImages.length]}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#070e18] via-[#070e18]/25 to-transparent"
                        />
                      </div>
                      <div className="flex-1 px-6 sm:px-7 pb-6 pt-2 flex flex-col justify-between">
                        <div>
                          <div
                            className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                            style={{ color: ORANGE }}
                          >
                            0{idx + 1} · {data.name}
                          </div>
                          <h3
                            className="m-0 text-xl sm:text-2xl font-bold text-white mb-2"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {item.title}
                          </h3>
                          <p className="m-0 text-sm text-slate-300 leading-relaxed">
                            {item.body}
                          </p>
                        </div>
                        {item.meta && (
                          <div className="text-xs font-medium text-[#38bdf8] pt-3 border-t border-white/10 truncate">
                            {item.meta}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-center lg:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveService(
                      (prev) => (prev - 1 + data.services.length) % data.services.length
                    )
                  }
                  aria-label="Previous service"
                  className="h-9 w-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#0085B8] hover:border-[#0085B8] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-semibold text-slate-400 tabular-nums px-1">
                  0{activeService + 1} / 0{data.services.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveService((prev) => (prev + 1) % data.services.length)
                  }
                  aria-label="Next service"
                  className="h-9 w-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#0085B8] hover:border-[#0085B8] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Minimal Horizontal Tab Bar for Core Capabilities (No extra boxes or duplicate images) */}
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 border-b border-white/10">
              {data.capabilities.map((cap, idx) => {
                const isActive = idx === activeCapability;
                return (
                  <button
                    key={cap.title}
                    type="button"
                    onClick={() => setActiveCapability(idx)}
                    className={`relative pb-3.5 text-sm sm:text-base font-semibold transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span className="mr-2 text-xs font-bold" style={{ color: isActive ? ORANGE : "#38bdf8" }}>
                      0{idx + 1}
                    </span>
                    {cap.title}
                    {isActive && (
                      <motion.span
                        layoutId="erp-capability-underline"
                        className="absolute inset-x-0 -bottom-px h-0.5"
                        style={{ backgroundColor: ORANGE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 min-h-[84px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={data.capabilities[activeCapability]?.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <p className="lg:col-span-7 m-0 text-sm sm:text-base text-slate-200 leading-relaxed">
                    {data.capabilities[activeCapability]?.body}
                  </p>
                  {data.capabilities[activeCapability]?.meta && (
                    <p className="lg:col-span-5 m-0 text-xs sm:text-sm text-[#38bdf8] leading-relaxed">
                      {data.capabilities[activeCapability].meta}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. IMPLEMENTATION JOURNEY — REUSES OASYS ProductWorkflowFlow ── */}
      <section className="py-16 lg:py-20 text-white" style={{ background: "#070e18" }}>
        <div className="shell">
          <RevealSlide className="mb-10 max-w-2xl">
            <h2
              className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Your Implementation Journey
            </h2>
            <p className="mt-2.5 mb-0 text-sm sm:text-base text-slate-300">
              A clear, step-by-step path from discovery and solution design through go-live and continuous support.
            </p>
          </RevealSlide>

          <ProductWorkflowFlow
            steps={workflowSteps}
            activeStep={activeWorkflowStep}
            onSelectStep={setActiveWorkflowStep}
            accentColor={BLUE}
          />
        </div>
      </section>

      {/* ── 7. INTELLIGENT AUTOMATION — human-centred dark editorial layout ── */}
      {data.ai && (
        <section
          className="py-16 lg:py-24 text-white"
          style={{ background: "linear-gradient(180deg, #0b1830 0%, #08121f 100%)" }}
        >
          <div className="shell">
            <RevealSlide className="max-w-3xl mb-10 lg:mb-14">
              <h2
                className="m-0 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {aiHeading}
              </h2>
              <p className="mt-4 mb-0 text-base sm:text-lg text-slate-300 leading-relaxed">
                {data.ai.intro}
              </p>
            </RevealSlide>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Real photography of people at work, with the active capability as caption */}
              <RevealSlide x={-24} y={0} className="lg:col-span-5">
                <figure className="relative m-0 h-full min-h-[320px] lg:min-h-[480px] overflow-hidden rounded-xl">
                  <img
                    src={images.meeting}
                    alt={`Finance and operations team working with ${data.name}`}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(8,18,31,0) 45%, rgba(8,18,31,0.88) 100%)",
                    }}
                  />
                  <figcaption className="absolute left-0 right-0 bottom-0 p-6 sm:p-7">
                    <span className="block text-xs font-semibold tracking-wide text-[#F16a22] mb-1.5">
                      {String(activeAi + 1).padStart(2, "0")} / {String(data.ai.items.length).padStart(2, "0")}
                    </span>
                    <span
                      className="block text-xl sm:text-2xl font-bold text-white leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {data.ai.items[activeAi].title}
                    </span>
                  </figcaption>
                </figure>
              </RevealSlide>

              {/* All capabilities visible; the selected one opens */}
              <div className="lg:col-span-7">
                <ul className="m-0 p-0 list-none border-t border-white/15">
                  {data.ai.items.map((aiItem, idx) => {
                    const isActive = idx === activeAi;
                    return (
                      <li key={aiItem.title} className="border-b border-white/15">
                        <button
                          type="button"
                          onClick={() => setActiveAi(idx)}
                          onMouseEnter={() => setActiveAi(idx)}
                          onFocus={() => setActiveAi(idx)}
                          aria-expanded={isActive}
                          className="group flex w-full items-start gap-5 py-5 text-left cursor-pointer bg-transparent border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00bbde] focus-visible:outline-offset-2"
                        >
                          <span
                            className="mt-1 w-7 shrink-0 text-sm font-semibold tabular-nums transition-colors"
                            style={{ color: isActive ? "#F16a22" : "#64748b" }}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-lg sm:text-xl font-semibold leading-snug transition-colors ${
                                isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                              }`}
                              style={{ fontFamily: "var(--font-heading)" }}
                            >
                              {aiItem.title}
                            </span>
                            <span
                              className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                              style={{
                                gridTemplateRows: isActive ? "1fr" : "0fr",
                                opacity: isActive ? 1 : 0,
                              }}
                            >
                              <span className="overflow-hidden">
                                <span className="block pt-2.5 text-[15px] sm:text-base leading-relaxed text-slate-300 max-w-xl">
                                  {aiItem.body}
                                </span>
                              </span>
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="mt-2 h-px shrink-0 transition-all duration-300"
                            style={{
                              width: isActive ? 36 : 14,
                              background: isActive ? "#F16a22" : "rgba(255,255,255,0.25)",
                            }}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Outcomes: open columns on the same dark surface */}
            <div className="mt-16 lg:mt-20">
              <h3
                className="m-0 mb-6 text-sm font-semibold tracking-wide text-slate-400"
              >
                Outcomes you can expect
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/15">
                {data.outcomes.map((item, idx) => (
                  <RevealSlide
                    key={item.title}
                    delay={idx * 0.05}
                    className="py-6 sm:pr-6 lg:py-8 lg:px-6 lg:first:pl-0 lg:last:pr-0 lg:border-l lg:border-white/15 lg:first:border-l-0 border-b border-white/10 lg:border-b-0"
                  >
                    <div
                      className="text-sm font-semibold mb-3 tabular-nums"
                      style={{ color: idx % 2 === 0 ? "#00bbde" : "#F16a22" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <h4
                      className="m-0 mb-2 text-lg font-semibold text-white leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h4>
                    <p className="m-0 text-sm leading-relaxed text-slate-400">
                      {item.body}
                    </p>
                  </RevealSlide>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 8. INDUSTRIES — REUSES OASYS AccordionGallery ── */}
      <section className="shell py-16 lg:py-20">
        <RevealSlide className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2
            className="m-0 text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {industriesHeading}
          </h2>
          <p className="m-0 text-sm sm:text-base text-slate-600 max-w-md">
            Hover or click any panel to see how we tailor workflows for your sector.
          </p>
        </RevealSlide>

        <AccordionGallery
          items={industryItems}
          defaultIndex={0}
          expandRatio={0.5}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#061324"
          textColor="#ffffff"
        />
      </section>

      {/* ── 9. WHY OASYS — editorial split: photo + open numbered rows ── */}
      <section
        className="py-16 lg:py-24 text-white"
        style={{ background: "linear-gradient(180deg, #0b1830 0%, #08121f 100%)" }}
      >
        <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <RevealSlide x={-22} y={0}>
              <h2
                className="m-0 text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Why Choose Oasys for{" "}
                <span style={{ color: "#38bdf8" }}>{data.name}</span>?
              </h2>
              <p className="mt-4 mb-8 text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                Structured governance, business-first design, and accountable delivery from
                discovery through post-launch support.
              </p>

              <figure className="relative m-0 overflow-hidden rounded-xl aspect-[16/10] bg-[#070e18]">
                <img
                  src={whyOasysVisual}
                  alt={`Why choose Oasys for ${data.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,18,31,0) 40%, rgba(8,18,31,0.92) 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-1 w-24"
                  style={{ backgroundColor: ORANGE }}
                />
                <figcaption className="hidden lg:block absolute inset-x-0 bottom-0 p-5 sm:p-6" aria-hidden="true">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReason}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div
                        className="text-xs font-semibold tracking-wide mb-1.5"
                        style={{ color: ORANGE }}
                      >
                        {String(activeReason + 1).padStart(2, "0")} / {String(data.reasons.length).padStart(2, "0")}
                      </div>
                      <div
                        className="text-lg sm:text-xl font-bold text-white leading-snug"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {data.reasons[activeReason]?.title}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </figcaption>
              </figure>
            </RevealSlide>
          </div>

          <ul className="lg:col-span-7 m-0 p-0 list-none border-t border-white/15">
            {data.reasons.map((item, idx) => {
              const isActive = idx === activeReason;
              return (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="border-b border-white/15"
                >
                  <button
                    type="button"
                    onClick={() => setActiveReason(idx)}
                    onMouseEnter={() => setActiveReason(idx)}
                    onFocus={() => setActiveReason(idx)}
                    aria-pressed={isActive}
                    className="group relative flex w-full items-start gap-4 sm:gap-6 py-6 pl-5 pr-2 text-left cursor-pointer bg-transparent border-0 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38bdf8] focus-visible:outline-offset-2"
                    style={{
                      background: isActive
                        ? "linear-gradient(90deg, rgba(56,189,248,0.10), rgba(56,189,248,0) 85%)"
                        : "transparent",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-full w-[3px] transition-opacity duration-300"
                      style={{ backgroundColor: ORANGE, opacity: isActive ? 1 : 0 }}
                    />
                    <span
                      className="w-8 shrink-0 text-lg font-semibold tabular-nums leading-snug"
                      style={{ color: isActive ? ORANGE : "#38bdf8" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-lg sm:text-xl font-semibold leading-snug transition-colors ${
                          isActive ? "text-white" : "text-slate-200 group-hover:text-white"
                        }`}
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`mt-2 block text-[15px] sm:text-base leading-relaxed transition-colors ${
                          isActive ? "text-slate-200" : "text-slate-400"
                        }`}
                      >
                        {item.body}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden sm:block h-5 w-5 shrink-0 mt-1 transition-all duration-300"
                      style={{
                        color: isActive ? ORANGE : "#64748b",
                        transform: isActive ? "translateX(4px)" : "none",
                      }}
                    />
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── 10. CONSISTENT FAQ ACCORDION ── */}
      <OasysFaqSection
        faqs={data.faqs}
        background={MIST}
        subtitle={faqSubtitle}
      />

      {/* ── 11. STANDARDIZED CONTACT FORM ── */}
      <section id="contact" className="bg-white py-16 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <RevealSlide>
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {contactHeading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {contactSubtitle}
            </p>
          </RevealSlide>

          <form
            onSubmit={submit}
            className="grid gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-7 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Full Name*
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Work Email*
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Company*
                </span>
                <input
                  name="company"
                  type="text"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Phone
                </span>
                <input
                  name="phone"
                  type="tel"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
            </div>

            <label className="grid gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Service Required*
              </span>
              <select
                name="service"
                required
                defaultValue=""
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
              >
                <option value="" disabled>
                  {contactSelectLabel}
                </option>
                {contactServices.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Your Requirements*
              </span>
              <textarea
                name="requirements"
                rows={4}
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8] resize-y"
              />
            </label>

            <button
              type="submit"
              className="oasys-cta oasys-cta--primary justify-self-start mt-2"
            >
              <span>{submitLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
