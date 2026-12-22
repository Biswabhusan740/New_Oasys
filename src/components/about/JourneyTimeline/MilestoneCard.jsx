import { motion } from "motion/react";
import { SVG_H, nodeSide, nodeX, yAt } from "./pathGeometry";
import { useMilestoneActive } from "./hooks/useMilestoneActive";
import { usePointer } from "./hooks/usePointer";

const EASE = [0.22, 1, 0.36, 1] ;
const CARD_W = 620;

export function MilestoneCard({
  milestone,
  index,
  progress,
  at,
}) {
  const active = useMilestoneActive(progress, at);
  const above = nodeSide(index) === 1;
  const pointer = usePointer();

  const x = nodeX(index);
  const y = yAt(x);
  const gap = 58;

  const style = {
    left: x,
    width: CARD_W,
    marginLeft: -CARD_W / 2,
    ...(above
      ? { bottom: SVG_H - y + gap }
      : { top: y + gap }),
  };

  return (
    <div
      className={`journey-card ${above ? "is-above" : "is-below"}`}
      style={style}
    >
      <div className="journey-card__inner">
      <div className="journey-card__stage">
        <motion.figure
          className="journey-card__figure"
          initial={{
            opacity: 0,
            scale: 0.85,
            y: above ? -60 : 60,
            rotateX: above ? -18 : 18,
            filter: "blur(20px)",
          }}
          animate={
            active
              ? {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  rotateY: pointer.x * 5,
                  rotateX: -3 - pointer.y * 2,
                  filter: "blur(0px)",
                }
              : {}
          }
          transition={{ type: "spring", stiffness: 60, damping: 18, mass: 0.9 }}
          whileHover={{ scale: 1.025, z: 40 }}
        >
          <motion.div
            className="journey-card__float"
            animate={active ? { y: [0, -10, 0] } : {}}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src={milestone.image} alt={milestone.caption} loading="lazy" />
            <span className="journey-card__gloss" aria-hidden />
            <span className="journey-card__liquid" aria-hidden />
          </motion.div>
        </motion.figure>
      </div>

      <div className="journey-card__text">
        <motion.span
          className="journey-card__year"
          initial={{ opacity: 0, y: 26 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {milestone.year}
        </motion.span>
        <motion.span
          className="journey-card__rule"
          initial={{ scaleX: 0 }}
          animate={active ? { scaleX: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
        />
        <motion.h3
          className="journey-card__title"
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={active ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
        >
          {milestone.title}
        </motion.h3>
        <motion.p
          className="journey-card__body"
          initial={{ opacity: 0, y: 14 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.26, ease: EASE }}
        >
          {milestone.description}
        </motion.p>
      </div>
      </div>
    </div>
  );
}
