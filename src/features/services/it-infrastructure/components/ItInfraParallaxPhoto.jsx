import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/* Photograph that drifts inside its frame while the frame is on screen, and opens up as it enters */
export function ParallaxPhoto({ src, alt, className = "", rounded = "rounded-[28px]", drift = 9, reveal = true, eager = false }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [`-${drift}%`, `${drift}%`]);
  const inset = useTransform(scrollYProgress, [0, 0.28], [14, 0]);
  const clip = useTransform(inset, (v) => `inset(${v}% ${v * 0.6}% ${v}% ${v * 0.6}% round 28px)`);
  return (
    <motion.div
      ref={ref}
      style={reduce || !reveal ? undefined : { clipPath: clip }}
      className={`relative overflow-hidden ${rounded} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1 + (drift * 2) / 100 + 0.04 }}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
    </motion.div>
  );
}
