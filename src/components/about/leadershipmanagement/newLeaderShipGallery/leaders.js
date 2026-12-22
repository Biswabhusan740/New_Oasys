import p1 from "../../../../assets/images/leaders/leader-1.jpg";
import p2 from "../../../../assets/images/leaders/leader-2.jpg";
import p3 from "../../../../assets/images/leaders/leader-3.jpg";
import p4 from "../../../../assets/images/leaders/leader-4.jpg";
import p5 from "../../../../assets/images/leaders/leader-5.jpg";
import p6 from "../../../../assets/images/leaders/leader-6.jpg";
import p7 from "../../../../assets/images/leaders/leader-7.jpg";
import p8 from "../../../../assets/images/leaders/leader-8.jpg";

const PHOTOS = [p1, p2, p3, p4, p5, p6, p7, p8];

export const FOUNDERS = [
  {
    image: p1,
    img: p1,
    name: "CEO Name",
    role: "Founder & Chief Executive Officer",
    from: [30, 122],
    mid: [30, 50],
    to: [18, -22],
    w: 16,
    ar: 1.26,
    start: 0.0,
    span: 0.16,
    depth: 1,
    tilt: -4,
    featured: true,
  },
  {
    image: p2,
    img: p2,
    name: "Mam Name",
    role: "Co-Founder & Managing Director",
    from: [70, 122],
    mid: [70, 50],
    to: [82, -22],
    w: 16,
    ar: 1.26,
    start: 0.03,
    span: 0.16,
    depth: 1,
    tilt: 4,
    featured: true,
  },
];

/* Non-overlapping vertical lanes so adjacent cards never collide */
const LANES_Y = [27, 52, 74];
const MID_X_LEFT = [34, 46, 38];
const MID_X_RIGHT = [66, 54, 62];

function generateTeam(count) {
  const team = [];
  const spanStart = 0.16;
  const spanEnd = 0.98;
  const step = (spanEnd - spanStart) / count;

  for (let i = 0; i < count; i++) {
    const lane = i % LANES_Y.length;
    const fromLeft = i % 2 === 0;
    const laneY = LANES_Y[lane];
    const midX = fromLeft ? MID_X_LEFT[lane] : MID_X_RIGHT[lane];

    const from = [fromLeft ? -18 : 118, laneY + (fromLeft ? 8 : -8)];
    const mid = [midX, laneY];
    const to = [fromLeft ? 118 : -18, laneY + (fromLeft ? -8 : 8)];

    const depth = 0.72 + (lane * 0.12);
    const w = 13.5 + (lane === 1 ? 1.0 : 0);
    const ar = 1.26;
    const tilt = (fromLeft ? -1 : 1) * (3 + lane * 1.5);

    team.push({
      image: PHOTOS[i % PHOTOS.length],
      img: PHOTOS[i % PHOTOS.length],
      name: `Team Member ${i + 1}`,
      role: "Leadership Team",
      from,
      mid,
      to,
      w,
      ar,
      start: spanStart + i * step,
      span: Math.min(0.18, step * 2.2),
      depth,
      tilt,
    });
  }
  return team;
}

export const TEAM = generateTeam(16);

/** Full render order: founders first, then the 16-strong team. */
export const LEADERS = [...FOUNDERS, ...TEAM];
