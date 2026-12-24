import { useState, useRef, useEffect } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import PrecisionManufacturingRoundedIcon from "@mui/icons-material/PrecisionManufacturingRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";

const INDUSTRY_MUI_ICONS = {
  government: AccountBalanceRoundedIcon,
  banking: AccountBalanceWalletRoundedIcon,
  healthcare: LocalHospitalRoundedIcon,
  manufacturing: PrecisionManufacturingRoundedIcon,
  education: SchoolRoundedIcon,
  software: CodeRoundedIcon,
};

/* ── 4K Photorealistic Enterprise Cybersecurity Images ──────── */
import govImg from "@/assets/images/cybersecurity/industries/industry-government.webp";
import bankImg from "@/assets/images/cybersecurity/industries/industry-banking.webp";
import healthImg from "@/assets/images/cybersecurity/industries/industry-healthcare.webp";
import mfgImg from "@/assets/images/cybersecurity/industries/industry-manufacturing.webp";
import eduImg from "@/assets/images/cybersecurity/industries/industry-education.webp";
import itImg from "@/assets/images/cybersecurity/industries/industry-software.webp";

/* ── Shell Container ────────────────────────────────────────── */
function Shell({ children, style = {} }) {
  return (
    <div
      style={{
        width: "min(100% - 3rem, 1280px)",
        marginInline: "auto",
        position: "relative",
        zIndex: 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   DOTTED WAVE MESH CANVAS (Bottom particle wave ribbon)
   Matches the exact undulating sine-wave particle mesh from screenshot
   ══════════════════════════════════════════════════════════════════ */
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

    /* Render undulating sine-wave particle streams */
    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, width, height);

      const displayW = width / dpr;
      const displayH = height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      /* 9 interwoven sine waves with varying amplitudes, frequencies, and vertical offsets */
      const numWaves = 8;
      const stepX = 9; // spacing between dots in px

      for (let w = 0; w < numWaves; w++) {
        const waveProgress = w / (numWaves - 1);
        const baseY = displayH * 0.45 + (waveProgress - 0.5) * (displayH * 0.4);
        const amp = 14 + (w % 3) * 11 + Math.sin(phase * 0.5 + w) * 4;
        const freq = 0.0035 + (w * 0.0004);
        const wavePhase = phase + w * 0.48;

        // Color variation across waves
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
          // Sine wave calculation
          const envelope = Math.sin((x / displayW) * Math.PI); // fades slightly at extreme left and right
          const y = baseY + Math.sin(x * freq + wavePhase) * amp * (0.35 + envelope * 0.65);

          // Dot size & opacity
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

/* ══════════════════════════════════════════════════════════════════
   ARCHITECTURAL VECTOR WAVE BACKGROUND
   Replicates the top-left swooping ribbon curves and corner accents
   ══════════════════════════════════════════════════════════════════ */
function VectorCurvesBackground() {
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
      {/* ── Top-Left: Elegant Flowing Bezier Wave Lines ── */}
      <svg
        viewBox="0 0 900 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "55%",
          maxWidth: "850px",
          height: "auto",
          opacity: 0.85,
        }}
      >
        <defs>
          <linearGradient id="curveGrad1" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#4fd1ff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="curveGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4fd1ff" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#1657ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4fd1ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="curveGrad3" x1="0%" y1="0%" x2="100%" y2="60%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Primary sweeping curve 1 */}
        <path
          d="M -40 20 C 180 30, 290 190, 480 140 C 650 95, 760 210, 920 160"
          stroke="url(#curveGrad1)"
          strokeWidth="1.8"
        />

        {/* Parallel sweeping curve 2 */}
        <path
          d="M -60 70 C 160 85, 270 240, 460 190 C 630 145, 740 260, 900 210"
          stroke="url(#curveGrad2)"
          strokeWidth="1.3"
        />

        {/* Higher subtle swooping curve 3 */}
        <path
          d="M -20 -15 C 200 -5, 320 140, 510 90 C 680 45, 790 160, 940 110"
          stroke="url(#curveGrad3)"
          strokeWidth="1.2"
        />

        {/* Delicate inner accent curve */}
        <path
          d="M 0 120 C 140 135, 250 280, 430 235 C 590 195, 710 300, 860 260"
          stroke="url(#curveGrad1)"
          strokeWidth="0.9"
          strokeDasharray="4 6"
          opacity="0.6"
        />
      </svg>

      {/* ── Top-Right: Swooping Upper-Right Framing Curve ── */}
      <svg
        viewBox="0 0 650 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "42%",
          maxWidth: "600px",
          height: "auto",
          opacity: 0.8,
        }}
      >
        <defs>
          <linearGradient id="curveRightGrad1" x1="100%" y1="0%" x2="0%" y2="90%">
            <stop offset="0%" stopColor="#1657ff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#4fd1ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1657ff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="curveRightGrad2" x1="100%" y1="10%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#1657ff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#4fd1ff" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <path
          d="M 680 40 C 480 50, 390 190, 220 150 C 90 120, 10 230, -80 190"
          stroke="url(#curveRightGrad1)"
          strokeWidth="1.6"
        />
        <path
          d="M 700 95 C 510 110, 420 240, 250 200 C 120 170, 30 280, -60 240"
          stroke="url(#curveRightGrad2)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Subtle Right-Center Accent Wave */}
      <svg
        viewBox="0 0 400 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          top: "30%",
          right: 0,
          width: "25%",
          maxWidth: "350px",
          height: "auto",
          opacity: 0.6,
        }}
      >
        <path
          d="M 420 80 C 260 140, 220 320, 360 480"
          stroke="url(#curveRightGrad1)"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CYBERSECURITY — INDUSTRIES WE SERVE DATA
   3D Procedural Animated Cyber Emblems (Zero flat 2D icons)
   ══════════════════════════════════════════════════════════════════ */
const cyberIndustries = [
  {
    type: "government",
    title: "Government",
    description: "Secure, compliant and resilient digital ecosystems for public services.",
    image: govImg,
  },
  {
    type: "banking",
    title: "Banking &\nFinancial Services",
    description: "Strengthen digital trust with end-to-end security and fraud resilience.",
    image: bankImg,
  },
  {
    type: "healthcare",
    title: "Healthcare",
    description: "Protect critical data and ensure uninterrupted, compliant care delivery.",
    image: healthImg,
  },
  {
    type: "manufacturing",
    title: "Manufacturing",
    description: "Secure connected operations across IT, OT and supply chains.",
    image: mfgImg,
  },
  {
    type: "education",
    title: "Education",
    description: "Enable a safe and resilient digital learning environment for institutions.",
    image: eduImg,
  },
  {
    type: "software",
    title: "IT & Software",
    description: "Build secure, scalable and future-ready digital products and platforms.",
    image: itImg,
  },
];

/* ══════════════════════════════════════════════════════════════════
   PRECISION INDUSTRY CARD (Matches screenshot exactly)
   • 50/50 split
   • Left: Icon, Title, Description, Circular Arrow Button
   • Right: 4K Image with swooping bottom-left curve & electric blue stroke
   ══════════════════════════════════════════════════════════════════ */
function CyberIndustryCard({ industry, index, inView, reduceMotion }) {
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
      className="cyber-industry-card"
      style={{
        background: "#ffffff",
        borderRadius: "22px",
        border: hovered
          ? "1px solid rgba(22, 87, 255, 0.35)"
          : "1px solid #e2e8f0",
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
    >
      {/* ── Left Content Half ── */}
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
          {/* Top Material UI Icon */}
          <div style={{ marginBottom: "0.95rem" }}>
            {(() => {
              const IconComponent = INDUSTRY_MUI_ICONS[industry.type] || AccountBalanceRoundedIcon;
              return (
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: hovered ? "#0085B8" : "rgba(0, 133, 184, 0.1)",
                    color: hovered ? "#FFFFFF" : "#0085B8",
                    border: "1px solid rgba(0, 133, 184, 0.2)",
                    transition: "background 0.25s ease, color 0.25s ease",
                  }}
                >
                  <IconComponent sx={{ fontSize: 22 }} />
                </div>
              );
            })()}
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "#0b1220",
              lineHeight: 1.22,
              letterSpacing: "-0.025em",
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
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

      {/* ── Right Image Half with Swooping Cutout & Electric Blue Curve ── */}
      <div
        className="industry-image-cradle"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderTopRightRadius: "22px",
          borderBottomRightRadius: "22px",
          /* The iconic sculpted swooping curve on bottom-left */
          borderBottomLeftRadius: "72px",
        }}
      >
        {/* Photorealistic 4K Image */}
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

        {/* Subtle Signature Blue Gradient Wash on Bottom-Left */}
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
   MAIN INDUSTRIES WE SERVE COMPONENT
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
            Industries We <span style={{ color: "#1657ff" }}>Serve</span>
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
            Mission-critical cybersecurity architectures tailored to industry-specific regulatory frameworks and evolving threat landscapes.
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
