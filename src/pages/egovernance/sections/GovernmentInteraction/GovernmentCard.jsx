import { motion } from "motion/react";

/**
 * GovernmentCard Component
 * Refined Frosted Glass Architectural Pillar:
 * - Frosted glass card surface (bg-white/75 backdrop-blur-md border border-white/80)
 *   providing crisp readability against the background Parliament image
 * - High-contrast text colors: slate-900 title, slate-800 font-medium description
 * - Circular illuminated icon medallion (active state: royal blue with halo glow)
 * - Model code badge slot (h-6) for uniform baseline alignment
 * - Bold Playfair Display serif title in consistent fixed-height title slot
 * - Royal blue accent indicator line with fixed margin
 * - Clean positive spacing: zero negative margins or overlapping text
 * - Grounded plinth shadow on the plaza floor
 */
export default function GovernmentCard({
  module,
  index,
  isActive,
  rotateY = 0,
  translateZ = 0,
  onClick,
}) {
  const IconComp = module.icon;

  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center cursor-pointer select-none group shrink-0"
      style={{
        transform: `perspective(1200px) rotateY(${rotateY}deg) translateZ(${
          isActive ? 20 : translateZ
        }px)`,
      }}
    >
      {/* Frosted Glass Pillar Card Container (Backdrop blur + high-contrast text) */}
      <motion.div
        animate={{
          scale: isActive ? 1.05 : 1.0,
          y: isActive ? -8 : 0,
        }}
        whileHover={{
          y: isActive ? -12 : -5,
          scale: isActive ? 1.07 : 1.02,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 26 }}
        className={`relative w-[136px] sm:w-[144px] lg:w-[152px] xl:w-[162px] px-3 py-3.5 rounded-[22px] flex flex-col items-center text-center transition-all duration-300 ${
          isActive
            ? "bg-white/95 backdrop-blur-xl border border-blue-200/90 shadow-[0_12px_36px_rgba(37,99,235,0.18)] ring-2 ring-[#2563EB]/30"
            : "bg-white/75 backdrop-blur-md border border-white/85 shadow-[0_4px_20px_rgba(15,23,42,0.06)] hover:bg-white/90 hover:border-blue-200/60 hover:shadow-lg"
        }`}
      >
        {/* Soft Ambient Radial Light Behind Active Pillar */}
        {isActive && (
          <div
            className="absolute inset-0 -z-10 pointer-events-none rounded-[22px] transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(circle at center, rgba(37, 99, 235, 0.16) 0%, rgba(56, 189, 248, 0.05) 60%, transparent 80%)",
              filter: "blur(20px)",
              transform: "scale(1.15)",
            }}
          />
        )}

        {/* 1. Icon inside Circular Architectural Medallion */}
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-6 ${
            isActive
              ? "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_0_20px_rgba(37,99,235,0.45)] ring-3 ring-blue-100 scale-105"
              : "bg-white border border-slate-200/90 text-slate-700 shadow-sm group-hover:border-[#2563EB] group-hover:text-[#2563EB] group-hover:scale-105"
          }`}
        >
          <IconComp className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
        </div>

        {/* 2. Model Code Badge Slot (Fixed h-6 ensures identical vertical baseline across all cards) */}
        <div className="h-6 flex items-center justify-center mt-2">
          {module.code ? (
            <span
              className={`font-mono text-[9.5px] sm:text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full transition-all ${
                isActive
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 border border-slate-200/80 group-hover:bg-blue-50 group-hover:text-[#2563EB]"
              }`}
            >
              {module.code}
            </span>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          )}
        </div>

        {/* 3. Pillar Title (Fixed height h-[40px] sm:h-[44px] guarantees consistent line gap) */}
        <div className="h-[40px] sm:h-[44px] flex items-center justify-center mt-1.5 px-0.5">
          <h3
            className={`text-[13.5px] sm:text-[14.5px] xl:text-[15.5px] font-bold tracking-tight font-['Playfair_Display',_Georgia,_serif] leading-[1.2] transition-colors line-clamp-2 ${
              isActive ? "text-[#1D4ED8]" : "text-[#0F172A] group-hover:text-[#1D4ED8]"
            }`}
          >
            {module.title}
          </h3>
        </div>

        {/* 4. Royal Blue Accent Indicator Line (Consistent 6px top/bottom spacing) */}
        <div
          className={`h-[2px] rounded-full my-1.5 transition-all duration-300 ${
            isActive
              ? "w-8 bg-[#2563EB]"
              : "w-4 bg-slate-300 group-hover:w-7 group-hover:bg-[#2563EB]"
          }`}
        />

        {/* 5. Pillar Description (High contrast text-slate-800 font-medium, perfectly readable) */}
        <div className="min-h-[46px] flex items-start justify-center px-0.5">
          <p className="text-[10.5px] sm:text-[11px] xl:text-[11.5px] text-slate-800 font-medium leading-[1.45] font-['Inter',_sans-serif] text-center">
            {module.shortDesc}
          </p>
        </div>
      </motion.div>

      {/* Grounded Circular Architectural Plinth Base Underneath */}
      <div className="w-14 sm:w-18 h-2 rounded-full bg-gradient-to-r from-transparent via-slate-300/80 to-transparent mt-1.5" />
    </div>
  );
}
