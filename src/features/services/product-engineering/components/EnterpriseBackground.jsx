export default function EnterpriseBackground() {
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
      <div style={{ position: "absolute", inset: 0, background: "#ffffff" }} />
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="arcGrad" x1="100%" y1="0%" x2="30%" y2="100%">
            <stop offset="0%" stopColor="#c8daf4" stopOpacity="1" />
            <stop offset="45%" stopColor="#ddeaf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f0f6ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arcGrad2" x1="100%" y1="0%" x2="40%" y2="80%">
            <stop offset="0%" stopColor="#b8ccec" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ddeaf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d4e4f4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#c8d8ec" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path
          d="M 1200 -80 Q 1600 100 1500 400 Q 1420 650 1100 820 L 1440 860 L 1440 -100 Z"
          fill="url(#arcGrad)"
        />
        <path
          d="M 1280 -60 Q 1580 160 1460 420 Q 1380 620 1120 780 L 1300 860 L 1440 860 L 1440 -100 Z"
          fill="url(#arcGrad2)"
        />
        <rect x="0" y="680" width="1440" height="180" fill="url(#floorGrad)" opacity="0.25" />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 60%, rgba(200,220,245,0.15) 0%, transparent 60%)",
        }}
      />
    </div>
  );
}
