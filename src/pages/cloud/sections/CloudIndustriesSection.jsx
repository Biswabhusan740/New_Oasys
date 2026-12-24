import { useState, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/* ── 4K Photorealistic Enterprise Photography ──────────────── */
import govImg from "@/assets/images/cybersecurity/industries/industry-government.webp";
import bankImg from "@/assets/images/cybersecurity/industries/industry-banking.webp";
import healthImg from "@/assets/images/cybersecurity/industries/industry-healthcare.webp";
import mfgImg from "@/assets/images/cybersecurity/industries/industry-manufacturing.webp";
import eduImg from "@/assets/images/cybersecurity/industries/industry-education.webp";
import itImg from "@/assets/images/cybersecurity/industries/industry-software.webp";

/* ── Dotted Sine-Wave Mesh Ribbon Canvas (Bottom) ──────────── */
function DottedWaveCanvas({ reduceMotion }) {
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

      const numWaves = 8;
      const stepX = 9;

      for (let w = 0; w < numWaves; w++) {
        const waveProgress = w / (numWaves - 1);
        const baseY = displayH * 0.45 + (waveProgress - 0.5) * (displayH * 0.4);
        const amp = 14 + (w % 3) * 11 + Math.sin(phase * 0.5 + w) * 4;
        const freq = 0.0035 + w * 0.0004;
        const wavePhase = phase + w * 0.48;

        const colors = [
          "rgba(22, 87, 255, ",
          "rgba(59, 130, 246, ",
          "rgba(79, 209, 255, ",
          "rgba(37, 99, 235, ",
          "rgba(96, 165, 250, ",
          "rgba(22, 87, 255, ",
          "rgba(147, 197, 253, ",
          "rgba(59, 130, 246, ",
        ];
        const baseColor = colors[w % colors.length];

        for (let x = 0; x <= displayW; x += stepX) {
          const envelope = Math.sin((x / displayW) * Math.PI);
          const y = baseY + Math.sin(x * freq + wavePhase) * amp * (0.35 + envelope * 0.65);
          const dotRadius = 1.25 + (w % 2 === 0 ? 0.35 : 0);
          const alpha = (0.22 + 0.55 * (1 - Math.abs(waveProgress - 0.5) * 1.5)) * Math.max(0.1, envelope);

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `${baseColor}${Math.min(1, Math.max(0, alpha))})`;
          ctx.fill();
        }
      }

      ctx.restore();

      if (!reduceMotion) {
        phase += 0.008;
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
        height: "170px",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ── Industry Data ─────────────────────────────────────────── */
const cloudIndustries = [
  {
    title: "Government & Public Sector",
    description: "Compliant Indian cloud setups, data center upgrades, and reliable citizen portals.",
    image: govImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M4 32h28" stroke="#1657ff" strokeWidth="2" strokeLinecap="round" />
        <path d="M7 32V18h22v14" stroke="#1657ff" strokeWidth="1.8" />
        <path d="M12 21v8M18 21v8M24 21v8" stroke="#1657ff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M4 18l14-9 14 9H4z" stroke="#1657ff" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Banking &\nFinancial Services",
    description: "PCI-DSS compliant banking platforms, fast transactions, and real-time fraud monitoring.",
    image: bankImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <ellipse cx="14" cy="11" rx="8" ry="3.5" stroke="#1657ff" strokeWidth="1.8" />
        <path d="M6 11v6c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-6" stroke="#1657ff" strokeWidth="1.8" />
        <path d="M6 17v6c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-6" stroke="#1657ff" strokeWidth="1.8" />
        <ellipse cx="23" cy="18" rx="7" ry="3" stroke="#1657ff" strokeWidth="1.7" />
        <path d="M16 18v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" stroke="#1657ff" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title: "Healthcare &\nLife Sciences",
    description: "HIPAA-ready patient data platforms, medical device connectivity, and secure health records.",
    image: healthImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M18 31s-13-8.2-13-17c0-4.4 3.6-8 8-8 3.2 0 6 1.8 7.3 4.5C21.7 7.8 24.5 6 27.7 6c4.4 0 8 3.6 8 8 0 8.8-13 17-13 17z" stroke="#1657ff" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M7.5 15.5h6l2.5-5 4 10 2.5-5h6" stroke="#1657ff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Manufacturing &\nIndustry 4.0",
    description: "Connected factory gateways, equipment health tracking, and real-time supply chain sync.",
    image: mfgImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M5 30V15l9 5.5V15l9 5.5V9l8 5v16H5z" stroke="#1657ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 24h3v6h-3v-6zM17 24h3v6h-3v-6zM24 24h3v6h-3v-6z" fill="#1657ff" opacity="0.65" />
      </svg>
    ),
  },
  {
    title: "Education &\nDigital Campuses",
    description: "Scalable online exam systems, campus portals, and research computing clusters.",
    image: eduImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M3 14l15-7 15 7-15 7-15-7z" stroke="#1657ff" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 16.5v8c0 3.5 4.5 6.5 10 6.5s10-3 10-6.5v-8" stroke="#1657ff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Software &\nSaaS Enterprises",
    description: "Multi-region SaaS hosting, auto-scaling Kubernetes clusters, and fast edge APIs.",
    image: itImg,
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M12 11l-7 7 7 7" stroke="#1657ff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 11l7 7-7 7" stroke="#1657ff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 9l-4 18" stroke="#1657ff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

/* ── Precision Industry Card ────────────────────────────────── */
function IndustryCard({ industry, index, inView, reduceMotion }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: 0.08 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: "22px",
        border: hovered ? "1px solid rgba(22, 87, 255, 0.35)" : "1px solid #e2e8f0",
        boxShadow: hovered
          ? "0 22px 48px -10px rgba(22, 87, 255, 0.18), 0 6px 16px -4px rgba(15, 23, 42, 0.06)"
          : "0 10px 30px -6px rgba(15, 23, 42, 0.07), 0 2px 8px -2px rgba(15, 23, 42, 0.03)",
        transform: hovered && !reduceMotion ? "translateY(-6px)" : "translateY(0)",
        transition: "transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.32s ease, border-color 0.32s ease",
        display: "grid",
        gridTemplateColumns: "1.06fr 0.94fr",
        overflow: "hidden",
        position: "relative",
        minHeight: "248px",
      }}
      className="cloud-industry-card"
    >
      {/* Left Content Half */}
      <div
        style={{
          padding: "1.65rem 1.15rem 1.5rem 1.65rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        <div>
          {/* Blue Outline Icon */}
          <div
            style={{
              marginBottom: "0.85rem",
              display: "flex",
              alignItems: "center",
              transform: hovered && !reduceMotion ? "scale(1.05)" : "scale(1)",
              transition: "transform 0.25s ease",
            }}
          >
            {industry.icon}
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: 800,
              color: "#0b1220",
              lineHeight: 1.22,
              letterSpacing: "-0.025em",
              fontFamily: "'Space Grotesk', sans-serif",
              margin: "0 0 0.5rem 0",
              whiteSpace: "pre-line",
            }}
          >
            {industry.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: "0.82rem",
              lineHeight: 1.55,
              color: "#556987",
              margin: 0,
            }}
          >
            {industry.description}
          </p>
        </div>

      </div>

      {/* Right Image Half with Swooping Curve & Electric Blue Stroke */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderTopRightRadius: "22px",
          borderBottomRightRadius: "22px",
          borderBottomLeftRadius: "72px",
        }}
        className="cloud-industry-img-cradle"
      >
        <img
          src={industry.image}
          alt={industry.title.replace("\n", " ")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered && !reduceMotion ? "scale(1.09)" : "scale(1)",
            transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />

        {/* Signature Blue Gradient Wash */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(22, 87, 255, 0.38) 0%, rgba(22, 87, 255, 0.12) 35%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        {/* Electric Blue Accent Stroke Along Bottom-Left Curve */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderBottomLeftRadius: "72px",
            borderLeft: "3.5px solid #1657ff",
            borderBottom: "4px solid #1657ff",
            pointerEvents: "none",
            filter: "drop-shadow(0 0 8px rgba(22, 87, 255, 0.5))",
          }}
        />
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ENTERPRISE INDUSTRY CLOUD SOLUTIONS SECTION
   ══════════════════════════════════════════════════════════════════ */
export default function CloudIndustriesSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="industries"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fbfdff 40%, #f4f8fe 80%, #eef5fc 100%)",
        paddingBlock: "clamp(5.5rem, 8.5vw, 8.5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Bottom Undulating Dotted Sine-Wave Mesh Ribbon Canvas ── */}
      <DottedWaveCanvas reduceMotion={reduceMotion} />

      <div
        style={{
          width: "min(100% - 3rem, 1340px)",
          marginInline: "auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Section Header */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "48rem",
            marginInline: "auto",
            marginBottom: "3.75rem",
          }}
        >
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.3rem, 4.2vw, 3.6rem)",
              fontWeight: 800,
              color: "#0b1220",
              letterSpacing: "-0.035em",
              lineHeight: 1.12,
              fontFamily: "'Space Grotesk', sans-serif",
              margin: "0 0 1rem 0",
            }}
          >
            Cloud Solutions by <span style={{ color: "#1657ff" }}>Industry</span>
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: "1.05rem",
              lineHeight: 1.68,
              color: "#5b6472",
              margin: "0 auto",
            }}
          >
            Reliable cloud setups tailored to industry compliance rules,
            data sovereignty mandates, and extreme throughput requirements.
          </motion.p>
        </div>

        {/* ── 3×2 Industry Cards Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.75rem",
          }}
          className="cloud-industry-grid"
        >
          {cloudIndustries.map((industry, idx) => (
            <IndustryCard
              key={industry.title}
              industry={industry}
              index={idx}
              inView={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .cloud-industry-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 720px) {
          .cloud-industry-grid {
            grid-template-columns: 1fr !important;
          }
          .cloud-industry-card {
            grid-template-columns: 1fr !important;
          }
          .cloud-industry-img-cradle {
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

