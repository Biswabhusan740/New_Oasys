/* ── Shell Container ────────────────────────────────────────── */
export function Shell({ children, style = {} }) {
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
