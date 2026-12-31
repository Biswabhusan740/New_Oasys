import OasysBrandFadeCard from "@/shared/components/OasysBrandFadeCard";
import { ERP_CARD_VISUALS, MIST, modules, modulesContent } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

export function ModulesSection() {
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
