import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BackgroundCubesGrid } from "../../../components/ui/background-cubes-grid";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import ErpImplementationExperience from "../components/ErpImplementationExperience";
import { getSection } from "@/services/content/pageContent";
import page_erp from "@/content/pages/services/erp.json";
import { resolveAsset } from "../../../assets/assetRegistry";

// All editable content lives in content/pages/services/erp.json
const erpPage = page_erp;
const heroContent = getSection(erpPage, "erp-hero");
const statsContent = getSection(erpPage, "erp-stats");
const narrativeContent = getSection(erpPage, "erp-narrative");
const servicesContent = getSection(erpPage, "erp-services");
const platformsContent = getSection(erpPage, "erp-platforms");
const modulesContent = getSection(erpPage, "erp-modules");
const integrationContent = getSection(erpPage, "erp-integration");
const processContent = getSection(erpPage, "erp-process");
const industriesContent = getSection(erpPage, "erp-industries");
const casesContent = getSection(erpPage, "erp-cases");
const reasonsContent = getSection(erpPage, "erp-reasons");
const dataControlContent = getSection(erpPage, "erp-data-control");
const faqContent = getSection(erpPage, "erp-faq");
const contactContent = getSection(erpPage, "erp-contact");

const ERP_CARD_VISUALS = modulesContent.images.map(resolveAsset);

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";
const WHITE = "#ffffff";

const stats = statsContent.items;
const services = servicesContent.items.map((s) => ({ ...s, image: resolveAsset(s.image) }));
const platforms = platformsContent.items;
const modules = modulesContent.items;
const integrations = integrationContent.items;
const steps = processContent.items.map((s) => ({ n: s.number, image: resolveAsset(s.image), t: s.title, b: s.body }));
const industries = industriesContent.items.map((ind) => ({ ...ind, image: resolveAsset(ind.image) }));
const cases = casesContent.items.map((c) => ({ ...c, image: resolveAsset(c.image) }));
const reasons = reasonsContent.items.map((r) => ({ t: r.title, b: r.body }));
const dataControl = dataControlContent.items;
const faqs = faqContent.items;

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
          <span className="block">{heroContent.titleTop}</span>
          <span className="block mt-1" style={{ color: BLUE }}>
            {heroContent.titleAccent}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-700"
        >
          {heroContent.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a href={heroContent.primaryCta.href} className="oasys-cta oasys-cta--primary">
            <span>{heroContent.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href={heroContent.secondaryCta.href} className="oasys-cta oasys-cta--secondary">
            <span>{heroContent.secondaryCta.label}</span>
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
          <FadeUp key={s.value} delay={i * 0.06}>
            <div className="border-l-2 border-white/30 pl-5">
              <strong
                className="block text-3xl sm:text-4xl font-bold leading-none text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {s.value}
              </strong>
              <span className="mt-2 block text-sm text-white/85 leading-snug">
                {s.label}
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
              {narrativeContent.heading}
            </h2>
            <p className="lg:col-span-5 text-base sm:text-lg leading-relaxed text-slate-600 m-0">
              {narrativeContent.intro}
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-slate-900 shadow-[0_20px_50px_-12px_rgba(11,19,36,0.18)] ring-1 ring-slate-200/80">
              <ParallaxFrame distance={26} className="w-full">
                <img
                  src={resolveAsset(narrativeContent.image.src)}
                  alt={narrativeContent.image.alt}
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
                  {narrativeContent.quote}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                  {narrativeContent.quoteBody}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p
                  className="pl-4 text-xs sm:text-sm leading-relaxed text-slate-600 m-0"
                  style={{ borderLeft: `3px solid ${BLUE}` }}
                >
                  {narrativeContent.sourceNote}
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
              {servicesContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              {servicesContent.intro}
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
              {platformsContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed m-0">
              {platformsContent.intro}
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
                <span>{platformsContent.ctaPrefix}{current.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="h-64 sm:h-80 lg:h-full lg:col-span-5 overflow-hidden bg-slate-900">
              <img
                src={resolveAsset(platformsContent.image)}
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
            {modulesContent.heading}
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
              {integrationContent.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 mb-5">
              {integrationContent.intro}
            </p>
            <p className="text-sm sm:text-base font-medium text-[#0085B8] m-0">
              {integrationContent.highlight}
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <ParallaxFrame
            distance={20}
            className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-xl bg-slate-900 mb-8"
          >
            <img
              src={resolveAsset(integrationContent.image.src)}
              alt={integrationContent.image.alt}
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
              {processContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              {processContent.intro}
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
                  {processContent.previousLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  style={{ borderRadius: "9999px" }}
                  className="rounded-full bg-[#0085B8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#006f99]"
                >
                  {processContent.nextLabel}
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
              {industriesContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {industriesContent.intro}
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
            <a href={industriesContent.cta.href} className="oasys-cta oasys-cta--primary">
              <span>{industriesContent.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function CasesSection() {
  return <ErpImplementationExperience projects={cases} content={casesContent} />;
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
            {reasonsContent.heading}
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
              {dataControlContent.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 m-0">
              {dataControlContent.intro}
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
      subtitle={faqContent.subtitle}
      searchPlaceholder={faqContent.searchPlaceholder}
    />
  );
}

function ContactSection() {
  return (
    <OasysConsultationSection
      id="contact"
      title={contactContent.heading}
      description={contactContent.description}
      services={services.map((s) => s.title)}
      links={platforms}
      submitLabel={contactContent.submitLabel}
      subjectPrefix={contactContent.subjectPrefix}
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
