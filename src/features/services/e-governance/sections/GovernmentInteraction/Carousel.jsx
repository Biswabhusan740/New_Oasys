import { ChevronLeft, ChevronRight } from "lucide-react";
import GovernmentCard from "./GovernmentCard";

/**
 * Carousel Component
 * Amphitheater framework with independent pillars (rectangular card containers removed):
 * - Guarantees all 6 pillars are completely visible with zero side clipping
 * - Central aperture calibrated for the fixed Ashoka Lion Monument pedestal
 * - Circular navigation buttons on left and right
 */
export default function Carousel({
  modules,
  activeIndex,
  setActiveIndex,
  onPrev,
  onNext,
  cardsMouseX,
  cardsMouseY,
  reduceMotion,
}) {
  return (
    <div
      className="w-full max-w-full flex items-end justify-center overflow-x-auto lg:overflow-visible scrollbar-none pb-4 pt-6 sm:pt-8 lg:pt-10 egov-3d-stage gap-2 sm:gap-2.5 lg:gap-3 xl:gap-4 px-2 sm:px-4 lg:px-6"
      style={reduceMotion ? {} : { x: cardsMouseX, y: cardsMouseY }}
    >
      {/* ─── Previous Navigation Arrow Button ─── */}
      <div className="hidden lg:flex items-center justify-center self-center mr-2 lg:mr-3 z-30 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous framework pillar"
          className="w-10 h-10 rounded-full bg-white/95 border border-slate-200 shadow-md text-slate-700 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>

      {/* ─── Left Wing: Pillars 0, 1, 2 (Citizen, Business, Employee) ─── */}
      <div className="flex items-end gap-2 sm:gap-2.5 lg:gap-3 xl:gap-4 z-30 shrink-0">
        {modules.slice(0, 3).map((mod, sliceIdx) => {
          const index = sliceIdx;
          const isActive = activeIndex === index;
          const rotateAngles = [10, 5, 2];
          const zDepths = [8, -4, -16];

          return (
            <GovernmentCard
              key={mod.id}
              module={mod}
              index={index}
              isActive={isActive}
              rotateY={rotateAngles[sliceIdx]}
              translateZ={zDepths[sliceIdx]}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>

      {/* ─── Center Spacer for the OASYS CORE Lion Monument Pedestal ─── */}
      <div className="w-[210px] sm:w-[240px] lg:w-[260px] xl:w-[280px] shrink-0 pointer-events-none" />

      {/* ─── Right Wing: Pillars 3, 4, 5 (Interdepartmental, Transparency, Improvement) ─── */}
      <div className="flex items-end gap-2 sm:gap-2.5 lg:gap-3 xl:gap-4 z-30 shrink-0">
        {modules.slice(3, 6).map((mod, sliceIdx) => {
          const index = sliceIdx + 3;
          const isActive = activeIndex === index;
          const rotateAngles = [-2, -5, -10];
          const zDepths = [-16, -4, 8];

          return (
            <GovernmentCard
              key={mod.id}
              module={mod}
              index={index}
              isActive={isActive}
              rotateY={rotateAngles[sliceIdx]}
              translateZ={zDepths[sliceIdx]}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>

      {/* ─── Next Navigation Arrow Button ─── */}
      <div className="hidden lg:flex items-center justify-center self-center ml-2 lg:ml-3 z-30 shrink-0">
        <button
          type="button"
          onClick={onNext}
          aria-label="Next framework pillar"
          className="w-10 h-10 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] shadow-md shadow-blue-600/30 text-white flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>
    </div>
  );
}
