import * as THREE from "three";
import { DEFAULT_KEYBOARD_CONFIG } from "./keyboardConfig";

/* ══════════════════════════════════════════════════════════════════════════
   PRECISION TAPERED KEYCAP GEOMETRY GENERATOR
   - Top width is tapered to 72% of base width (taper: 0.72)
   - Rounded corner radius: 0.08 of key width
   - Beveled top edge: 0.05 of key width
   - Cached by unit width for optimal 60 FPS performance
   ══════════════════════════════════════════════════════════════════════════ */

const geometryCache = new Map();

export function getKeycapGeometry(
  width,
  depth,
  height,
  taper = DEFAULT_KEYBOARD_CONFIG.taper,
  radiusRatio = DEFAULT_KEYBOARD_CONFIG.radius,
  bevelRatio = DEFAULT_KEYBOARD_CONFIG.bevel
) {
  const cacheKey = `${width.toFixed(3)}_${depth.toFixed(3)}_${height.toFixed(3)}_${taper}_${radiusRatio}_${bevelRatio}`;
  if (geometryCache.has(cacheKey)) {
    return geometryCache.get(cacheKey);
  }

  const w = width;
  const d = height; // depth on X-Z plane
  const h = depth;  // vertical extrusion thickness
  const radius = Math.min(w * radiusRatio, d * 0.35, 0.18);
  const bevel = Math.min(w * bevelRatio, 0.06);

  const shape = new THREE.Shape();
  const halfW = w / 2;
  const halfD = d / 2;

  shape.moveTo(-halfW + radius, -halfD);
  shape.lineTo(halfW - radius, -halfD);
  shape.quadraticCurveTo(halfW, -halfD, halfW, -halfD + radius);
  shape.lineTo(halfW, halfD - radius);
  shape.quadraticCurveTo(halfW, halfD, halfW - radius, halfD);
  shape.lineTo(-halfW + radius, halfD);
  shape.quadraticCurveTo(-halfW, halfD, -halfW, halfD - radius);
  shape.lineTo(-halfW, -halfD + radius);
  shape.quadraticCurveTo(-halfW, -halfD, -halfW + radius, -halfD);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: bevel,
    bevelThickness: bevel,
  });

  geom.center();

  // Apply trapezoidal taper: top vertices (positive Z before rotation) scale inward to 72%
  const pos = geom.attributes.position;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }

  const rangeZ = Math.max(maxZ - minZ, 0.001);
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const norm = (z - minZ) / rangeZ;
    // Base (norm = 0) is 1.0, Top (norm = 1) is taper (0.72)
    const factor = THREE.MathUtils.lerp(1.0, taper, Math.max(0, Math.min(1, norm)));
    pos.setX(i, pos.getX(i) * factor);
    pos.setY(i, pos.getY(i) * factor);
  }

  // Rotate geometry so vertical extrusion faces +Y
  geom.rotateX(-Math.PI / 2);
  geom.computeVertexNormals();

  geometryCache.set(cacheKey, geom);
  return geom;
}

