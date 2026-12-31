import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, useSpring } from "motion/react";
import { useNavigate } from "react-router-dom";
import SoftwareDevelopmentHero from "./sections/SoftwareDevelopmentHero";
import SoftwareChallengesSection from "./sections/SoftwareChallengesSection";
import SoftwareDeliveryApproachSection from "./sections/SoftwareDeliveryApproachSection";
import SoftwareIndustriesSection from "./sections/SoftwareIndustriesSection";
import OasysFaqSection from "@/shared/components/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_software_development from "@/content/pages/services/software-development.json";
import { BLUE, CYAN } from "./sw.data";
import { Shell } from "./components/SoftwareShell";

const page = page_software_development;
const faq = getSection(page, "software-development-faq");
const cta = getSection(page, "software-development-cta");

const VIOLET = "#7c3aed";


/* ── Data ─────────────────────────────────────────────────── */

export default function SoftwareDevelopmentPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const challengesRef = useRef(null);
  const servicesRef = useRef(null);
  const whyUsRef = useRef(null);
  const industriesRef = useRef(null);
  const faqRef = useRef(null);
  const ctaRef = useRef(null);

  const challengesInView = useInView(challengesRef, { once: true, amount: 0.1 });
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.08 });
  const whyUsInView = useInView(whyUsRef, { once: true, amount: 0.1 });
  const industriesInView = useInView(industriesRef, { once: true, amount: 0.1 });
  const faqInView = useInView(faqRef, { once: true, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  // ── Global & Per-Section Scroll Parallax Drivers ──
  const { scrollYProgress } = useScroll();

  const globalOrb1Y = useTransform(scrollYProgress, [0, 1], [0, 520]);
  const globalOrb2Y = useTransform(scrollYProgress, [0, 1], [0, -620]);
  const smoothOrb1 = useSpring(globalOrb1Y, { stiffness: 55, damping: 24 });
  const smoothOrb2 = useSpring(globalOrb2Y, { stiffness: 55, damping: 24 });

  // Challenges Section Parallax
  const challengesFloatY = useTransform(scrollYProgress, [0.05, 0.4], [35, -35]);

  // Why Us Section Parallax
  const whyUsLeftY = useTransform(scrollYProgress, [0.35, 0.7], [-30, 30]);
  const whyUsRightY = useTransform(scrollYProgress, [0.35, 0.7], [30, -30]);

  // Industries Section Parallax
  const industriesFloatY = useTransform(scrollYProgress, [0.6, 0.9], [-25, 25]);

  // CTA Section Parallax
  const ctaGlowY = useTransform(scrollYProgress, [0.75, 1], [60, -60]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = page.seo.metaTitle;
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      {/* ══ HERO — full-screen immersive Rising Lines ════════════════ */}
      <SoftwareDevelopmentHero />

      {/* ══ SECTION 2: COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES (4K SHOWCASE) ══ */}
      <SoftwareIndustriesSection />

      {/* ══ SECTION 3: WHY CHOOSE OASYS — DELIVERY APPROACH (EXACT REFERENCE REPLICA) ══ */}
      <SoftwareDeliveryApproachSection />

      {/* ══ SECTION 4: CHALLENGES — INTERACTIVE 5-STAGE ACCORDION GALLERY ══ */}
      <SoftwareChallengesSection />

      {/* ══ FAQ ═══════════════════════════════════════════════ */}
      <OasysFaqSection
        faqs={faq.items}
        background="#ffffff"
        subtitle={faq.subtitle}
        searchPlaceholder={faq.searchPlaceholder}
      />

      {/* ══ FINAL CTA — full premium dark ═════════════════════ */}
      <section
        ref={ctaRef}
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${VIOLET}20 0%, transparent 55%), radial-gradient(ellipse at 70% 30%, ${BLUE}18 0%, transparent 50%), linear-gradient(160deg, #0d0520 0%, #060c1e 50%, #030712 100%)`,
          paddingBlock: "clamp(6rem, 10vw, 10rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated background rings */}
        {!reduceMotion &&
          [100, 200, 300, 400].map((r, i) => (
            <motion.div
              key={r}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: r * 2,
                height: r * 2,
                borderRadius: "50%",
                border: `1px solid rgba(124,58,237,${0.12 - i * 0.025})`,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
            />
          ))}

        <Shell style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <motion.div style={{ y: ctaGlowY }}>
            <motion.h2
              style={{
                fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
                fontWeight: 900,
                color: "white",
                letterSpacing: "-0.06em",
                lineHeight: 1.02,
                fontFamily: "'Space Grotesk', sans-serif",
                marginBottom: "1.5rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {cta.headingLine + " "}<br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${VIOLET}, ${BLUE}, ${CYAN})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {cta.headingAccent}
              </span>
            </motion.h2>

            <motion.p
              style={{
                fontSize: "1.08rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.5)",
                maxWidth: "40rem",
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
                fontSize: "0.9rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.32)",
                maxWidth: "32rem",
                marginInline: "auto",
                marginBottom: "3rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              {cta.secondaryDescription}
            </motion.p>

            <motion.div
              style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <motion.button
                type="button"
                onClick={() => navigate(cta.action.href)}
                className="oasys-cta oasys-cta--primary"
                whileHover={
                  reduceMotion
                    ? {}
                    : { scale: 1.05 }
                }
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
            </motion.div>
          </motion.div>
        </Shell>
      </section>

      <style>{`
        @media (max-width: 1023px) {
          .sd-bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .sd-challenges-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .sd-connector-line { display: none !important; }
          .sd-service-featured { grid-column: span 1 !important; }
        }
        @media (max-width: 767px) {
          .sd-bento-grid { grid-template-columns: 1fr !important; }
          .sd-challenges-grid { grid-template-columns: 1fr 1fr !important; }
          .sd-why-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .sd-challenges-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
