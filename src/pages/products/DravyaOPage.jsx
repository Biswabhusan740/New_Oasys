import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { DravyaOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_dravya_o from "@/content/pages/products/dravya-o.json";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";

const page = page_dravya_o;
const hero = getSection(page, "dravya-o-hero");
const intro = getSection(page, "dravya-o-intro");
const features = getSection(page, "dravya-o-features");
const workflow = getSection(page, "dravya-o-workflow");
const industriesSec = getSection(page, "dravya-o-industries");
const whyUse = getSection(page, "dravya-o-why-use");
const brochure = getSection(page, "dravya-o-brochure");
const faq = getSection(page, "dravya-o-faq");
const cta = getSection(page, "dravya-o-cta");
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
export default function DravyaOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [brochureName, setBrochureName] = useState("");
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureSuccess, setBrochureSuccess] = useState(false);
  const handleBrochureDownload = (e) => {
    e.preventDefault();
    if (brochureEmail.trim() && brochureName.trim()) {
      setBrochureSuccess(true);
      const link = document.createElement("a");
      link.href = brochure.file.href;
      link.download = brochure.file.downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  const workflowSteps = workflow.steps;
  const industries = industriesSec.items;
  const whyUsePoints = whyUse.items;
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
      imageWidth={956}
      imageHeight={682}
    >
      <DravyaOCockpit />
    </ProductHero>

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. PRODUCT INTRODUCTION / VIDEO
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4 leading-tight">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[400px]">
            {
              /* Media Preview Showcase */
            }
            <div className="lg:col-span-8 relative aspect-video lg:aspect-auto min-h-[240px] group overflow-hidden">
              <img
                src={intro.demoImage}
                alt={intro.demoImageAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#059669] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-emerald-500/25"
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
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>{intro.highlights[0]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>{intro.highlights[1]}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400 flex-shrink-0" />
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
         3. KEY FEATURES (MAJOR & SMALL CARDS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="features" className="py-24 bg-[#f8fafd] border-b border-slate-200">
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
          /* Major Cards (2 Big Cards) */
        }
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {
            /* Major Card 1 */
          }
          <SectionReveal className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                {features.majorCards[0].title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                {features.majorCards[0].description}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>{features.majorCards[0].points[0]}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>{features.majorCards[0].points[1]}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={features.majorCards[0].image}
                alt={features.majorCards[0].imageAlt}
                className="w-full h-[220px] object-cover"
              />
            </div>
          </SectionReveal>

          {
            /* Major Card 2 */
          }
          <SectionReveal className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                {features.majorCards[1].title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                {features.majorCards[1].description}
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>{features.majorCards[1].points[0]}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>{features.majorCards[1].points[1]}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src={features.majorCards[1].image}
                alt={features.majorCards[1].imageAlt}
                className="w-full h-[220px] object-cover"
              />
            </div>
          </SectionReveal>
        </div>

        {
          /* Small Cards (3 Focused Cards) */
        }
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SectionReveal delay={0.05} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              {features.smallCards[0].title}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {features.smallCards[0].description}
            </p>
          </SectionReveal>

          <SectionReveal delay={0.1} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              {features.smallCards[1].title}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {features.smallCards[1].description}
            </p>
          </SectionReveal>

          <SectionReveal delay={0.15} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              {features.smallCards[2].title}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              {features.smallCards[2].description}
            </p>
          </SectionReveal>
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         4. HOW DRAVYA-O WORKS (7-STAGE CONNECTED WORKFLOW)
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
          accentColor="#059669"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRY USE CASES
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
         6. WHY USE DRAVYA-O? (4 CORE CAPABILITIES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#f8fafd] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            {whyUse.heading}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            {whyUse.description}
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUsePoints.map((item, i) => <SectionReveal
            key={item.title}
            delay={i * 0.08}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-[#070c18] mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                {item.desc}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100">
              {item.details.map((d, dIdx) => <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>{d}</span>
              </div>)}
            </div>
          </SectionReveal>)}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. BROCHURE DOWNLOAD (NAME & EMAIL FORM)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionReveal className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#f8fafd] via-white to-emerald-50/40 border border-slate-200 shadow-xl text-center relative overflow-hidden">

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
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-4xl mx-auto mb-6"
          >
            <input
              type="text"
              required
              placeholder={brochure.namePlaceholder}
              value={brochureName}
              onChange={(e) => setBrochureName(e.target.value)}
              className="w-full sm:flex-1 min-w-[200px] px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#059669] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <input
              type="email"
              required
              placeholder={brochure.emailPlaceholder}
              value={brochureEmail}
              onChange={(e) => setBrochureEmail(e.target.value)}
              className="w-full sm:flex-1 min-w-[220px] px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#059669] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <button
              type="submit"
              className="oasys-cta oasys-cta--primary w-full sm:w-auto shrink-0 whitespace-nowrap"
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
         8. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#f4f7fc"
      subtitle={faq.subtitle}
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         9. FINAL CTA (MAKE YOUR NEXT STOCK DECISION WITH CONFIDENCE)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Emerald Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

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
