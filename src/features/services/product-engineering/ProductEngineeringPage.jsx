import ProductEngineeringHero from "./sections/ProductEngineeringHero";
import ConceptToProductionSection from "./sections/ConceptToProductionSection";
import ProductLifecycleServicesSection from "./sections/ProductLifecycleServicesSection";
import ProductDevelopmentJourneySection from "./sections/ProductDevelopmentJourneySection";
import IndustriesWeServeSection from "./sections/IndustriesWeServeSection";
import ProductEngineeringFaqSection from "./sections/ProductEngineeringFaqSection";
import "./components/EnterpriseBackground";
import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { getSection } from "@/services/content/pageContent";
import page_product_engineering from "@/content/pages/services/product-engineering.json";

const page = page_product_engineering;
const cta = getSection(page, "product-engineering-cta");








function Shell({ children, style = {} }) {
  return (
    <div style={{ width: "min(100% - 2rem, 1240px)", marginInline: "auto", ...style }}>
      {children}
    </div>
  );
}

export default function ProductEngineeringPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const challengesRef = useRef(null);
  const ctaRef = useRef(null);

  const challengesInView = useInView(challengesRef, { once: true, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = page.seo.metaTitle;
  }, []);

  return (
    <div style={{ minHeight: "100vh", overflowX: "hidden" }}>
      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <ProductEngineeringHero />

      {/* ══ SECTION 2: FROM CONCEPT TO PRODUCTION-READY PRODUCTS ══ */}
      <ConceptToProductionSection />

      {/* ══ SECTION 3: PRODUCT LIFECYCLE SERVICES — Exact replica of reference ════════════ */}
      <ProductLifecycleServicesSection />

      {/* ══ SECTION 4: PRODUCT DEVELOPMENT JOURNEY (3D CREATIVE CAROUSEL) ══ */}
      <ProductDevelopmentJourneySection />

      {/* ══ SECTION 5: PRACTICAL SOLUTIONS (OUR SERVICES) ══════════════ */}

      {/* ══ SECTION 6: INDUSTRIES WE SERVE (CLIENT SUCCESS STORIES SLIDER) ══ */}
      <IndustriesWeServeSection />

      {/* ══ SECTION 7: PRODUCT ENGINEERING FAQ (SIGNATURE 2-COLUMN ACCORDION) ══ */}
      <ProductEngineeringFaqSection />

      {/* ══ FINAL CTA ═════════════════════════════════════════ */}
      <section
        ref={ctaRef}
        style={{
          background:
            "linear-gradient(135deg, #0F2A45 0%, #0D3B5E 48%, #006B94 100%)",
          paddingBlock: "clamp(4.5rem, 8vw, 7.5rem)",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        {/* Subtle brand blue & orange ambient glows */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-18%",
            left: "12%",
            width: 520,
            height: 360,
            borderRadius: "50%",
            filter: "blur(110px)",
            opacity: 0.32,
            background: "radial-gradient(ellipse, #0085B5 0%, transparent 72%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-25%",
            right: "10%",
            width: 480,
            height: 320,
            borderRadius: "50%",
            filter: "blur(110px)",
            opacity: 0.24,
            background: "radial-gradient(ellipse, #F58220 0%, transparent 72%)",
            pointerEvents: "none",
          }}
        />
        <Shell style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <motion.h2
            style={{
              fontSize: "clamp(2rem, 4.4vw, 3.25rem)",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0",
              lineHeight: 1.12,
              fontFamily: "Helvetica, Arial, sans-serif",
              marginBottom: "1.25rem",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {cta.headingLead}{" "}
            <span style={{ color: "#F58220" }}>{cta.headingAccent}</span>
          </motion.h2>
          <motion.p
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.68,
              color: "rgba(255,255,255,0.88)",
              maxWidth: "38rem",
              marginInline: "auto",
              marginBottom: "0.75rem",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            {cta.description}
          </motion.p>
          <motion.p
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.65,
              color: "rgba(226,238,250,0.78)",
              maxWidth: "34rem",
              marginInline: "auto",
              marginBottom: "2.25rem",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.28 }}
          >
            {cta.secondaryDescription}
          </motion.p>
          <motion.button
            type="button"
            onClick={() => navigate(cta.action.href)}
            className="oasys-cta oasys-cta--primary"
            style={{
              background: "linear-gradient(180deg, #FF9436 0%, #F58220 100%)",
              boxShadow: "0 14px 30px -10px rgba(245,130,32,0.55)",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            whileHover={reduceMotion ? {} : { scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {cta.action.label}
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
        </Shell>
      </section>

      <style>{`
        @media (max-width: 1023px) {
          .pe-lifecycle-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .pe-journey-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .pe-timeline-line { display: none !important; }
        }
        @media (max-width: 767px) {
          .pe-challenges-grid { grid-template-columns: 1fr !important; }
          .pe-lifecycle-grid { grid-template-columns: 1fr 1fr !important; }
          .pe-journey-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .pe-lifecycle-grid { grid-template-columns: 1fr !important; }
          .pe-journey-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}