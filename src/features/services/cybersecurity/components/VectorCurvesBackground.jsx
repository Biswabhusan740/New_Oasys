export function VectorCurvesBackground() {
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
