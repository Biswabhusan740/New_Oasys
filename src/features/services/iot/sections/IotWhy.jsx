import { useState } from "react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { page } from "../iot.data";
import { SectionTitle } from "../components/IotSectionTitle";

const whyContent = getSection(page, "iot-why");

const WHY = whyContent.items.map((w) => ({ ...w, desc: w.description, image: resolveAsset(w.image) }));

/* Morphing chevron → image + text rollout card (moved from Leadership page) */
const WHY_TONES = [
  ["#F4A95C", "#E8832A", "#B95F18"],
  ["#5BB6E0", "#2F86B3", "#1E5F85"],
  ["#2A4670", "#142845", "#08111F"],
  ["#4C86AC", "#245A7E", "#153B57"],
];

const _K = 16, _N = 64, _M = _K + _N;

const _pt = (x, y) => [x, y];

const _bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
};

function _leafHalf() {
  const a = [_pt(300, 0), _pt(282, 130), _pt(205, 158), _pt(92, 190)];
  const b = [_pt(92, 190), _pt(30, 208), _pt(0, 232), _pt(0, 260)];
  const out = [[100, 50]];
  for (let i = 1; i <= _K; i++) out.push([100, 50 - (50 * i) / _K]);
  for (let j = 1; j <= _N; j++) {
    const s = (j / _N) * 2;
    const [x, y] = s <= 1 ? _bez(...a, s) : _bez(...b, s - 1);
    out.push([x / 3, y / 5.2]);
  }
  return out;
}

function _cardHalf(W = 640, H = 410, r = 30) {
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
  for (let i = 0; i <= _M; i++) {
    let d = (i / _M) * total;
    let g = 0;
    while (g < segs.length - 1 && d > segs[g].len) { d -= segs[g].len; g++; }
    const [x, y] = segs[g].at(Math.min(1, d / segs[g].len));
    out.push([(x / W) * 100, (y / H) * 100]);
  }
  return out;
}

const _poly = (half) => {
  const lower = half.slice(1, -1).reverse().map(([x, y]) => [x, 100 - y]);
  return "polygon(" + [...half, ...lower].map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",") + ")";
};

const IOT_SHAPE_LEAF = _poly(_leafHalf());

const IOT_SHAPE_CARD = _poly(_cardHalf());

export function Why() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="relative overflow-hidden py-16 lg:py-20"
      style={{
        background: "linear-gradient(180deg, #F5F8FC 0%, #ffffff 22%, #ffffff 78%, #F5F8FC 100%)",
        "--tk-leaf": IOT_SHAPE_LEAF,
        "--tk-card": IOT_SHAPE_CARD,
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={40}>
          {`${whyContent.headingLine} `}<span className="text-[#0085B5]">{whyContent.headingAccent}</span>
        </SectionTitle>
        <div className={`iot-tk-row ${active >= 0 ? "has-on" : ""}`}>
          {WHY.map((w, i) => {
            const [c0, c1, c2] = WHY_TONES[i % WHY_TONES.length];
            const on = i === active;
            const num = String(i + 1).padStart(2, "0");
            return (
              <button
                key={w.title}
                type="button"
                className={`iot-tk-leaf ${on ? "is-on" : ""}`}
                style={{ "--c0": c0, "--c1": c1, "--c2": c2 }}
                aria-expanded={on}
                onClick={() => setActive(on ? -1 : i)}
              >
                <span className="iot-tk-shape" aria-hidden="true" />
                <span className="iot-tk-closed">
                  <span className="iot-tk-closed__n">{num}</span>
                  <span className="iot-tk-closed__l">{w.label}</span>
                </span>
                <span className="iot-tk-open">
                  <span className="iot-tk-media">
                    <img src={w.image} alt={w.title} loading="lazy" />
                  </span>
                  <span className="iot-tk-body">
                    <span className="iot-tk-num">{num}</span>
                    <span className="iot-tk-title">{w.title}</span>
                    <span className="iot-tk-desc">{w.desc}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
