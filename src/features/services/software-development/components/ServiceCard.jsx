import { useState } from "react";
import { motion } from "motion/react";

/* ── Service card (bento style) ────────────────────────────── */
function ServiceCard({ item, index, inView, reduceMotion, featured = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={reduceMotion ? {} : { y: -8, transition: { duration: 0.25 } }}
      style={{
        position: "relative",
        padding: featured ? "2.5rem" : "2rem",
        borderRadius: "1.5rem",
        border: `1.5px solid ${hovered ? item.color + "55" : "rgba(255,255,255,0.08)"}`,
        background: hovered
          ? `linear-gradient(135deg, ${item.color}12, rgba(255,255,255,0.03))`
          : "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px ${item.color}22`
          : "0 8px 32px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        gap: "1.1rem",
        overflow: "hidden",
        transition:
          "border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease",
        cursor: "default",
        gridColumn: featured ? "span 2" : "span 1",
      }}
      className={featured ? "sd-service-featured" : ""}
    >
      {/* Top glow on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${item.color}${hovered ? "aa" : "33"}, transparent)`,
          transition: "all 0.3s ease",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div
          style={{
            width: "3.25rem",
            height: "3.25rem",
            borderRadius: "1rem",
            background: `${item.color}18`,
            border: `1.5px solid ${item.color}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: item.color,
            flexShrink: 0,
            boxShadow: hovered ? `0 0 20px ${item.color}30` : "none",
            transition: "box-shadow 0.3s ease",
          }}
        >
          {item.icon}
        </div>
        <motion.div
          animate={hovered && !reduceMotion ? { x: 4 } : { x: 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: `${item.color}66`, marginTop: "0.25rem" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
      <h3
        style={{
          fontSize: featured ? "1.35rem" : "1.05rem",
          fontWeight: 700,
          color: "white",
          letterSpacing: "-0.03em",
          lineHeight: 1.25,
          fontFamily: "'Space Grotesk', sans-serif",
          margin: 0,
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          fontSize: "0.94rem",
          lineHeight: 1.65,
          color: "rgba(255,255,255,0.68)",
          margin: 0,
        }}
      >
        {item.description}
      </p>
      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${item.color}${hovered ? "88" : "33"}, transparent)`,
          transition: "all 0.3s ease",
        }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
