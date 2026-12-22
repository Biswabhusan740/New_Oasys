import { memo } from "react";
function SectionLabelImpl({ children }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "10px",
      fontFamily: "var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif)", fontSize: "10px", fontWeight: 600,
      letterSpacing: "0.24em", textTransform: "uppercase",
      color: "#0088C8", marginBottom: "18px",
    }}>
      <span style={{ display: "inline-block", width: "18px", height: "1px", background: "currentColor" }} />
      {children}
    </span>
  );
}

export const SectionLabel = memo(SectionLabelImpl);