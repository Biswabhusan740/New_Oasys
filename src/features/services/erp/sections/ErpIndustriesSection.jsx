import { ArrowRight } from "lucide-react";
import { industries, industriesContent } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

export function IndustriesSection() {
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
