import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CrystalizedBall from "./components/CrystalizedBall";
import AccordionGallery from "@/shared/components/AccordionGallery";
import OasysFaqSection from "@/shared/components/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_digital_transformation from "@/content/pages/services/digital-transformation.json";
import { resolveAsset } from "@/assets/assetRegistry";
import { BORDER_SUBTLE, BRAND_BLUE, BRAND_NAVY, TEXT_MUTED } from "./dt.data";
import { HeroOrbSprinkleCanvas } from "./components/HeroOrbSprinkleCanvas";
import { Shell } from "./components/DigitalTransformationShell";

const BRAND_CYAN = "#38BDF8";

const SURFACE_MIST = "#F8FAFC";

const page = page_digital_transformation;
const hero = getSection(page, "digital-transformation-hero");
const challenges = getSection(page, "digital-transformation-challenges");
const pillars = getSection(page, "digital-transformation-pillars");
const industries = getSection(page, "digital-transformation-industries");
const faq = getSection(page, "digital-transformation-faq");
const cta = getSection(page, "digital-transformation-cta");
const TRANSFORMATION_CHALLENGES = challenges.items;
const TRANSFORMATION_PILLARS = pillars.items;
const INDUSTRY_ITEMS = industries.items.map((item) => ({
  image: resolveAsset(item.image),
  label: item.label,
  link: item.link,
}));
const FAQS = faq.items;

/**
 * Full-hero particle sprinkle canvas synchronized to the CrystalizedBall center.
 * Fires a 200ms radial burst when the user reacts over the orb or clicks the hero,
 * scattering luminous particles gently across the entire hero section.
 */

export default function DigitalTransformationPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const orbWrapRef = useRef(null);
  const burstTriggerRef = useRef(null);
  const challengesRef = useRef(null);

  const { scrollYProgress: challengesScroll } = useScroll({
    target: challengesRef,
    offset: ["start end", "end start"],
  });
  const sectionParallaxY = useTransform(
    challengesScroll,
    [0, 1],
    reduceMotion ? ["0px", "0px"] : ["20px", "-20px"]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = page.seo.metaTitle;
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        overflowX: "hidden",
        background: "#FFFFFF",
        color: BRAND_NAVY,
      }}
    >
      <style>{`
        .dt-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          align-items: center;
          gap: 2.5rem;
        }
        .dt-challenges-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        .dt-pillars-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .dt-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .dt-pillars-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .dt-hero-grid {
            grid-template-columns: 1.12fr 0.88fr;
            gap: 3.5rem;
          }
          .dt-pillars-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>

      {/* ══ 1. HERO SECTION (Clean Light Ambient + 200ms Orb Burst Sprinkles) ═════════════════════ */}
      <section
        ref={heroRef}
        onClick={() => burstTriggerRef.current?.()}
        style={{
          position: "relative",
          minHeight: "92vh",
          paddingTop: "clamp(6.5rem, 11vh, 8.2rem)",
          paddingBottom: "clamp(3.5rem, 6vh, 5rem)",
          background:
            "radial-gradient(ellipse 85% 75% at 82% 58%, rgba(0, 133, 184, 0.2) 0%, rgba(56, 189, 248, 0.14) 38%, transparent 76%), " +
            "radial-gradient(ellipse 75% 65% at 15% 25%, rgba(255, 252, 246, 0.96) 0%, rgba(241, 247, 254, 0.72) 55%, transparent 90%), " +
            "linear-gradient(150deg, #FFFFFF 0%, #F4F9FF 48%, #E6F2FE 100%)",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Full-Hero 200ms Particle Burst & Sprinkle Layer */}
        <HeroOrbSprinkleCanvas
          orbWrapRef={orbWrapRef}
          burstTriggerRef={burstTriggerRef}
        />

        <Shell>
          <div
            className="dt-hero-grid"
            style={{ width: "100%", position: "relative", zIndex: 2 }}
          >
            {/* Left Column: Simple Narrative Headline & Single Brand CTA */}
            <div>
              <motion.h1
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                  fontWeight: "var(--font-hero-weight, 800)",
                  lineHeight: "var(--font-hero-line-height, 1.05)",
                  letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
                  color: BRAND_NAVY,
                  margin: "0 0 1.35rem 0",
                }}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span style={{ display: "block" }}>{hero.headingLine}</span>
                <span
                  style={{
                    display: "block",
                    background: "linear-gradient(135deg, #0085B8 0%, #00bbde 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {hero.headingAccent}
                </span>
              </motion.h1>

              <motion.p
                style={{
                  fontFamily:
                    "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                  fontSize: "clamp(1.12rem, 1.35vw, 1.3rem)",
                  lineHeight: 1.68,
                  color: TEXT_MUTED,
                  maxWidth: "38rem",
                  margin: "0 0 2.25rem 0",
                }}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
              >
                {hero.description}
              </motion.p>

              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(hero.actions[0].href);
                }}
                className="oasys-cta oasys-cta--primary"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26 }}
                whileHover={reduceMotion ? {} : { scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>{hero.actions[0].label}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Right Column: Interactive Crystalized Orb */}
            <motion.div
              ref={orbWrapRef}
              onMouseEnter={() => burstTriggerRef.current?.()}
              style={{
                position: "relative",
                width: "100%",
                height: "clamp(380px, 44vw, 560px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ width: "100%", height: "100%", position: "relative" }}>
                <CrystalizedBall
                  preset="abyss"
                  theme="light"
                  color="#0085B8"
                  size={0.9}
                  crackle={0.4}
                  flares={0}
                  fill={0.8}
                  interactive
                  hoverStrength={0.9}
                  glow={0}
                  sparks={0.35}
                  particleCount={22000}
                  motion="orbit"
                  particleShape="round"
                  depth={0.8}
                  sway={0.8}
                  twinkle={0.5}
                  haze={0}
                  dustSpeed={1.4}
                  speed={1.3}
                />
              </div>
            </motion.div>
          </div>
        </Shell>
      </section>

      {/* ══ 2. STORY CHAPTER 1: WHERE ORGANIZATIONS GET STUCK ═══════════════════════════════ */}
      <section
        ref={challengesRef}
        id="barriers"
        style={{
          background: SURFACE_MIST,
          paddingBlock: "clamp(4.5rem, 7vw, 7rem)",
          borderTop: `1px solid ${BORDER_SUBTLE}`,
          borderBottom: `1px solid ${BORDER_SUBTLE}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Shell>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.75rem)",
              y: sectionParallaxY,
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: BRAND_NAVY,
                margin: "0 0 1rem 0",
              }}
            >
              {challenges.headingLead}{" "}
              <span style={{ color: BRAND_BLUE }}>{challenges.headingAccent}</span>
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: TEXT_MUTED,
                margin: 0,
              }}
            >
              {challenges.description}
            </p>
          </motion.div>

          {/* Uniform 2x2 Premium Light Cards */}
          <div className="dt-challenges-grid">
            {TRANSFORMATION_CHALLENGES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -4,
                        boxShadow:
                          "0 22px 44px -14px rgba(15, 42, 69, 0.14), 0 0 0 1px rgba(0, 133, 184, 0.25)",
                      }
                }
                style={{
                  background: "#FFFFFF",
                  borderRadius: "1.25rem",
                  border: `1px solid ${BORDER_SUBTLE}`,
                  boxShadow: "0 10px 28px -12px rgba(15, 42, 69, 0.08)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "box-shadow 0.25s ease",
                }}
              >
                {/* Clean Faded Header Image */}
                <div
                  style={{
                    position: "relative",
                    height: "200px",
                    width: "100%",
                    overflow: "hidden",
                    background: "#EBF4FC",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      if (item.backupImage) e.currentTarget.src = item.backupImage;
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15, 42, 69, 0.04) 0%, rgba(255, 255, 255, 0.35) 62%, #FFFFFF 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                {/* Clean Card Body */}
                <div
                  style={{
                    padding: "1.5rem 1.75rem 1.85rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.65rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 32,
                        height: 32,
                        borderRadius: "999px",
                        background: "rgba(0, 133, 184, 0.10)",
                        color: BRAND_BLUE,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {item.num}
                    </span>
                    <h3
                      style={{
                        fontFamily:
                          "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        fontSize: "1.3rem",
                        fontWeight: 750,
                        color: BRAND_NAVY,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.25,
                        margin: 0,
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontFamily:
                        "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                      fontSize: "1rem",
                      lineHeight: 1.65,
                      color: TEXT_MUTED,
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </Shell>
      </section>

      {/* ══ 3. STORY CHAPTER 2: HOW WE REBUILD MOMENTUM (3-Step Navy Band) ═════════════════════ */}
      <section
        style={{
          background:
            "linear-gradient(160deg, #091B2E 0%, #0F2A45 55%, #091829 100%)",
          paddingBlock: "clamp(4.75rem, 7.5vw, 7.25rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle Brand Blue Atmospheric Pool */}
        <div
          style={{
            position: "absolute",
            top: "-18%",
            right: "-8%",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0, 133, 184, 0.18) 0%, transparent 70%)",
            filter: "blur(90px)",
            pointerEvents: "none",
          }}
        />

        <Shell style={{ position: "relative", zIndex: 1 }}>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.75rem)",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
                margin: "0 0 1rem 0",
              }}
            >
              {pillars.headingLead}{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #38BDF8 0%, #0085B8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {pillars.headingAccent}
              </span>{" "}
              {pillars.headingTail}
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: "rgba(226, 232, 240, 0.82)",
                margin: 0,
              }}
            >
              {pillars.description}
            </p>
          </motion.div>

          {/* Uniform 3-Column Dark Glass Cards */}
          <div className="dt-pillars-grid">
            {TRANSFORMATION_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -4,
                        borderColor: "rgba(56, 189, 248, 0.42)",
                        boxShadow: "0 24px 48px -12px rgba(2, 12, 27, 0.55)",
                      }
                }
                style={{
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(56, 189, 248, 0.16)",
                  boxShadow: "0 14px 36px -14px rgba(2, 12, 27, 0.45)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    height: "195px",
                    width: "100%",
                    overflow: "hidden",
                    background: "#0B1F36",
                  }}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15, 42, 69, 0.08) 0%, rgba(15, 42, 69, 0.6) 65%, #0F2A45 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                <div
                  style={{
                    padding: "1.5rem 1.75rem 1.9rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.7rem",
                    flex: 1,
                    background:
                      "linear-gradient(180deg, #0F2A45 0%, rgba(15, 42, 69, 0.94) 100%)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.7rem",
                    }}
                  >
                    <span
                      style={{
                        width: 4,
                        height: "1.35rem",
                        borderRadius: 2,
                        background: BRAND_CYAN,
                        flexShrink: 0,
                      }}
                    />
                    <h3
                      style={{
                        fontFamily:
                          "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        fontSize: "1.28rem",
                        fontWeight: 750,
                        color: "#FFFFFF",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.25,
                        margin: 0,
                      }}
                    >
                      {pillar.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontFamily:
                        "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                      fontSize: "0.98rem",
                      lineHeight: 1.65,
                      color: "rgba(226, 232, 240, 0.78)",
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "2.75rem" }}>
            <motion.button
              type="button"
              onClick={() => navigate(pillars.action.href)}
              className="oasys-cta oasys-cta--primary"
              whileHover={reduceMotion ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{pillars.action.label}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </Shell>
      </section>

      {/* ══ 4. INDUSTRIES WE TRANSFORM (Clean White Section) ═════════════════════════════════ */}
      <section
        style={{
          background: "#FFFFFF",
          paddingBlock: "clamp(4.75rem, 7.5vw, 7.5rem)",
        }}
      >
        <Shell>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.25rem)",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: BRAND_NAVY,
                margin: "0 0 1rem 0",
              }}
            >
              {industries.headingLead}{" "}
              <span style={{ color: BRAND_BLUE }}>{industries.headingAccent}</span>
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: TEXT_MUTED,
                margin: 0,
              }}
            >
              {industries.description}
            </p>
          </motion.div>

          <AccordionGallery
            items={INDUSTRY_ITEMS}
            defaultIndex={2}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#ffffff"
            overlayColor="#061324"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.5}
            tilt={8}
            stagger={0.06}
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
          />
        </Shell>
      </section>

      {/* ══ 5. FREQUENTLY ASKED QUESTIONS ════════════════════════════════════════ */}
      <OasysFaqSection
        faqs={FAQS}
        background={SURFACE_MIST}
        subtitle={faq.subtitle}
        searchPlaceholder={faq.searchPlaceholder}
      />

      {/* ══ 6. FINAL CTA BAND (Brand Navy — Cohesive End Chapter) ════════════════════════════ */}
      <section
        style={{
          background:
            "linear-gradient(155deg, #091A2E 0%, #0F2A45 55%, #0A2540 100%)",
          paddingBlock: "clamp(4.75rem, 8vw, 7.5rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 560,
            height: 280,
            borderRadius: "50%",
            filter: "blur(95px)",
            background: "radial-gradient(ellipse, rgba(0, 133, 184, 0.24) 0%, transparent 72%)",
            pointerEvents: "none",
          }}
        />
        <Shell style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2.2rem, 4.4vw, 3.6rem))",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                margin: "0 0 1.15rem 0",
              }}
            >
              {cta.headingLead}{" "}
              <span style={{ color: BRAND_CYAN }}>{cta.headingAccent}</span>
            </h2>

            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.12rem",
                lineHeight: 1.68,
                color: "rgba(226, 232, 240, 0.80)",
                maxWidth: "38rem",
                marginInline: "auto",
                marginBottom: "2.25rem",
              }}
            >
              {cta.description}
            </p>

            <motion.button
              type="button"
              onClick={() => navigate(cta.action.href)}
              className="oasys-cta oasys-cta--primary"
              whileHover={reduceMotion ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{cta.action.label}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </Shell>
      </section>
    </div>
  );
}
