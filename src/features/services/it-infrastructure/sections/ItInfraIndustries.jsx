import OasysBrandFadeCard from "@/shared/components/OasysBrandFadeCard";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { SectionTitle } from "../components/ItInfraSectionTitle";

const industriesContent = getSection(page, "infra-industries");

const INDUSTRIES = industriesContent.items.map((i) => ({ ...i, desc: i.description, image: resolveAsset(i.image) }));

/* Same photo-fade cards used for sectors on the other service pages */
export function Industries() {
  return (
    <section className="relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28" style={{ background: "linear-gradient(180deg,#ffffff 0%,#F5F8FC 150px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={48}>
          {`${industriesContent.headingLine} `}<span className="text-[#0085B5]">{industriesContent.headingAccent}</span>
        </SectionTitle>
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.name} delay={(i % 4) * 0.05} className={`h-full ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"}`}>
              <OasysBrandFadeCard image={ind.image} alt={ind.name} title={ind.name} description={ind.desc} imageHeight="h-36 sm:h-40" />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
