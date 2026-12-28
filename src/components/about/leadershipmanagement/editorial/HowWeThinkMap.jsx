import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "./motion";
import "./think.css";

// Strictly OASYS brand palette: [light, main, deep]
const TONES = [
  ["#F4A95C", "#E8832A", "#B95F18"],
  ["#5BB6E0", "#2F86B3", "#1E5F85"],
  ["#2A4670", "#142845", "#08111F"],
  ["#5AAEDB", "#3A86B5", "#256D98"],
  ["#4C86AC", "#245A7E", "#153B57"],
];

/* ---------- shape morph: curved leaf  →  rounded card ----------
   Both outlines are polygons with the SAME number of points, so CSS can tween clip-path between them. */
const K = 8, N = 28, M = K + N;
const pt = (x, y) => [x, y];
const bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
};
// upper half of the leaf outline in a 300×520 box (right slit → bulb tip), as percentages
function leafHalf() {
  const a = [pt(300, 0), pt(282, 130), pt(205, 158), pt(92, 190)];
  const b = [pt(92, 190), pt(30, 208), pt(0, 232), pt(0, 260)];
  const out = [[100, 50]];
  for (let i = 1; i <= K; i++) out.push([100, 50 - (50 * i) / K]); // up the slit
  for (let j = 1; j <= N; j++) {
    const s = j / N * 2;
    const [x, y] = s <= 1 ? bez(...a, s) : bez(...b, s - 1);
    out.push([x / 3, y / 5.2]);
  }
  return out;
}
// upper half of a rounded rectangle (right-middle → top → left-middle), uniform arc length, as percentages
function cardHalf(W = 640, H = 410, r = 30) {
  const segs = [];
  const line = (x0, y0, x1, y1) => segs.push({ len: Math.hypot(x1 - x0, y1 - y0), at: (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t] });
  const arc = (cx, cy, a0, a1) => segs.push({ len: Math.abs(a1 - a0) * r, at: (t) => [cx + r * Math.cos(a0 + (a1 - a0) * t), cy + r * Math.sin(a0 + (a1 - a0) * t)] });
  line(W, H / 2, W, r);
  arc(W - r, r, 0, -Math.PI / 2);
  line(W - r, 0, r, 0);
  arc(r, r, -Math.PI / 2, -Math.PI);
  line(0, r, 0, H / 2);
  const total = segs.reduce((s, g) => s + g.len, 0);
  const out = [];
  for (let i = 0; i <= M; i++) {
    let d = (i / M) * total;
    let g = 0;
    while (g < segs.length - 1 && d > segs[g].len) { d -= segs[g].len; g++; }
    const [x, y] = segs[g].at(Math.min(1, d / segs[g].len));
    out.push([(x / W) * 100, (y / H) * 100]);
  }
  return out;
}
const poly = (half) => {
  const lower = half.slice(1, -1).reverse().map(([x, y]) => [x, 100 - y]);
  return "polygon(" + [...half, ...lower].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",") + ")";
};
const SHAPE_LEAF = poly(leafHalf());
const SHAPE_CARD = poly(cardHalf());

/**
 * "How We Think." — five curved leaves. Hover (or tap / focus) a leaf and that same curve rolls out
 * and expands into its card; the other leaves fold narrower. Leave the section and it closes again.
 */
export default function HowWeThinkMap({ title = "How We Think.", sub, items = [] }) {
  const root = useRef(null);
  const [active, setActive] = useState(-1);
  const timer = useRef(0);
  const n = items.length;

  const go = (i, delay = 70) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), delay);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  useGSAP(
    () => {
      if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(gsap.utils.selector(root.current)(".tk-leaf"), {
        y: 50, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });
    },
    { scope: root, dependencies: [n] }
  );

  if (!n) return null;
  const pad = (i) => String(i + 1).padStart(2, "0");

  return (
    <section ref={root} className="tk" aria-labelledby="th-title" style={{ "--tk-leaf": SHAPE_LEAF, "--tk-card": SHAPE_CARD }}>
      <div className="tk__in">
        <header className="tk__head">
          <h2 id="th-title" className="tk__title">{title}</h2>
        </header>

        <div className={`tk-row ${active >= 0 ? "has-on" : ""}`} onMouseLeave={() => go(-1, 150)}>
          {items.map((t, i) => {
            const [c0, c1, c2] = TONES[i % TONES.length];
            const on = i === active;
            return (
              <button
                key={t.title || i}
                type="button"
                className={`tk-leaf ${on ? "is-on" : ""}`}
                style={{ "--c0": c0, "--c1": c1, "--c2": c2 }}
                aria-expanded={on}
                onMouseEnter={() => go(i)}
                onFocus={() => go(i, 0)}
                onBlur={() => go(-1, 0)}
                onClick={() => go(on ? -1 : i, 0)}
              >
                <span className="tk-shape" aria-hidden="true" />
                <span className="tk-closed">
                  <span className="tk-closed__n">{pad(i)}</span>
                  <span className="tk-closed__l">{t.title}</span>
                </span>
                <span className="tk-open">
                  <span className="tk-open__top">
                    <span className="tk-open__n">{pad(i)}</span>
                    {t.sub && <span className="tk-open__sub">{t.sub}</span>}
                  </span>
                  <span className="tk-open__t">{t.title}</span>
                  <span className="tk-open__x">{t.text}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
