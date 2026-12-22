import React from "react";
import "./oasys-3d-text.css";

/**
 * OASYS 3D Architectural Dimensional Signage Component
 * Exact physical reconstruction of the "BIG EYES" reference photograph:
 * - Solid bold geometric typography with architectural proportions.
 * - Deep 3D physical extrusion side walls standing 12px off the wall.
 * - Long vertical downward cast shadows with multi-tier optical diffusion.
 * - Satin white/silver top face with razor-sharp specular rim highlights.
 */
export default function Oasys3DText({ className = "" }) {
  return (
    <div className={`oasys-3d-container oasys-bigeyes-container ${className}`} aria-label="OASYS">
      <div className="oasys-3d-stage">
        <svg
          className="w-full max-w-5xl mx-auto overflow-visible select-none"
          viewBox="0 0 1000 300"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-hidden="true"
        >
          <defs>
            {/* Multi-Tier Physical Downward Cast Shadow (Matching the vertical lighting in "BIG EYES") */}
            <filter
              id="bigEyesDownwardShadow"
              x="-35%"
              y="-20%"
              width="170%"
              height="250%"
              colorInterpolationFilters="sRGB"
            >
              {/* Tier 1: Crisp dark base contact occlusion */}
              <feDropShadow dx="1.5" dy="6" stdDeviation="2.2" floodColor="#040e1a" floodOpacity="0.75" />
              {/* Tier 2: Close dense penumbra core */}
              <feDropShadow dx="2.5" dy="16" stdDeviation="5.5" floodColor="#07172b" floodOpacity="0.55" />
              {/* Tier 3: Mid-field vertical directional shadow projection */}
              <feDropShadow dx="3.5" dy="32" stdDeviation="12" floodColor="#0a203c" floodOpacity="0.40" />
              {/* Tier 4: Deep floor cast shadow */}
              <feDropShadow dx="4.5" dy="58" stdDeviation="24" floodColor="#0a203c" floodOpacity="0.25" />
              {/* Tier 5: Extended atmospheric floor dispersion */}
              <feDropShadow dx="5.5" dy="92" stdDeviation="45" floodColor="#061426" floodOpacity="0.12" />
            </filter>

            {/* Satin Architectural White/Silver Top Face Sheen */}
            <linearGradient id="bigEyesTopFace" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            {/* Subtle Wall Ambient Texture Pattern */}
            <pattern id="wallMicroTexture" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="transparent" />
              <circle cx="3" cy="3" r="0.7" fill="rgba(15, 42, 69, 0.05)" />
            </pattern>
          </defs>

          {/* 1. Underlying Cast Shadow Layer (Extending straight down onto background) */}
          <text
            x="50%"
            y="145"
            textAnchor="middle"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontSize="155"
            fontWeight="700"
            letterSpacing="22"
            fill="#040e1a"
            filter="url(#bigEyesDownwardShadow)"
            textRendering="geometricPrecision"
          >
            OASYS
          </text>

          {/* 2. Physical 3D Extrusion Stack (Simulating the 12px deep solid side walls) */}
          <text x="50%" y="157" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#1e293b" textRendering="geometricPrecision">OASYS</text>
          <text x="50%" y="155" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#293b4d" textRendering="geometricPrecision">OASYS</text>
          <text x="50%" y="153" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#334155" textRendering="geometricPrecision">OASYS</text>
          <text x="50%" y="151" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#475569" textRendering="geometricPrecision">OASYS</text>
          <text x="50%" y="149" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#64748b" textRendering="geometricPrecision">OASYS</text>
          <text x="50%" y="147" textAnchor="middle" fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif" fontSize="155" fontWeight="700" letterSpacing="22" fill="#94a3b8" textRendering="geometricPrecision">OASYS</text>

          {/* 3. Primary Top Face (Satin Architectural White Surface) */}
          <text
            x="50%"
            y="145"
            textAnchor="middle"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontSize="155"
            fontWeight="700"
            letterSpacing="22"
            fill="url(#bigEyesTopFace)"
            textRendering="geometricPrecision"
          >
            OASYS
          </text>

          {/* 4. Specular Top Bevel Highlight (Razor-sharp 1.4px illuminated rim) */}
          <text
            x="50%"
            y="145"
            textAnchor="middle"
            fontFamily="'Helvetica Neue', Helvetica, Arial, sans-serif"
            fontSize="155"
            fontWeight="700"
            letterSpacing="22"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            textRendering="geometricPrecision"
            style={{
              filter: "drop-shadow(0 -0.8px 0.5px rgba(255, 255, 255, 1)) drop-shadow(0.5px 0.5px 0.5px rgba(15, 42, 69, 0.25))",
            }}
          >
            OASYS
          </text>
        </svg>
      </div>
    </div>
  );
}
