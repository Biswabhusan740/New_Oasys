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
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import useSiena from "../../../common/customHooks/useSiena";
import { getSection } from "@/services/content/pageContent";
import { resolveAsset } from "../../../assets/assetRegistry";
import "../enterprise.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ORANGE = "#F16a22";
const MIST = "#f4f7fc";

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

export default function ErpVisualTemplate({ page }) {
  const pageId = page.pageId;
  const hero = getSection(page, `${pageId}-hero`);
  const advantages = getSection(page, `${pageId}-advantages`);
  const platforms = getSection(page, `${pageId}-platforms`);
  const challenges = getSection(page, `${pageId}-challenges`);
  const services = getSection(page, `${pageId}-services`);
  const capabilities = getSection(page, `${pageId}-capabilities`);
  const ai = getSection(page, `${pageId}-ai`);
  const outcomes = getSection(page, `${pageId}-outcomes`);
  const approach = getSection(page, `${pageId}-approach`);
  const industries = getSection(page, `${pageId}-industries`);
  const reasons = getSection(page, `${pageId}-reasons`);
  const faq = getSection(page, `${pageId}-faq`);
  const contact = getSection(page, `${pageId}-contact`);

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
      `${page.metadata.title} enquiry: ${form.get("service")}`
    );
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company")}\nPhone: ${form.get("phone")}\n\nRequirements:\n${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  const heroImage = resolveAsset(hero.image.src);
  const platformVisual = resolveAsset(platforms.image);
  const whyOasysVisual = resolveAsset(reasons.image);

  const workflowSteps = (approach.items || []).map((step, idx) => ({
    num: String(idx + 1).padStart(2, "0"),
    title: step.title,
    sub: "",
    desc: step.body,
    action: "",
    img: resolveAsset(approach.images[idx % approach.images.length]),
  }));

  const industryItems = (industries.items || []).map((ind, idx) => ({
    image: resolveAsset(industries.images[idx % industries.images.length]),
    label: ind.title,
    description: ind.body,
    link: "#contact",
  }));

  const advantageImages = advantages.images.map(resolveAsset);
  const serviceImages = services.images.map(resolveAsset);
  const selectedPlatform = platforms.items?.[activePlatform];

  return (
    <div className="bg-white text-[#0b1324] overflow-x-clip">
      {/* ── 1. ORIGINAL HERO SECTION (REVERTED TO MATCH ErpPlatformTemplate) ── */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-[#070e18] px-6 pt-32 pb-20 text-center text-white sm:pt-36 sm:pb-24"
      >
        <motion.img
          src={heroImage}
          alt={hero.image.alt}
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
              <span className="block">{hero.titleTop}</span>
              <span className="block mt-1" style={{ color: "#38bdf8" }}>
                {hero.titleAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-200">
              {hero.intro}
            </p>
          </div>

          <div
            style={layer(12)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a href={hero.primaryCta.href} className="oasys-cta oasys-cta--primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="oasys-cta oasys-cta--secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
            >
              <span>{hero.secondaryCta.label}</span>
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
            {advantages.headingPrefix}<span style={{ color: BLUE }}>{advantages.headingAccent}</span>{advantages.headingSuffix}
          </h2>
          <p className="m-0 max-w-md text-sm sm:text-base text-slate-600">
            {advantages.tagline}
          </p>
        </RevealSlide>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {advantages.items.map((item, idx) => (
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
      {platforms && (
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
                      alt={platforms.imageAlt}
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
                          {selectedPlatform?.meta || platforms.caption}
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
                  {platforms.heading}
                </h2>
                <p className="mt-2.5 mb-0 text-sm sm:text-base text-slate-600 max-w-xl">
                  {platforms.caption}
                </p>
              </RevealSlide>

              <div className="flex flex-col gap-2.5">
                {platforms.items.map((item, idx) => {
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
              {challenges.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {challenges.subtitle}
            </p>
            <div className="mt-6 rounded-2xl bg-[#F4F7FC] border border-[#E1E8EF] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={challenges.items[activeChallenge]?.title}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-base font-bold text-[#0B2039] mb-1.5">
                    {challenges.items[activeChallenge]?.title}
                  </div>
                  <p className="m-0 text-sm text-slate-600 leading-relaxed">
                    {challenges.items[activeChallenge]?.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </RevealSlide>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {challenges.items.map((c, idx) => {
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
                  {services.heading}
                </h2>
                <p className="m-0 mt-2.5 text-sm sm:text-base text-slate-300">
                  {services.subtitle}
                </p>
              </RevealSlide>

              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {services.items.map((item, idx) => {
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
                  const idx = (activeService + offset) % services.items.length;
                  const item = services.items[idx];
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
                      (prev) => (prev - 1 + services.items.length) % services.items.length
                    )
                  }
                  aria-label="Previous service"
                  className="h-9 w-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:bg-[#0085B8] hover:border-[#0085B8] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-semibold text-slate-400 tabular-nums px-1">
                  0{activeService + 1} / 0{services.items.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveService((prev) => (prev + 1) % services.items.length)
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
              {capabilities.items.map((cap, idx) => {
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
                  key={capabilities.items[activeCapability]?.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <p className="lg:col-span-7 m-0 text-sm sm:text-base text-slate-200 leading-relaxed">
                    {capabilities.items[activeCapability]?.body}
                  </p>
                  {capabilities.items[activeCapability]?.meta && (
                    <p className="lg:col-span-5 m-0 text-xs sm:text-sm text-[#38bdf8] leading-relaxed">
                      {capabilities.items[activeCapability].meta}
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
              {approach.heading}
            </h2>
            <p className="mt-2.5 mb-0 text-sm sm:text-base text-slate-300">
              {approach.subtitle}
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
      {ai && (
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
                {ai.heading}
              </h2>
              <p className="mt-4 mb-0 text-base sm:text-lg text-slate-300 leading-relaxed">
                {ai.intro}
              </p>
            </RevealSlide>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Real photography of people at work, with the active capability as caption */}
              <RevealSlide x={-24} y={0} className="lg:col-span-5">
                <figure className="relative m-0 h-full min-h-[320px] lg:min-h-[480px] overflow-hidden rounded-xl">
                  <img
                    src={resolveAsset(ai.photo)}
                    alt={ai.photoAlt}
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
                    <span
                      className="block text-xl sm:text-2xl font-bold text-white leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {ai.items[activeAi].title}
                    </span>
                  </figcaption>
                </figure>
              </RevealSlide>

              {/* All capabilities visible; the selected one opens */}
              <div className="lg:col-span-7">
                <ul className="m-0 p-0 list-none border-t border-white/15">
                  {ai.items.map((aiItem, idx) => {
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
                {outcomes.heading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/15">
                {outcomes.items.map((item, idx) => (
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
            {industries.heading}
          </h2>
          <p className="m-0 text-sm sm:text-base text-slate-600 max-w-md">
            {industries.subtitle}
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
                {reasons.headingPrefix}<span style={{ color: "#38bdf8" }}>{reasons.headingAccent}</span>{reasons.headingSuffix}
              </h2>
              <p className="mt-4 mb-8 text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                {reasons.intro}
              </p>

              <figure className="relative m-0 overflow-hidden rounded-xl aspect-[16/10] bg-[#070e18]">
                <img
                  src={whyOasysVisual}
                  alt={reasons.imageAlt}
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
                        className="text-lg sm:text-xl font-bold text-white leading-snug"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {reasons.items[activeReason]?.title}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </figcaption>
              </figure>
            </RevealSlide>
          </div>

          <ul className="lg:col-span-7 m-0 p-0 list-none border-t border-white/15">
            {reasons.items.map((item, idx) => {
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
        faqs={faq.items}
        background={MIST}
        subtitle={faq.subtitle}
      />

      {/* ── 11. STANDARDIZED CONTACT FORM ── */}
      <OasysConsultationSection
        id="contact"
        theme="dark"
        title={contact.heading}
        description={contact.description}
        services={contact.services}
        submitLabel={contact.submitLabel}
        subjectPrefix={contact.heading || "ERP enquiry"}
      />
    </div>
  );
}
