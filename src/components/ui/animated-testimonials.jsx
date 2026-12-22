import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function AnimatedTestimonials({
  testimonials = [],
  autoplay = false,
  showHighlights = true,
  className = "",
}) {
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    if (!testimonials.length) return;
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    if (!testimonials.length) return;
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const isActive = (index) => index === active;

  useEffect(() => {
    if (autoplay && testimonials.length > 1) {
      const interval = setInterval(handleNext, 6000);
      return () => clearInterval(interval);
    }
  }, [autoplay, handleNext, testimonials.length]);

  // Deterministic subtle rotations for natural 3D deck layering
  const rotations = [-6, 5, -4, 7, -5, 4];

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[active] || {};
  const currentTitle = current.name || current.title || "";
  const currentDept = current.designation || current.department || "";
  const currentQuote = current.quote || current.description || "";

  return (
    <div className={`relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 ${className}`}>
      {/* ─── Main 2-Column Grid (Spacious Independent Layout, No Clumsy Cramping) ─── */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 lg:gap-20 xl:gap-24 items-center">
        {/* ─── Left Column: 3D Stack of Cards (Independent, Landscape Aspect Ratio, No Cropping) ─── */}
        <div className="md:col-span-6 lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[470px] sm:max-w-[500px] lg:max-w-[530px] h-[280px] sm:h-[320px] lg:h-[350px]">
            <AnimatePresence mode="popLayout">
              {testimonials.map((item, index) => {
                const itemSrc = item.src || item.image;
                const itemAlt = item.imageAlt || item.name || item.title || "Project Image";
                const rot = rotations[index % rotations.length];

                return (
                  <motion.div
                    key={itemSrc + index}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      z: -60,
                      rotate: rot,
                      y: 10,
                    }}
                    animate={{
                      // Silky smooth, continuous animation values (no hard keyframe bounce)
                      opacity: isActive(index) ? 1 : 0.65,
                      scale: isActive(index) ? 1 : 0.92,
                      z: isActive(index) ? 0 : -60,
                      rotate: isActive(index) ? 0 : rot,
                      zIndex: isActive(index) ? 30 : testimonials.length + 2 - index,
                      y: isActive(index) ? 0 : 8,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.88,
                      z: 40,
                      rotate: rot * 1.2,
                      y: -15,
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1], // Apple-smooth spring cubic-bezier
                    }}
                    className="absolute inset-0 origin-bottom select-none"
                  >
                    <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/80 shadow-[0_20px_50px_rgba(15,23,42,0.16)] bg-white">
                      <img
                        alt={itemAlt}
                        className="w-full h-full object-cover object-center"
                        draggable={false}
                        src={itemSrc}
                      />

                      {/* Subtle Vignette Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

                      {/* Bottom Counter Indicator */}
                      <div className="absolute bottom-4 right-4 pointer-events-none">
                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-white/90 shadow-sm">
                          {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* ─── Right Column: Details & Word-by-Word Blur Animated Quote (Generous Spacing) ─── */}
        <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between py-3 sm:py-6 pl-0 md:pl-4 lg:pl-6">
          <motion.div
            key={active}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            {/* Title: Increased Font Size with Generous Breathing Room */}
            <h3 className="text-[28px] sm:text-[38px] lg:text-[44px] xl:text-[46px] font-extrabold text-slate-900 tracking-tight leading-[1.14] font-['Playfair_Display',_Georgia,_serif]">
              {currentTitle}
            </h3>

            {/* Department / Designation */}
            <p className="text-sm sm:text-base font-semibold text-blue-600/90 mt-2.5 mb-2 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-blue-500 rounded-full inline-block shrink-0" />
              <span>{currentDept}</span>
            </p>

            {/* Description: Comfortable Line-Height & Relaxed Spacing */}
            <div className="mt-4 sm:mt-5 text-[16px] sm:text-[17.5px] text-slate-700 leading-[1.7] font-normal">
              {currentQuote.split(" ").map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{
                    filter: "blur(8px)",
                    opacity: 0,
                    y: 5,
                  }}
                  animate={{
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeInOut",
                    delay: 0.012 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </div>

            {/* Impact Feature CTAs / Highlights */}
            {showHighlights && current.highlights && (
              <div className="mt-7 sm:mt-8 flex flex-wrap gap-2.5 sm:gap-3.5">
                {current.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white hover:bg-blue-50/70 text-slate-800 hover:text-blue-700 text-[13.5px] sm:text-[14.5px] font-semibold border border-slate-200/90 hover:border-blue-300 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-md transition-all duration-200 select-none group cursor-default"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600 group-hover:scale-125 transition-transform duration-200 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* ─── Controls & Progress Indicators ─── */}
          <div className="flex items-center justify-between gap-4 pt-7 sm:pt-8 border-t border-slate-200/70 mt-7 sm:mt-8">
            {/* Pagination Indicator Pills */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  onClick={() => setActive(dotIndex)}
                  className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                    isActive(dotIndex)
                      ? "w-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 shadow-sm shadow-blue-500/30"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                  type="button"
                />
              ))}
            </div>

            {/* Smooth Arrow Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                aria-label="Previous portfolio project"
                onClick={handlePrev}
                type="button"
                className="w-11 h-11 rounded-full bg-white hover:bg-slate-900 border border-slate-200 hover:border-slate-900 shadow-sm hover:shadow-md flex items-center justify-center text-slate-700 hover:text-white transition-all duration-200 group active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform duration-200" />
              </button>
              <button
                aria-label="Next portfolio project"
                onClick={handleNext}
                type="button"
                className="w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/30 hover:shadow-lg hover:shadow-blue-600/40 flex items-center justify-center transition-all duration-200 group active:scale-95 cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimatedTestimonials;
