import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { SectionTitle } from "../components/ItInfraSectionTitle";

const projectsContent = getSection(page, "infra-projects");

const PROJECTS = projectsContent.items.map((p) => ({ ...p, alt: p.imageAlt, image: resolveAsset(p.image) }));

/* Each project is a full-width chapter: a drifting photograph, a huge number, then the story */
function ProjectChapter({ p, i }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["-9%", "9%"]);
  const numY = useTransform(smooth, [0, 1], ["14%", "-14%"]);
  return (
    <article ref={ref} className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#030812] text-white">
      <motion.img
        src={p.image}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-[122%] w-full -translate-y-[8%] object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.96) 0%, rgba(3,8,18,0.7) 45%, rgba(3,8,18,0.35) 100%)" }}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 px-6 py-16 lg:grid-cols-12 lg:items-end lg:gap-14 lg:px-8 lg:py-20">
        <motion.div style={reduce ? undefined : { y: numY }} className="lg:col-span-4">
          <div className="font-bold leading-none tracking-tighter text-white" style={{ ...HEADING, fontSize: "clamp(5.5rem, 14vw, 12rem)" }}>
            {p.metric}
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F58220]">
            <span className="h-px w-10 bg-[#F58220]" />
            {p.metricLabel}
          </div>
        </motion.div>
        <ScrollReveal className="lg:col-span-8">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">{`${projectsContent.projectLabel} `}{String(i + 1).padStart(2, "0")}</div>
          <div role="heading" aria-level={3} className="mt-3 max-w-3xl font-bold tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)", lineHeight: 1.12 }}>
            {p.title}
          </div>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">{p.body}</p>
          <Link
            to={projectsContent.caseStudyCta.href}
            className="group mt-7 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[15px] font-semibold text-white transition-colors hover:border-[#F58220] hover:text-[#F58220]"
          >
            <span>{projectsContent.caseStudyCta.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:px-8 lg:pb-16 lg:pt-32">
        <SectionTitle>{projectsContent.heading}</SectionTitle>
      </div>
      <div className="flex flex-col">
        {PROJECTS.map((p, i) => (
          <ProjectChapter key={p.title} p={p} i={i} />
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <Link to={projectsContent.allProjectsCta.href} className="oasys-cta oasys-cta--primary">
          <span>{projectsContent.allProjectsCta.label}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
