import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSelector } from "react-redux";

import { CoreValues } from "../../data/coreValues";

const DISPLAY_SPRING = { type: "spring", stiffness: 220, damping: 28, mass: 0.9 };

function CoreValueDisplay({ value, activeIndex, total,overviewData }) {
  return (
    <div className="flex h-full w-full flex-col justify-center">
      <h2 className="max-w-[480px] text-center text-[32px] font-bold leading-[1.15] tracking-tight text-[#071B2D] md:text-[40px]">
        {overviewData?.coreValues?.heading} <span className="text-[#0088C8]">{overviewData?.coreValues?.subheading}</span>
      </h2>

      <p className="mt-3 max-w-[420px] text-[15px] leading-[1.7] text-[#425466]">
        {overviewData?.coreValues?.subcopy}
      </p>

      <div className="relative mt-14">
        <AnimatePresence mode="wait">
          <motion.span
            key={`number-${value?.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 0.07, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={DISPLAY_SPRING}
            className="pointer-events-none absolute -left-1 -top-10 select-none text-[120px] font-bold leading-none text-[#071B2D]"
            aria-hidden="true"
          >
            {value?.number}
          </motion.span>
        </AnimatePresence>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.h3
              key={`title-${value?.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={DISPLAY_SPRING}
              className="text-[28px] font-semibold leading-tight tracking-tight text-[#071B2D] md:text-[32px]"
            >
              {value?.title}
            </motion.h3>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${value?.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ ...DISPLAY_SPRING, delay: 0.05 }}
              className="mt-4 max-w-[400px] text-[15px] leading-[1.7] text-[#425466]"
            >
              {value?.description}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.span
              key={`divider-${value?.id}`}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ ...DISPLAY_SPRING, delay: 0.1 }}
              className="mt-6 block h-[2px] w-14 origin-left bg-[#0088C8]"
            />
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 flex items-center gap-3">
        <span className="text-[13px] font-medium tabular-nums text-[#071B2D]">
          {value?.number}
        </span>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: total }).map((_, index) => (
            <span
              key={index}
              className="h-[3px] overflow-hidden rounded-full bg-[#0088C8]/15"
              style={{ width: index === activeIndex ? 24 : 10 }}
            >
              {index === activeIndex && (
                <motion.span
                  layoutId="active-tick"
                  className="block h-full w-full rounded-full bg-[#0088C8]"
                  transition={DISPLAY_SPRING}
                />
              )}
            </span>
          ))}
        </div>
        <span className="text-[13px] tabular-nums text-[#9AA6B0]">
          / {String(total).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CoreValueStack                                                    */
/* ------------------------------------------------------------------ */

const STACK_SPRING = { type: "spring", stiffness: 200, damping: 30, mass: 0.8 };

const DEPTH_STYLES = [
  { scale: 1, opacity: 1, y: 0, blur: 0, tiltFactor: 1, z: 0 },
  { scale: 0.95, opacity: 0.45, y: 40, blur: 6, tiltFactor: 0.5, z: -80 },
  { scale: 0.9, opacity: 0.22, y: 72, blur: 12, tiltFactor: 0.25, z: -160 },
];

const EXIT_TRANSITION = { duration: 0.45, ease: [0.16, 1, 0.3, 1] };

function StackCard({ value, depth, rotateX, rotateY }) {
  const style = DEPTH_STYLES[depth];
  const cardRotateX = useTransform(rotateX, (v) => v * style.tiltFactor);
  const cardRotateY = useTransform(rotateY, (v) => v * style.tiltFactor);
  const isFront = depth === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 110 }}
      animate={{
        opacity: style.opacity,
        scale: style.scale,
        y: style.y,
        z: style.z,
        filter: `blur(${style.blur}px)`,
      }}
      exit={{ opacity: 0, y: -70, rotate: 2, scale: 0.92, transition: EXIT_TRANSITION }}
      transition={STACK_SPRING}
      style={{
        rotateX: cardRotateX,
        rotateY: cardRotateY,
        zIndex: 10 - depth,
        transformStyle: "preserve-3d",
        willChange: "transform, opacity, filter",
      }}
      className="absolute inset-0"
    >
      {/*
        Deliberately no wrapper div, background color, border, shadow, or
        gradient scrim here — the image itself is the only visual element,
        so it sits free and unboxed while `rotateX`/`rotateY`/`scale` (all
        driven by mouse position + scroll depth above) move it freely.
      */}
      <motion.img
        src={value?.image}
        alt={value?.title}
        className="h-full w-full object-contain"
        initial={{ scale: 1 }}
        animate={{ scale: isFront ? 1.08 : 1.02 }}
        transition={{ duration: 9, ease: "linear" }}
      />
    </motion.div>
  );
}

function CoreValueStack({ values, activeIndex, rotateX, rotateY }) {
  const total = values?.length || 0;
  const index = Number(activeIndex);
  // const visible = [0, 1, 2].map((offset) => values[(Number(activeIndex) + offset) % total]);
  const visible =
  total > 0 && Number.isFinite(index)
    ? [0, 1, 2].map(
        (offset) => values[(index + offset) % total]
      )
    : [];

  return (
    <div className="relative h-full w-full" style={{ perspective: 1400 }}>
      <AnimatePresence initial={false} mode="popLayout">
        {visible
          .slice()
          .reverse()
          .map((value, reverseIndex) => {
            const depth = visible.length - 1 - reverseIndex;
            return (
              <StackCard
                key={value?.id}
                value={value}
                depth={depth}
                rotateX={rotateX}
                rotateY={rotateY}
              />
            );
          })}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CoreValueProgress                                                 */
/* ------------------------------------------------------------------ */

function CoreValueProgress({ progress }) {
  return (
    <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#0088C8]/12">
      <motion.div
        className="h-full origin-left rounded-full bg-[#0088C8]"
        style={{ scaleX: progress }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CoreValuesSection                                                 */
/* ------------------------------------------------------------------ */

export function CoreValuesSection({ overviewData }) {
  const rawComponents = overviewData?.coreValues?.components;
  const apiValues =
    Array.isArray(rawComponents) && rawComponents.length > 0
      ? rawComponents
      : CoreValues;

  const TOTAL = apiValues?.length || 5;
  const STEP_VH = 45; // Smooth, nimble pacing so section does not get stuck
  const NAV_OFFSET_PX = 88;
  const DRIVE_VH = Math.max(TOTAL - 1, 1) * STEP_VH;
  const HOLD_VH = 25;
  const SECTION_VH = DRIVE_VH + HOLD_VH;
  const sectionRef = useRef(null);
  const stackWrapRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    mass: 0.4,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const driveProgress = Math.min(1, (latest * SECTION_VH) / DRIVE_VH);
    const nextIndex = Math.min(TOTAL - 1, Math.floor(driveProgress * TOTAL));
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
    mass: 0.6,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 20,
    mass: 0.6,
  });

  const handleMouseMove = (event) => {
    const bounds = stackWrapRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeValue = apiValues?.[activeIndex] || apiValues?.[0] || {};

  return (
    <section
      ref={sectionRef}
      className="relative core-section w-full bg-[#FAFCFD]"
      style={{ height: `${SECTION_VH}vh` }}
    >
      <div
        className="sticky flex w-full flex-col overflow-hidden"
        style={{
          top: `${NAV_OFFSET_PX}px`,
          height: `calc(100vh - ${NAV_OFFSET_PX}px)`,
        }}
      >
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col overflow-hidden px-6 md:px-10">
          <div className="grid min-h-0 flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-[40%_60%] lg:gap-14">
            <CoreValueDisplay value={activeValue} activeIndex={activeIndex} total={TOTAL} overviewData={overviewData} />

            <div
              ref={stackWrapRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative h-[280px] w-full md:h-[380px] lg:h-full lg:max-h-[560px]"
            >
              <CoreValueStack
                values={apiValues}
                activeIndex={activeIndex}
                rotateX={rotateX}
                rotateY={rotateY}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] shrink-0 px-6 pb-6 md:px-10 md:pb-8">
          <CoreValueProgress progress={smoothProgress} />
        </div>
      </div>
    </section>
  );
}

export default CoreValuesSection;
