import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/* Text that brightens as it travels through the reading zone of the viewport */
export function Lit({ children, className = "", style, from = 0.26 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "start 52%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [from, 1]);
  return (
    <motion.div ref={ref} style={reduce ? style : { ...style, opacity }} className={className}>
      {children}
    </motion.div>
  );
}
