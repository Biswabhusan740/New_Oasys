import OasysBrandFadeCard from "@/components/common/OasysBrandFadeCard";
import { ERP_CARD_VISUALS, MIST, reasons, reasonsContent } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

export function WhySection() {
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
