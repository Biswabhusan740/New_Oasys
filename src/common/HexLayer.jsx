import { useMemo } from "react";
import { motion } from "motion/react";

function HexLayer({ style }) {
  const hexes = useMemo(
    () => [
      { x: 90, y: 130, r: 68, op: 0.055 },
      { x: 350, y: 80, r: 45, op: 0.04 },
      { x: 650, y: 200, r: 82, op: 0.05 },
      { x: 920, y: 100, r: 55, op: 0.06 },
      { x: 1150, y: 280, r: 42, op: 0.04 },
      { x: 1380, y: 120, r: 72, op: 0.055 },
      { x: 180, y: 480, r: 52, op: 0.04 },
      { x: 780, y: 440, r: 40, op: 0.05 },
      { x: 1250, y: 460, r: 60, op: 0.04 },
    ],
    [],
  );

  const hp = (cx, cy, r) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join("L");

  return (
    <div className="absolute inset-0 pointer-events-none" style={style}>
      <svg className="w-full h-full">
        {hexes.map((h, i) => (
          <motion.path
            key={i}
            d={`M${hp(h.x, h.y, h.r)}Z`}
            fill="none"
            stroke="rgba(79,209,255,1)"
            strokeWidth="0.75"
            opacity={h.op}
            animate={{ opacity: [h.op, h.op * 2.5, h.op] }}
            transition={{
              duration: 4.5 + i * 0.65,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.55,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
export default HexLayer