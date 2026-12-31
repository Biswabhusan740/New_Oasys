import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { EASE, HEADING, page } from "../iot.data";

const heroContent = getSection(page, "iot-hero");

export function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const imgY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(smooth, [0, 1], ["0%", "-9%"]);
  const fade = useTransform(smooth, [0, 0.8], [1, 0.1]);
  const rise = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay: 0.12 + i * 0.1, ease: EASE },
  });
  return (
    <section ref={ref} aria-labelledby="iot-hero-heading" className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#030812] pb-16 pt-32 text-white lg:pt-36">
      <motion.img
        src={resolveAsset(heroContent.image)}
        alt={heroContent.imageAlt}
        className="absolute inset-0 h-[114%] w-full object-cover object-center will-change-transform"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,18,0.82) 0%, rgba(3,8,18,0.72) 55%, rgba(3,8,18,0.88) 100%)" }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-44" style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.95) 0%, rgba(3,8,18,0) 100%)" }} />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 text-center will-change-transform lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <motion.h1
            {...rise(0)}
            id="iot-hero-heading"
            className="m-0 font-bold text-white"
            style={{ ...HEADING, fontSize: "clamp(2.25rem, 3.6vw, 3rem)", lineHeight: 1.12, textWrap: "balance" }}
          >
            {heroContent.headingLine}
            <span className="mt-2 block text-[#38bdf8]">
              {heroContent.headingAccent}
            </span>
          </motion.h1>
          <motion.p {...rise(1)} className="mb-0 mt-5 w-full max-w-4xl text-center text-[18px] font-normal leading-relaxed text-white/90">
            {heroContent.description}
          </motion.p>
          <motion.p {...rise(2)} className="mb-0 mt-4 w-full max-w-4xl text-center text-[16px] font-normal leading-relaxed text-slate-300">
            {heroContent.supportingText}
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={heroContent.ctas[0].href} className="oasys-cta oasys-cta--primary">
              <span>{heroContent.ctas[0].label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={heroContent.ctas[1].href} className="oasys-cta oasys-cta--secondary-inverse">
              <span>{heroContent.ctas[1].label}</span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ───────────────────────────── SECTIONS ───────────────────────────── */
