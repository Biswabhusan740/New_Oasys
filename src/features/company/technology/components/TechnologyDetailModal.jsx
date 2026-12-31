import { useEffect } from "react";
import { motion } from "motion/react";
import { TechLogo, TECH_THEMES } from "../TechLogos";
import { BLUE, INK, MUTED, stack, PHASES } from "../technology.constants";

/* ─────────────────────────────────────────────
   HIGH-IMPACT TECHNOLOGY DETAIL MODAL
   • Shows high-res picture, 3D emblem, and "Why We Use It"
   • Complete deployment context, tech stack, and key enterprise capabilities
   • Click outside card or press ESC to revert back to normal
───────────────────────────────────────────── */
export function TechnologyDetailModal({ card, onClose }) {
  const theme = TECH_THEMES[card.id] || TECH_THEMES.react;
  const phaseObj = PHASES.find((p) => p.id === card.phase) || { color: BLUE, label: card.phase };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(16px, 3vw, 32px)",
        background: "rgba(15, 23, 42, 0.55)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        cursor: "pointer",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 940,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: 24,
          boxShadow: "0 25px 70px -15px rgba(15, 23, 42, 0.3), 0 0 0 1px rgba(15, 23, 42, 0.08)",
          cursor: "default",
          position: "relative",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        }}
      >
        {/* LEFT COLUMN: High-Impact Picture & 3D Tech Emblem */}
        <div
          style={{
            position: "relative",
            minHeight: 380,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px",
            background: "#0b1220",
          }}
        >
          {/* Background Enterprise Picture */}
          <img
            src={card.img}
            alt={card.alt || card.label}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.7) saturate(1.1)",
            }}
          />

          {/* Cinematic Gradient Overlays */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(11, 18, 32, 0.5) 0%, rgba(11, 18, 32, 0.25) 50%, rgba(11, 18, 32, 0.95) 100%)`,
              pointerEvents: "none",
            }}
          />

          {/* Top: Lifecycle Phase Badge */}
          {/* Center: Glowing 3D Emblem */}
          <div
            style={{
              position: "relative",
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBlock: "auto",
              padding: "24px 0",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 170,
                height: 170,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${theme.glow} 0%, transparent 70%)`,
                filter: "blur(20px)",
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 2,
                filter: `drop-shadow(0 14px 24px ${theme.glow}) drop-shadow(0 4px 8px rgba(0,0,0,0.6))`,
              }}
            >
              <TechLogo id={card.id} size={92} />
            </div>
          </div>

          {/* Bottom Title on Picture */}
          <div style={{ position: "relative", zIndex: 5 }}>
            <h3
              style={{
                margin: "0 0 4px",
                fontSize: "1.8rem",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              {card.label}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: "0.85rem",
                color: "rgba(255, 255, 255, 0.8)",
                lineHeight: 1.4,
              }}
            >
              {card.caption}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Why We Use It & Architecture Content */}
        <div
          style={{
            padding: "clamp(24px, 4vw, 36px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#ffffff",
          }}
        >
          <div>
            {/* Header row with close button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                marginBottom: 16,
              }}
            >
              <button
                onClick={onClose}
                aria-label={stack.modal.closeAriaLabel}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "rgba(15, 23, 42, 0.06)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.85rem",
                  color: "#475569",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.12)";
                  e.currentTarget.style.transform = "scale(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.06)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ✕
              </button>
            </div>

            {/* Core Purpose / Headline Detail */}
            <h4
              style={{
                margin: "0 0 12px",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: INK,
                lineHeight: 1.4,
              }}
            >
              {card.detail}
            </h4>

            {/* Production Context: Why & Where It Is Used */}
            {card.deployment && (
              <div
                style={{
                  background: "rgba(0, 136, 200, 0.06)",
                  borderLeft: `3px solid ${BLUE}`,
                  borderRadius: "0 8px 8px 0",
                  padding: "10px 14px",
                  marginBottom: 18,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.82rem",
                    color: "#0f172a",
                    lineHeight: 1.5,
                  }}
                >
                  <strong style={{ color: BLUE }}>{stack.modal.deploymentLabel}</strong>
                  {card.deployment}
                </p>
              </div>
            )}

            {/* Tech Stack / Frameworks */}
            {card.frameworks && (
              <div style={{ marginBottom: 16 }}>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  {stack.modal.stackHeading}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {card.frameworks.split("·").map((fw, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        padding: "4px 10px",
                        background: "rgba(15, 23, 42, 0.05)",
                        borderRadius: 6,
                        color: "#334155",
                      }}
                    >
                      {fw.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Real World Applications / Uses */}
            {card.uses && card.uses.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  {stack.modal.applicationsHeading}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {card.uses.map((use, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 600,
                        padding: "4px 10px",
                        background: "rgba(0, 136, 200, 0.08)",
                        borderRadius: 9999,
                        color: BLUE,
                        border: "1px solid rgba(0, 136, 200, 0.2)",
                      }}
                    >
                      ✓ {use}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom dismissal hint */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingTop: 14,
              borderTop: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: MUTED,
                cursor: "pointer",
                transition: "color 0.18s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = INK)}
              onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
              onClick={onClose}
            >
              {stack.modal.dismissHint}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
