import { ArrowUpRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { ParallaxPhoto } from "../components/IotParallaxPhoto";
import { SectionTitle } from "../components/IotSectionTitle";

const projectsContent = getSection(page, "iot-projects");

const PROJECTS = projectsContent.items.map((p) => ({ ...p, alt: p.imageAlt, image: resolveAsset(p.image) }));

/* Three live projects, each told in full, one after another */
export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#071324] py-20 text-white lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 40% at 85% 0%, rgba(0,133,181,0.28), transparent 70%), radial-gradient(40% 30% at 0% 100%, rgba(245,130,32,0.12), transparent 70%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center mb={56}>
          {`${projectsContent.headingLine} `}<span className="text-[#38bdf8]">{projectsContent.headingAccent}</span>
        </SectionTitle>
        <div className="flex flex-col gap-10 lg:gap-14">
          {PROJECTS.map((p, i) => (
            <ScrollReveal key={p.tab}>
              <div className="grid overflow-hidden rounded-[28px] bg-white/[0.04] ring-1 ring-white/10 lg:grid-cols-12">
                <div className={`relative min-h-[300px] lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <ParallaxPhoto src={p.image} alt={p.alt} rounded="rounded-none" drift={6} className="absolute inset-0 h-full w-full" />
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.85) 0%, rgba(3,8,18,0.1) 60%)" }} />
                  <div className="absolute bottom-6 left-7 right-7">
                    <div className="font-bold leading-none tracking-tighter text-white" style={{ ...HEADING, fontSize: "clamp(4rem, 7vw, 6rem)" }}>{p.metric}</div>
                    <div className="mt-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F58220]">
                      <span className="h-px w-8 bg-[#F58220]" />
                      {p.metricLabel}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
                  <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">{`${projectsContent.projectLabel} `}{String(i + 1).padStart(2, "0")}</div>
                  <div role="heading" aria-level={3} className="mt-3 font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", lineHeight: 1.14 }}>
                    {p.title}
                  </div>
                  <div style={{ paddingTop: 20 }}>
                    <p className="m-0 text-base leading-relaxed text-slate-300 sm:text-[17px]">{p.body}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a
            href={projectsContent.cta.href}
            className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-semibold transition-colors hover:border-[#F58220] hover:text-[#F58220]"
            style={{ color: "#ffffff" }}
          >
            <span>{projectsContent.cta.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
