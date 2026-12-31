import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { SalesOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_sales_o from "@/content/pages/products/sales-o.json";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const page = page_sales_o;
const hero = getSection(page, "sales-o-hero");
const intro = getSection(page, "sales-o-intro");
const features = getSection(page, "sales-o-features");
const workflow = getSection(page, "sales-o-workflow");
const industriesSec = getSection(page, "sales-o-industries");
const modules = getSection(page, "sales-o-modules");
const faq = getSection(page, "sales-o-faq");
const cta = getSection(page, "sales-o-cta");

const SALES_MODULE_IMAGES = modules.images;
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
export default function SalesOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [activeModuleTab, setActiveModuleTab] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = features.items;
  const workflowSteps = workflow.steps;
  const industries = industriesSec.items;
  const allModules = modules.items;
  const faqs = faq.items;
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline={hero.headline}
      name={hero.name}
      description={hero.description}
      primaryCta={{ label: hero.primaryCta.label, onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: hero.secondaryCta.label, href: hero.secondaryCta.href }}
      capabilities={hero.capabilities}
      image={resolveAsset(hero.image)}
      imageAlt={hero.imageAlt}
      imageWidth={1023}
      imageHeight={639}
    >
      <SalesOCockpit />
    </ProductHero>

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. INTRODUCTION / DEMO VIDEO + WHY CHOOSE OASYS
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
          /* Interactive Cinema Frame */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {
              /* Media Player Showcase */
            }
            <div className="lg:col-span-8 relative min-h-[320px] group">
              <img
                src={intro.demoImage}
                alt={intro.demoImageAlt}
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#d97706] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-amber-500/25"
                  aria-label={intro.playAriaLabel}
                >
                  <svg className="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </motion.button>
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  {intro.playLabel}
                </span>
              </div>
            </div>

            {
              /* Sidebar Highlights */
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
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>{intro.highlights[0]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 flex-shrink-0" />
                  <span>{intro.highlights[1]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>{intro.highlights[2]}</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {
          /* Why Choose Oasys Institutional Credibility Box */
        }
        <SectionReveal className="p-8 sm:p-12 rounded-3xl bg-[#f8fafd] border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-3">
                {intro.credibility.heading}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed font-normal">
                {intro.credibility.description}
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-4 text-center">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#d97706]">{intro.credibility.stats[0].value}</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  {intro.credibility.stats[0].label}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#070c18]">{intro.credibility.stats[1].value}</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  {intro.credibility.stats[1].label}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#d97706]">{intro.credibility.stats[2].value}</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  {intro.credibility.stats[2].label}
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         3. KEY FEATURES / VALUE PROPOSITION (3D INTERACTIVE CARD STACKING)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#fffdfa] border-b border-slate-200">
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
          {keyFeatures.map((feat, idx) => <button
            key={feat.id}
            type="button"
            onClick={() => setActiveFeatureTab(idx)}
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#d97706] text-white shadow-lg shadow-amber-600/25 ring-2 ring-amber-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
              const feat = keyFeatures[activeFeatureTab];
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
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-500 font-medium">{features.guaranteeLabel}</span>
                    <span className="text-[#d97706]">{feat.metricNumber} {feat.metricLabel}</span>
                  </div>
                </div>

                {
                  /* Right Column: 4K High-Res Visual */
                }
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl group">
                    <img
                      src={feat.img}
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
         4. HOW IT WORKS / WORKFLOW (5-STEP NARRATIVE JOURNEY)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#070c18] text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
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
          accentColor="#d97706"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES (BUILT FOR TEAMS THAT SELL IN THE FIELD)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            {industriesSec.heading}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            {industriesSec.description}
          </p>
        </SectionReveal>

        <AccordionGallery
          items={industries.map((ind) => ({
            image: ind.img,
            label: ind.title,
            description: ind.desc,
            link: industriesSec.linkHref,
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
         6. ALL MODULES (EXPLORE SALES-O MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            {modules.headingPrefix}<span className="text-[#0085B5]">{modules.headingAccent}</span>{modules.headingSuffix}
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            {modules.description}
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {allModules.map((mod, i) => {
            const isFeaturedLast = i === allModules.length - 1;
            const accent = i % 3 === 1 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.05}
                className={isFeaturedLast ? "md:col-span-2 h-full" : "h-full"}
              >
                <OasysBrandFadeCard
                  image={modules.images[i % modules.images.length]}
                  alt={mod.title}
                  title={mod.title}
                  description={mod.desc}
                  imageHeight="h-44 sm:h-48"
                />
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#ffffff"
      subtitle={faq.subtitle}
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA (LET'S BRING IN ACTION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Amber Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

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
