import { Suspense, lazy } from "react";
import { motion } from "motion/react";
import { useHydrated } from "./hooks/useHydrated";

const EnergyOrb = lazy(() => import("./three/EnergyOrb"));

const SIZE = 76;


/** DOM-positioned WebGL stage that rides the timeline spline. */
export function OrbStage({ x, y, energy }) {
  const hydrated = useHydrated();

  return (
    <motion.div
      className="journey__orb"
      style={{ x, y, width: SIZE, height: SIZE, marginLeft: -SIZE / 2, marginTop: -SIZE / 2 }}
      aria-hidden
    >
      <span className="journey__orbHalo" />
      {hydrated ? (
        <Suspense fallback={null}>
          <EnergyOrb energy={energy} />
        </Suspense>
      ) : null}
    </motion.div>
  );
}
