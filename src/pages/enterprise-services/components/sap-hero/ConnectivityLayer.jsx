import { forwardRef } from "react";

const GROUND_PATHS = [
  {
    id: "sap-g-mfg-hub",
    d: "M 476 410 L 552 444 C 594 462, 628 430, 672 396 L 716 360",
    modules: "manufacturing procurement",
    color: "#0085B5",
  },
  {
    id: "sap-g-hub-wh",
    d: "M 716 360 C 756 330, 796 304, 836 284 L 892 254",
    modules: "procurement supply-chain manufacturing",
    color: "#0085B5",
  },
  {
    id: "sap-g-hub-hq",
    d: "M 716 360 C 760 390, 798 424, 836 452 L 882 482",
    modules: "finance supply-chain",
    color: "#0085B5",
  },
  {
    id: "sap-g-mfg-hq",
    d: "M 518 452 C 584 494, 650 524, 712 544 C 764 560, 816 534, 882 482",
    modules: "manufacturing finance",
    color: "#0085B5",
  },
  {
    id: "sap-g-wh-hq",
    d: "M 946 252 C 1028 294, 1086 340, 1044 398 L 972 464",
    modules: "supply-chain finance procurement",
    color: "#0085B5",
  },
];

/* Elevated 3D-style overhead orchestration arcs linking facilities directly to SAP Core */
const AIR_ARCS = [
  {
    id: "sap-arc-mfg",
    d: "M 442 364 Q 560 228, 716 352",
    modules: "manufacturing",
  },
  {
    id: "sap-arc-wh",
    d: "M 838 206 Q 778 242, 716 352",
    modules: "procurement supply-chain",
  },
  {
    id: "sap-arc-hq",
    d: "M 918 452 Q 830 330, 716 352",
    modules: "finance",
  },
];

const NODES = [
  { id: "node-mfg", cx: 442, cy: 364, zone: "manufacturing" },
  { id: "node-wh", cx: 838, cy: 206, zone: "warehouse" },
  { id: "node-hq", cx: 918, cy: 452, zone: "hq" },
];

const ANCHOR_PINS = [
  {
    id: "pin-mfg",
    module: "manufacturing",
    label: "Manufacturing",
    meta: "Production Planning · PP",
    style: { left: "16%", top: "40%" },
    align: "right",
    stemX: 112,
    stemY: 14,
  },
  {
    id: "pin-wh",
    module: "supply-chain",
    label: "Logistics & Stock",
    meta: "Inventory & Procurement · MM",
    style: { left: "58%", top: "11%" },
    align: "left",
    stemX: -12,
    stemY: 28,
  },
  {
    id: "pin-hq",
    module: "finance",
    label: "Headquarters",
    meta: "Finance & People · FI/HCM",
    style: { left: "69%", top: "68%" },
    align: "left",
    stemX: -12,
    stemY: -18,
  },
];

const PULSES = [
  { id: "p-1", pathId: "sap-g-mfg-hub", color: "#F58220", r: 5.5 },
  { id: "p-2", pathId: "sap-g-hub-wh", color: "#F58220", r: 5.0 },
  { id: "p-3", pathId: "sap-g-hub-hq", color: "#0085B5", r: 5.0 },
  { id: "p-4", pathId: "sap-g-mfg-hq", color: "#F58220", r: 4.5 },
  { id: "p-5", pathId: "sap-g-wh-hq", color: "#F58220", r: 4.5 },
  { id: "p-arc-1", pathId: "sap-arc-mfg", color: "#F58220", r: 5.0 },
  { id: "p-arc-2", pathId: "sap-arc-wh", color: "#0085B5", r: 4.5 },
  { id: "p-arc-3", pathId: "sap-arc-hq", color: "#F58220", r: 4.8 },
];

const ConnectivityLayer = forwardRef(function ConnectivityLayer(
  { activeTransaction },
  ref
) {
  return (
    <div
      ref={ref}
      className="sap-eo-layer sap-eo-connectivity-layer"
      aria-hidden="true"
    >
      <svg
        className="sap-eo-svg"
        viewBox="0 0 1344 756"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <filter id="sap-ae-glow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="4" result="b1" />
            <feGaussianBlur stdDeviation="1.5" result="b2" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="sap-road-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#28A9DA" stopOpacity="1" />
            <stop offset="100%" stopColor="#0085B5" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="sap-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.25" />
            <stop offset="48%" stopColor="#0085B5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F58220" stopOpacity="0.88" />
          </linearGradient>

          <radialGradient id="sap-hub-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0085B5" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#0085B5" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0085B5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle zone emphasis ellipses */}
        <ellipse
          className="sap-eo-zone-ring"
          data-zone="manufacturing"
          cx="458"
          cy="388"
          rx="178"
          ry="96"
          stroke="#0085B5"
          strokeWidth="1.8"
          strokeDasharray="7 5"
          fill="rgba(0, 133, 181, 0.06)"
        />
        <ellipse
          className="sap-eo-zone-ring"
          data-zone="warehouse"
          cx="808"
          cy="242"
          rx="176"
          ry="92"
          stroke="#0085B5"
          strokeWidth="1.8"
          strokeDasharray="7 5"
          fill="rgba(0, 133, 181, 0.06)"
        />
        <ellipse
          className="sap-eo-zone-ring"
          data-zone="hq"
          cx="902"
          cy="474"
          rx="162"
          ry="88"
          stroke="#0085B5"
          strokeWidth="1.8"
          strokeDasharray="7 5"
          fill="rgba(0, 133, 181, 0.06)"
        />

        {/* Ground-level multi-layer data highways hugging campus roads */}
        {GROUND_PATHS.map((p) => (
          <g key={p.id} className="sap-eo-path-group" data-module={p.modules}>
            <path
              d={p.d}
              stroke="#0085B5"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.11"
            />
            <path
              id={p.id}
              className="sap-conn-path"
              d={p.d}
              stroke="url(#sap-road-grad)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* After Effects–style animated flowing energy dash */}
            <path
              className="sap-flow-streak"
              d={p.d}
              stroke="#F58220"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="24 140"
              opacity="0.85"
            />
          </g>
        ))}

        {/* Elevated 3D overhead orchestration arcs */}
        {AIR_ARCS.map((arc) => (
          <g key={arc.id} className="sap-eo-path-group" data-module={arc.modules}>
            <path
              d={arc.d}
              stroke="#0085B5"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.1"
            />
            <path
              id={arc.id}
              className="sap-conn-path sap-air-arc"
              d={arc.d}
              stroke="url(#sap-arc-grad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="8 6"
            />
          </g>
        ))}

        {/* Central SAP Core Hub Beacon with concentric ripple rings */}
        <g className="sap-conn-node sap-core-hub">
          <circle cx="716" cy="356" r="56" fill="url(#sap-hub-halo)" />
          <ellipse
            className="sap-hub-ripple"
            cx="716"
            cy="358"
            rx="16"
            ry="9"
            stroke="#0085B5"
            strokeWidth="2"
            fill="none"
          />
          <ellipse
            className="sap-hub-ripple"
            cx="716"
            cy="358"
            rx="16"
            ry="9"
            stroke="#F58220"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Base isometric disc */}
          <ellipse
            cx="716"
            cy="358"
            rx="22"
            ry="12"
            fill="#FFFFFF"
            stroke="#0085B5"
            strokeWidth="2.2"
          />
          <circle cx="716" cy="354" r="9" fill="#0085B5" />
          <circle cx="716" cy="354" r="4" fill="#FFFFFF" />
        </g>

        {/* Anchored building rooftop pins */}
        {NODES.map((n) => (
          <g key={n.id} className="sap-conn-node">
            <ellipse
              cx={n.cx}
              cy={n.cy}
              rx="14"
              ry="8"
              fill="rgba(255, 255, 255, 0.9)"
              stroke="#0085B5"
              strokeWidth="1.8"
            />
            <circle cx={n.cx} cy={n.cy} r="5.5" fill="#F58220" />
            <circle cx={n.cx} cy={n.cy} r="2.2" fill="#FFFFFF" />
          </g>
        ))}

        {/* Luminous traveling data pulses (MotionPathPlugin) */}
        {PULSES.map((pulse) => (
          <circle
            key={pulse.id}
            className="sap-data-pulse"
            data-path-id={pulse.pathId}
            cx="0"
            cy="0"
            r={pulse.r}
            fill={pulse.color}
            filter="url(#sap-ae-glow)"
            opacity="0"
          />
        ))}
      </svg>

      {/* Motion-tracked 3D HTML Anchor Pins (crisp typography, human-centric context) */}
      <div className="sap-anchor-pins">
        {ANCHOR_PINS.map((pin) => (
          <div
            key={pin.id}
            className="sap-anchor-pin"
            data-module={pin.module}
            style={pin.style}
          >
            <span className="sap-pin-dot" />
            <div className="sap-pin-text">
              <strong className="sap-pin-title">{pin.label}</strong>
              <span className="sap-pin-meta">{pin.meta}</span>
            </div>
          </div>
        ))}

        {/* Live SAP Core Handoff Ticker floating cleanly near central roundabout */}
        <div className="sap-core-callout" style={{ left: "44%", top: "48%" }}>
          <span className="sap-core-pulse-dot" />
          <div className="sap-core-callout-body">
            <span className="sap-core-eyebrow">SAP Core Sync</span>
            <strong className="sap-core-status">{activeTransaction}</strong>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ConnectivityLayer;
