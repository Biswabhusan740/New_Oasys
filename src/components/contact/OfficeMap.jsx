import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { MAP, project } from "./worldDots";

const EASE = [0.22, 1, 0.36, 1];
const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

/* One entry per office. `stateRegion` is the state / region shown to the visitor. */
export const OFFICES = [
  {
    id: "bhubaneswar",
    name: "Bhubaneswar",
    badge: "Headquarters",
    stateRegion: "Odisha, India",
    country: "India",
    address: "Fortune Tower, Bhubaneswar, Odisha",
    meta: "Est. 2012 · 420+ Professionals",
    services: ["Global Delivery Center", "Product Engineering", "24x7 Managed Services"],
    lon: 85.82,
    lat: 20.3,
    group: "india",
    label: { dx: 9, dy: -7, anchor: "start" },
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    badge: "Delivery Center",
    stateRegion: "Karnataka, India",
    country: "India",
    address: "Technology & Consulting Hub, Bengaluru",
    meta: "Est. 2025 · 60+ Professionals",
    services: ["Consulting", "Digital Transformation", "Data & Analytics"],
    lon: 77.59,
    lat: 12.97,
    group: "india",
    label: { dx: -9, dy: 14, anchor: "end" },
  },
  {
    id: "south-africa",
    name: "South Africa",
    badge: "International Office",
    stateRegion: "South Africa",
    country: "South Africa",
    address: "Regional Advisory & Operations Center",
    meta: "Est. 2025 · 35+ Professionals",
    services: ["APAC Advisory", "Platform Operations", "Cloud Modernisation"],
    lon: 25,
    lat: -28.5,
    group: "za",
    label: { dx: 9, dy: 4, anchor: "start" },
  },
  {
    id: "riyadh",
    name: "Riyadh",
    badge: "Middle East Office",
    stateRegion: "Riyadh Region, Saudi Arabia",
    country: "Saudi Arabia",
    address: "King Fahad Road, Riyadh",
    meta: "Regional Enterprise Hub",
    services: ["Enterprise Solutions", "SAP & ERP", "Cloud Infrastructure"],
    lon: 46.68,
    lat: 24.71,
    group: "gulf",
    label: { dx: -9, dy: -7, anchor: "end" },
  },
  {
    id: "doha",
    name: "Doha",
    badge: "Middle East Office",
    stateRegion: "Doha, Qatar",
    country: "Qatar",
    address: "West Bay District, Doha",
    meta: "Regional Advisory Desk",
    services: ["Digital Transformation", "Public Sector Advisory", "Support"],
    lon: 51.53,
    lat: 25.29,
    group: "gulf",
    label: { dx: 9, dy: -7, anchor: "start" },
  },
].map((o) => ({ ...o, pt: project(o.lon, o.lat) }));

const HQ = OFFICES[0];
const MIN_W = { india: 330, gulf: 250, za: 380 };

function viewFor(group, aspect) {
  if (!group) return { cx: MAP.W / 2, cy: MAP.H / 2 + 6, w: 1000 };
  const pts = OFFICES.filter((o) => o.group === group).map((o) => o.pt);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const spanX = Math.max(...xs) - Math.min(...xs);
  const spanY = Math.max(...ys) - Math.min(...ys);
  const w = Math.max(MIN_W[group] || 200, spanX * 3.4, spanY * 3.4 * aspect);
  return { cx, cy, w };
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* The dot-matrix layers never change, so they are memoised and cost nothing per frame. */
const DotLayers = memo(function DotLayers({ strokeLand, strokeHi }) {
  return (
    <g strokeLinecap="round" fill="none">
      <path d={MAP.land} stroke="rgba(15, 42, 69, 0.26)" strokeWidth={strokeLand} strokeDasharray={`0 ${MAP.D}`} />
      <path d={MAP.hi} stroke="#0085B5" strokeOpacity="0.95" strokeWidth={strokeHi} strokeDasharray={`0 ${MAP.D}`} />
    </g>
  );
});

function arcPath(a, b) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return `M${a[0]} ${a[1]} Q${mx} ${my - dist * 0.3} ${b[0]} ${b[1]}`;
}

export default function OfficeMap({ id = "locations" }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const boxRef = useRef(null);
  const frame = useRef(0);
  const [activeId, setActiveId] = useState(HQ.id);
  const [hoverId, setHoverId] = useState(null);
  const [aspect, setAspect] = useState(MAP.W / MAP.H);
  const [view, setView] = useState(() => viewFor(null, MAP.W / MAP.H));
  const viewRef = useRef(view);
  viewRef.current = view;
  const [zoomed, setZoomed] = useState(false);

  /* keep the viewBox aspect equal to the container so the map always fills the frame */
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height) setAspect(r.width / r.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const flyTo = useCallback(
    (target) => {
      cancelAnimationFrame(frame.current);
      const from = viewRef.current;
      if (reduce) {
        setView(target);
        return;
      }
      const t0 = performance.now();
      const dur = 1150;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const e = ease(k);
        setView({
          cx: from.cx + (target.cx - from.cx) * e,
          cy: from.cy + (target.cy - from.cy) * e,
          w: from.w + (target.w - from.w) * e,
        });
        if (k < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [reduce]
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const select = useCallback(
    (office) => {
      setActiveId(office.id);
      setZoomed(true);
      flyTo(viewFor(office.group, aspect));
    },
    [aspect, flyTo]
  );

  const showWorld = useCallback(() => {
    setZoomed(false);
    flyTo(viewFor(null, aspect));
  }, [aspect, flyTo]);

  /* re-fit when the container shape changes (resize / rotate) */
  useEffect(() => {
    const current = OFFICES.find((o) => o.id === activeId);
    const target = zoomed ? viewFor(current.group, aspect) : viewFor(null, aspect);
    cancelAnimationFrame(frame.current);
    setView(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aspect]);

  const active = OFFICES.find((o) => o.id === activeId) || HQ;
  const s = view.w / 1000; // keeps pins and labels a constant on-screen size while zooming
  const vw = view.w;
  const vh = view.w / aspect;
  const viewBox = `${(view.cx - vw / 2).toFixed(2)} ${(view.cy - vh / 2).toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`;
  const dotScale = Math.pow(s, 0.55);

  /* ── scroll-linked parallax ── */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const prog = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.5 });
  const glowA = useTransform(prog, [0, 1], [-90, 90]);
  const glowB = useTransform(prog, [0, 1], [70, -70]);
  const mapY = useTransform(prog, [0, 1], [34, -34]);
  const gridY = useTransform(prog, [0, 1], [0, -120]);
  const copyY = useTransform(prog, [0, 1], [26, -18]);

  const arcs = useMemo(() => OFFICES.filter((o) => o.id !== HQ.id).map((o) => ({ id: o.id, d: arcPath(HQ.pt, o.pt) })), []);

  const countryCount = new Set(OFFICES.map((o) => o.country)).size;

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(180deg, #F5F8FC 0%, #EAF3FA 50%, #F5F8FC 100%)", ...HEADING_FONT }}
    >
      {/* depth layers (parallax) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[560px] w-[560px] rounded-full"
        style={{ y: glowA, background: "radial-gradient(circle, rgba(0,133,181,0.16) 0%, rgba(0,133,181,0) 68%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 h-[620px] w-[620px] rounded-full"
        style={{ y: glowB, background: "radial-gradient(circle, rgba(245,130,32,0.14) 0%, rgba(245,130,32,0) 66%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          y: gridY,
          backgroundImage:
            "linear-gradient(rgba(15,42,69,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(15,42,69,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)",
        }}
      />
      <div className="relative mx-auto w-[min(1240px,calc(100%-40px))] md:w-[min(1240px,calc(100%-96px))]">
        <motion.div style={{ y: copyY }} className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="m-0 text-[30px] font-bold leading-tight text-[#0F2A45] sm:text-[44px]"
            style={HEADING_FONT}
          >
            Find the team <span style={{ color: "#0085B5" }}>nearest to you</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="m-0 mt-4 text-[16px] leading-relaxed text-[#475569] sm:text-[18px]"
          >
            {OFFICES.length} offices across {countryCount} countries. Pick a location to see the state or region we operate from and how to reach the team.
          </motion.p>
        </motion.div>

        <div className="mt-12 lg:mt-16">
          {/* ── MAP ── */}
          <motion.div
            style={{ y: mapY }}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative"
          >
            <div
              ref={boxRef}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] sm:aspect-[16/9] lg:aspect-[1000/470]"
              style={{
                background: "linear-gradient(160deg, #FFFFFF 0%, #EEF5FB 100%)",
                border: "1px solid rgba(0,133,181,0.16)",
                boxShadow: "0 34px 70px -34px rgba(15,42,69,0.28)",
              }}
            >
              <svg viewBox={viewBox} className="absolute inset-0 h-full w-full" role="img" aria-label="Map of OASYS offices">
                <DotLayers strokeLand={2.1 * dotScale} strokeHi={2.7 * dotScale} />

                {/* flight arcs from headquarters */}
                {arcs.map((a) => {
                  const live = a.id === activeId || a.id === hoverId;
                  return (
                    <g key={a.id}>
                      <path d={a.d} fill="none" stroke="#F58220" strokeOpacity={live ? 0.35 : 0.14} strokeWidth={2.2 * s} strokeLinecap="round" />
                      <path
                        d={a.d}
                        fill="none"
                        stroke={live ? "#FFB066" : "#F58220"}
                        strokeOpacity={live ? 1 : 0.55}
                        strokeWidth={1.5 * s}
                        strokeLinecap="round"
                        strokeDasharray={`${5 * s} ${9 * s}`}
                      >
                        {!reduce && <animate attributeName="stroke-dashoffset" from="0" to={-14 * s} dur="1.4s" repeatCount="indefinite" />}
                      </path>
                    </g>
                  );
                })}

                {/* pins */}
                {OFFICES.map((o) => {
                  const on = o.id === activeId;
                  const hot = on || o.id === hoverId;
                  const r = (hot ? 6.4 : 5) * s;
                  return (
                    <g
                      key={o.id}
                      transform={`translate(${o.pt[0]} ${o.pt[1]})`}
                      style={{ cursor: "pointer" }}
                      onClick={() => select(o)}
                      onMouseEnter={() => setHoverId(o.id)}
                      onMouseLeave={() => setHoverId(null)}
                      tabIndex={0}
                      role="button"
                      aria-label={`${o.name}, ${o.stateRegion}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          select(o);
                        }
                      }}
                    >
                      <circle r={18 * s} fill="transparent" />
                      {!reduce && (
                        <circle r={r} fill="none" stroke={o.id === HQ.id ? "#F58220" : "#0085B5"} strokeWidth={1.4 * s}>
                          <animate attributeName="r" values={`${r};${r * 3.6}`} dur="2.4s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle r={r * 1.9} fill={o.id === HQ.id ? "rgba(245,130,32,0.18)" : "rgba(0,133,181,0.16)"} />
                      <circle r={r} fill={o.id === HQ.id ? "#F58220" : "#0085B5"} stroke="#fff" strokeWidth={1.6 * s} />
                      <text
                        x={o.label.dx * s * 1.25}
                        y={o.label.dy * s * 1.25}
                        textAnchor={o.label.anchor}
                        fontSize={13 * s}
                        fontWeight={hot ? 700 : 600}
                        fill={hot ? "#0F2A45" : "#334155"}
                        style={{ paintOrder: "stroke", stroke: "rgba(255,255,255,0.95)", strokeWidth: 3.2 * s, letterSpacing: "0.01em", pointerEvents: "none" }}
                      >
                        {o.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* soft vignette keeps the edges calm */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ boxShadow: "inset 0 0 70px 14px rgba(234,243,250,0.85)", borderRadius: 28 }}
              />

              <AnimatePresence>
                {zoomed && (
                  <motion.button
                    key="world"
                    type="button"
                    onClick={showWorld}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="absolute right-4 top-4 px-4 py-2 text-[13px] font-bold text-[#0F2A45] transition-colors hover:bg-[#EAF4FB]"
                    style={{
                      background: "rgba(255,255,255,0.92)",
                      border: "1px solid rgba(0,133,181,0.25)",
                      backdropFilter: "blur(8px)",
                      borderRadius: 999,
                    }}
                  >
                    Show world view
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ── OFFICE SWITCHER ── */}
          <ul className="m-0 mt-8 grid list-none gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-5" role="list">
            {OFFICES.map((o, i) => {
              const on = o.id === activeId;
              return (
                <motion.li
                  key={o.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
                  className="m-0 p-0"
                >
                  <button
                    type="button"
                    onClick={() => select(o)}
                    onMouseEnter={() => setHoverId(o.id)}
                    onMouseLeave={() => setHoverId(null)}
                    onFocus={() => setHoverId(o.id)}
                    onBlur={() => setHoverId(null)}
                    aria-pressed={on}
                    className="group flex w-full items-start gap-3 border-0 bg-transparent px-0 py-4 text-left"
                    style={{ borderTop: `1px solid ${on ? "rgba(245,130,32,0.7)" : "rgba(15,42,69,0.14)"}`, borderRadius: 0, transition: "border-color .3s" }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300"
                      style={{ background: on ? "#F58220" : "rgba(15,42,69,0.28)", boxShadow: on ? "0 0 0 5px rgba(245,130,32,0.2)" : "none" }}
                    />
                    <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">
                      <span className="block text-[20px] font-bold leading-tight transition-colors duration-300" style={{ color: on ? "#0F2A45" : "#64748B" }}>
                        {o.name}
                      </span>
                      <span className="mt-1 block text-[14px]" style={{ color: on ? "#0085B5" : "#7C8CA1" }}>
                        {o.stateRegion}
                      </span>
                      <span className="mt-1 block text-[13px] font-bold" style={{ color: o.id === HQ.id ? "#E06A0C" : "#0085B5", opacity: on ? 1 : 0.7 }}>
                        {o.badge}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* ── SELECTED OFFICE ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-8 grid gap-7 pt-8 sm:grid-cols-2 lg:grid-cols-4"
              style={{ borderTop: "1px solid rgba(15,42,69,0.14)" }}
            >
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#0085B5]">State / Region</div>
                <div className="mt-2 text-[24px] font-bold leading-tight text-[#0F2A45]">{active.stateRegion}</div>
              </div>
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#0085B5]">Address</div>
                <p className="m-0 mt-2 flex items-start gap-2.5 text-[16px] leading-relaxed text-[#334155]">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F58220]" />
                  <span>{active.address}</span>
                </p>
              </div>
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#0085B5]">Team</div>
                <p className="m-0 mt-2 text-[16px] leading-relaxed text-[#334155]">{active.meta}</p>
              </div>
              <div>
                <div className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#0085B5]">What this office does</div>
                <p className="m-0 mt-2 text-[16px] leading-relaxed text-[#334155]">{active.services.join(", ")}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
