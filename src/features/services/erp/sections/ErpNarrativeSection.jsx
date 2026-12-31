import { getSection } from "@/services/content/pageContent";
import { resolveAsset } from "@/assets/assetRegistry";
import { BLUE, MIST, erpPage } from "../erp.data";
import { ParallaxFrame } from "../components/ErpParallaxFrame";
import { FadeUp } from "../components/ErpFadeUp";

const narrativeContent = getSection(erpPage, "erp-narrative");

export function NarrativeSection() {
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
