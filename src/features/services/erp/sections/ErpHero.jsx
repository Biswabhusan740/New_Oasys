import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BackgroundCubesGrid } from "../components/background-cubes-grid";
import { getSection } from "@/services/content/pageContent";
import { BLUE, erpPage } from "../erp.data";

const heroContent = getSection(erpPage, "erp-hero");

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const op = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex items-center overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24"
      style={{ minHeight: "min(760px, 95vh)" }}
    >
      <BackgroundCubesGrid
        className="absolute inset-0 w-full h-full"
        topColor="#cbe5fe"
        leftColor="#7cb9f7"
        rightColor="#4f9cf2"
        glowColor="#00d8ff"
        glow={0.85}
        amplitude={0.75}
        speed={7}
        idleRipples={true}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 45%, rgba(255,255,255,0.45) 0%, rgba(226,240,254,0.55) 55%, rgba(191,219,254,0.7) 100%)"
        }}
      />

      <motion.div
        style={{ opacity: op, y }}
        className="relative z-10 mx-auto w-[min(1200px,calc(100%-3rem))] text-center flex flex-col items-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-bold text-[#0b1324]"
          style={{
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
            lineHeight: 1.08,
            letterSpacing: "-0.015em"
          }}
        >
          <span className="block">{heroContent.titleTop}</span>
          <span className="block mt-1" style={{ color: BLUE }}>
            {heroContent.titleAccent}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-700"
        >
          {heroContent.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a href={heroContent.primaryCta.href} className="oasys-cta oasys-cta--primary">
            <span>{heroContent.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href={heroContent.secondaryCta.href} className="oasys-cta oasys-cta--secondary">
            <span>{heroContent.secondaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
