import { AnimatePresence, motion } from "motion/react";
import { CONNECTOR_PORT_GAP, PREMIUM_EASE, clamp } from "./journey.constants";

export function getCardEdgeIntersection(
  node,
  card,
  container,
  preferredSide,
){
  const left = card.left - container.left;
  const right = card.right - container.left;

  const top = card.top - container.top;
  const bottom = card.bottom - container.top;

  const centerX = (left + right) / 2;
  const centerY = (top + bottom) / 2;

  switch (preferredSide) {
    case "left": {
      const dx = centerX - node.x;

      if (Math.abs(dx) < 0.001) {
        return {
          x: left,
          y: centerY,
        };
      }

      const t = (left - node.x) / dx;

      const y = node.y + (centerY - node.y) * t;

      return {
        x: left,
        y: clamp(y, top + 28, bottom - 28),
      };
    }

    case "right": {
      const dx = centerX - node.x;

      if (Math.abs(dx) < 0.001) {
        return {
          x: right,
          y: centerY,
        };
      }

      const t = (right - node.x) / dx;

      const y = node.y + (centerY - node.y) * t;

      return {
        x: right,
        y: clamp(y, top + 28, bottom - 28),
      };
    }

    case "top": {
      const dy = centerY - node.y;

      if (Math.abs(dy) < 0.001) {
        return {
          x: centerX,
          y: top,
        };
      }

      const t = (top - node.y) / dy;

      const x = node.x + (centerX - node.x) * t;

      return {
        x: clamp(x, left + 36, right - 36),
        y: top,
      };
    }

    case "bottom": {
      const dy = centerY - node.y;

      if (Math.abs(dy) < 0.001) {
        return {
          x: centerX,
          y: bottom,
        };
      }

      const t = (bottom - node.y) / dy;

      const x = node.x + (centerX - node.x) * t;

      return {
        x: clamp(x, left + 36, right - 36),
        y: bottom,
      };
    }

    default:
      return {
        x: centerX,
        y: centerY,
      };
  }
}


function buildConnectorPath(
  rawStart,
  end,
  curveVariance = 0,
) {
  const vx = rawStart.x - end.x;
  const vy = rawStart.y - end.y;
  const distance = Math.max(Math.hypot(vx, vy), 0.001);

  const start = {
    x: rawStart.x - (vx / distance) * CONNECTOR_PORT_GAP,
    y: rawStart.y - (vy / distance) * CONNECTOR_PORT_GAP,
  };

  const dx = end.x - start.x;
  const dy = end.y - start.y;

  const curve =
    Math.max(Math.abs(dx), Math.abs(dy)) * (0.45 + curveVariance);

  const c1x = start.x + (dx > 0 ? curve : -curve);
  const c1y = start.y;

  const c2x = end.x - (dx > 0 ? curve : -curve);
  const c2y = end.y;

  return `M ${start.x} ${start.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${end.x} ${end.y}`;
}

export function JourneyConnections({
  stagesData,
  geometry,
  width,
  height,
  activeIndex,
}) {
  if (width <= 0 || height <= 0) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="
        pointer-events-none
        absolute
        inset-0
        z-10
        h-full
        w-full
        overflow-visible
      "
    >
      <defs>
        <filter
          id="oasys-connector-glow"
          x="-100%"
          y="-100%"
          width="100%"
          height="100%"
        >
          <feGaussianBlur stdDeviation="2.5" result="blur" />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <linearGradient id="flow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#33B5E5" />
          <stop offset="70%" stopColor="#0088C8" />
          <stop offset="100%" stopColor="#005A9C" />
        </linearGradient>

        <filter id="oasys-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.05
                    0 0 0 0 0.14
                    0 0 0 0 0.2
                    0 0 0 0.03 0"
          />
        </filter>
      </defs>

      {stagesData?.map((stage, index) => {
        const connector = geometry[index];

        if (!connector) {
          return null;
        }

        const { start, end } = connector;

        const active = index === activeIndex;

        // Small deterministic variance per stage so the eight
        // connectors don't all read as identical curvature.
        const curveVariance = ((index % 3) - 1) * 0.06;

        const path = buildConnectorPath(start, end, curveVariance);

        return (
          <g key={stage.id}>
            {/* Base connector — smooth curve, glows when active */}

            <path
              d={path}
              fill="none"
              stroke={
                active
                  ? "#0088C8"
                  : "rgba(160,175,190,.22)"
              }
              strokeWidth={active ? 3 : 1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            <AnimatePresence initial={false}>
              {active && (
                <motion.g
                  key={`${stage.id}-active-layer`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* Soft glow overlay on top of the active base line */}

                  <motion.path
                    d={path}
                    fill="none"
                    stroke={stage.color}
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    filter="url(#oasys-connector-glow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.5,
                      ease: PREMIUM_EASE,
                    }}
                  />

                  {/* Animated flow travelling along the connector */}

                  <path
                    d={path}
                    fill="none"
                    stroke="url(#flow)"
                    strokeWidth="3"
                    strokeDasharray="18 14"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="60;0"
                      dur="2.5s"
                      repeatCount="indefinite"
                    />
                  </path>

                  {/* Small endpoint */}

                  <motion.circle
                    cx={end.x}
                    cy={end.y}
                    r="2"
                    fill={stage.color}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 0.9, scale: 1 }}
                    transition={{
                      duration: 0.22,
                      delay: 0.32,
                      ease: PREMIUM_EASE,
                    }}
                  />
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        );
      })}
    </svg>
  );
}
