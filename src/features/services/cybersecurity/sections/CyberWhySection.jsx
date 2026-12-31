import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import page_cybersecurity from "@/content/pages/services/cybersecurity.json";
import { resolveAsset } from "@/assets/assetRegistry";
import { CardDottedWaveCanvas } from "../components/CardDottedWaveCanvas";
import { PowerfulSectionBackground } from "../components/PowerfulSectionBackground";

const whyContent = getSection(page_cybersecurity, "cybersecurity-why");
const critical = whyContent.critical;
const choose = whyContent.choose;
const analystImg = resolveAsset(critical.image);
const buildingImg = resolveAsset(choose.image);

export default function CyberWhySection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  /* 5 Pillars of the Oasys Advantage */
  const oasysAdvantages = choose.advantages;

  /* 4 Impact Points for Left Card */
  const impacts = critical.impacts;

  return (
    <section
      ref={sectionRef}
      id="why"
      style={{
        paddingBlock: "clamp(5.5rem, 8.5vw, 8.5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Powerful High-Impact Section Background with Aurora Gradient ── */}
      <PowerfulSectionBackground reduceMotion={reduceMotion} />

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2.25rem",
            alignItems: "stretch",
          }}
          className="cyber-why-grid"
        >
          {/* ══════════════════════════════════════════════════════════
              LEFT CARD: WHY CYBERSECURITY IS CRITICAL (Dark Panel)
              ══════════════════════════════════════════════════════════ */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 34 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? {} : { y: -6, transition: { duration: 0.28 } }}
            style={{
              background: "linear-gradient(155deg, #04091a 0%, #06112c 60%, #030816 100%)",
              borderRadius: "24px",
              border: "1px solid rgba(56, 189, 248, 0.24)",
              boxShadow:
                "0 28px 70px -12px rgba(2, 6, 20, 0.65), 0 0 45px -10px rgba(22, 87, 255, 0.35)",
              position: "relative",
              overflow: "hidden",
              padding: "clamp(2rem, 3.5vw, 2.85rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "630px",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            {/* ── Upper-Right 4K Threat Analyst Photo in SOC with Seamless Fade ── */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "60%",
                height: "65%",
                pointerEvents: "none",
                zIndex: 0,
                overflow: "hidden",
              }}
            >
              <img
                src={analystImg}
                alt={critical.imageAlt}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center right",
                  opacity: 0.88,
                  maskImage:
                    "radial-gradient(ellipse at 80% 28%, black 48%, rgba(0,0,0,0.4) 68%, transparent 88%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at 80% 28%, black 48%, rgba(0,0,0,0.4) 68%, transparent 88%)",
                }}
              />
              {/* Extra gradient edge softener */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to right, #04091a 12%, rgba(4, 9, 26, 0.55) 45%, transparent 100%), linear-gradient(to bottom, transparent 65%, #04091a 100%)",
                }}
              />
            </div>

            {/* ── Bottom Dotted Sine-Wave Mesh Ribbon inside Card ── */}
            <CardDottedWaveCanvas reduceMotion={reduceMotion} />

            {/* ── Content Container (z-index 1) ── */}
            <div style={{ position: "relative", zIndex: 1 }}>
              {/* Title: Why Cybersecurity is Critical */}
              <h2
                style={{
                  fontSize: "clamp(2rem, 3.2vw, 2.85rem)",
                  fontWeight: 600,
                  color: "#ffffff",
                  lineHeight: 1.15,
                  letterSpacing: "-0.035em",
                  fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  margin: "0 0 1.25rem 0",
                }}
              >
                {critical.headingLines[0] + " "}<br />
                {critical.headingLines[1] + " "}<span style={{ color: "#38bdf8" }}>{critical.headingAccent}</span>
              </h2>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.7,
                  color: "rgba(226, 232, 240, 0.8)",
                  maxWidth: "29rem",
                  margin: "0 0 2.5rem 0",
                }}
              >
                {critical.description}
              </p>

              {/* ── Stats Row (3 Metrics) ── */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1.5rem",
                  marginBottom: "2.75rem",
                  alignItems: "start",
                }}
                className="cyber-stats-row"
              >
                {/* Stat 1: 68% */}
                <div>
                  <div
                    style={{
                      fontSize: "clamp(1.85rem, 2.5vw, 2.4rem)",
                      fontWeight: 600,
                      color: "#ffffff",
                      fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "0.45rem",
                    }}
                  >
                    {critical.stats[0].value}
                  </div>
                  {/* Subtle royal blue underline bar */}
                  <div
                    style={{
                      width: 36,
                      height: 2.5,
                      background: "#1657ff",
                      marginBottom: "0.6rem",
                      borderRadius: 1,
                    }}
                  />
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      lineHeight: 1.45,
                    }}
                  >
                    {critical.stats[0].lines[0]}
                    <br />
                    {critical.stats[0].lines[1]}
                  </div>
                </div>

                {/* Stat 2: 4.2 hrs */}
                <div>
                  <div
                    style={{
                      fontSize: "clamp(1.85rem, 2.5vw, 2.4rem)",
                      fontWeight: 600,
                      color: "#ffffff",
                      fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "0.45rem",
                    }}
                  >
                    {critical.stats[1].value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      lineHeight: 1.45,
                      marginTop: "1.25rem",
                    }}
                  >
                    {critical.stats[1].lines[0]}
                    <br />
                    {critical.stats[1].lines[1]}
                  </div>
                </div>

                {/* Stat 3: ₹12.7 Cr */}
                <div>
                  <div
                    style={{
                      fontSize: "clamp(1.85rem, 2.5vw, 2.4rem)",
                      fontWeight: 600,
                      color: "#ffffff",
                      fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "0.45rem",
                    }}
                  >
                    {critical.stats[2].value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      lineHeight: 1.45,
                      marginTop: "1.25rem",
                    }}
                  >
                    {critical.stats[2].lines[0]}
                    <br />
                    {critical.stats[2].lines[1]}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Sub-section: The Impact Goes Beyond IT ── */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                paddingTop: "1.75rem",
              }}
            >
              <h4
                style={{
                  fontSize: "0.96rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  letterSpacing: "-0.015em",
                  margin: "0 0 1rem 0",
                }}
              >
                The Impact Goes Beyond IT
              </h4>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "1rem",
                }}
                className="cyber-impact-grid"
              >
                {impacts.map((text, idx) => (
                  <div
                    key={idx}
                    style={{
                      fontSize: "0.76rem",
                      lineHeight: 1.48,
                      color: "#cbd5e1",
                      paddingRight: idx < 3 ? "0.6rem" : "0",
                      borderRight: idx < 3 ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
                    }}
                    className="cyber-impact-item"
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ══════════════════════════════════════════════════════════
              RIGHT CARD: WHY CHOOSE OASYS (Light Panel)
              ══════════════════════════════════════════════════════════ */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 34 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? {} : { y: -6, transition: { duration: 0.28 } }}
            style={{
              background: "linear-gradient(155deg, #ffffff 0%, #fbfdff 100%)",
              borderRadius: "24px",
              border: "1px solid rgba(220, 227, 238, 0.95)",
              boxShadow:
                "0 26px 65px -12px rgba(15, 23, 42, 0.12), 0 0 35px -5px rgba(22, 87, 255, 0.14)",
              position: "relative",
              overflow: "hidden",
              padding: "clamp(2rem, 3.5vw, 2.85rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "630px",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            {/* ── Right-Side 4K Oasys Corporate Headquarters Building Photo ── */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "48%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 0,
                overflow: "hidden",
                borderTopRightRadius: "24px",
                borderBottomRightRadius: "24px",
              }}
            >
              <img
                src={buildingImg}
                alt={choose.imageAlt}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center right",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 22%, black 60%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 22%, black 60%)",
                }}
              />
              {/* Warm golden sunburst glow at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-10%",
                  right: "10%",
                  width: 220,
                  height: 220,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(251, 191, 36, 0.35) 0%, transparent 70%)",
                  filter: "blur(42px)",
                }}
              />
            </div>

            {/* ── Content Container (z-index 1) ── */}
            <div style={{ position: "relative", zIndex: 1, maxWidth: "34rem" }}>
              {/* Title: Why Choose Oasys */}
              <h2
                style={{
                  fontSize: "clamp(2rem, 3.2vw, 2.85rem)",
                  fontWeight: 600,
                  color: "#0b1220",
                  lineHeight: 1.15,
                  letterSpacing: "-0.035em",
                  fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  margin: "0 0 1.25rem 0",
                }}
              >
                {choose.headingLine + " "}<span style={{ color: "#1657ff" }}>{choose.headingAccent}</span>
              </h2>

              {/* Intro Paragraph */}
              <p
                style={{
                  fontSize: "0.88rem",
                  lineHeight: 1.68,
                  color: "#5b6472",
                  marginBottom: "2.25rem",
                }}
              >
                {choose.description}
              </p>

              {/* ── 5 Key Advantage Items with Vibrant Electric Blue Vertical Bars ── */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                {oasysAdvantages.map((adv, idx) => (
                  <motion.div
                    key={adv.title}
                    initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
                    style={{
                      borderLeft: "3px solid #1657ff",
                      paddingLeft: "14px",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        color: "#0b1220",
                        fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        margin: "0 0 0.25rem 0",
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {adv.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.78rem",
                        lineHeight: 1.5,
                        color: "#64748b",
                        margin: 0,
                      }}
                    >
                      {adv.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .cyber-why-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .cyber-stats-row {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .cyber-impact-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.25rem !important;
          }
          .cyber-impact-item {
            border-right: none !important;
            padding-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
