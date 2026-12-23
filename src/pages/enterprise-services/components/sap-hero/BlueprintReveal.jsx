import { useMemo } from "react";
import { Line } from "@react-three/drei";

/* Convert 1344x756 image coordinates to 16x9 Three.js world space centered at (0,0) */
export function imgToWorld(px, py, z = 0.04) {
  const x = (px / 1344 - 0.5) * 16;
  const y = (0.5 - py / 756) * 9;
  return [x, y, z];
}

const BLUEPRINT_POLYLINES = [
  // Exact straight outer asphalt road diamond
  [
    [68, 344],
    [425, 198],
    [777, 94],
    [1283, 286],
    [1258, 466],
    [777, 682],
    [425, 550],
    [68, 344],
  ],
  // Inner NW–SE straight asphalt road
  [
    [425, 198],
    [570, 294],
    [740, 396],
  ],
  // Inner SW–NE straight asphalt road
  [
    [425, 550],
    [584, 474],
    [740, 396],
    [866, 336],
    [1080, 250],
  ],
  // Zone A — Manufacturing footprint
  [
    [225, 362],
    [420, 262],
    [690, 388],
    [548, 492],
    [385, 430],
    [225, 362],
  ],
  // Zone B — Warehouse footprint
  [
    [575, 218],
    [845, 136],
    [998, 212],
    [732, 342],
    [575, 218],
  ],
  // Zone C — Corporate HQ footprint
  [
    [698, 462],
    [916, 346],
    [1110, 442],
    [942, 562],
    [852, 518],
    [802, 544],
    [698, 462],
  ],
];

export default function BlueprintReveal({ blueprintOpacity = 1 }) {
  const lines = useMemo(
    () =>
      BLUEPRINT_POLYLINES.map((pts, idx) => ({
        id: `bp-${idx}`,
        points: pts.map(([px, py]) => imgToWorld(px, py, 0.05)),
        isPrimary: idx >= 3,
      })),
    []
  );

  if (blueprintOpacity <= 0.01) return null;

  return (
    <group name="blueprint-reveal">
      {lines.map((line) => (
        <Line
          key={line.id}
          points={line.points}
          color={line.isPrimary ? "#0085B5" : "#8CBBD8"}
          lineWidth={line.isPrimary ? 1.5 : 1}
          transparent
          opacity={blueprintOpacity * (line.isPrimary ? 0.85 : 0.55)}
          depthWrite={false}
        />
      ))}
    </group>
  );
}
