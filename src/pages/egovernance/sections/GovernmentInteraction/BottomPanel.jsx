import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

/**
 * BottomPanel Component
 * Floating information card:
 * - Natural auto-height container (no fixed sm:h-[88px]) ensuring text NEVER overflows
 * - Crisp slate-800 font-medium description with optimal line-height
 * - Pure positive spacing and centered vertical alignment
 */
export default function BottomPanel({ activeModule }) {
  const ActiveIcon = activeModule.icon;

  return (
    <div className="relative z-30 w-full max-w-[1080px] mx-auto px-4 mt-8 sm:mt-10 lg:mt-12">
      <div
        className="min-h-[88px] h-auto rounded-[24px] bg-white/95 backdrop-blur-md border border-slate-200/90 px-6 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 transition-all duration-300"
        style={{
          boxShadow:
            "0 40px 120px rgba(0, 0, 0, 0.12), 0 10px 30px rgba(15, 23, 42, 0.04)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 w-full"
          >
            {/* Left: Active Icon + Active Title + Code */}
            <div className="flex items-center gap-3.5 shrink-0">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0 shadow-xs border border-blue-100">
                <ActiveIcon className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col text-left">
                {activeModule.code ? (
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#2563EB] tracking-wider uppercase">
                    {activeModule.code}
                  </span>
                ) : null}
                <h3
                  className="text-[17px] sm:text-[19px] font-bold text-[#0F172A] whitespace-nowrap"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {activeModule.title}
                </h3>
              </div>
            </div>

            {/* Center: Thin Vertical Divider + Description (Crisp, High-Contrast Text) */}
            <div className="hidden lg:block w-[1px] h-10 bg-slate-200 shrink-0" />

            <div className="flex-1">
              <p
                className="text-[14px] sm:text-[15px] text-slate-700 font-medium leading-relaxed text-left"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {activeModule.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
