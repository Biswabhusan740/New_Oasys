import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { CountUp } from "@/features/services/components/motion/CountUp";

const experienceContent = getSection(page, "iot-experience");

const EXPERIENCE = experienceContent.items;

export function Experience() {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-20">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.3em] text-[#0085B5]" style={{ marginBottom: 36 }}>{experienceContent.eyebrow}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => (
            <ScrollReveal key={e.unit} delay={i * 0.08} className="lg:border-l lg:border-[#0B2039]/12 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap text-[#0B2039]" style={HEADING}>
                <span className="text-5xl font-bold tracking-tight sm:text-6xl">{e.text ? e.text : <CountUp to={e.to} suffix={e.suffix} />}</span>
                <span className="text-xl font-semibold text-[#F58220] sm:text-2xl">{e.unit}</span>
              </div>
              <p className="mb-0 mt-3 max-w-[16rem] text-sm leading-relaxed text-[#475569]">{e.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
