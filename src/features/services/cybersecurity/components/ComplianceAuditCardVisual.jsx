import { processContent } from "./cyberProcess.data";

/* ── Realistic 4K Compliance Audit Document Card (Phase 05) ──── */
export function ComplianceAuditCardVisual() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #091326 0%, #0d1e3d 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "1rem",
      }}
    >
      {/* Background ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 70%)",
          filter: "blur(25px)",
        }}
      />

      {/* Realistic Clipboard Sheet */}
      <div
        style={{
          position: "relative",
          width: "92%",
          background: "#ffffff",
          borderRadius: "8px",
          padding: "1.25rem 1.15rem 1.15rem 1.15rem",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
          transform: "rotate(1.5deg)",
        }}
      >
        {/* Silver metal clip at top */}
        <div
          style={{
            position: "absolute",
            top: -10,
            left: "50%",
            transform: "translateX(-50%)",
            width: "55px",
            height: "16px",
            background: "linear-gradient(180deg, #94a3b8 0%, #64748b 100%)",
            borderRadius: "4px 4px 2px 2px",
            border: "1px solid #cbd5e1",
            boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 20, height: 3, background: "#334155", borderRadius: 2 }} />
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "#0f172a",
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            textAlign: "center",
            borderBottom: "1.5px solid #e2e8f0",
            paddingBottom: "0.5rem",
            marginBottom: "0.65rem",
            letterSpacing: "-0.01em",
          }}
        >
          {processContent.complianceCard.title}
        </div>

        {/* Checklist */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          {processContent.complianceCard.checklist.map((label) => ({ label, checked: true })).map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                fontSize: "0.74rem",
                fontWeight: 700,
                color: "#1e293b",
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              }}
            >
              <div
                style={{
                  width: 15,
                  height: 15,
                  borderRadius: "3px",
                  background: "#22c55e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: "10px",
                  fontWeight: 600,
                  boxShadow: "0 1px 3px rgba(34, 197, 94, 0.4)",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Diagonal Executive Pen */}
        <div
          style={{
            position: "absolute",
            right: "-12px",
            bottom: "8px",
            width: "75px",
            height: "6px",
            background: "linear-gradient(90deg, #0f172a 0%, #334155 70%, #94a3b8 100%)",
            borderRadius: "999px",
            transform: "rotate(-32deg)",
            boxShadow: "2px 4px 8px rgba(0,0,0,0.35)",
            border: "0.5px solid rgba(255,255,255,0.4)",
          }}
        />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FOCUSED DETAIL MODAL (Opens on Card Click or Inspect)
   ══════════════════════════════════════════════════════════════════ */
