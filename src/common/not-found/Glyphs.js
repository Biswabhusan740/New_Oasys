import * as THREE from "three";

/**
 * Chunky, inflated "4" and "0" built from shapes (no font file needed).
 * Corners are pre-rounded in plan view and the extrusion has a big round bevel,
 * which gives the soft, puffy clay look of the reference.
 */

function roundedLoop(target, pts, r) {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const v1 = new THREE.Vector2(p0[0] - p1[0], p0[1] - p1[1]);
    const v2 = new THREE.Vector2(p2[0] - p1[0], p2[1] - p1[1]);
    const rr = Math.min(r, v1.length() / 2.2, v2.length() / 2.2);
    v1.normalize();
    v2.normalize();
    const a = [p1[0] + v1.x * rr, p1[1] + v1.y * rr];
    const b = [p1[0] + v2.x * rr, p1[1] + v2.y * rr];
    if (i === 0) target.moveTo(a[0], a[1]);
    else target.lineTo(a[0], a[1]);
    target.quadraticCurveTo(p1[0], p1[1], b[0], b[1]);
  }
  target.closePath();
}

const BEVEL = 0.1;
const EXTRUDE = {
  depth: 0.95,
  bevelEnabled: true,
  bevelThickness: 0.1,
  bevelSize: BEVEL,
  bevelOffset: 0,
  bevelSegments: 8,
  curveSegments: 64,
};

function finish(geo) {
  geo.computeBoundingBox();
  const c = new THREE.Vector3();
  geo.boundingBox.getCenter(c);
  geo.translate(-c.x, -c.y, -c.z);
  geo.computeVertexNormals();
  return geo;
}

export function makeFour() {
  // outline pulled in by the bevel size and the counter pushed out, so the bevel returns it to size
  const outer = [
    [1.3, 1.7],
    [1.3, -0.36],
    [1.62, -0.36],
    [1.62, -1.0],
    [1.3, -1.0],
    [1.3, -1.7],
    [0.62, -1.7],
    [0.62, -1.0],
    [-1.55, -1.0],
    [-1.55, -0.36],
    [0.38, 1.7],
  ].map(([x, y]) => [x * 0.94, y * 0.95]);
  const shape = new THREE.Shape();
  roundedLoop(shape, outer, 0.1);
  const tri = [
    [-0.72, -0.36],
    [0.62, -0.36],
    [0.62, 1.07],
  ];
  const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
  const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
  const grown = tri.map(([x, y]) => [cx + (x - cx) * 1.1, cy + (y - cy) * 1.1]).reverse();
  const hole = new THREE.Path();
  roundedLoop(hole, grown, 0.08);
  shape.holes.push(hole);
  return finish(new THREE.ExtrudeGeometry(shape, EXTRUDE));
}

export function makeZero() {
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, 1.28 - BEVEL, 1.75 - BEVEL, 0, Math.PI * 2, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(0, 0, 0.9 + BEVEL, 1.35 + BEVEL, 0, Math.PI * 2, true, 0);
  shape.holes.push(hole);
  return finish(new THREE.ExtrudeGeometry(shape, EXTRUDE));
}

/** world-space layout shared with the mascot */
export const LAYOUT = {
  fourX: 2.85,
  holeRx: 0.9,
  holeRy: 1.35,
  frontZ: 0.55,
  totalW: 9.3,
  totalH: 3.9,
};
