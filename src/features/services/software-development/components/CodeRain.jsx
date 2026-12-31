import { motion } from "motion/react";
import { CYAN } from "../sw.data";

/* ── Animated code rain effect ─────────────────────────────── */
function CodeRain({ reduceMotion }) {
  if (reduceMotion) return null;
  const lines = [
    "const solution = await oasys.build();",
    "if (quality === 'premium') ship();",
    "export default BetterSoftware;",
    "npm run deploy --env=production",
    "git commit -m 'feat: delivered'",
    "const scale = Infinity;",
    "return { success: true };",
  ];
  return (
    <div
      style={{
        position: "absolute",
        right: "5%",
        top: "10%",
        bottom: "10%",
        width: "35%",
        overflow: "hidden",
        pointerEvents: "none",
        opacity: 0.07,
      }}
    >
      {lines.map((line, i) => (
        <motion.div
          key={i}
          style={{
            fontFamily: "monospace",
            fontSize: "0.72rem",
            color: CYAN,
            whiteSpace: "nowrap",
            marginBottom: "1.2rem",
            letterSpacing: "0.04em",
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: [0, 0.8, 0], x: [20, 0, -10] }}
          transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {line}
        </motion.div>
      ))}
    </div>
  );
}
