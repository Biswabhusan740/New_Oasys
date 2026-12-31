import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import { resolveAsset } from "@/assets/assetRegistry";
import { MIST, erpPage } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

const processContent = getSection(erpPage, "erp-process");

const steps = processContent.items.map((s) => ({ n: s.number, image: resolveAsset(s.image), t: s.title, b: s.body }));

export function ProcessSection() {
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
