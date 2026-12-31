import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { SectionTitle } from "../components/IotSectionTitle";

const servicesContent = getSection(page, "iot-services");

const SERVICES = servicesContent.items.map((s) => ({ ...s, image: resolveAsset(s.image) }));

const BENTO_SPANS = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip py-20 lg:py-24" style={{ background: "linear-gradient(180deg,#ffffff 0%,#F5F8FC 140px,#F5F8FC 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle mb={48}>
          {`${servicesContent.headingLine} `}<span className="text-[#0085B5]">{servicesContent.headingAccent}</span>
        </SectionTitle>
        <div className="grid auto-rows-[minmax(340px,auto)] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((s, idx) => {
            const isBig = idx === 0;
            return (
              <ScrollReveal key={s.title} delay={(idx % 3) * 0.05} className={BENTO_SPANS[idx]}>
                <article className="group relative h-full w-full overflow-hidden rounded-[24px] bg-[#071324] shadow-[0_18px_48px_-18px_rgba(11,32,57,0.38)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow] duration-500 ease-out transform-gpu hover:-translate-y-1 hover:shadow-[0_28px_60px_-18px_rgba(0,133,181,0.45)]">
                  <img src={s.image} alt={s.title} loading="lazy" className="block h-full w-full transform-gpu object-cover object-center transition-transform duration-700 ease-out [backface-visibility:hidden] group-hover:scale-105" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(4,12,24,0.14) 0%, rgba(4,12,24,0.34) 40%, rgba(4,12,24,0.92) 100%)" }} />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 24%, transparent 50%)" }} />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  <div className={`absolute inset-0 flex flex-col justify-end ${isBig ? "p-7 sm:p-9" : "p-6"}`}>
                    <span className="mb-2.5 inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[12px] font-bold tracking-[0.12em] text-[#bae6fd] backdrop-blur-md">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div
                      role="heading"
                      aria-level={3}
                      className={`m-0 tracking-tight text-white ${isBig ? "text-[24px] leading-[1.24] md:text-[28px]" : "text-[20px] leading-[1.28] md:text-[22px]"}`}
                      style={{ ...HEADING, fontWeight: 700, textShadow: "0 2px 14px rgba(0,0,0,0.55)" }}
                    >
                      {s.title}
                    </div>
                    <p className={`mb-0 mt-2 text-[16px] font-normal leading-[1.6] text-slate-200/95 ${isBig ? "max-w-xl" : ""}`} style={{ textShadow: "0 1px 10px rgba(0,0,0,0.55)" }}>
                      {s.body}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
