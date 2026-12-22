import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { MILESTONES as defaultMilestones } from "./JourneyData";
import { JourneyCanvas } from "./JourneyCanvas";
import { JourneyTrack } from "./JourneyTrack";
import { MilestoneCard } from "./MilestoneCard";
import {
  buildPath,
  nodeProgress,
  pointAt,
  totalWidth,
  SVG_H,
} from "./pathGeometry";
import "./styles/JourneyTimeline.css";

export function JourneyTimeline({ overviewData }) {
  const rawMilestones = overviewData?.journey?.components;
  const MILESTONES =
    Array.isArray(rawMilestones) && rawMilestones.length > 0
      ? rawMilestones
      : defaultMilestones;

  const journeyRef = useRef(null);
  const scrollHintRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 34,
    mass: 0.35,
    restDelta: 0.00005,
  });

  useEffect(() => {
    let raf;
    const clamp01 = (value) => Math.min(1, Math.max(0, value));

    const tick = (time) => {
      const hint = scrollHintRef.current;
      if (hint) {
        const pos = smooth.get();
        const fadeProgress = clamp01(pos / 0.05);
        const hintOpacity = 1 - fadeProgress;
        const bob = Math.sin(time * 0.002 * 2) * 5;

        hint.style.opacity = hintOpacity.toFixed(3);
        hint.style.transform = `translate3d(-50%, ${bob.toFixed(1)}px, 0)`;
        hint.style.visibility = hintOpacity < 0.01 ? "hidden" : "visible";
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [smooth]);

  const { pts } = useMemo(() => buildPath(MILESTONES.length), [MILESTONES.length]);
  const marks = useMemo(
    () =>
      Array.from({ length: MILESTONES.length }, (_, i) => nodeProgress(pts, i)),
    [pts, MILESTONES.length],
  );
  const width = useMemo(() => totalWidth(MILESTONES.length), [MILESTONES.length]);

  const [vw, setVw] = useState(1280);
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /** Keep the orb near a fixed screen anchor; the stage slides past it. */
  const anchor = Math.min(vw * 0.42, 620);
  const x = useTransform(smooth, (p) => anchor - pointAt(pts, p).x);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.02], [1, 0]);

  // Keep scroll distance pleasant and fluid (max ~380vh) so users don't get stuck
  const trackHeightVh = Math.min(380, 100 + MILESTONES.length * 22);

  return (
    <section className="journey" aria-label="Our journey">
      <div
        className="journey__scroll"
        ref={journeyRef}
        style={{ height: `${trackHeightVh}vh` }}
      >
        <div className="journey__sticky">
          <JourneyCanvas />

          <motion.header
            className="journey__header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="journey__title">Building the future</h2>
            <span className="journey__rule" />
          </motion.header>

          <motion.div className="journey__rail" style={{ x }}>
            <div className="journey__stage" style={{ width, height: SVG_H }}>
              <div className="journey__trackWrap">
                <JourneyTrack count={MILESTONES.length} progress={smooth} />
              </div>

              {MILESTONES.map((m, i) => (
                <MilestoneCard
                  key={m.year}
                  milestone={m}
                  index={i}
                  progress={smooth}
                  at={marks[i] ?? 1}
                />
              ))}
            </div>
          </motion.div>
          

          <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 z-30 flex flex-col items-center gap-3"
          style={{ transform: "translate3d(-50%, 0, 0)" }}
        >
         <span className="text-[15px] font-medium uppercase tracking-[0.35em] text-muted-foreground">
            Scroll to show our achievements
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground"
          >
            <path d="M12 5v14" />
            <path d="M5 12l7 7 7-7" />
          </svg>
        </div>
      


        </div>
      </div>
    </section>
  );
}
