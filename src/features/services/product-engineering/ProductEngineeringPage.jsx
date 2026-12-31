import ProductEngineeringHero from "./sections/ProductEngineeringHero";
import ConceptToProductionSection from "./sections/ConceptToProductionSection";
import ProductLifecycleServicesSection from "./sections/ProductLifecycleServicesSection";
import ProductDevelopmentJourneySection from "./sections/ProductDevelopmentJourneySection";
import IndustriesWeServeSection from "./sections/IndustriesWeServeSection";
import ProductEngineeringFaqSection from "./sections/ProductEngineeringFaqSection";
import EnterpriseBackground from "./components/EnterpriseBackground";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { getSection } from "@/services/content/pageContent";
import page_product_engineering from "@/content/pages/services/product-engineering.json";

const page = page_product_engineering;
const cta = getSection(page, "product-engineering-cta");

const BLUE = "#1657ff";
const CYAN = "#4fd1ff";
const AMBER = "#f97316";
const INK = "#0b1220";
const SOFT = "#5b6472";
const MIST = "#f4f7fc";
const LINE = "#dce3ee";

const challenges = [
  {
    number: "01",
    title: "Concept to Prototype",
    description: "Turning an early product idea into a working prototype.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design & Development",
    description: "Designing reliable, easy-to-use products that are practical to manufacture.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Time to Market",
    description: "Hitting project milestones and launching your product on schedule.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Cost Optimization",
    description: "Keeping build and part costs down without sacrificing product quality.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Scalability & Manufacturing",
    description: "Moving smoothly from a working prototype to full-scale factory production.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="17 6 23 6 23 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const lifecycleServices = [
  {
    number: "01",
    title: "Concept & Design",
    description: "Refining product ideas and writing clear technical specs for the build.",
    color: BLUE,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Engineering & Development",
    description: "Using mechanical and embedded engineering to build dependable products.",
    color: "#0ea5e9",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Prototyping & Testing",
    description: "Building prototypes and testing them for real-world performance and safety.",
    color: "#8b5cf6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Manufacturing Support",
    description: "Preparing production files and helping manage factory setup and suppliers.",
    color: AMBER,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M2 20h.01M7 20v-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m7 16-5 3M7 16l5-3M12 13v7M12 13l5 3M12 13l-5 3M17 16v4M17 16l5 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 20h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Product Lifecycle Management",
    description: "Managing product data, documentation, updates, and part changes over time.",
    color: "#06b6d4",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const journeySteps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your goals, target users, and product requirements.",
  },
  {
    number: "02",
    title: "Design & Engineering",
    description: "Designing hardware and software focused on reliability and easy manufacturing.",
  },
  {
    number: "03",
    title: "Prototyping & Testing",
    description: "Building working prototypes and verifying that every feature performs as planned.",
  },
  {
    number: "04",
    title: "Manufacturing & Launch",
    description: "Coordinating production setup and getting your product ready for market launch.",
  },
  {
    number: "05",
    title: "Post-Launch Support",
    description: "Providing ongoing technical support, maintenance, and product upgrades after launch.",
  },
];



const industries = [
  "Technology & Electronics",
  "Manufacturing & Industrial Products",
  "Consumer Products",
  "Embedded Systems & Connected Devices",
  "Engineering & Product Development",
  "Automation & Industrial Solutions",
  "Businesses Developing New Products",
  "Organizations Modernizing Existing Products",
];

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