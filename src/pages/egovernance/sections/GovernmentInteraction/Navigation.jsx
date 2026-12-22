/**
 * Navigation Component
 * Horizontal Progress Step Progression Track:
 * - Shows G2C · Citizen Engagement, G2B · Business Solutions, etc.
 * - High-contrast text labels with subtle frosted backdrop pill
 * - Highlights active node with blue ring and bold label
 */
export default function Navigation({ modules, activeIndex, setActiveIndex }) {
  return (
    <div className="relative z-30 w-full max-w-[1060px] mx-auto px-4 mt-8 sm:mt-10">
      <div className="relative flex items-center justify-between">
        {/* Horizontal Track Connecting Line */}
        <div className="absolute top-[7px] left-6 right-6 h-[1.5px] bg-slate-300/80 z-0 pointer-events-none" />

        {modules.map((mod, i) => {
          const isCurrent = activeIndex === i;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none select-none"
            >
              {/* Node Pip */}
              <div
                className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "bg-[#1D4ED8] ring-4 ring-blue-100 scale-125 shadow-sm"
                    : "bg-white border-2 border-slate-400 group-hover:border-[#1D4ED8] group-hover:scale-110"
                }`}
              />

              {/* Node Label in Frosted Capsule for 100% Crisp Visibility */}
              <div
                className={`mt-2 px-2 py-0.5 rounded-md transition-all ${
                  isCurrent
                    ? "bg-blue-50/95 border border-blue-200/90 shadow-xs"
                    : "bg-white/80 backdrop-blur-sm border border-slate-200/70 group-hover:bg-white group-hover:border-slate-300"
                }`}
              >
                <span
                  className={`text-[10.5px] sm:text-[11.5px] tracking-tight text-center max-w-[90px] sm:max-w-[125px] transition-colors leading-tight block ${
                    isCurrent
                      ? "text-[#1D4ED8] font-bold"
                      : "text-slate-800 font-semibold group-hover:text-slate-950"
                  }`}
                >
                  {mod.code ? `${mod.code} · ` : ""}
                  {mod.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
