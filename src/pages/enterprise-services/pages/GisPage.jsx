import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import ProductWorkflowFlow from "../../../components/products/ProductWorkflowFlow";
import GisOrbitalHero from "../components/GisDotGlobeHero";
import { Reveal, SectionHeading } from "../components/ui";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_gis from "@/content/pages/services/gis.json";
import "../enterprise.css";

const page = page_gis;
const servicesContent = getSection(page, "gis-services");
const processContent = getSection(page, "gis-process");
const sectorsContent = getSection(page, "gis-sectors");
const formatsContent = getSection(page, "gis-formats");
const faqContent = getSection(page, "gis-faq");
const contactContent = getSection(page, "gis-contact");


const GIS_BENTO_SPANS = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2", // 01 BIG
  "lg:col-span-5", // 02
  "lg:col-span-5", // 03
  "lg:col-span-4", // 04
  "lg:col-span-4", // 05
  "lg:col-span-4", // 06
  "lg:col-span-5", // 07
  "md:col-span-2 lg:col-span-7 lg:row-span-2", // 08 BIG
  "lg:col-span-5", // 09
  "md:col-span-2 lg:col-span-12", // 10 WIDE
];

/* Same design system as the AI page: alternating light surfaces, ink headings,
   slate body copy, bordered photographic windows with parallax, sticky-photo + index lists.
   GIS keeps its own green accent. */
const C = {
  white: "#ffffff",
  ivory: "#fbf9f5",
  porcelain: "#f5efe6",
  slateMist: "#f0f4f9",
  ink: "#111420",
  body: "#475569",
  muted: "#7c8497",
  rule: "#e2dcce",
  green: "#2f6b43",
  greenDeep: "#0d2416",
  lime: "#d8db4c",
};
function ParallaxFrame({ children, distance = 24, className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y, willChange: "transform" }} className="h-full w-full">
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

/* Sticky photo window that swaps image + caption as the active item changes */
function PhotoWindow({ items, active, height = 420 }) {
  return (
    <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl border border-[#e2dcce] bg-white shadow-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35 }}
          className="relative w-full overflow-hidden"
          style={{ height }}
        >
          <img src={items[active].image} alt={items[active].alt || items[active].title} className="h-full w-full scale-[1.06] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/85 via-[#111420]/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h4 className="m-0 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              {items[active].title}
            </h4>
          </div>
        </motion.div>
      </AnimatePresence>
    </ParallaxFrame>
  );
}

export function NumberedRows({ items, light = false }) {
  return <div className={`border-t ${light ? "border-white/20" : "border-black/15"}`}>
      {items.map((item, index) => <Reveal
    key={item.title}
    className={`grid gap-4 border-b py-8 md:grid-cols-[64px_.8fr_1.25fr] ${light ? "border-white/20" : "border-black/15"}`}
  >
          <span className={`text-xs ${light ? "text-white/35" : "text-black/35"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <div>
            <p className={`leading-7 ${light ? "text-white/60" : "text-black/60"}`}>
              {item.body}
            </p>
            {item.meta && <p className={`mt-4 text-xs font-medium leading-5 ${light ? "text-white/45" : "text-black/45"}`}>
                {item.meta}
              </p>}
          </div>
        </Reveal>)}
    </div>;
}
const gisFaqs = faqContent.items;

export function GisPage() {
  const reduceMotion = useReducedMotion();
  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSector, setActiveSector] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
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

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`GIS enquiry: ${form.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Email: ${form.get("email")}
Organization: ${form.get("company")}
Phone: ${form.get("phone")}

Project Scope:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  const serviceItems = servicesContent.items.map((s) => ({ ...s, image: resolveAsset(s.image) }));
  const stepItems = processContent.steps.map((w) => ({
    ...w,
    body: w.description,
    title: w.title.replace(/^\d+\.\s*/, ""),
    image: resolveAsset(w.image),
  }));
  const sectorItems = sectorsContent.items.map((s) => ({ title: s.title, image: resolveAsset(s.image) }));

  return (
    <div
      style={{ backgroundColor: C.ivory, color: C.ink }}
      className="relative min-h-screen"
    >
      {/* ── 01 HERO: Cinematic Orbital Earth Satellite Experience ── */}
      <GisOrbitalHero />

      {/* ── 02 SERVICES: consistent 2-column geospatial fade cards ── */}
      <section
        id="services"
        className="relative bg-[#F5F8FC] py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2
                className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {`${servicesContent.headingPrefix} `}<span className="text-[#0085B5]">{servicesContent.headingAccent}</span>{` ${servicesContent.headingSuffix}`}
              </h2>
              <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
                {servicesContent.description}
              </p>
            </div>
            <a href={servicesContent.cta.href} className="oasys-cta oasys-cta--primary shrink-0 self-start lg:self-auto">
              <span>{servicesContent.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-[280px] sm:auto-rows-[300px] gap-5">
            {serviceItems.map((s, idx) => {
              const isBig = idx === 0 || idx === 7;
              const isWide = idx === 9;
              return (
                <ScrollReveal
                  key={s.title}
                  delay={(idx % 3) * 0.05}
                  className={GIS_BENTO_SPANS[idx]}
                >
                  <article className="group relative h-full w-full overflow-hidden rounded-[24px] bg-[#071324] shadow-[0_18px_48px_-18px_rgba(11,32,57,0.38)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow,ring-color] duration-500 ease-out transform-gpu [backface-visibility:hidden] hover:-translate-y-1 hover:shadow-[0_28px_64px_-16px_rgba(0,133,181,0.42)] hover:ring-[#38bdf8]/60 isolate">
                    {/* Full-bleed 4K Gemini Image */}
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                    />

                    {/* Deep Contrast Gradient Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          isWide
                            ? "linear-gradient(90deg, rgba(4, 12, 24, 0.90) 0%, rgba(4, 12, 24, 0.62) 48%, rgba(4, 12, 24, 0.20) 100%)"
                            : "linear-gradient(180deg, rgba(4, 12, 24, 0.14) 0%, rgba(4, 12, 24, 0.34) 40%, rgba(4, 12, 24, 0.92) 100%)",
                      }}
                    />

                    {/* Glossy Glass Specular Top Edge & Hover Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.06) 24%, transparent 50%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    />

                    {/* Content Overlay */}
                    <div
                      className={`absolute inset-0 flex flex-col ${
                        isWide
                          ? "justify-center p-7 sm:p-10 max-w-2xl"
                          : isBig
                          ? "justify-end p-7 sm:p-9"
                          : "justify-end p-6"
                      }`}
                    >
                      <span
                        className="mb-2.5 inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#bae6fd] backdrop-blur-md"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`m-0 text-white tracking-tight ${
                          isBig || isWide
                            ? "text-2xl sm:text-3xl lg:text-[32px] leading-tight"
                            : "text-lg sm:text-xl leading-snug"
                        }`}
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 600,
                          textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
                        }}
                      >
                        {s.title}
                      </h3>

                      <p
                        className={`m-0 mt-2 text-slate-200/95 leading-relaxed ${
                          isBig || isWide
                            ? "text-sm sm:text-[15.5px] max-w-xl"
                            : "text-[13px] sm:text-sm line-clamp-2"
                        }`}
                        style={{ textShadow: "0 1px 10px rgba(0, 0, 0, 0.55)" }}
                      >
                        {s.body}
                      </p>

                      {s.meta && (isBig || isWide) && (
                        <p className="m-0 mt-4 text-xs font-medium text-[#7dd3fc] leading-relaxed">
                          {s.meta}
                        </p>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 03 PROCESS: OASYS ProductWorkflowFlow on deep navy ── */}
      <section id="workflow" className="bg-[#070e18] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {`${processContent.headingLine} `}<span className="text-[#38bdf8]">{processContent.headingAccent}</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-slate-300">
              {processContent.description}
            </p>
          </ScrollReveal>

          <ProductWorkflowFlow
            steps={stepItems.map((w, idx) => ({
              num: String(idx + 1).padStart(2, "0"),
              title: w.title,
              desc: w.body,
              img: w.image,
            }))}
            activeStep={activeStep}
            onSelectStep={setActiveStep}
            accentColor="#0085B5"
            hideStepLabel
          />
        </div>
      </section>

      {/* ── 04 SECTORS: organized 3×4 geospatial visual card grid ── */}
      <section className="bg-white py-20 lg:py-24 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {`${sectorsContent.headingLine} `}<span className="text-[#0085B5]">{sectorsContent.headingAccent}</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
              {sectorsContent.description}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {sectorItems.map((s, idx) => (
              <ScrollReveal key={s.title} delay={(idx % 4) * 0.04} className="h-full">
                <OasysBrandFadeCard
                  image={s.image}
                  alt={s.title}
                  title={s.title}
                  imageHeight="h-32 sm:h-36"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 FORMATS & STANDARDS ── */}
      <section className="bg-[#F5F8FC] py-20 lg:py-24 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {`${formatsContent.headingLine} `}<span className="text-[#0085B5]">{formatsContent.headingAccent}</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
              {formatsContent.description}
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {formatsContent.items.map(({ label: dt }, i) => (
              <ScrollReveal key={dt} delay={(i % 4) * 0.04} y={14}>
                <div
                  className="h-full flex items-center gap-3 rounded-xl border border-[#DCE3EB] bg-white px-4 py-3.5 text-sm font-semibold text-[#0B2039] shadow-sm transition-all duration-200 hover:border-[#0085B5]/60 hover:shadow-md"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: i % 3 === 2 ? "#F58220" : "#0085B5" }}
                  />
                  <span>{dt}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 06 FAQ ── */}
      <OasysFaqSection
        faqs={gisFaqs}
        subtitle={faqContent.subtitle}
      />

      {
    /* ── CONTACT ── */
  }
      <OasysConsultationSection
        id="contact"
        theme="dark"
        title={contactContent.title}
        description={contactContent.description}
        services={contactContent.services}
        submitLabel={contactContent.submitLabel}
        subjectPrefix={contactContent.subjectPrefix}
      />
    </div>
  );
}
export default GisPage;
