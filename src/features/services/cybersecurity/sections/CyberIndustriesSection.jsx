import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import page_cybersecurity from "@/content/pages/services/cybersecurity.json";
import { resolveAsset } from "@/assets/assetRegistry";
import { Shell } from "../components/CyberIndustriesShell";
import { DottedWaveCanvas } from "../components/DottedWaveCanvas";
import { VectorCurvesBackground } from "../components/VectorCurvesBackground";
import { CyberIndustryCard } from "../components/CyberIndustryCard";

const industriesContent = getSection(page_cybersecurity, "cybersecurity-industries");

const cyberIndustries = industriesContent.items.map((item) => ({ ...item, image: resolveAsset(item.image) }));

/* ══════════════════════════════════════════════════════════════════
   PRECISION INDUSTRY CARD (Matches screenshot exactly)
   • 50/50 split
   • Left: Icon, Title, Description, Circular Arrow Button
   • Right: 4K Image with swooping bottom-left curve & electric blue stroke
   ══════════════════════════════════════════════════════════════════ */

export default function CyberIndustriesSection() {
  const industriesRef = useRef(null);
  const industriesInView = useInView(industriesRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={industriesRef}
      id="industries"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fbfdff 40%, #f4f8fe 80%, #eef5fc 100%)",
        paddingBlock: "clamp(5rem, 8vw, 8rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background Vector Bezier Ribbon Curves (Top-Left & Top-Right) ── */}
      <VectorCurvesBackground />

      {/* ── Bottom Undulating Dotted Sine-Wave Mesh Ribbon Canvas ── */}
      <DottedWaveCanvas reduceMotion={reduceMotion} />

      <Shell>
        {/* ── Section Header ── */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "50rem",
            marginInline: "auto",
            marginBottom: "3.75rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Heading: Industries We Serve */}
          <motion.h2
            style={{
              fontSize: "clamp(2.3rem, 4.5vw, 3.8rem)",
              fontWeight: 600,
              color: "#0b1220",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              marginBottom: "1rem",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={industriesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {industriesContent.headingLine + " "}<span style={{ color: "#1657ff" }}>{industriesContent.headingAccent}</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            style={{
              fontSize: "1rem",
              lineHeight: 1.68,
              color: "#5b6472",
              maxWidth: "44rem",
              marginInline: "auto",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={industriesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {industriesContent.description}
          </motion.p>
        </div>

        {/* ── 3×2 Industry Cards Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.75rem",
            position: "relative",
            zIndex: 1,
          }}
          className="cyber-industry-grid"
        >
          {cyberIndustries.map((industry, i) => (
            <CyberIndustryCard
              key={industry.title}
              industry={industry}
              index={i}
              inView={industriesInView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </Shell>

      <style>{`
        @media (max-width: 1100px) {
          .cyber-industry-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 720px) {
          .cyber-industry-grid { grid-template-columns: 1fr !important; }
          .cyber-industry-card { grid-template-columns: 1fr !important; }
          .industry-image-cradle {
            min-height: 200px !important;
            border-bottom-left-radius: 0 !important;
            border-top-right-radius: 22px !important;
            border-top-left-radius: 22px !important;
          }
        }
      `}</style>
    </section>
  );
}
