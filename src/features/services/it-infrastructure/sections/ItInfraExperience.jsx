import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { CountUp } from "@/features/services/components/motion/CountUp";

const experienceContent = getSection(page, "infra-experience");

const EXPERIENCE = experienceContent.items;

/* Our Experience: big numerals on a navy band, divided by hairlines (no boxes) */
export function Experience() {
  return (
    <section className="relative bg-[#030812] pb-20 pt-6 text-white lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.3em] text-[#38bdf8]" style={{ marginBottom: 40 }}>{experienceContent.eyebrow}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => (
            <ScrollReveal key={e.unit} delay={i * 0.08} className="lg:border-l lg:border-white/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap" style={HEADING}>
                <span className="text-5xl font-bold tracking-tight sm:text-6xl">
                  {e.text ? e.text : <CountUp to={e.to} suffix={e.suffix} />}
                </span>
                <span className="text-xl font-semibold text-[#F58220] sm:text-2xl">{e.unit}</span>
              </div>
              <p className="mb-0 mt-3 max-w-[16rem] text-sm leading-relaxed text-slate-300">{e.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
