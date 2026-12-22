import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "motion/react";
import Lenis from "lenis";
import { ArrowDown } from "lucide-react";
import { CASE_STUDIES } from "../../data/caseStudies";
import { DotGlobe } from "../enterprise-services/components/GisDotGlobeHero";

const EASE = [0.22, 1, 0.36, 1];

/** Smooth wheel scrolling for the page (same config family as the other pages). */
export function useSmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return undefined;
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, [reduce]);
}

/** Line-by-line mask reveal: each line slides up out of a clipped box. */
export function SplitLines({ lines, className = "", style, delay = 0, as: Tag = "h2", lineClass = "" }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`block will-change-transform ${lineClass}`}
            variants={{
              hidden: reduce ? {} : { y: "110%", rotate: 3 },
              shown: { y: "0%", rotate: 0, transition: { duration: 0.95, delay: delay + i * 0.09, ease: EASE } },
            }}
            style={{ transformOrigin: "left bottom" }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Giant drifting text strip; speed reacts to scroll velocity and flips with direction. */
export function ScrollMarquee({ text, bordered = true }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { stiffness: 80, damping: 30 });
  const boost = useTransform(vel, [-2500, 0, 2500], [-5, 0, 5]);
  const dir = useRef(1);
  const trackRef = useRef(null);

  useAnimationFrame((_, delta) => {
    if (reduce || !trackRef.current) return;
    const b = boost.get();
    if (b < -0.2) dir.current = -1; else if (b > 0.2) dir.current = 1;
    const half = trackRef.current.scrollWidth / 2;
    let next = x.get() - (0.06 * delta + Math.abs(b) * 0.4 * delta * 0.06) * dir.current;
    if (next <= -half) next += half;
    if (next >= 0) next -= half;
    x.set(next);
  });

  const item = (k) => (
    <span key={k} className="flex shrink-0 items-center gap-8 pr-8">
      <span>{text}</span>
      <span aria-hidden="true" className="inline-block h-[0.28em] w-[0.28em] rounded-full bg-[#F16a22]" />
    </span>
  );
  return (
    <div aria-hidden="true" className={`overflow-hidden bg-white py-5 sm:py-7 ${bordered ? "border-y border-slate-200" : ""}`}>
      <motion.div ref={trackRef} style={{ x }} className="flex w-max whitespace-nowrap font-bold text-[#0F2A45] will-change-transform"
        >
        <div className="flex text-[clamp(2.6rem,8vw,7rem)] leading-none tracking-[-0.03em]" style={{ fontFamily: "var(--font-heading)" }}>
          {[0, 1, 2, 3].map(item)}
        </div>
      </motion.div>
    </div>
  );
}

/** Cuberto-style hero: oversized type with line-mask reveal, intro, scroll badge. */
export function CubertoHero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.5 });
  const y = useTransform(p, [0, 1], [0, -90]);
  const o = useTransform(p, [0, 0.8], [1, 0]);

  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease: EASE },
  });

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0b0e14] pt-36 pb-14 sm:pt-44 lg:pt-52">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,133,181,0.28) 0%, rgba(0,133,181,0) 70%)" }} />
      <motion.div style={reduce ? undefined : { y, opacity: o }} className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <SplitLines as="h1" delay={0.1}
          lines={["Complex challenges,", "carefully engineered."]}
          className="m-0 font-bold text-white"
          style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))", fontWeight: "var(--font-hero-weight, 800)", lineHeight: "var(--font-hero-line-height, 1.05)", letterSpacing: "var(--font-hero-letter-spacing, -0.035em)" }} />
        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.p {...fade(0.55)} className="m-0 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            See how OASYS builds reliable software and infrastructure for government departments, hospitals, cities, and enterprises.
          </motion.p>
          <motion.button {...fade(0.7)} type="button"
            onClick={() => document.querySelector("#all-case-studies")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#0b0e14]"
            aria-label="Scroll to projects">
            <ArrowDown className="h-6 w-6 transition-transform duration-300 group-hover:translate-y-1" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

/** Esri-style hero: dark, left headline, rotating real-Earth dot globe, scroll parallax squeeze. */
export function GlobeHero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6 });
  const globeY = useTransform(p, [0, 1], ["0%", "-14%"]);
  const globeScale = useTransform(p, [0, 1], [1, 0.82]);
  const globeScaleY = useTransform(p, [0, 1], [1, 0.9]);
  const globeOpacity = useTransform(p, [0, 0.9], [1, 0.25]);
  const copyY = useTransform(p, [0, 1], [0, -120]);
  const copyOpacity = useTransform(p, [0, 0.65], [1, 0]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 26, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: EASE },
  });
  const stats = [[String(CASE_STUDIES.length), "Documented projects"], ["Govt. to enterprise", "Sectors served"], ["End-to-end", "Discovery to run"], ["Measured", "Outcomes, not promises"]];

  return (
    <section ref={ref} className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#030812] pt-28 text-white sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 20% 30%, rgba(0,133,181,0.28) 0%, rgba(3,8,18,0) 55%), radial-gradient(ellipse at 90% 100%, rgba(245,130,32,0.16) 0%, rgba(3,8,18,0) 50%), #030812" }} />
      <motion.div aria-hidden="true" className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y: globeY, scale: globeScale, scaleY: globeScaleY, opacity: globeOpacity, transformOrigin: "73% 100%" }}>
        <DotGlobe />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0"
        style={{ background: "linear-gradient(95deg, rgba(3,8,18,0.92) 0%, rgba(3,8,18,0.55) 32%, rgba(3,8,18,0) 60%)" }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32"
        style={{ background: "linear-gradient(to bottom, rgba(3,8,18,0) 0%, #030812 100%)" }} />

      <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }} className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 will-change-transform lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <motion.h1 {...rise(0)} className="m-0 font-bold text-white"
            style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontSize: "clamp(2.4rem, 5vw, 4.4rem)", lineHeight: 1.06, letterSpacing: "-0.03em", textWrap: "balance" }}>
            Complex challenges.
            <span className="mt-1 block text-[#38bdf8]">Carefully engineered.</span>
          </motion.h1>
          <motion.p {...rise(1)} className="mb-0 mt-6 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
            See how OASYS builds reliable software and infrastructure for government departments, hospitals, cities, and enterprises.
          </motion.p>
          <motion.div {...rise(2)} className="mt-8">
            <button type="button" className="oasys-cta oasys-cta--primary"
              onClick={() => document.querySelector("#all-case-studies")?.scrollIntoView({ behavior: "smooth" })}>
              <span>Browse Case Studies</span><ArrowDown className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div {...rise(3)} className="relative z-10 border-t border-white/10 bg-[#030812]/65">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-7 md:grid-cols-4 md:gap-8 lg:px-8">
          {stats.map(([v, l]) => (
            <div key={l}>
              <div className="text-xl font-bold tracking-tight text-white sm:text-2xl" style={{ fontFamily: "var(--font-heading)" }}>{v}</div>
              <div className="mt-1 text-xs text-slate-300 sm:text-sm">{l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/** "Get in touch" closing section: dark gradient with nested outlined triangles, centred copy, white pill CTA. */
export function GetInTouchCta({ title, text, label, to, LinkComponent }) {
  const reduce = useReducedMotion();
  const Cta = LinkComponent;
  const tri = [
    { s: 1, o: 0.55 },
    { s: 0.72, o: 0.7 },
    { s: 0.46, o: 0.85 },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-[#0F2A45] px-6 py-28 text-center sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse 75% 95% at 50% 100%, rgba(0,187,222,0.42) 0%, rgba(0,133,184,0.3) 38%, rgba(15,42,69,0) 72%), radial-gradient(ellipse 28% 34% at 50% 100%, rgba(241,106,34,0.38) 0%, rgba(241,106,34,0) 100%), linear-gradient(180deg, #0B2036 0%, #0F2A45 55%, #0A4A70 100%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-full max-w-[1500px]">
        {tri.map((t, i) => (
          <motion.svg key={i} viewBox="0 0 100 50" preserveAspectRatio="none"
            className="absolute bottom-0 left-1/2 h-full -translate-x-1/2"
            style={{ width: `${t.s * 100}%`, opacity: t.o, transformOrigin: "50% 100%" }}
            initial={reduce ? false : { scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: t.o }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: i * 0.12, ease: EASE }}>
            <defs>
              <linearGradient id={`cs-tri-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#00bbde" stopOpacity="0" />
                <stop offset="1" stopColor="#00bbde" stopOpacity={0.16 + i * 0.06} />
              </linearGradient>
            </defs>
            <polygon points="50,0 100,50 0,50" fill={`url(#cs-tri-${i})`} stroke="rgba(125,211,252,0.45)" strokeWidth="0.12" vectorEffect="non-scaling-stroke" />
          </motion.svg>
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="relative">
          <span aria-hidden="true" className="absolute -left-10 top-[0.55em] hidden h-2.5 w-2.5 rounded-full bg-[#F16a22] sm:block lg:-left-24" />
          <SplitLines
            lines={title}
            className="m-0 font-bold text-white"
            style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)", fontSize: "clamp(2.2rem, 4.6vw, 3.9rem)", lineHeight: 1.08, letterSpacing: "-0.03em" }}
          />
        </div>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="mx-auto mb-0 mt-12 max-w-xl text-base leading-relaxed text-[#DCEBF5] sm:text-lg">
          {text}
        </motion.p>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.8, delay: 0.38, ease: EASE }}
          className="mt-9 flex justify-center">
          <Cta to={to} className="oasys-cta oasys-cta--primary">
            <span>{label}</span>
          </Cta>
        </motion.div>
      </div>
    </section>
  );
}
