import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

/* ──────────────────────────────────────────────────────────────────────────
   SMOOTH PARALLAX & FADE-IN CARD WRAPPER
   ────────────────────────────────────────────────────────────────────────── */
export function ParallaxCard({ children, offset = 18, delay = 0, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    mass: 0.6,
  });
  const y = useTransform(smooth, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, willChange: "transform" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
