import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { PeopleOCockpit } from "../../components/products/ProductCockpits";
import PeopleOHero from "../../components/products/PeopleOHero";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";
import { getSection } from "@/services/content/pageContent";
import page_people_o from "@/content/pages/products/people-o.json";

const page = page_people_o;
const intro = getSection(page, "people-o-intro");
const features = getSection(page, "people-o-features");
const workflow = getSection(page, "people-o-workflow");
const industries = getSection(page, "people-o-industries");
const modules = getSection(page, "people-o-modules");
const brochure = getSection(page, "people-o-brochure");
const faq = getSection(page, "people-o-faq");
const cta = getSection(page, "people-o-cta");

const PEOPLE_MODULE_IMAGES = modules.images;
const INK_DARK = "#070c18";
const INK_CARD = "#0d1527";
const BRAND_BLUE = "#0085B8";
const BRAND_BLUE_HOVER = "#006890";
const TEXT_MUTED = "#64748b";
const BORDER_LIGHT = "#e2e8f0";
function SectionReveal({
  children,
  className = "",
  delay = 0
}) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>;
}
function Eyebrow() {
  return null;
}
export default function PeopleOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureSuccess, setBrochureSuccess] = useState(false);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const handleBrochureDownload = (e) => {
    e.preventDefault();
    if (brochureEmail.trim()) {
      setBrochureSuccess(true);
      const link = document.createElement("a");
      link.href = brochure.file.href;
      link.download = brochure.file.downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  const coreFeatures = features.items;
  const workflowSteps = workflow.steps;
  const industryItems = industries.items;
  const additionalModules = modules.items;
  const faqs = faq.items;
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden">
    <PeopleOHero onBookDemo={() => setOpenDemoModal(true)} />

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. INTRODUCTION / DEMO VIDEO SECTION
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            {intro.heading}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            {intro.description}
          </p>
        </SectionReveal>

        {
          /* Interactive Cinema Frame for Demo */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            {
              /* Media Player Showcase */
            }
            <div className="lg:col-span-8 relative min-h-[340px] group">
              <img
                src={intro.demoImage}
                alt={intro.demoImageAlt}
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />

              {
                /* Dark Vignette Overlay */
              }
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              {
                /* Simulated Play Trigger */
              }
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-22 h-22 rounded-full bg-[#0085B8] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-blue-500/25"
                  aria-label={intro.playAriaLabel}
                >
                  <svg className="w-9 h-9 ml-1 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </motion.button>
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  {intro.playLabel}
                </span>
              </div>
            </div>

            {
              /* Sidebar Capabilities */
            }
            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                  {intro.sidebarHeading}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  {intro.sidebarDescription}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F16a22] flex-shrink-0" />
                  <span>{intro.highlights[0]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>{intro.highlights[1]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0" />
                  <span>{intro.highlights[2]}</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         3. KEY FEATURES / VALUE PROPOSITION (WITH 3D CARD STACKING)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-24 bg-[#f8fafd] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            {features.heading}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            {features.description}
          </p>
        </SectionReveal>

        {
          /* Interactive Feature Switcher Tabs */
        }
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {coreFeatures.map((feat, idx) => <button
            key={feat.id}
            type="button"
            onClick={() => setActiveFeatureTab(idx)}
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#0085B8] text-white shadow-lg shadow-[#0085B8]/25 ring-2 ring-[#00bbde]" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
          >
            {feat.title}
          </button>)}
        </div>

        {
          /* Active 3D Feature Card Stage */
        }
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xl transition-all">
          <AnimatePresence mode="wait">
            {(() => {
              const feat = coreFeatures[activeFeatureTab];
              return <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {
                  /* Left Column: Narrative Details */
                }
                <div className="lg:col-span-6">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                    {feat.title}
                  </h3>

                  <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                    {feat.tagline}
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {feat.points.map((pt, i) => <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>)}
                  </ul>

                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#070c18]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F16a22] animate-pulse" />
                    <span className="text-slate-500 font-medium">{features.keyResultLabel}</span>
                    <span className="text-[#0085B8]">{feat.metricNumber} {feat.metricLabel}</span>
                  </div>
                </div>

                {
                  /* Right Column: 4K High-Res Visual */
                }
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl group">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070c18]/70 via-transparent to-transparent flex items-end p-6">
                    </div>
                  </div>
                </div>
              </motion.div>;
            })()}
          </AnimatePresence>
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         4. HOW IT WORKS / WORKFLOW (5-STAGE INTERACTIVE PROGRESSION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section
      className="py-16 lg:py-20 text-white relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #081A2E 0%, #050F1D 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {workflow.heading}
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            {workflow.description}
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#0085B8"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES ("WHY USE PEOPLE-O HRMS?")
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            {industries.heading}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            {industries.description}
          </p>
        </SectionReveal>

        <AccordionGallery
          items={industryItems.map((ind) => ({
            image: ind.img,
            label: ind.title,
            description: ind.desc,
            link: industries.linkHref,
          }))}
          defaultIndex={0}
          expandRatio={0.5}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#061324"
          textColor="#ffffff"
          showLabels
          height={420}
          gap={10}
          radius={16}
          orientation="horizontal"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         6. ADDITIONAL MODULES
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            {modules.headingPrefix}<span className="text-[#0085B5]">{modules.headingAccent}</span>{modules.headingSuffix}
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            {modules.description}
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {additionalModules.map((mod, i) => {
            const accent = i === 1 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.06}
                className="h-full"
              >
                <OasysBrandFadeCard
                  image={modules.images[i % modules.images.length]}
                  alt={mod.title}
                  title={mod.title}
                  description={mod.desc}
                  imageHeight="h-40 sm:h-44"
                >
                  <ul className="mt-auto space-y-2 pt-4 border-t border-[#E1E8EF] list-none p-0 m-0">
                    {mod.details.map((d, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#334155] leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </OasysBrandFadeCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. BROCHURE DOWNLOAD (TANGIBLE 3D PREVIEW & ONE ACTION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionReveal className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#f8fafd] via-white to-blue-50/40 border border-slate-200 shadow-xl text-center relative overflow-hidden">

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#070c18] mb-4">
            {brochure.heading}
          </h3>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8 font-normal">
            {brochure.description}
          </p>

          {brochureSuccess ? <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 max-w-lg mx-auto shadow-sm">
            <div className="text-2xl mb-1">✓</div>
            <div className="font-bold text-lg mb-1">{brochure.successTitle}</div>
            <p className="text-xs text-emerald-700">
              {brochure.successText}
            </p>
          </div> : <form
            onSubmit={handleBrochureDownload}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6"
          >
            <input
              type="email"
              required
              placeholder={brochure.emailPlaceholder}
              value={brochureEmail}
              onChange={(e) => setBrochureEmail(e.target.value)}
              className="w-full px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#0085B8] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <button
              type="submit"
              className="oasys-cta oasys-cta--primary w-full sm:w-auto whitespace-nowrap"
            >
              {brochure.submitLabel}
            </button>
          </form>}

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5">{brochure.perks[0]}</span>
            <span className="flex items-center gap-1.5">{brochure.perks[1]}</span>
            <span className="flex items-center gap-1.5">{brochure.perks[2]}</span>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         9. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#ffffff"
      subtitle={faq.subtitle}
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         10. FINAL CTA (HIGH-IMPACT ENTERPRISE CONVERSION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Blue Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            {cta.heading}
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            {cta.description}
          </p>

          <button
            type="button"
            onClick={() => setOpenDemoModal(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>{cta.primaryCta.label}</span>
            <span className="text-xl">→</span>
          </button>
        </SectionReveal>
      </div>
    </section>

    {
      /* ── Demo / Strategy Call Booking Modal ── */
    }
    {openDemoModal && <BookStrategyCall onClose={() => setOpenDemoModal(false)} />}
  </div>;
}
