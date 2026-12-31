/* ── Shared components ─────────────────────────────────────── */
export function Shell({ children, style = {} }) {
  return (
    <div style={{ width: "min(100% - 2rem, 1240px)", marginInline: "auto", ...style }}>
      {children}
    </div>
  );
}
