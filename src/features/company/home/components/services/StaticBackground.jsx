
/* ─── Static premium background ─────────────────────────────────── */
export function StaticBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #F7F9FC 0%, #EEF2F8 55%, #F7F9FC 100%)",
        }}
      />
      <div
        className="absolute"
        style={{
          top: "-10%",
          left: "-8%",
          width: 560,
          height: 560,
          background:
            "radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: 640,
          height: 640,
          background:
            "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
}
