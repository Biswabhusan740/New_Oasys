import { motion, useReducedMotion } from "motion/react";
const EASE = [0.22, 1, 0.36, 1];

export function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
