import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { getSection } from "@/services/content/pageContent";
import page_cloud_computing from "@/content/pages/services/cloud-computing.json";

const cta = getSection(page_cloud_computing, "cloud-computing-cta");

export default function CloudCtaSection() {
  const ctaRef = useRef(null);
  const inView = useInView(ctaRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  return (
    <section
      ref={ctaRef}
      id="cloud-cta"
      style={{
        background: "linear-gradient(180deg, #04091a 0%, #06112c 50%, #030713 100%)",
        paddingBlock: "clamp(5.5rem, 9vw, 8.5rem)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* ── Soft Ambient Radial Glow Bloom ── */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "720px",
          height: "380px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(22, 87, 255, 0.25) 0%, rgba(79, 209, 255, 0.09) 45%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "min(100% - 3rem, 980px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Heading */}
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{
            fontSize: "clamp(2rem, 4.2vw, 3.4rem)",
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.035em",
            lineHeight: 1.15,
            fontFamily: "'Space Grotesk', sans-serif",
            maxWidth: "48rem",
            margin: "0 0 1.25rem 0",
          }}
        >
          {cta.heading}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontSize: "clamp(0.95rem, 1.4vw, 1.08rem)",
            lineHeight: 1.72,
            color: "rgba(226, 232, 240, 0.82)",
            maxWidth: "42rem",
            margin: "0 0 2.5rem 0",
            fontWeight: 400,
          }}
        >
          {cta.description}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          type="button"
          onClick={() => navigate(cta.primaryCta.href)}
          className="oasys-cta oasys-cta--primary"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.45, delay: 0.3 }}
          whileHover={reduceMotion ? {} : { scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {cta.primaryCta.label}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>
    </section>
  );
}

