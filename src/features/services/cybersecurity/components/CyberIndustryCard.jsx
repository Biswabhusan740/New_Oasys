import { useState } from "react";
import { motion } from "motion/react";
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

export function CyberIndustryCard({ industry, index, inView, reduceMotion }) {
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
