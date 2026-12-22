import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";

import {
  createRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// import {
//   // DEPLOYMENT_SECTION_CONTENT,
//   // DEPLOYMENT_STAGES,
// } from "../data/deployement.data";


// const STAGE_COUNT = DEPLOYMENT_STAGES.length;

const JOURNEY_SCROLL_HEIGHT = 760;

const JOURNEY_START = 0.06;
const JOURNEY_END = 0.94;

const PREMIUM_EASE = [0.16, 1, 0.3, 1];

const FONT_STACK =
  "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif";

const CONNECTOR_PORT_GAP = 16;



function generateStageLayout() {
  return [
    {
      id: "discover",
      title: "Discover",
      number: "01",
      x: 9,
      y: 18,
      side: "left",
      align: "right",
      port: "left",
    },
    {
      id: "assess",
      title: "Assess",
      number: "02",
      x: 50,
      y: 3,
      side: "top",
      align: "center",
      port: "topLeft",
    },
    {
      id: "architect",
      title: "Architect",
      number: "03",
      x: 93,
      y: 18,
      side: "right",
      align: "left",
      port: "right",
    },
    {
      id: "build",
      title: "Build",
      number: "04",
      x: 98,
      y: 50,
      side: "right",
      align: "left",
      port: "rightLower",
    },
    {
      id: "integrate",
      title: "Integrate",
      number: "05",
      x: 93,
      y: 84,
      side: "right",
      align: "left",
      port: "bottomRight",
    },
    {
      id: "validate",
      title: "Validate",
      number: "06",
      x: 50,
      y: 100,
      side: "bottom",
      align: "center",
      port: "bottom",
    },
    {
      id: "deploy",
      title: "Deploy",
      number: "07",
      x: 9,
      y: 84,
      side: "left",
      align: "right",
      port: "bottomLeft",
    },
    {
      id: "optimize",
      title: "Optimize",
      number: "08",
      x: 5,
      y: 50,
      side: "left",
      align: "right",
      port: "leftLower",
    },
  ];
}

const STAGE_LAYOUT = generateStageLayout();

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}


function getStageIndexFromProgress(progress, stageCount) {
  
  if (progress <= JOURNEY_START) {
    return 0;
  }

  if (progress >= JOURNEY_END) {
    return stageCount - 1;
  }

  const normalized = clamp(
    (progress - JOURNEY_START) / (JOURNEY_END - JOURNEY_START),
    0,
    0.999999,
  );

  return Math.min(
    stageCount - 1,
    Math.floor(normalized * stageCount),
  );
}


function JourneyBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Central ambient glow */}

      <div
        className="
          absolute
          left-1/2
          top-[52%]
          h-[620px]
          w-[880px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#38BDF8]/[0.045]
          blur-[125px]
        "
      />

      {/* Top atmospheric glow */}

      <div
        className="
          absolute
          left-1/2
          top-[-430px]
          h-[720px]
          w-[1180px]
          -translate-x-1/2
          rounded-full
          bg-[#7DD3FC]/[0.055]
          blur-[155px]
        "
      />

      {/* Left atmosphere */}

      <div
        className="
          absolute
          -left-[260px]
          top-[40%]
          h-[540px]
          w-[540px]
          rounded-full
          bg-[#0088C8]/[0.025]
          blur-[135px]
        "
      />

      {/* Right atmosphere */}

      <div
        className="
          absolute
          -right-[260px]
          top-[42%]
          h-[540px]
          w-[540px]
          rounded-full
          bg-[#38BDF8]/[0.028]
          blur-[135px]
        "
      />

      {/* Micro grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.38]
          [background-image:radial-gradient(circle,rgba(64,111,134,0.11)_1px,transparent_1px)]
          [background-size:34px_34px]
          [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_76%)]
        "
      />

      {/* Horizontal guide */}

      <div
        className="
          absolute
          left-[10%]
          right-[10%]
          top-1/2
          h-px
          bg-gradient-to-r
          from-transparent
          via-[#82AFC2]/[0.065]
          to-transparent
        "
      />

      {/* Vertical guide */}

      <div
        className="
          absolute
          bottom-[10%]
          left-1/2
          top-[10%]
          w-px
          bg-gradient-to-b
          from-transparent
          via-[#82AFC2]/[0.055]
          to-transparent
        "
      />

      {/* Fine film-grain noise for depth — very low opacity, additive */}

      <svg className="absolute inset-0 h-full w-full opacity-[0.05] mix-blend-overlay">
        <filter id="oasys-bg-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#oasys-bg-noise)" />
      </svg>

      {/* Soft vignette to pull focus toward the story card */}

      <div
        className="
          absolute
          inset-0
          [background:radial-gradient(ellipse_at_center,transparent_38%,rgba(9,32,45,0.05)_100%)]
        "
      />
    </div>
  );
}

function getCardEdgeIntersection(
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

function JourneyConnections({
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

/* =========================================================
   STAGE NODE
   ========================================================= */

function StageNode({
  stage,
  layout,
  active,
  completed,
  nodeRef,
  onSelect,
}) {
    
  return (
    <button
      ref={nodeRef}
      type="button"
      onClick={onSelect}
      aria-label={`${stage.number} ${stage.title}`}
      aria-pressed={active}
      style={{
        left: `${layout.x}%`,
        top: `${layout.y}%`,
      }}
      className="
        group
        absolute
        z-30
        -translate-x-1/2
        -translate-y-1/2
        cursor-pointer
        border-0
        bg-transparent
        p-0
        outline-none
        focus-visible:rounded-xl
        focus-visible:ring-2
        focus-visible:ring-[#0088C8]/30
        focus-visible:ring-offset-4
      "
    >
      <motion.div
        initial={false}
        animate={{
          opacity: active ? 1 : completed ? 0.58 : 0.42,
        }}
        transition={{
          duration: 0.26,
          ease: PREMIUM_EASE,
        }}
        className="relative flex h-[18px] w-[18px] items-center justify-center"
      >
        {/* NODE */}

        <span
          data-stage-dot
          className="
            relative
            flex
            h-[18px]
            w-[18px]
            shrink-0
            items-center
            justify-center
          "
        >
        

          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: active ? 0.42 : 0,
              scale: active ? 1 : 0.75,
            }}
            transition={{
              duration: 0.3,
              ease: PREMIUM_EASE,
            }}
            style={{
              backgroundColor: stage.color,
            }}
            className="
              absolute
              h-[36px]
              w-[36px]
              rounded-full
              blur-[15px]
            "
          />


          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: active ? 0.48 : 0,
              scale: active ? 1 : 0.82,
              borderColor: stage.color,
            }}
            transition={{
              duration: 0.28,
              ease: PREMIUM_EASE,
            }}
            className="
              absolute
              h-[17px]
              w-[17px]
              rounded-full
              border
            "
          />

       

          <AnimatePresence>
            {active && (
              <motion.span
                aria-hidden="true"
                key="ripple"
                initial={{ opacity: 0.35, scale: 0.6 }}
                animate={{ opacity: 0, scale: 2.6 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.8,
                  ease: "easeOut",
                  repeat: Infinity,
                }}
                style={{
                  borderColor: stage.color,
                }}
                className="
                  absolute
                  h-[17px]
                  w-[17px]
                  rounded-full
                  border
                "
              />
            )}
          </AnimatePresence>

          {/* Core dot */}

          <motion.span
            initial={false}
            animate={{
              width: active ? 8 : 6,
              height: active ? 8 : 6,

              backgroundColor: active
                ? stage.color
                : completed
                  ? "#72AFC5"
                  : "#9EB8C4",

              boxShadow: active
                ? `0 0 11px ${stage.glow}`
                : "0 0 0 rgba(0,0,0,0)",
            }}
            transition={{
              duration: 0.28,
              ease: PREMIUM_EASE,
            }}
            className="
              relative
              z-10
              rounded-full
            "
          />
        </span>

        <div
          style={{
            position: "absolute",

            left:
              layout.align === "left"
                ? 34
                : layout.align === "right"
                  ? -120
                  : 0,

            top:
              layout.side === "top"
                ? -58
                : layout.side === "bottom"
                  ? 20
                  : -15,

            transform:
              layout.align === "center"
                ? "translateX(-50%)"
                : "none",

            zIndex: 30,

            padding: "12px 18px",

            borderRadius: 18,

            background: "rgba(248,252,255,.97)",

            backdropFilter: "blur(20px)",

            boxShadow:
              "0 14px 34px rgba(15,23,42,.10), 0 1px 0 rgba(255,255,255,.6) inset",

            pointerEvents: "auto",

            fontFamily: FONT_STACK,
          }}
          className={`
            flex
            min-w-max
            flex-col

            ${
              layout.align === "right"
                ? "items-end text-right"
                : layout.align === "center"
                  ? "items-center text-center"
                  : "items-start text-left"
            }
          `}
        >
          {/* <motion.span
            initial={false}
            animate={{
              color: active ? stage.color : "#8AA0AA",
            }}
            transition={{
              duration: 0.22,
            }}
            className="
              font-mono
              text-[8px]
              font-semibold
              leading-none
              tracking-[0.18em]
            "
          >
            {stage.number}
          </motion.span> */}

          <motion.span
            initial={false}
            animate={{
              color: active
                ? "#123B4F"
                : completed
                  ? "#5D7987"
                  : "#718D9A",
            }}
            transition={{
              duration: 0.22,
            }}
            className="
              mt-[5px]
              whitespace-nowrap
              text-[16px]
              font-semibold
              leading-none
              tracking-[-0.02em]
              lg:text-[17px]
              xl:text-[18px]
            "
          >
            {stage.title}
          </motion.span>
        </div>
      </motion.div>
    </button>
  );
}

/* =========================================================
   STORY CARD
   ========================================================= */

function JourneyStoryCard({
  stage,
  cardRef,
}) {
  return (
    <div
      ref={cardRef}
      style={{
        fontFamily: FONT_STACK,
      }}
      className="
        absolute
        left-1/2
        top-1/2
        z-20

        h-[62%]
        max-h-[420px]
        min-h-[260px]

        w-[50%]
        max-w-[620px]
        min-w-[320px]

        -translate-x-1/2
        -translate-y-1/2

        overflow-hidden

        rounded-[32px]

        border
        border-white/80

        bg-[#061923]

        shadow-[0_40px_100px_rgba(15,70,100,0.20),0_1px_0_rgba(255,255,255,0.5)_inset]

        [backface-visibility:hidden]
        [transform:translateZ(0)]
      "
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={stage?.id}
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.35,
            ease: PREMIUM_EASE,
          }}
          className="absolute inset-0"
        >
          {/* IMAGE — fade out → blur → scale → blur off → fade in */}

          <motion.img
            src={stage?.image}
            alt=""
            aria-hidden="true"
            draggable={false}
            initial={{
              scale: 1.12,
              opacity: 0,
              filter: "blur(18px)",
            }}
            animate={{
              scale: 1,
              opacity: 1,
              filter: "blur(0px)",
            }}
            exit={{
              scale: 1.05,
              opacity: 0,
              filter: "blur(14px)",
            }}
            transition={{
              scale: {
                duration: 1.1,
                ease: PREMIUM_EASE,
              },

              filter: {
                duration: 0.85,
                ease: PREMIUM_EASE,
              },

              opacity: {
                duration: 0.55,
                ease: "easeOut",
              },
            }}
            className="
              pointer-events-none
              absolute
              inset-0
              h-full
              w-full
              select-none
              object-cover
            "
          />

          {/* BRAND TINT */}

          <div
            aria-hidden="true"
            style={{
              background: `
                linear-gradient(
                  135deg,
                  ${stage?.color}1F 0%,
                  transparent 46%,
                  rgba(2,10,16,0.18) 100%
                )
              `,
            }}
            className="
              pointer-events-none
              absolute
              inset-0
            "
          />

          {/* CONTENT GRADIENT */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-[#020A10]/95
              via-[#061A27]/48
              to-[#061A27]/5
            "
          />

          {/* GLASS TOP EDGE */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-[10%]
              right-[10%]
              top-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-white/60
              to-transparent
            "
          />

          {/* CARD CONTENT */}

          <div
            className="
              absolute
              inset-0
              z-10
              flex
              flex-col
              justify-between
              p-[27px]
            "
          >
            {/* META */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.24,
                delay: 0.03,
              }}
            >
              <span
                className="
                  block
                  text-[7px]
                  font-semibold
                  uppercase
                  tracking-[0.19em]
                  text-white/38
                "
              >
                DELIVERY FRAMEWORK
              </span>

              
            </motion.div>

            {/* MAIN INFORMATION */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.3,
                delay: 0.035,
                ease: PREMIUM_EASE,
              }}
              className="max-w-[420px]"
            >
              <h3
                className="
                  text-[clamp(1.5rem,2.7vw,2.35rem)]
                  font-semibold
                  leading-[0.98]
                  tracking-[-0.045em]
                  text-white
                "
              >
                {stage?.title}
              </h3>

              {/* ACCENT */}

              <motion.div
                initial={{
                  scaleX: 0,
                }}
                animate={{
                  scaleX: 1,
                }}
                transition={{
                  duration: 0.38,
                  delay: 0.08,
                  ease: PREMIUM_EASE,
                }}
                style={{
                  backgroundColor: stage?.color,
                }}
                className="
                  mt-[11px]
                  h-[2px]
                  w-[38px]
                  origin-left
                  rounded-full
                "
              />

              <p
                className="
                  mt-[11px]
                  max-w-[390px]
                  text-[11px]
                  leading-[1.55]
                  text-white/62
                  xl:text-[12px]
                "
              >
                {stage?.description}
              </p>

              {/* MAXIMUM THREE CAPABILITIES */}

              {/* <div
                className="
                  mt-[14px]
                  flex
                  flex-wrap
                  gap-[6px]
                "
              >
                {stage?.capabilities.slice(0, 3).map((capability) => (
                  <span
                    key={capability}
                    className="
                      rounded-full
                      border
                      border-white/14
                      bg-white/[0.065]
                      px-[10px]
                      py-[5px]
                      text-[7px]
                      font-medium
                      uppercase
                      tracking-[0.07em]
                      text-white/62
                      backdrop-blur-md
                    "
                  >
                    {capability}
                  </span>
                ))}
              </div> */}
            </motion.div>
          </div>
        </motion.article>
      </AnimatePresence>

      {/* INNER BORDER */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[1px]
          z-30
          rounded-[29px]
          border
          border-white/[0.08]
        "
      />

      {/* BOTTOM ACTIVE ACCENT */}

      <motion.div
        key={`card-accent-${stage?.id}`}
        initial={{
          scaleX: 0,
          opacity: 0,
        }}
        animate={{
          scaleX: 1,
          opacity: 0.8,
        }}
        transition={{
          duration: 0.46,
          ease: PREMIUM_EASE,
        }}
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent,
              ${stage?.color},
              transparent
            )
          `,

          boxShadow: `0 0 14px ${stage?.glow}`,
        }}
        className="
          pointer-events-none
          absolute
          bottom-0
          left-[20%]
          right-[20%]
          z-40
          h-[2px]
          origin-center
        "
      />
    </div>
  );
}


function MobileJourney({
  stage,
  activeIndex,
  onSelect,
  stageCount,
  stagesData
}) {
  return (
    <div
      style={{
        fontFamily: FONT_STACK,
      }}
      className="
        absolute
        inset-x-0
        bottom-0
        top-[170px]
        z-20
        flex
        flex-col
        px-5
        pb-8
        md:hidden
      "
    >
      {/* SELECTOR */}

      <div
        className="
          flex
          items-center
          gap-[6px]
          overflow-x-auto
          pb-4
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {stagesData?.map((item, index) => {
          const active = index === activeIndex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={item.title}
              className="
                shrink-0
                border-0
                bg-transparent
                p-0
              "
            >
              <motion.div
                initial={false}
                animate={{
                  width: active ? 50 : 30,

                  backgroundColor: active
                    ? item.color
                    : "#D7E4E9",
                }}
                transition={{
                  duration: 0.3,
                  ease: PREMIUM_EASE,
                }}
                className="
                  flex
                  h-[30px]
                  items-center
                  justify-center
                  rounded-full
                "
              >
                <span
                  className={`
                    font-mono
                    text-[7px]
                    font-semibold

                    ${
                      active
                        ? "text-white"
                        : "text-[#7893A0]"
                    }
                  `}
                >
                  {item.number}
                </span>
              </motion.div>
            </button>
          );
        })}
      </div>

      {/* MOBILE CARD */}

      <div
        className="
          relative
          min-h-0
          flex-1
          overflow-hidden
          rounded-[26px]
          bg-[#071923]
          shadow-[0_24px_60px_rgba(15,72,110,0.15)]
        "
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.article
            key={stage?.id}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.32,
              ease: PREMIUM_EASE,
            }}
            className="absolute inset-0"
          >
            <motion.img
              src={stage?.image}
              alt=""
              aria-hidden="true"
              draggable={false}
              initial={{
                scale: 1.025,
              }}
              animate={{
                scale: 1,
              }}
              transition={{
                duration: 0.68,
                ease: PREMIUM_EASE,
              }}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#020A10]/95
                via-[#061A27]/52
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                p-6
              "
            >
             

              <h3
                className="
                  mt-2
                  text-[30px]
                  font-semibold
                  leading-none
                  tracking-[-0.045em]
                  text-white
                "
              >
                {stage?.title}
              </h3>

              <div
                style={{
                  backgroundColor: stage?.color,
                }}
                className="
                  mt-3
                  h-[2px]
                  w-[36px]
                  rounded-full
                "
              />

              <p
                className="
                  mt-3
                  text-[11px]
                  leading-[1.55]
                  text-white/62
                "
              >
                {stage?.description}
              </p>

              {/* <div
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-1.5
                "
              >
                {stage?.capabilities?.slice(0, 3).map((capability) => (
                  <span
                    key={capability}
                    className="
                      rounded-full
                      border
                      border-white/15
                      bg-white/[0.07]
                      px-2.5
                      py-1
                      text-[7px]
                      uppercase
                      tracking-[0.06em]
                      text-white/60
                    "
                  >
                    {capability}
                  </span>
                ))}
              </div> */}

            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* MOBILE STATUS */}

      <div
        className="
          mt-4
          flex
          items-center
          justify-between
        "
      >
        <span
          className="
            font-mono
            text-[8px]
            font-semibold
            uppercase
            tracking-[0.15em]
            text-[#7893A0]
          "
        >
          Scroll to explore
        </span>

        <span
          className="
            font-mono
            text-[8px]
            font-semibold
            text-[#0088C8]
          "
        >
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(stageCount).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export function DeploymentJourney({data}) {


  const sectionRef = useRef(null);

  const ecosystemRef = useRef(null);

  const cardRef = useRef(null);

  const nodeRefs = useMemo(
    () =>
      data?.stages?.map(() =>
        createRef(),
      ),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const [connectorGeometry, setConnectorGeometry] = useState([]);

  const [ecosystemSize, setEcosystemSize] = useState({
    width: 0,
    height: 0,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,

    offset: [
      "start start",
      "end end",
    ],
  });

  const headerOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.12],
    [1, 1, 0.5],
  );

  const headerY = useTransform(
    scrollYProgress,
    [0, 0.12],
    [0, -8],
  );

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      const nextIndex = getStageIndexFromProgress(
        clamp(latest, 0, 1),
        data?.stages?.length
      );

      setActiveIndex((current) =>
        current === nextIndex
          ? current
          : nextIndex,
      );
    },
  );

  /* =======================================================
     ACTIVE DATA
     ======================================================= */

  const activeStage = useMemo(
    () =>
      data?.stages?.[activeIndex] ??
      data?.stages?.[0] ??
      {},
    [activeIndex, data?.stages],
  );

  const measureConnectors = useCallback(() => {
    const ecosystem = ecosystemRef.current;
    const card = cardRef.current;

    if (!ecosystem || !card) {
      return;
    }

    const ecosystemRect =
      ecosystem.getBoundingClientRect();

    const cardRect =
      card.getBoundingClientRect();

    if (
      ecosystemRect.width <= 0 ||
      ecosystemRect.height <= 0
    ) {
      return;
    }

    const nextGeometry = [];

    nodeRefs?.forEach((ref, index) => {
      const node = ref.current;
      const layout = STAGE_LAYOUT[index];

      if (!node || !layout) {
        return;
      }

      /*
       * Measure the actual dot instead of estimating its
       * position from the entire button.
       */

      const dot = node.querySelector(
        "[data-stage-dot]",
      );

      const targetRect =
        dot?.getBoundingClientRect() ??
        node.getBoundingClientRect();

      const start = {
        x:
          targetRect.left -
          ecosystemRect.left +
          targetRect.width / 2,

        y:
          targetRect.top -
          ecosystemRect.top +
          targetRect.height / 2,
      };

      const end = getCardEdgeIntersection(
        start,
        cardRect,
        ecosystemRect,
        layout.side,
      );

      nextGeometry.push({
        start,
        end,
      });
    });

    if (nextGeometry.length !== data?.stages?.length) {
      return;
    }

    setConnectorGeometry(nextGeometry);

    setEcosystemSize({
      width: ecosystemRect.width,
      height: ecosystemRect.height,
    });
  }, [nodeRefs]);

  /* =======================================================
     INITIAL MEASUREMENT
     ======================================================= */

  useLayoutEffect(() => {
    measureConnectors();
  }, [measureConnectors]);

  useEffect(() => {
    const ecosystem = ecosystemRef.current;
    const card = cardRef.current;

    if (!ecosystem || !card) {
      return;
    }

    let animationFrame = 0;

    const requestMeasure = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        measureConnectors();
      });
    };

    const resizeObserver = new ResizeObserver(
      requestMeasure,
    );

    resizeObserver.observe(ecosystem);
    resizeObserver.observe(card);

    window.addEventListener(
      "resize",
      requestMeasure,
      {
        passive: true,
      },
    );

    requestMeasure();

    return () => {
      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      window.removeEventListener(
        "resize",
        requestMeasure,
      );
    };
  }, [measureConnectors]);

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <section
      ref={sectionRef}
      id="how-we-deliver"
      style={{
        height: `${JOURNEY_SCROLL_HEIGHT}vh`,
      }}
      className="
        relative
        w-full
        bg-[#F8FCFF]
      "
     >
      {/* =================================================
          STICKY VIEWPORT
         ================================================= */}

      <div
        className="
          sticky
          top-0
          h-screen
          min-h-[700px]
          w-full
          overflow-hidden
          bg-[#F8FCFF]
          [isolation:isolate]
        "
      >
        <JourneyBackground />

        <motion.header
                  style={{
                    opacity: headerOpacity,
                    y: headerY,
                  }}
                  className="
                    relative
                    left-1/2
                    top-[26px]
                    z-50
                    w-[min(900px,calc(100%-40px))]
                    -translate-x-1/2
                    text-center
                  "
                >
        
                   <div
                    style={{
                      // opacity: headerInView ? 1 : 0,
                      // opacity:1,
                      // transform: headerInView ? "translateY(0)" : "translateY(30px)",
                      // transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
                    }}
                    // className="pb-3"
                  >
                    <h2
                      className="custom-header-text  font-bold tracking-tight mb-4"
                      style={{ color: "#1B1F24" }}
                    >
                      {data?.content?.title}
                    <br />
                      <span className="font-normal" style={{ color: "#2563EB" }}>{data?.content?.subtitle}</span>
                    </h2>
                  </div>
{/*         
                  <p
                    className="
                      mx-auto
                      mt-[15px]
                      hidden
                      max-w-[600px]
                      text-[11px]
                      leading-[1.55]
                      text-[#6D8794]
                      sm:block
                      lg:text-[12px]
                    "
                  >
                    {data?.content?.description}
                  </p> */}
                </motion.header>
                <div className="relative h-100">

        {/* <div className="absolute inset-0 z-10 flex flex-col px-5 pb-8 pt-[5.5rem] sm:px-8 lg:px-12"> */}
        <div className="absolute inset-0 z-10 flex flex-col px-100 pb-60 pt-[2.5rem] sm:px-8 lg:px-12">
         

          <div className="relative mx-auto mt-8 flex-1 w-full max-w-[1320px]">
            <div
              ref={ecosystemRef}
              className="absolute inset-0 hidden lg:block"
            >
              <JourneyConnections
                stagesData={data?.stages}
                geometry={connectorGeometry}
                width={ecosystemSize.width}
                height={ecosystemSize.height}
                activeIndex={activeIndex}
              />

              {data?.stages?.map((stage, index) => (
                <StageNode
                  key={stage.id}
                  stage={stage}
                  layout={STAGE_LAYOUT[index]}
                  active={index === activeIndex}
                  completed={index < activeIndex}
                  nodeRef={nodeRefs[index]}
                  onSelect={() => setActiveIndex(index)}
                />
              ))}

              <JourneyStoryCard
                stage={activeStage}
                cardRef={cardRef}
              />

              {/* <JourneyProgress activeIndex={activeIndex} /> */}
            </div>

            <div className="block h-full lg:hidden">
              <MobileJourney
                stagesData={data?.stages}
                stageCount={data?.stages?.length}
                stage={activeStage}
                activeIndex={activeIndex}
                onSelect={(index) => setActiveIndex(index)}
              />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
    