import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { processContent } from "./cyberProcess.data";

export function PhaseDetailModal({ phase, phaseIndex, totalPhases, onClose, onPrev, onNext }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(3, 7, 18, 0.78)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(100%, 860px)",
          background: "#081226",
          borderRadius: "20px",
          border: "1px solid rgba(79, 209, 255, 0.3)",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.75), 0 0 50px rgba(22, 87, 255, 0.25)",
          overflow: "hidden",
          color: "#ffffff",
        }}
      >
        {/* Modal Header Bar */}
        <div
          style={{
            padding: "1.5rem 2rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "linear-gradient(90deg, rgba(22, 87, 255, 0.18) 0%, transparent 100%)",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.65rem",
                fontWeight: 600,
                color: "#ffffff",
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                margin: 0,
              }}
            >
              {phase.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239, 68, 68, 0.25)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)")}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "1.75rem 2rem", maxHeight: "72vh", overflowY: "auto" }}>
          <p style={{ fontSize: "0.98rem", lineHeight: 1.65, color: "rgba(226, 232, 240, 0.9)", margin: "0 0 1.75rem 0" }}>
            {phase.description}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "2rem" }} className="cyber-modal-grid">
            {/* Includes list */}
            <div>
              <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "#38bdf8", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 0.85rem 0", fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}>
                {processContent.modal.includesHeading}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {phase.includes.map((inc, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "start", gap: "0.65rem", fontSize: "0.84rem", color: "#cbd5e1", lineHeight: 1.5 }}>
                    <span style={{ color: "#38bdf8", fontWeight: 600, marginTop: "1px" }}>•</span>
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables list */}
            <div>
              <h4 style={{ fontSize: "0.85rem", fontWeight: 600, color: "#22c55e", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 0.85rem 0", fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}>
                {processContent.modal.deliverablesHeading}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {phase.deliverables.map((del, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "start", gap: "0.65rem", fontSize: "0.84rem", color: "#cbd5e1", lineHeight: 1.5 }}>
                    <span style={{ color: "#22c55e", fontWeight: 600, marginTop: "1px" }}>✓</span>
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Banner */}
          {phase.impact && (
            <div
              style={{
                marginTop: "1.75rem",
                padding: "1rem 1.25rem",
                borderRadius: "10px",
                background: "rgba(22, 87, 255, 0.12)",
                border: "1px solid rgba(79, 209, 255, 0.25)",
                fontSize: "0.84rem",
                color: "#93c5fd",
                lineHeight: 1.6,
              }}
            >
              <strong style={{ color: "#ffffff" }}>{processContent.modal.impactLabel + " "}</strong>
              {phase.impact}
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div
          style={{
            padding: "1.25rem 2rem",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(4, 9, 22, 0.6)",
          }}
        >
          {/* Previous / Next buttons */}
          <div style={{ display: "flex", gap: "0.65rem" }}>
            <button
              type="button"
              onClick={onPrev}
              style={{
                padding: "0.55rem 1rem",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {processContent.modal.previousLabel}
            </button>
            <button
              type="button"
              onClick={onNext}
              style={{
                padding: "0.55rem 1rem",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {processContent.modal.nextLabel}
            </button>
          </div>

          {/* Action CTA */}
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate(processContent.modal.cta.href);
            }}
            style={{
              padding: "0.65rem 1.4rem",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #1657ff 0%, #0070f3 100%)",
              border: "none",
              color: "#ffffff",
              fontSize: "0.84rem",
              fontWeight: 600,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(22, 87, 255, 0.4)",
            }}
          >
            {processContent.modal.cta.label}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN DELIVERY METHODOLOGY SECTION COMPONENT
   Matches exact layout from uploaded screenshot:
   • 5 Dark Cards in a horizontal row
   • Circular connector pills with chevron (>) between cards
   • Active card highlighting (blue border + shadow)
   • Interactive Progress Timeline Bar underneath
   • Fluid responsive stacking
   ══════════════════════════════════════════════════════════════════ */
