import React, { useEffect, useMemo, useRef, useState } from "react";

/*
 * OfficeWorldMap — country-first overview of the locations section.
 *  • "all": a calm world map with just three country markers (no city clutter).
 *  • a country: the camera glides into that country, the others collapse away and only
 *    that country's offices appear, each with its name.
 */

const VB_W = 1000;
const VB_H = 540;
const COUNTRY_NAMES = { india: "India", za: "South Africa", au: "Australia" };
const NAME_TO_GROUP = { India: "india", "South Africa": "za", Australia: "au" };

let geoPromise = null;
function loadGeo() {
  if (geoPromise) return geoPromise;
  geoPromise = Promise.all([
    import("d3-geo"),
    import("topojson-client"),
    import("world-atlas/countries-110m.json"),
  ]).then(([d3, topo, world]) => {
    const data = world.default || world;
    const projection = d3.geoMercator().fitExtent(
      [
        [28, 22],
        [VB_W - 28, VB_H - 18],
      ],
      { type: "MultiPoint", coordinates: [[-168, -56], [179, 79]] }
    );
    /* trim Antarctica: clip everything south of 56°S */
    const yCut = projection([0, -56.5])[1];
    projection.clipExtent([[-1e4, -1e4], [1e4, yCut]]);
    const path = d3.geoPath(projection);
    const land = path(topo.feature(data, data.objects.land));
    const highlight = {};
    topo.feature(data, data.objects.countries).features.forEach((f) => {
      const g = NAME_TO_GROUP[f.properties.name];
      if (g) highlight[g] = path(f);
    });
    return { project: (lon, lat) => projection([lon, lat]), land, highlight };
  });
  return geoPromise;
}

const GLIDE = "1.15s cubic-bezier(0.65, 0, 0.35, 1)";
const HOME = { cx: VB_W / 2, cy: VB_H / 2, k: 1 };

export default function OfficeWorldMap({ offices, activeId, countryGroup = "all", onSelectOffice, onSelectCountry }) {
  const wrapRef = useRef(null);
  const [geo, setGeo] = useState(null);
  const [hover, setHover] = useState(null);
  const [size, setSize] = useState({ w: 800, h: 560 });
  const [prevGroup, setPrevGroup] = useState(null);
  const lastGroup = useRef(countryGroup);

  useEffect(() => {
    let alive = true;
    loadGeo().then((g) => alive && setGeo(g));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* keep the previous country's names on screen just long enough to fade out */
  useEffect(() => {
    if (lastGroup.current === countryGroup) return undefined;
    setPrevGroup(lastGroup.current);
    lastGroup.current = countryGroup;
    const t = setTimeout(() => setPrevGroup(null), 700);
    return () => clearTimeout(t);
  }, [countryGroup]);

  const nodes = useMemo(
    () =>
      geo
        ? offices.map((o) => {
            const [x, y] = geo.project(o.lng, o.lat);
            return { o, x, y };
          })
        : [],
    [geo, offices]
  );

  /* one marker per country for the overview */
  const countries = useMemo(
    () =>
      Object.keys(COUNTRY_NAMES)
        .map((g) => {
          const list = nodes.filter((n) => n.o.group === g);
          if (!list.length) return null;
          const x = list.reduce((a, n) => a + n.x, 0) / list.length;
          const y = list.reduce((a, n) => a + n.y, 0) / list.length;
          return { group: g, label: COUNTRY_NAMES[g], count: list.length, x, y, hq: list.some((n) => n.o.hq), list };
        })
        .filter(Boolean),
    [nodes]
  );

  const cameraFor = (group) => {
    if (!geo || group === "all") return HOME;
    const c = countries.find((x) => x.group === group);
    if (!c) return HOME;
    if (c.list.length === 1) return { cx: c.x, cy: c.y, k: 3.4 };
    const xs = c.list.map((n) => n.x);
    const ys = c.list.map((n) => n.y);
    const w = Math.max(...xs) - Math.min(...xs) || 1;
    const h = Math.max(...ys) - Math.min(...ys) || 1;
    return {
      cx: (Math.max(...xs) + Math.min(...xs)) / 2,
      cy: (Math.max(...ys) + Math.min(...ys)) / 2,
      k: Math.min(5.2, (VB_W * 0.36) / w, (VB_H * 0.56) / h),
    };
  };
  const cam = cameraFor(countryGroup);
  const toScreen = (x, y, c = cam) => [(x - c.cx) * c.k + VB_W / 2, (y - c.cy) * c.k + VB_H / 2];

  /* city names per country, placed greedily so they never collide */
  const tagsByGroup = useMemo(() => {
    const out = {};
    if (!geo) return out;
    Object.keys(COUNTRY_NAMES).forEach((g) => {
      const c = cameraFor(g);
      const list = nodes
        .filter((n) => n.o.group === g)
        .map((n) => {
          const [sx, sy] = toScreen(n.x, n.y, c);
          return { n, sx, sy, w: n.o.name.length * 9 + 26 };
        })
        .sort((a, b) => a.sy - b.sy);
      const H = 28;
      const placed = [];
      const dots = list.map((d) => ({ x: d.sx, y: d.sy }));
      const hit = (r) =>
        placed.some((p) => r.x < p.x + p.w + 4 && r.x + r.w + 4 > p.x && r.y < p.y + H + 3 && r.y + H + 3 > p.y) ||
        dots.some((d) => d.x > r.x - 10 && d.x < r.x + r.w + 10 && d.y > r.y - 10 && d.y < r.y + H + 10);
      out[g] = list.map((d) => {
        const cands = [];
        [0, 1, -1, 2, -2, 3, -3].forEach((m) => {
          cands.push({ x: d.sx + 16, y: d.sy - H / 2 + m * 30 });
          cands.push({ x: d.sx - 16 - d.w, y: d.sy - H / 2 + m * 30 });
        });
        const pick = cands.find((r) => !hit({ ...r, w: d.w })) || cands[0];
        placed.push({ x: pick.x, y: pick.y, w: d.w });
        return { ...d, x: pick.x, y: pick.y };
      });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo, nodes, countries]);

  const inCountry = countryGroup !== "all";
  const layers = [countryGroup, prevGroup].filter((g, i, arr) => g && g !== "all" && arr.indexOf(g) === i);

  /* land layer: a composited CSS transform, so the glide stays smooth */
  const s = Math.min(size.w / VB_W, size.h / VB_H);
  const landTransform = `translate(${-(cam.cx - VB_W / 2) * cam.k * s}px, ${-(cam.cy - VB_H / 2) * cam.k * s}px) scale(${cam.k})`;
  const thin = (px) => px / cam.k;

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 overflow-hidden"
      style={{ background: "radial-gradient(90% 70% at 50% 40%, #f1f5f9 0%, #e1e9f1 55%, #cdd9e5 100%)" }}
    >
      <div
        className="absolute inset-0"
        style={{ transform: landTransform, transformOrigin: "50% 50%", transition: `transform ${GLIDE}`, willChange: "transform" }}
      >
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="img" aria-label="World map showing OASYS offices by country">
          <defs>
            <linearGradient id="oasys-land" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stopColor="#7ba6d0" />
              <stop offset="0.45" stopColor="#3f6a9a" />
              <stop offset="1" stopColor="#16304f" />
            </linearGradient>
            <filter id="oasys-land-glow" x="-10%" y="-10%" width="120%" height="130%">
              <feGaussianBlur stdDeviation={Math.max(2, 7 / cam.k)} />
            </filter>
          </defs>
          {geo && (
            <g>
              <path d={geo.land} transform={`translate(0 ${thin(16)})`} fill="#2b6aa8" opacity="0.4" filter="url(#oasys-land-glow)" />
              <path d={geo.land} transform={`translate(0 ${thin(5)})`} fill="#0f2a46" opacity="0.5" />
              <path d={geo.land} fill="url(#oasys-land)" stroke="#e8f1fa" strokeWidth={thin(0.9)} strokeLinejoin="round" />
              {/* countries where OASYS operates are lit; the chosen one is brightest, the rest settle back */}
              {Object.entries(geo.highlight).map(([g, d]) => {
                const chosen = countryGroup === g;
                return (
                  <path
                    key={g}
                    d={d}
                    fill={chosen ? "#8dbbe6" : "#5f93c9"}
                    fillOpacity={chosen ? 0.95 : inCountry ? 0 : 0.55}
                    stroke="#fff"
                    strokeOpacity={chosen ? 0.95 : inCountry ? 0 : 0.7}
                    strokeWidth={thin(1.1)}
                    strokeLinejoin="round"
                    style={{ transition: "fill-opacity 0.8s ease, stroke-opacity 0.8s ease" }}
                  />
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* markers + names live on their own un-zoomed layer */}
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="xMidYMid meet" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden={false}>
        <defs>
          <filter id="oasys-node-shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="2" floodColor="#0a2745" floodOpacity="0.45" />
          </filter>
        </defs>
        {/* overview: arcs + one marker per country */}
        {geo && (
          <g style={{ opacity: inCountry ? 0 : 1, transition: `opacity ${inCountry ? "0.35s" : "0.5s"} ease ${inCountry ? "0s" : "0.6s"}`, pointerEvents: inCountry ? "none" : "auto" }}>
            {countries
              .filter((c) => !c.hq)
              .map((c, i) => {
                const hq = countries.find((x) => x.hq);
                if (!hq) return null;
                const [x1, y1] = toScreen(hq.x, hq.y, HOME);
                const [x2, y2] = toScreen(c.x, c.y, HOME);
                const dist = Math.hypot(x2 - x1, y2 - y1);
                const d = `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - Math.min(140, dist * 0.3)} ${x2},${y2}`;
                return (
                  <path
                    key={c.group}
                    d={d}
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.4"
                    strokeOpacity="0.9"
                    pathLength="1"
                    strokeDasharray="1"
                    className="oasys-world-arc"
                    style={{ animationDelay: `${0.3 + i * 0.15}s` }}
                  />
                );
              })}
            {countries.map((c) => {
              const [x, y] = toScreen(c.x, c.y);
              const isHover = hover === c.group;
              const label = `${c.label} · ${c.count} ${c.count === 1 ? "office" : "offices"}`;
              const w = label.length * 8.2 + 26;
              const tx = c.group === "au" ? -w / 2 : 20;
              const ty = c.group === "au" ? 28 : c.group === "india" ? -30 : 0;
              return (
                <g
                  key={c.group}
                  style={{ cursor: "pointer", transform: `translate(${x}px, ${y}px)`, transition: `transform ${GLIDE}` }}
                  onClick={() => onSelectCountry?.(c.group)}
                  onMouseEnter={() => setHover(c.group)}
                  onMouseLeave={() => setHover(null)}
                >
                  <circle r="22" fill="transparent" />
                  <circle r="13" fill="none" stroke="#fff" strokeWidth="1.3" className="oasys-world-pulse" />
                  <circle r="10" fill="rgba(255,255,255,0.6)" filter="url(#oasys-node-shadow)" />
                  <circle r="7.4" fill="#fff" />
                  <circle r="4" fill={c.hq ? "#F58220" : "#0085B5"} />
                  <g transform={`translate(${tx} ${ty})`}>
                    <rect x="0" y="-14" width={w} height="28" rx="14" fill={isHover ? "#0F2A45" : "#fff"} fillOpacity="0.96" filter="url(#oasys-node-shadow)" style={{ transition: "fill 0.2s" }} />
                    <text x={w / 2} y="0.5" textAnchor="middle" dominantBaseline="middle" className="oasys-world-label" fill={isHover ? "#fff" : "#0F2A45"}>
                      {label}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        )}

        {/* country view: that country's offices only; names fade in as the camera lands */}
        {geo &&
          layers.map((g) =>
            (tagsByGroup[g] || []).map((c) => {
              const o = c.n.o;
              const visible = g === countryGroup;
              const isActive = o.id === activeId;
              const isHover = hover === o.id;
              const r = isActive ? 9.5 : 7;
              const lx = c.x < c.sx ? c.x + c.w : c.x;
              const showLeader = Math.abs(c.y + 14 - c.sy) > 12;
              return (
                <g
                  key={o.id}
                  style={{
                    opacity: visible ? 1 : 0,
                    transition: `opacity ${visible ? "0.55s" : "0.3s"} ease ${visible ? "0.7s" : "0s"}`,
                    pointerEvents: visible ? "auto" : "none",
                    cursor: "pointer",
                  }}
                  onClick={() => onSelectOffice?.(o.id)}
                  onMouseEnter={() => setHover(o.id)}
                  onMouseLeave={() => setHover(null)}
                >
                  {showLeader && <line x1={c.sx} y1={c.sy} x2={lx} y2={c.y + 14} stroke="#fff" strokeOpacity="0.8" strokeWidth="1" />}
                  <circle cx={c.sx} cy={c.sy} r="20" fill="transparent" />
                  {isActive && <circle cx={c.sx} cy={c.sy} r={r + 3} fill="none" stroke="#F58220" strokeWidth="1.8" className="oasys-world-pulse" />}
                  <circle cx={c.sx} cy={c.sy} r={r + 2.4} fill={isActive ? "rgba(245,130,32,0.35)" : "rgba(255,255,255,0.55)"} filter="url(#oasys-node-shadow)" />
                  <circle cx={c.sx} cy={c.sy} r={r} fill={isActive ? "#F58220" : "#fff"} stroke="#fff" strokeWidth={isActive ? 2 : 0} />
                  {!isActive && <circle cx={c.sx} cy={c.sy} r={r - 3} fill={o.hq ? "#F58220" : "#0085B5"} />}
                  <g transform={`translate(${c.x} ${c.y + 14})`}>
                    <rect
                      x="0"
                      y="-14"
                      width={c.w}
                      height="28"
                      rx="14"
                      fill={isActive ? "#F58220" : isHover ? "#0F2A45" : "#fff"}
                      fillOpacity="0.97"
                      stroke={isActive ? "#fff" : "rgba(15,42,69,0.1)"}
                      strokeWidth={isActive ? 1.5 : 1}
                      filter="url(#oasys-node-shadow)"
                      style={{ transition: "fill 0.2s" }}
                    />
                    <text x={c.w / 2} y="0.5" textAnchor="middle" dominantBaseline="middle" className="oasys-world-label" fill={isActive || isHover ? "#fff" : "#0F2A45"}>
                      {o.name}
                    </text>
                  </g>
                </g>
              );
            })
          )}
      </svg>
    </div>
  );
}
