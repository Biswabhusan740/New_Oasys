import { motion } from "motion/react";

/* ── Floating tech badge ───────────────────────────────────── */
function TechBadge({ label, x, y, delay, color, reduceMotion }) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "0.3rem 0.75rem",
        borderRadius: 999,
        background: "rgba(255,255,255,0.05)",
        border: `1px solid ${color}44`,
        color,
        fontSize: "0.62rem",
        fontWeight: 700,
        letterSpacing: "0.1em",
        fontFamily: "monospace",
        backdropFilter: "blur(10px)",
        pointerEvents: "none",
        zIndex: 2,
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={
        reduceMotion
          ? { opacity: 0.6 }
          : { opacity: [0.4, 0.8, 0.4], y: [0, -6, 0] }
      }
      transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {label}
    </motion.div>
  );
}
