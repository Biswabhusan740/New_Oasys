
export function JourneyBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Central ambient glow */}

      <div
        className="
          absolute
          left-1/2
          top-[52%]
          h-[620px]
          w-[880px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#38BDF8]/[0.045]
          blur-[125px]
        "
      />

      {/* Top atmospheric glow */}

      <div
        className="
          absolute
          left-1/2
          top-[-430px]
          h-[720px]
          w-[1180px]
          -translate-x-1/2
          rounded-full
          bg-[#7DD3FC]/[0.055]
          blur-[155px]
        "
      />

      {/* Left atmosphere */}

      <div
        className="
          absolute
          -left-[260px]
          top-[40%]
          h-[540px]
          w-[540px]
          rounded-full
          bg-[#0088C8]/[0.025]
          blur-[135px]
        "
      />

      {/* Right atmosphere */}

      <div
        className="
          absolute
          -right-[260px]
          top-[42%]
          h-[540px]
          w-[540px]
          rounded-full
          bg-[#38BDF8]/[0.028]
          blur-[135px]
        "
      />

      {/* Micro grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.38]
          [background-image:radial-gradient(circle,rgba(64,111,134,0.11)_1px,transparent_1px)]
          [background-size:34px_34px]
          [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_76%)]
        "
      />

      {/* Horizontal guide */}

      <div
        className="
          absolute
          left-[10%]
          right-[10%]
          top-1/2
          h-px
          bg-gradient-to-r
          from-transparent
          via-[#82AFC2]/[0.065]
          to-transparent
        "
      />

      {/* Vertical guide */}

      <div
        className="
          absolute
          bottom-[10%]
          left-1/2
          top-[10%]
          w-px
          bg-gradient-to-b
          from-transparent
          via-[#82AFC2]/[0.055]
          to-transparent
        "
      />

      {/* Fine film-grain noise for depth — very low opacity, additive */}

      <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
        <filter id="oasys-bg-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#oasys-bg-noise)" />
      </svg>

      {/* Soft vignette to pull focus toward the story card */}

      <div
        className="
          absolute
          inset-0
          [background:radial-gradient(ellipse_at_center,transparent_38%,rgba(9,32,45,0.05)_100%)]
        "
      />
    </div>
  );
}
