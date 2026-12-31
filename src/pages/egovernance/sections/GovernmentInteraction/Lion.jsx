import { motion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const centerpiece = getSection(page_e_governance, "e-governance-interaction").centerpiece;

/**
 * Lion Component
 * - Centerpiece: OASYS CORE Golden Ashoka Lion Capital
 * - FIXED to the plaza floor (NO floating/bobbing animation)
 * - Grounded solidly on the plaza floor between adjacent steles
 * - Scaled proportionally so its pedestal base never overlaps flanking pillars
 */
export default function Lion({ activeIndex, mouseX, mouseY, reduceMotion }) {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-3 sm:bottom-4 lg:bottom-5 pointer-events-none z-10 flex flex-col items-center">
      <motion.div
        className="relative flex items-center justify-center"
        style={reduceMotion ? {} : { x: mouseX, y: mouseY }}
      >
        {/* Golden Volumetric Ambient Light Aura */}
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[300px] h-[260px] sm:h-[300px] rounded-full bg-gradient-to-tr from-amber-300/25 via-yellow-200/12 to-transparent blur-3xl pointer-events-none -z-10" />

        {/* High-Resolution Transparent OASYS CORE Centerpiece Monument (Fixed firmly on plaza floor) */}
        <motion.div
          key={activeIndex}
          initial={{ scale: 0.98, filter: "brightness(1.05)" }}
          animate={{ scale: 1, filter: "brightness(1)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-[220px] sm:w-[250px] lg:w-[270px] xl:w-[290px] h-auto flex items-center justify-center"
        >
          <img
            alt={centerpiece.alt}
            className="w-full h-auto object-contain filter drop-shadow(0 20px 32px rgba(0,0,0,0.18))"
            src={centerpiece.src}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
