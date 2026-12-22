import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { CASE_STUDIES, SECTORS } from "../../data/caseStudies";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Case Studies hero: dark navy rounded panel, soft brand glow, faint grid,
 * centred heading, and three blur-in highlight cards (reference: Moneliq-style frame).
 */
export default function CaseStudiesHero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const sectorCount = Math.max((SECTORS?.length || 1) - 1, 1);

  const cards = [
    { n: String(CASE_STUDIES.length), t: "Documented engagements", d: "Named clients, measured results and the technical detail behind each delivery." },
    { n: `${sectorCount}+`, t: "Sectors served", d: "Government, healthcare, cities, manufacturing and enterprise, one engineering standard." },
    { n: "End-to-end", t: "From discovery to run", d: "Every story covers the challenge, the architecture we chose and the outcome it produced." },
  ];

  const item = (i, extra = {}) => ({
    initial: reduce ? false : { opacity: 0, y: 28, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.75, delay: 0.1 + i * 0.09, ease: EASE },
    ...extra,
  });

  const scrollDown = () =>
    document.querySelector("#all-case-studies")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section ref={ref} className="relative w-full bg-white px-4 pt-24 pb-10 sm:px-6 sm:pt-28 lg:px-8">
      <div
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-14 sm:px-12 sm:py-20"
        style={{ background: "linear-gradient(180deg,#0A1B2E 0%,#071423 100%)" }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,133,181,0.45) 0%, rgba(0,133,181,0) 70%)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-[-160px] h-[360px] w-[360px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(245,130,32,0.18) 0%, rgba(245,130,32,0) 70%)" }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)",
          }} />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <motion.span {...item(0)} className="inline-block rounded-full border border-white/20 px-4 py-1.5 text-[13px] font-semibold text-[#7FD4EE]">
            Case Studies
          </motion.span>
          <motion.h1 {...item(1)} className="m-0 mt-6 font-bold text-white"
            style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", lineHeight: 1.1, letterSpacing: "-0.025em", textWrap: "balance" }}>
            Complex Challenges. <span style={{ color: "#38BDF8" }}>Carefully Engineered.</span>
          </motion.h1>
          <motion.p {...item(2)} className="mx-auto mb-0 mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            See how OASYS builds reliable software and infrastructure for government departments, hospitals, cities, and enterprises.
          </motion.p>
          <motion.div {...item(3)} className="mt-8">
            <button type="button" onClick={scrollDown} className="oasys-cta oasys-cta--primary">
              <span>Browse Case Studies</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>
        </div>

        <div className="relative z-10 mt-14 grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.div key={c.t} {...item(4 + i)} data-no-reveal
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-left">
              <div className="text-3xl font-bold text-white" style={{ letterSpacing: "-0.02em" }}>{c.n}</div>
              <div className="mt-3 text-lg font-semibold text-white">{c.t}</div>
              <p className="mb-0 mt-2 text-[15px] leading-relaxed text-slate-400">{c.d}</p>
              <span className="mt-5 block h-[3px] w-10 rounded-full bg-[#F58220]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
