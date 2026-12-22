import { memo } from "react";

/**
 * CADBlueprintBackground
 * Pure vector SVG engineering blueprint overlay.
 * Features:
 * - Technical grid with major & minor graduation lines
 * - CAD dimension guides (horizontal & vertical extension lines with arrows and millimeter tolerances)
 * - Concentric technical circles, crosshairs, coordinate axes (X, Y, Z)
 * - Engineering labels, datum points, and ISO title block
 * Zero cartoon blobs, zero random floating particles — 100% authentic engineering aesthetic.
 */
function CADBlueprintBackgroundComponent({ mouseX = 0, mouseY = 0 }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 1,
      }}
    >
      <svg
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          inset: 0,
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Minor Grid: 20x20 */}
          <pattern
            id="cad-minor-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(22, 87, 255, 0.04)"
              strokeWidth="0.8"
            />
          </pattern>

          {/* Major Grid: 120x120 with crosshair corners */}
          <pattern
            id="cad-major-grid"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 120 0 L 0 0 0 120"
              fill="none"
              stroke="rgba(22, 87, 255, 0.085)"
              strokeWidth="1.2"
            />
            {/* Crosshair at intersections */}
            <path
              d="M -4 0 L 4 0 M 0 -4 L 0 4"
              stroke="rgba(22, 87, 255, 0.22)"
              strokeWidth="1.2"
            />
          </pattern>

          {/* Arrowhead marker */}
          <marker
            id="cad-arrow-start"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(22, 87, 255, 0.5)" />
          </marker>
          <marker
            id="cad-arrow-end"
            viewBox="0 0 10 10"
            refX="1"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(22, 87, 255, 0.5)" />
          </marker>
        </defs>

        {/* 1. Underlying Technical Grid Layers */}
        <rect width="100%" height="100%" fill="url(#cad-minor-grid)" />
        <rect width="100%" height="100%" fill="url(#cad-major-grid)" />

        {/* 2. Construction Lines & Centerlines (Dash-Dot-Dash Engineering Standards) */}
        <g stroke="rgba(22, 87, 255, 0.16)" strokeWidth="1" strokeDasharray="14 4 2 4">
          {/* Main Horizontal Centerline */}
          <line x1="0" y1="52%" x2="100%" y2="52%" />
          {/* Right Visual Column Centerline */}
          <line x1="72%" y1="0" x2="72%" y2="100%" />
          {/* Left Text Column Alignment Guide */}
          <line x1="28%" y1="0" x2="28%" y2="100%" />
        </g>

        {/* 3. CAD Dimension Guides & Technical Annotations (Right Side 3D Product Area) */}
        <g
          style={{
            fontFamily: "'Space Grotesk', monospace",
            fontSize: "10px",
            fill: "rgba(22, 87, 255, 0.7)",
            letterSpacing: "0.08em",
          }}
        >
          {/* Horizontal Dimension Arrow (Width: 210.00 mm) */}
          <g transform="translate(0, 0)">
            <line
              x1="58%"
              y1="22%"
              x2="88%"
              y2="22%"
              stroke="rgba(22, 87, 255, 0.35)"
              strokeWidth="1"
              markerStart="url(#cad-arrow-start)"
              markerEnd="url(#cad-arrow-end)"
            />
            {/* Extension lines */}
            <line x1="58%" y1="18%" x2="58%" y2="26%" stroke="rgba(22, 87, 255, 0.22)" strokeWidth="1" />
            <line x1="88%" y1="18%" x2="88%" y2="26%" stroke="rgba(22, 87, 255, 0.22)" strokeWidth="1" />
            <text x="73%" y="20%" textAnchor="middle" fontWeight="700">
              ↔ 210.00 mm ±0.02
            </text>
          </g>

          {/* Vertical Dimension Arrow (Height: 54.50 mm) */}
          <g transform="translate(0, 0)">
            <line
              x1="91%"
              y1="38%"
              x2="91%"
              y2="66%"
              stroke="rgba(22, 87, 255, 0.35)"
              strokeWidth="1"
              markerStart="url(#cad-arrow-start)"
              markerEnd="url(#cad-arrow-end)"
            />
            {/* Extension lines */}
            <line x1="88%" y1="38%" x2="93%" y2="38%" stroke="rgba(22, 87, 255, 0.22)" strokeWidth="1" />
            <line x1="88%" y1="66%" x2="93%" y2="66%" stroke="rgba(22, 87, 255, 0.22)" strokeWidth="1" />
            <text
              x="93.5%"
              y="53%"
              textAnchor="start"
              dominantBaseline="middle"
              fontWeight="700"
            >
              ↕ 54.50 mm
            </text>
          </g>

          {/* Drill Diameter Annotation (Fastener Boss) */}
          <g transform="translate(0, 0)">
            <polyline
              points="1140,240 1190,205 1250,205"
              fill="none"
              stroke="rgba(22, 87, 255, 0.3)"
              strokeWidth="1"
            />
            <circle cx="1140" cy="240" r="3" fill="#1657ff" />
            <text x="1255" y="202" fontWeight="700">
              ⌀ 4.20 mm THRU (M3 TORX)
            </text>
            <text x="1255" y="215" fill="rgba(100, 116, 139, 0.7)" fontSize="9px">
              DEPTH: 18.0 mm · C'BORE ⌀ 7.5
            </text>
          </g>

          {/* Concentric Technical Datum Circles */}
          <g transform="translate(0, 0)">
            <circle
              cx="72%"
              cy="52%"
              r="180"
              fill="none"
              stroke="rgba(22, 87, 255, 0.06)"
              strokeWidth="1"
            />
            <circle
              cx="72%"
              cy="52%"
              r="240"
              fill="none"
              stroke="rgba(22, 87, 255, 0.04)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {/* Angle Tick Marks around product */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="72%"
                y1="52%"
                x2="72%"
                y2="52%"
                stroke="rgba(22, 87, 255, 0.25)"
                strokeWidth="1.2"
                transform={`rotate(${deg}, 1040, 480) translate(0, -185)`}
              />
            ))}
          </g>

          {/* Coordinate Axis Origin Indicator [X, Y, Z] */}
          <g transform="translate(100, 720)">
            {/* Axis lines */}
            <line x1="0" y1="0" x2="45" y2="0" stroke="#ef4444" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="-45" stroke="#22c55e" strokeWidth="2" />
            <line x1="0" y1="0" x2="-28" y2="28" stroke="#3b82f6" strokeWidth="2" />
            <circle cx="0" cy="0" r="4" fill="#0f172a" />
            <text x="52" y="4" fill="#ef4444" fontWeight="800">X+</text>
            <text x="4" y="-48" fill="#22c55e" fontWeight="800">Y+</text>
            <text x="-42" y="36" fill="#3b82f6" fontWeight="800">Z+</text>
          </g>
        </g>

        {/* 4. Engineering Title Block (Lower Right Corner) */}
        <g transform="translate(0, 0)">
          <rect
            x="calc(100% - 320px)"
            y="calc(100% - 92px)"
            width="300"
            height="76"
            fill="rgba(255, 255, 255, 0.88)"
            stroke="rgba(22, 87, 255, 0.25)"
            strokeWidth="1.2"
            rx="4"
          />
          <line
            x1="calc(100% - 320px)"
            y1="calc(100% - 62px)"
            x2="calc(100% - 20px)"
            y2="calc(100% - 62px)"
            stroke="rgba(22, 87, 255, 0.18)"
            strokeWidth="1"
          />
          <line
            x1="calc(100% - 150px)"
            y1="calc(100% - 62px)"
            x2="calc(100% - 150px)"
            y2="calc(100% - 16px)"
            stroke="rgba(22, 87, 255, 0.18)"
            strokeWidth="1"
          />
          <text
            x="calc(100% - 308px)"
            y="calc(100% - 73px)"
            fontFamily="'Space Grotesk', sans-serif"
            fontSize="10px"
            fontWeight="800"
            fill="#0f172a"
            letterSpacing="0.08em"
          >
            OASYS ENG · AI INDUSTRIAL GATEWAY V4
          </text>
          <text
            x="calc(100% - 308px)"
            y="calc(100% - 47px)"
            fontFamily="'Space Grotesk', monospace"
            fontSize="8.5px"
            fill="#64748b"
            fontWeight="600"
          >
            TOLERANCE: ISO 2768-mK
          </text>
          <text
            x="calc(100% - 308px)"
            y="calc(100% - 29px)"
            fontFamily="'Space Grotesk', monospace"
            fontSize="8.5px"
            fill="#64748b"
            fontWeight="600"
          >
            MATERIAL: AL 6061-T6 BILLET
          </text>
          <text
            x="calc(100% - 138px)"
            y="calc(100% - 47px)"
            fontFamily="'Space Grotesk', monospace"
            fontSize="8.5px"
            fill="#1657ff"
            fontWeight="700"
          >
            CAD REV: 4.2.1
          </text>
          <text
            x="calc(100% - 138px)"
            y="calc(100% - 29px)"
            fontFamily="'Space Grotesk', monospace"
            fontSize="8.5px"
            fill="#16a34a"
            fontWeight="700"
          >
            ● DFM VALIDATED
          </text>
        </g>
      </svg>
    </div>
  );
}

export default memo(CADBlueprintBackgroundComponent);

