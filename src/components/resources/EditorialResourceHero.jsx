import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

/**
 * Shared pleasant editorial hero with real photography, soft daylight readability scrim,
 * seamless bottom fade, and smooth scroll-linked parallax motion.
 */
export default function EditorialResourceHero({
  titlePrimary,
  titleAccent,
  description,
  imageSrc,
  imageAlt,
  ctaLabel,
  ctaTarget,
  accentColor = "#0085B5",
}) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });
  const imgY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const textY = useTransform(smooth, [0, 1], [0, -18]);
  const textOpacity = useTransform(smooth, [0, 0.85], [1, 0.55]);

  const handleScrollTo = () => {
    if (!ctaTarget) return;
    const el = document.querySelector(ctaTarget);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#F5F8FC] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 min-h-[420px] sm:min-h-[460px] flex items-center"
    >
      {/* Realistic Architectural Background Photograph with Smooth Ken Burns + Parallax */}
      <motion.div
        style={{ y: imgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          initial={{ scale: 1.08, opacity: 0.7 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />

        {/* Soft Daylight Readability Scrim (Left-to-Right) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(245, 248, 252, 0.96) 0%, rgba(245, 248, 252, 0.9) 42%, rgba(245, 248, 252, 0.42) 78%, rgba(245, 248, 252, 0.2) 100%)",
          }}
        />

        {/* Seamless Bottom Fade Into Pure White Content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-28 sm:h-36"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.78) 65%, #ffffff 100%)",
          }}
        />
      </motion.div>

      {/* Subtle Brand Accent Rule on Left Edge */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="mb-5 flex items-center gap-2"
            aria-hidden="true"
          >
            <span
              className="block h-[3px] w-12 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <span
              className="block h-[3px] w-4 rounded-full"
              style={{ backgroundColor: "#F58220" }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="m-0 font-bold text-[#0B2039]"
            style={{
              fontFamily:
                "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              lineHeight: 1.09,
              letterSpacing: "-0.025em",
              textWrap: "balance",
            }}
          >
            <span className="block">{titlePrimary}</span>
            {titleAccent && (
              <span className="block mt-1" style={{ color: accentColor }}>
                {titleAccent}
              </span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 mb-0 max-w-xl text-base sm:text-lg leading-relaxed text-[#475569] font-normal"
          >
            {description}
          </motion.p>

          {ctaLabel && ctaTarget && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7"
            >
              <button
                type="button"
                onClick={handleScrollTo}
                className="oasys-cta oasys-cta--primary"
              >
                <span>{ctaLabel}</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
