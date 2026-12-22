export const COL = 760;
export const LEAD = 520;
export const TAIL = 240;
export const CY = 330;
export const AMP = 50;
export const SVG_H = 660;

export const totalWidth = (count) => LEAD + COL * count + TAIL;

/**
 * Serpentine curve running left to right: one soft S per milestone.
 * The lead-in continues the same sine, gently damped, so the journey opens on
 * an elegant rising arc instead of a flat straight line.
 */
export function yAt(x) {
  const t = (x - LEAD) / COL;
  const damp = t < 0 ? Math.max(0.5, 1 + t * 0.42) : 1;
  return CY + AMP * Math.sin(Math.PI * t) * damp;
}

export function nodeX(index) {
  return LEAD + COL * index + COL / 2;
}

/** Which side of the path the card sits on: 1 = above, -1 = below. */
export function nodeSide(index) {
  return index % 2 === 0 ? 1 : -1;
}

// export type PathPoint = { x; y; t };

/** Samples the spline and stores arc-length parametrisation for smooth travel. */
export function buildPath(count, samples = 900) {
  const w = totalWidth(count);
  const raw = [];
  for (let i = 0; i <= samples; i++) {
    const x = (w * i) / samples;
    raw.push({ x, y: yAt(x) });
  }

  let d = "";
  let len = 0;
  const lengths = [0];
  for (let i = 0; i < raw.length; i++) {
    const p = raw[i];
    if (i === 0) {
      d += `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    } else {
      const q = raw[i - 1];
      const mx = (q.x + p.x) / 2;
      const my = (q.y + p.y) / 2;
      d += ` Q ${q.x.toFixed(2)} ${q.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
      len += Math.hypot(p.x - q.x, p.y - q.y);
      lengths.push(len);
    }
  }

  const pts = raw.map((p, i) => ({ ...p, t: lengths[i] / len }));
  return { d, pts, width: w, length: len };
}

/** Position along the arc-length parametrised path at progress p (0..1). */
export function pointAt(pts, p) {
  const clamped = Math.max(0, Math.min(1, p));
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].t < clamped) lo = mid + 1;
    else hi = mid;
  }
  const b = pts[lo] ?? pts[pts.length - 1];
  const a = pts[Math.max(0, lo - 1)] ?? b;
  const span = b.t - a.t || 1;
  const k = (clamped - a.t) / span;
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
}

/** Scroll progress at which the orb reaches milestone `index`. */
export function nodeProgress(pts, index) {
  const x = nodeX(index);
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].x < x) lo = mid + 1;
    else hi = mid;
  }
  return pts[lo]?.t ?? 1;
}

export function nodeProgresses(count) {
  const { pts } = buildPath(count, 300);
  return Array.from({ length: count }, (_, i) => nodeProgress(pts, i));
}
