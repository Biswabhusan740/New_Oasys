import { getSection } from "@/services/content/pageContent";
import { resolveAsset } from "@/assets/assetRegistry";
import { erpPage } from "../erp.data";
import { ParallaxFrame } from "../components/ErpParallaxFrame";
import { FadeUp } from "../components/ErpFadeUp";

const integrationContent = getSection(erpPage, "erp-integration");

const integrations = integrationContent.items;

export function IntegrationSection() {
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
