import { motion } from "motion/react";
import { useMemo } from "react";



/** Ambient light field: radial glows, faint grid and drifting particles. */
export function JourneyCanvas({ seed = 24 }) {
  const particles = useMemo(() => {
    let s = 1337;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    return Array.from({ length: seed }, () => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: 2 + rnd() * 4,
      delay: rnd() * 8,
      duration: 14 + rnd() * 16,
      drift: -30 - rnd() * 60,
    }));
  }, [seed]);

  return (
    <>
      <div className="journey__ambient" aria-hidden />
      <div className="journey__grid" aria-hidden />
      <div className="journey__particles" aria-hidden>
        {particles.map((p, i) => (
          <motion.span
            key={i}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              borderRadius: 999,
              background:
                "radial-gradient(circle, rgba(59,130,246,0.55), rgba(14,165,233,0))",
            }}
            animate={{ y: [0, p.drift, 0], opacity: [0, 0.9, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </>
  );
}

export default JourneyCanvas;