import { useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/* ── 4K Photorealistic Generated Enterprise Assets ──────────── */
import analystImg from "@/assets/images/cybersecurity/why-threat-analyst.webp";
import buildingImg from "@/assets/images/cybersecurity/why-oasys-hq.webp";

/* ── Bottom Dotted Wave Mesh for Left Card ─────────────────── */
function CardDottedWaveCanvas({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let phase = 0;
    let width = (canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1));
    let height = (canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
      height = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, width, height);
      const displayW = width / dpr;
      const displayH = height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      const numWaves = 7;
      const stepX = 7;

      for (let w = 0; w < numWaves; w++) {
        const waveProgress = w / (numWaves - 1);
        const baseY = displayH * 0.55 + (waveProgress - 0.5) * (displayH * 0.45);
        const amp = 10 + (w % 3) * 7 + Math.sin(phase * 0.5 + w) * 3;
        const freq = 0.005 + w * 0.0006;
        const wavePhase = phase + w * 0.5;

        const colors = [
          "rgba(22, 87, 255, ",
          "rgba(56, 189, 248, ",
          "rgba(79, 209, 255, ",
          "rgba(37, 99, 235, ",
          "rgba(96, 165, 250, ",
        ];
        const baseColor = colors[w % colors.length];

        for (let x = 0; x <= displayW; x += stepX) {
          const envelope = Math.sin((x / displayW) * Math.PI);
          const y = baseY + Math.sin(x * freq + wavePhase) * amp * (0.35 + envelope * 0.65);
          const dotRadius = 1.1 + (w % 2 === 0 ? 0.3 : 0);
          const alpha = (0.2 + 0.6 * (1 - Math.abs(waveProgress - 0.5) * 1.5)) * Math.max(0.1, envelope);

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `${baseColor}${Math.min(1, Math.max(0, alpha))})`;
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reduceMotion) {
        phase += 0.009;
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "115px",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════
   POWERFUL SECTION BACKGROUND
   Dynamic multi-stop gradient, glowing radial aurora orbs,
   architectural micro-grid, and sweeping bezier light ribbons
   ══════════════════════════════════════════════════════════════════ */
function PowerfulSectionBackground({ reduceMotion }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* ── Base High-Impact Gradient Canvas ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(168deg, #edf4ff 0%, #d8e8fe 22%, #e2effe 50%, #d3e5fe 78%, #edf5ff 100%)",
        }}
      />

      {/* ── Glowing Aurora Orb 1: Deep Cobalt Halo behind Left Card ── */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 35, -25, 0],
                y: [0, -30, 25, 0],
                scale: [1, 1.15, 0.95, 1],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "620px",
          height: "620px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(22, 87, 255, 0.32) 0%, rgba(22, 87, 255, 0.12) 45%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* ── Glowing Aurora Orb 2: Luminous Cyan Halo behind Right Card ── */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -40, 30, 0],
                y: [0, 35, -25, 0],
                scale: [1, 0.92, 1.14, 1],
              }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "18%",
          right: "4%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(99, 102, 241, 0.1) 45%, transparent 70%)",
          filter: "blur(95px)",
        }}
      />

      {/* ── Glowing Floor Wash ── */}
      <div
        style={{
          position: "absolute",
          bottom: "-5%",
          left: "25%",
          width: "50%",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(79, 209, 255, 0.22) 0%, transparent 70%)",
          filter: "blur(75px)",
        }}
      />

      {/* ── Precision Blueprint Micro-Dot Matrix with Vignette Mask ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(22, 87, 255, 0.16) 1.2px, transparent 1.2px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
          opacity: 0.85,
        }}
      />

      {/* ── Sweeping Architectural Vector Wave Ribbons ── */}
      <svg
        viewBox="0 0 1400 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "5%",
          left: 0,
          width: "100%",
          height: "auto",
          opacity: 0.75,
        }}
      >
        <defs>
          <linearGradient id="whyGradRibbon1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="whyGradRibbon2" x1="0%" y1="20%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4fd1ff" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#1657ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4fd1ff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <path
          d="M -60 220 C 280 120, 520 480, 840 320 C 1120 180, 1280 380, 1460 260"
          stroke="url(#whyGradRibbon1)"
          strokeWidth="1.8"
        />
        <path
          d="M -80 280 C 260 180, 500 540, 820 380 C 1100 240, 1260 440, 1440 320"
          stroke="url(#whyGradRibbon2)"
          strokeWidth="1.3"
        />
        <path
          d="M -40 160 C 300 60, 540 420, 860 260 C 1140 120, 1300 320, 1480 200"
          stroke="url(#whyGradRibbon1)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   WHY CYBERSECURITY IS CRITICAL & WHY CHOOSE OASYS
   • Left: Dark Panel with 4K Threat Analyst in SOC & bottom particle wave
   • Right: Light Panel with 4K Oasys Flagship Headquarters building
   • Powerful dynamic gradient background with backlit halos
   ══════════════════════════════════════════════════════════════════ */
export default function CyberWhySection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  /* 5 Pillars of the Oasys Advantage */
  const oasysAdvantages = [
    {
      title: "CMMI DEV/5 Certified",
      description: "Mature, globally benchmarked engineering processes with defense-grade security controls.",
    },
    {
      title: "24/7 Security Operations Center (SOC)",
      description: "Round-the-clock threat monitoring, detection and response by certified specialists.",
    },
    {
      title: "Domain Expertise",
      description: "Deep experience securing state portals, enterprise systems and large-scale digital workflows.",
    },
    {
      title: "Rapid Incident Response",
      description: "Guaranteed sub-hour breach containment and swift remediation with defined SLAs.",
    },
    {
      title: "Proactive Threat Intelligence",
      description: "Up-to-date regional threat intelligence protecting against emerging and zero-day attacks.",
    },
  ];

  /* 4 Impact Points for Left Card */
  const impacts = [
    "Service disruption & operational downtime",
    "Regulatory non-compliance (CERT-In, DPDP)",
    "Loss of citizen & stakeholder trust",
    "Financial, reputational & legal risks",
  ];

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
                alt="Cyber Threat Operations Center"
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
                Why Cybersecurity <br />
                is <span style={{ color: "#38bdf8" }}>Critical</span>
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
                Cyber intrusions and ransomware strikes have become systematic threats to
                organizational viability. The impact extends far beyond financial loss — it can
                disrupt public services, erode trust, and halt critical operations.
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
                    68%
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
                    Rise in cyberattacks
                    <br />
                    (India, YoY)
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
                    4.2 hrs
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      lineHeight: 1.45,
                      marginTop: "1.25rem",
                    }}
                  >
                    Avg. time to
                    <br />
                    respond to a breach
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
                    ₹12.7 Cr
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#94a3b8",
                      lineHeight: 1.45,
                      marginTop: "1.25rem",
                    }}
                  >
                    Avg. cost of a
                    <br />
                    major data breach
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
                alt="Oasys Flagship Corporate Headquarters"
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
                Why Choose <span style={{ color: "#1657ff" }}>Oasys</span>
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
                A CMMI DEV/5 certified government IT and enterprise transformation leader, Oasys
                embeds strong security governance into every system architecture we build and
                manage.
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
