import { useState } from "react";
import { useMotionValueEvent, MotionValue } from "motion/react";

/** Latches true once scroll progress passes the milestone's point on the path. */
export function useMilestoneActive(progress, at) {
  const [active, setActive] = useState(false);
  useMotionValueEvent(progress, "change", (v) => {
    if (!active && v >= at) setActive(true);
  });
  return active;
}
