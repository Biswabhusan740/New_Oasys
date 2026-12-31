import React from "react";


export function AuroraBackground({
  children,
  className = "",
  showRadialGradient = true,
}) {
  return (
    <div
      className={`oasys-aurora-background ${className}`}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",

        /*
         * Light OASYS base.
         * The Aurora sits on top of this.
         */
        background: "#F8FBFD",

        isolation: "isolate",
      }}
    >
      {/* =====================================================
          ACETERNITY-STYLE AURORA FIELD
         ===================================================== */}

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,

          overflow: "hidden",

          pointerEvents: "none",

          zIndex: 0,
        }}
      >
        <div
          className="oasys-aurora-effect"
          style={{
            position: "absolute",

            /*
             * Slight overscan prevents visible edges
             * while the Aurora moves.
             */
            inset: "-20% -10%",

            /*
             * Two gradient systems:
             *
             * 1. White/transparent slices
             * 2. OASYS blue spectrum
             *
             * Their interaction creates the Aurora ribbons.
             */
            backgroundImage: `
              repeating-linear-gradient(
                100deg,
                rgba(255,255,255,1) 0%,
                rgba(255,255,255,1) 7%,
                transparent 10%,
                transparent 12%,
                rgba(255,255,255,1) 16%
              ),

              repeating-linear-gradient(
                100deg,
                #0088C8 10%,
                #35BFFF 15%,
                #69C8F5 20%,
                #DDF4FF 25%,
                #0088C8 30%
              )
            `,

            backgroundSize: "300% 200%",

            backgroundPosition: "50% 50%",

            opacity: 0.46,

            filter: "blur(18px)",

            /*
             * The mask prevents the effect from covering
             * the entire section uniformly.
             */
            WebkitMaskImage: showRadialGradient
              ? `
                radial-gradient(
                  ellipse 90% 65% at 50% 30%,
                  black 0%,
                  rgba(0,0,0,0.95) 28%,
                  rgba(0,0,0,0.65) 52%,
                  rgba(0,0,0,0.20) 72%,
                  transparent 88%
                )
              `
              : undefined,

            maskImage: showRadialGradient
              ? `
                radial-gradient(
                  ellipse 90% 65% at 50% 30%,
                  black 0%,
                  rgba(0,0,0,0.95) 28%,
                  rgba(0,0,0,0.65) 52%,
                  rgba(0,0,0,0.20) 72%,
                  transparent 88%
                )
              `
              : undefined,
          }}
        />
      </div>

      {/* =====================================================
          LEFT AMBIENT BLOOM
         ===================================================== */}

      <div
        aria-hidden="true"
        className="oasys-aurora-bloom oasys-aurora-bloom-left"
        style={{
          position: "absolute",

          width: "720px",
          height: "720px",

          left: "-320px",
          top: "8%",

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(0,136,200,0.13) 0%, rgba(53,191,255,0.06) 38%, transparent 70%)",

          filter: "blur(65px)",

          pointerEvents: "none",

          zIndex: 0,
        }}
      />

      {/* =====================================================
          RIGHT AMBIENT BLOOM
         ===================================================== */}

      <div
        aria-hidden="true"
        className="oasys-aurora-bloom oasys-aurora-bloom-right"
        style={{
          position: "absolute",

          width: "820px",
          height: "820px",

          right: "-380px",
          top: "38%",

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(53,191,255,0.12) 0%, rgba(0,136,200,0.05) 40%, transparent 72%)",

          filter: "blur(70px)",

          pointerEvents: "none",

          zIndex: 0,
        }}
      />

      {/* =====================================================
          CONTENT

          Everything inside AuroraBackground is rendered
          above the animated field.
         ===================================================== */}

      <div
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >
        {children}
      </div>
    </div>
  );
}