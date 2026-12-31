import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { SectionTitle } from "../components/IotSectionTitle";

const industriesContent = getSection(page, "iot-industries");

const INDUSTRIES = industriesContent.items.map((i) => ({ ...i, desc: i.description, image: resolveAsset(i.image) }));

export function Industries() {
  return (
    <section className="relative overflow-x-clip pb-20 pt-24 lg:pb-24 lg:pt-28" style={{ background: "linear-gradient(180deg,#071324 0%,#F5F8FC 160px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={48}>
          {`${industriesContent.headingLine} `}<span className="text-[#0085B5]">{industriesContent.headingAccent}</span>
        </SectionTitle>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.name} delay={(i % 4) * 0.05} className={i < 3 ? "lg:col-span-4" : "lg:col-span-3"}>
              <article tabIndex={0} className="iot-tile group relative min-h-[380px] overflow-hidden rounded-[26px] bg-[#071324] shadow-[0_20px_44px_-24px_rgba(11,32,57,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-[#0085B5]">
                <img src={ind.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110" />
                <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(4,12,24,0.94) 0%, rgba(4,12,24,0.45) 55%, rgba(4,12,24,0.1) 100%)" }} />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="absolute inset-x-0 bottom-0 p-6 pt-24">
                  <div role="heading" aria-level={3} className="font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "1.3rem", lineHeight: 1.2 }}>{ind.name}</div>
                  <div style={{ paddingTop: 10 }}><p className="m-0 text-[15px] leading-relaxed text-slate-200">{ind.desc}</p></div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
