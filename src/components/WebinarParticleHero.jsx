import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import useSiena from "../common/customHooks/useSiena";

export default function WebinarParticleHero({
  activeTopic = "All",
  topics = [],
  onTopicChange,
}) {
  const containerRef = useRef(null);
  const { layer } = useSiena();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const glowY = useTransform(smoothProgress, [0, 1], ["0%", "40%"]);
  const titleY = useTransform(smoothProgress, [0, 1], ["0px", "-42px"]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.18]);
  const ctaY = useTransform(smoothProgress, [0, 1], ["0px", "-24px"]);
  const dockY = useTransform(smoothProgress, [0, 1], ["0px", "-10px"]);
  const dockScale = useTransform(smoothProgress, [0, 1], [1, 0.95]);

  return (
    <div ref={containerRef} className="wph-root">
      <motion.div
        className="wph-parallax-glow-layer"
        style={{ y: glowY, ...layer(-18) }}
        aria-hidden="true"
      />

      <div className="wph-center-stage">
        <motion.div
          className="wph-title-wrap"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <div style={layer(8)} className="w-full">
            <h1 className="wph-hero-title">
              <span className="wph-hero-title-top">
                Architectural Masterclasses &amp; Live Broadcasts
              </span>
              <span className="wph-hero-title-accent">
                Technical Deep Dives for What Comes Next.
              </span>
            </h1>
          </div>
        </motion.div>

        <motion.div className="wph-hero-cta-wrap" style={{ y: ctaY }}>
          <div style={layer(12)}>
            <a href="#upcoming-events" className="wph-hero-cta">
              <span>Explore Upcoming Sessions</span>
              <span className="wph-hero-cta-arrow">↓</span>
            </a>
          </div>
        </motion.div>

        {topics && topics.length > 0 && onTopicChange && (
          <motion.div
            className="wph-dock-wrapper"
            style={{ y: dockY, scale: dockScale }}
          >
            <div style={layer(16)}>
              <div
                className="wph-dock"
                role="tablist"
                aria-label="Filter events by topic"
              >
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`wph-dock-item ${activeTopic === t ? "active" : ""}`}
                    onClick={() => onTopicChange(t)}
                    aria-selected={activeTopic === t}
                  >
                    <span className="wph-dock-text">{t}</span>
                    {activeTopic === t && <span className="wph-dock-glow" />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
