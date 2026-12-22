import { AnimatePresence, motion } from "motion/react";

/**
 * Connected curved node-flow visualization for product "How It Works" sections.
 * Replaces boxed step grids with an interactive horizontal SVG flow pipeline.
 */
export default function ProductWorkflowFlow({
  steps = [],
  activeStep = 0,
  onSelectStep,
  accentColor = "#0085B8",
  hideStepLabel = false,
}) {
  const safeIndex = Math.min(Math.max(activeStep, 0), Math.max(steps.length - 1, 0));
  const current = steps[safeIndex] || {};
  const progressRatio = steps.length > 1 ? safeIndex / (steps.length - 1) : 1;

  return (
    <div>
      {/* Connected Flow Pipeline */}
      <div className="relative pt-2 pb-6">
        {/* Step Nodes */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-flow-col md:auto-cols-fr gap-6">
          {steps.map((step, idx) => {
            const isActive = idx === safeIndex;
            const isCompleted = idx < safeIndex;
            return (
              <button
                key={step.num || idx}
                type="button"
                onClick={() => onSelectStep?.(idx)}
                onMouseEnter={() => onSelectStep?.(idx)}
                className="group flex flex-col items-center text-center focus:outline-none cursor-pointer bg-transparent border-0 p-0"
              >
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-extrabold transition-all duration-300 mb-3"
                  style={{
                    background: isActive
                      ? accentColor
                      : isCompleted
                        ? "rgba(255, 255, 255, 0.14)"
                        : "rgba(15, 23, 42, 0.9)",
                    color: isActive || isCompleted ? "#ffffff" : "#94a3b8",
                    border: `2px solid ${
                      isActive || isCompleted ? accentColor : "rgba(148, 163, 184, 0.28)"
                    }`,
                    boxShadow: isActive ? `0 0 24px ${accentColor}66` : "none",
                    transform: isActive ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  {step.num || String(idx + 1).padStart(2, "0")}
                </span>

                <span
                  className={`text-sm font-bold leading-snug transition-colors ${
                    isActive ? "text-white" : "text-slate-300 group-hover:text-white"
                  }`}
                >
                  {step.title}
                </span>

                <span className="text-xs text-slate-400 leading-relaxed mt-1 line-clamp-2 max-w-[16rem] hidden sm:block">
                  {step.sub || step.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flowing Active Step Visual Preview (No boxed card walls) */}
      <div className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            initial={{ opacity: 0, x: 40, filter: "blur(12px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -40, filter: "blur(12px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
          <div className="flex items-center gap-3 mb-3">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            {!hideStepLabel && (
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Step {current.num || String(safeIndex + 1).padStart(2, "0")} of{" "}
              {String(steps.length).padStart(2, "0")}
            </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            {current.title}
          </h3>

          {current.sub && (
            <p className="text-base text-sky-200 font-medium mb-4">{current.sub}</p>
          )}

          {current.desc && (
            <p className="text-sm text-slate-300 leading-relaxed mb-5 font-normal">
              {current.desc}
            </p>
          )}

          {current.action && (
            <div className="flex items-center gap-2.5 text-xs font-semibold text-sky-300">
              <span className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0" />
              <span>Outcome: {current.action}</span>
            </div>
          )}
          </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-7">
          {current.img && (
            <div className="relative h-[340px] sm:h-[420px] lg:h-[500px]">
              <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
                <defs>
                  <clipPath id="wf-img-shape" clipPathUnits="objectBoundingBox">
                    <path d="M0.08,0.2 C0.085,0.17 0.1,0.155 0.13,0.148 L0.93,0.02 C0.975,0.012 1,0.03 1,0.075 L1,0.8 C1,0.85 0.99,0.88 0.96,0.91 L0.9,0.965 C0.87,0.99 0.84,1 0.8,1 L0.03,1 C0,1 -0.005,0.975 0.005,0.94 L0.07,0.3 C0.075,0.25 0.078,0.22 0.08,0.2 Z" />
                  </clipPath>
                  <clipPath id="wf-swoosh-shape" clipPathUnits="objectBoundingBox">
                    <path d="M0,1 C0.3,0.8 0.65,0.35 0.93,0.06 C0.97,0.02 1,0.04 1,0.15 L1,1 Z" />
                  </clipPath>
                </defs>
              </svg>
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-[58%] h-[18%]"
                style={{
                  background: "linear-gradient(90deg, #f58a4a, #F16a22)",
                  clipPath: "url(#wf-swoosh-shape)",
                }}
              />
              <div
                className="absolute left-0 right-0 bottom-0 top-[4%] overflow-hidden"
                style={{ clipPath: "url(#wf-img-shape)" }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={current.img}
                    src={current.img}
                    alt={current.title || "Workflow stage"}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, x: 60, filter: "blur(14px)", scale: 1.04 }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)", scale: 1 }}
                    exit={{ opacity: 0, x: -60, filter: "blur(14px)" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
