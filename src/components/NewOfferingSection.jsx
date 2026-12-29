import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  animate,
  useTransform,
} from "motion/react";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ArrowRight, Cpu, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { TechLogo } from "../pages/technology/TechLogos";

import {
  INNER_TECHS,
  OUTER_TECHS,
//   type EcosystemTechnology,
} from "../data/offerings.data";

/* =========================================================
   POSITION HELPER
   ========================================================= */

function toXY(angle, radius) {
  const rad =
    (angle - 90) * (Math.PI / 180);

  return {
    x: 50 + radius * Math.cos(rad),
    y: 50 + radius * Math.sin(rad),
  };
}

/* =========================================================
   GLASS SPHERE PROPS
   ========================================================= */



/* =========================================================
   PREMIUM GLASS SPHERE
   ========================================================= */

function GlassSphere({
  cx,
  cy,
  r,
  color,
  name,
  label,
  active,
  onEnter,
  onLeave,
  onTap,
  inView,
  delay,
}) {
  const safeId =
    `sg-${name.replace(/[.\s/+&]/g, "")}`;

  /*
   * Small spheres use proportionally larger text.
   *
   * This keeps labels such as:
   *
   * AWS
   * SAP
   * GIS
   * K8s
   * BI
   * PG
   *
   * readable without making the sphere itself too large.
   */

  const getFontSize = () => {
    /* Supporting sphere */

    if (r <= 4.2) {
      if (label.length <= 2) {
        return r * 0.72;
      }

      if (label.length === 3) {
        return r * 0.64;
      }

      if (label.length === 4) {
        return r * 0.54;
      }

      if (label.length === 5) {
        return r * 0.46;
      }

      return r * 0.39;
    }

    /* Primary sphere */

    if (label.length <= 2) {
      return r * 0.54;
    }

    if (label.length === 3) {
      return r * 0.5;
    }

    if (label.length === 4) {
      return r * 0.44;
    }

    if (label.length <= 6) {
      return r * 0.37;
    }

    return r * 0.32;
  };

  const font = getFontSize();

  /*
   * Invisible interaction area.
   *
   * Small spheres remain visually 3.9 radius,
   * but the mouse target is larger.
   */

  const hitRadius =
    Math.max(
      r * 1.35,
      r + 1.2,
    );

  return (
    <motion.g
      style={{
        transformOrigin:
          `${cx}px ${cy}px`,

        cursor: "pointer",
      }}
      initial={{
        opacity: 0,
        scale: 0.55,
      }}
      animate={
        inView
          ? {
              opacity: 1,
              scale: 1,
            }
          : {
              opacity: 0,
              scale: 0.55,
            }
      }
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 20,
        delay,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onTap}
    >
      {/* =====================================================
          INVISIBLE HIT AREA

          Important:
          This makes small nodes much easier to interact with.
         ===================================================== */}

      <circle
        cx={cx}
        cy={cy}
        r={hitRadius}
        fill="transparent"
        pointerEvents="all"
      />

      {/* =====================================================
          SPHERE ANIMATION GROUP
         ===================================================== */}

      <motion.g
        style={{
          transformOrigin:
            `${cx}px ${cy}px`,

          pointerEvents: "none",
        }}
        animate={{
          scale:
            active
              ? 1.14
              : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 24,
        }}
      >
        {/* ===================================================
            ACTIVE AMBIENT GLOW
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r * 1.65}
          fill={color}
          opacity={
            active
              ? 0.13
              : 0
          }
          style={{
            filter:
              `blur(${Math.max(
                r * 0.42,
                0.7,
              )}px)`,

            transition:
              "opacity 300ms ease",
          }}
        />

        {/* ===================================================
            FLOATING SHADOW
           =================================================== */}

        <ellipse
          cx={cx}
          cy={cy + r * 1.03}
          rx={r * 0.68}
          ry={r * 0.17}
          fill="rgba(7,37,68,0.16)"
          style={{
            filter:
              `blur(${Math.max(
                r * 0.22,
                0.4,
              )}px)`,
          }}
        />

        {/* ===================================================
            MAIN GLASS BODY
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={`url(#${safeId})`}
          stroke={
            active
              ? "rgba(255,255,255,0.94)"
              : "rgba(255,255,255,0.64)"
          }
          strokeWidth={
            Math.max(
              r * 0.04,
              0.1,
            )
          }
          style={{
            transition:
              "stroke 300ms ease, filter 300ms ease",

            filter:
              active
                ? `drop-shadow(
                    0 ${r * 0.32}px
                    ${r * 0.58}px
                    ${color}55
                  )`
                : `drop-shadow(
                    0 ${r * 0.2}px
                    ${r * 0.36}px
                    rgba(13,59,97,0.14)
                  )`,
          }}
        />

        {/* ===================================================
            LOWER INTERNAL DEPTH
           =================================================== */}

        <ellipse
          cx={cx}
          cy={cy + r * 0.52}
          rx={r * 0.62}
          ry={r * 0.24}
          fill="rgba(0,27,58,0.13)"
          style={{
            filter:
              `blur(${Math.max(
                r * 0.06,
                0.12,
              )}px)`,
          }}
        />

        {/* ===================================================
            PRIMARY REFLECTION
           =================================================== */}

        {/* <ellipse
          cx={cx - r * 0.25}
          cy={cy - r * 0.37}
          rx={r * 0.33}
          ry={r * 0.15}
          fill="rgba(255,255,255,0.82)"
          transform={
            `rotate(-16 ${cx} ${cy})`
          }
        /> */}

        {/* ===================================================
            REFLECTION FADE
           =================================================== */}

        <ellipse
          cx={cx - r * 0.19}
          cy={cy - r * 0.25}
          rx={r * 0.43}
          ry={r * 0.24}
          fill="rgba(255,255,255,0.075)"
          transform={
            `rotate(-16 ${cx} ${cy})`
          }
        />

        {/* ===================================================
            SPECULAR DOT
           =================================================== */}

        <circle
          cx={cx + r * 0.35}
          cy={cy - r * 0.19}
          r={r * 0.055}
          fill="rgba(255,255,255,0.54)"
        />

        {/* ===================================================
            INNER GLASS RIM
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r * 0.93}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={
            Math.max(
              r * 0.025,
              0.06,
            )
          }
        />

        {/* ===================================================
            LOWER CURVATURE
           =================================================== */}

        <path
          d={`
            M ${cx - r * 0.58}
              ${cy + r * 0.58}

            Q ${cx}
              ${cy + r * 0.92}

              ${cx + r * 0.58}
              ${cy + r * 0.58}
          `}
          fill="none"
          stroke="rgba(0,27,58,0.11)"
          strokeWidth={
            Math.max(
              r * 0.035,
              0.07,
            )
          }
          strokeLinecap="round"
        />

        {/* ===================================================
            OFFICIAL TECHNOLOGY LOGO EMBLEM
           =================================================== */}

        <foreignObject
          x={cx - r * 0.72}
          y={cy - r * 0.72}
          width={r * 1.44}
          height={r * 1.44}
          style={{ pointerEvents: "none", overflow: "visible" }}
        >
          <div
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "9999px",
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(15,42,69,0.08)",
              boxShadow: "0 2px 6px rgba(15,42,69,0.16)",
              padding: "18%",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <TechLogo id={name || label} size="100%" className="w-full h-full object-contain" />
          </div>
        </foreignObject>
      </motion.g>
    </motion.g>
  );
}

/* =========================================================
   DETAIL CARD
   ========================================================= */

function DetailCard({
  tech,
}) {
  const navigate = useNavigate();

  return (
    <motion.div
      key={tech.name}
      className="
        flex-1
        rounded-3xl
        p-7
        flex
        flex-col
        justify-between
      "
      style={{
        background: `
          linear-gradient(
            145deg,
            rgba(255,255,255,0.96) 0%,
            ${tech.color}08 100%
          )
        `,

        border:
          `1.5px solid ${tech.color}30`,

        boxShadow:
          `0 20px 60px ${tech.color}18`,

        backdropFilter:
          "blur(20px)",
      }}

      /*
       * Fast transition because this card
       * changes during hover.
       */

      initial={{
        opacity: 0,
        y: 8,
        scale: 0.99,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: -5,
        scale: 0.99,
      }}
      transition={{
        duration: 0.25,
        ease: [
          0.22,
          1,
          0.36,
          1,
        ],
      }}
    >
      <div>
        {/* ===================================================
            CARD HEADER
           =================================================== */}

        <div className="flex items-center gap-3 mb-5">
          <div
            className="
              w-12
              h-12
              rounded-2xl
              flex
              items-center
              justify-center
              p-2
            "
            style={{
              background: "#ffffff",
              border: `1.5px solid ${tech.color}30`,
              boxShadow: `0 8px 24px ${tech.color}28`,
            }}
          >
            <TechLogo id={tech.name} size={28} />
          </div>

          <div>
            {/* <div
              className="
                text-xs
                uppercase
                tracking-widest
                font-mono
                mb-0.5
              "
              style={{
                color: "#9CA3AF",
              }}
            >
              Technology Ecosystem
            </div> */}

            <div
              className="
                text-lg
                font-bold
              "
              style={{
                color: "#1B1F24",
              }}
            >
              {tech.name}
            </div>
          </div>
        </div>

        {/* ===================================================
            DESCRIPTION
           =================================================== */}

        <p
          className="
            text-base
            leading-relaxed
            mb-6
          "
          style={{
            color: "#6B7280",
          }}
        >
          {tech.desc}
          {/* . Integrated into
          OASYS enterprise solutions with
          scalable architecture, security,
          performance and implementation
          support. */}
        </p>

        {/* ===================================================
            KPI BLOCKS
           =================================================== */}

        <div className="grid grid-cols-3 gap-3 mb-6">
          {tech.kpis.map(
            (kpi, index) => (
              <motion.div
                key={kpi}
                className="
                  rounded-2xl
                  p-3
                  text-center
                "
                style={{
                  background:
                    `${tech.color}0D`,

                  border:
                    `1px solid ${tech.color}22`,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  y: 4,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay:
                    index * 0.035,
                }}
              >
                <div
                  className="
                    text-xs
                    font-bold
                  "
                  style={{
                    color:
                      tech.color,
                  }}
                >
                  {kpi}
                </div>
              </motion.div>
            ),
          )}
        </div>
      </div>

    </motion.div>
  );
}

/* =========================================================
   OFFERINGS SECTION
   ========================================================= */

export function NewOfferingSection({data}) {
  
  const sectionRef =
    useRef(
      null,
    );

  const inView =
    useInView(sectionRef, {
      once: true,
      margin: "-80px",
    });

  /* =======================================================
     INTERACTION STATE
     ======================================================= */

  const [
    hovered,
    setHovered,
  ] =
    useState(
      null,
    );

  const [
    pinned,
    setPinned,
  ] =
    useState(
      null,
    );

  /*
   * IMPORTANT
   *
   * Hover takes priority.
   *
   * Example:
   *
   * AWS pinned
   * SAP hovered
   *
   * active = SAP
   *
   * When SAP mouse leaves:
   *
   * hovered = null
   * pinned = AWS
   *
   * active = AWS
   */

  const active = useMemo(() => {
    return hovered ?? pinned;
  }, [hovered, pinned]);

  /* =======================================================
     ORBIT ROTATION
     ======================================================= */

  const rotation = useMotionValue(0);

  const secondaryRotation = useTransform(
    rotation,
    (v) => -v * 0.62,
  );

  useEffect(() => {
    const controls = animate(rotation, 360, {
      duration: 240,
      ease: "linear",
      repeat: Infinity,
    });

    return () => controls.stop();
  }, [rotation]);

  /* =======================================================
     ALL TECHNOLOGIES
     ======================================================= */

  // const allTechs = [
  //   ...INNER_TECHS,
  //   ...OUTER_TECHS,
  // ];
  const allTechs = [
    ...(data?.innerTechs ?? []),
    ...(data?.outerTechs ?? []),
  ];

  /* =======================================================
     PIN / UNPIN
     ======================================================= */

  const handleTap = (
    tech
  ) => {
    setPinned(
      (current) =>
        current?.name ===
        tech.name
          ? null
          : tech,
    );
  };

  return (
    <section
      className="
        py-24
        relative
        overflow-hidden
      "
      style={{
        background: "transparent",
        position: "relative",
      }}
    >
      {/* ===================================================
          TOP DIVIDER
         =================================================== */}

      <div
        className="
          absolute
          top-0
          left-0
          right-0
          h-px
        "
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(11,92,173,0.12), transparent)",
        }}
      />

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >
        {/* =================================================
            HEADER
           ================================================= */}

        <div className="mb-14 overflow-hidden text-center">
          {/* <motion.span
            className="
              hero-badge
              mb-4
              inline-flex
              items-center
              gap-2
              rounded-full
              px-4
              py-1.5
              text-xs
              uppercase
              tracking-widest
              font-mono
            "
            style={{
              background: "rgba(11,92,173,0.07)",
              color: "#0B5CAD",
              border: "1px solid rgba(11,92,173,0.12)",
            }}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={
              inView
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
          >
            <Layers className="h-3 w-3" />
            Technology Ecosystem
          </motion.span> */}

          <motion.div
              className="
                mb-4
                text-4xl
                lg:text-5xl
                xl:text-6xl
                font-semibold
                tracking-tight
                leading-tight
              "
              style={{
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.4,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h2
                className="custom-header-text font-bold tracking-tight leading-tight"
                style={{ color: '#1B1F24' }}
              >
                {data?.titleMain} <span style={{ color: '#0B5CAD' }}>{data?.titleAccent}</span>
              </h2>
            </motion.div>

          <motion.p
              className="
                mx-auto
                max-w-3xl
                text-lg
                leading-relaxed
              "
              style={{
                color: "#64748B",
                fontFamily: "'IBM Plex Sans', sans-serif",
              }}
              initial={{
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.4,
              }}
              transition={{
                delay: 0.2,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
             {data?.subtitle}
            </motion.p>
        </div>

        {/* =================================================
            MAIN CONTENT
           ================================================= */}

        <div
          ref={sectionRef}
          className="
            flex
            flex-col
            lg:flex-row
            gap-8
            items-stretch
          "
        >
          {/* =================================================
              LEFT SIDE
              TECHNOLOGY CONSTELLATION
             ================================================= */}

          <div
            className="
              w-full
              lg:w-[54%]
              relative
            "
          >
            <div
              className="relative responssive-orbiter-section"
              style={{
                minHeight: 520,
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="
                  w-full
                  h-full
                  absolute
                  inset-0
                "
                style={{
                  padding: "3%",
                  overflow:
                    "visible",
                }}
              >
                {/* ===========================================
                    DEFINITIONS
                   =========================================== */}

                <defs>
                  {/* Technology gradients */}

                  {allTechs.map(
                    (tech) => {
                      const id =
                        `sg-${tech.name.replace(
                          /[.\s/+&]/g,
                          "",
                        )}`;

                      return (
                        <radialGradient
                          key={id}
                          id={id}
                          cx="31%"
                          cy="23%"
                          r="78%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.96"
                          />

                          <stop
                            offset="12%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.38"
                          />

                          <stop
                            offset="30%"
                            stopColor={
                              tech.color
                            }
                            stopOpacity="0.78"
                          />

                          <stop
                            offset="64%"
                            stopColor={
                              tech.color
                            }
                            stopOpacity="1"
                          />

                          <stop
                            offset="100%"
                            stopColor={
                              tech.color
                            }
                            stopOpacity="0.78"
                          />
                        </radialGradient>
                      );
                    },
                  )}

                  {/* Center OASYS gradient */}

                  <radialGradient
                    id="centerGrad2"
                    cx="33%"
                    cy="26%"
                    r="68%"
                  >
                    <stop
                      offset="0%"
                      stopColor="white"
                      stopOpacity="0.95"
                    />

                    <stop
                      offset="38%"
                      stopColor="#2F80ED"
                      stopOpacity="0.8"
                    />

                    <stop
                      offset="100%"
                      stopColor="#0B5CAD"
                      stopOpacity="1"
                    />
                  </radialGradient>
                </defs>

                {/* ===========================================
                    ORBIT 01
                   =========================================== */}

                <motion.g
                  style={{
                    rotate: rotation,
                    transformOrigin: "50px 50px",
                    pointerEvents: "none",
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="31"
                    fill="none"
                    stroke="rgba(11,92,173,0.25)"
                    strokeWidth="0.48"
                    strokeDasharray="0.55 2.8"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* ===========================================
                    ORBIT 02
                   =========================================== */}

                <motion.g
                  style={{
                    rotate: secondaryRotation,
                    transformOrigin: "50px 50px",
                    pointerEvents: "none",
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="43"
                    fill="none"
                    stroke="rgba(11,92,173,0.17)"
                    strokeWidth="0.42"
                    strokeDasharray="0.45 3.2"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Center orbital guide */}

                <circle
                  cx="50"
                  cy="50"
                  r="18"
                  fill="none"
                  stroke="rgba(11,92,173,0.08)"
                  strokeWidth="0.35"
                  pointerEvents="none"
                />

                {/* ===========================================
                    INNER CONNECTORS
                   =========================================== */}

                {data?.innerTechs?.map(
                  (tech) => {
                    const pos =
                      toXY(
                        tech.angle,
                        tech.radius,
                      );

                    const isActive =
                      active?.name ===
                      tech.name;

                    return (
                      <line
                        key={
                          `inner-${tech.name}`
                        }
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={
                          isActive
                            ? tech.color
                            : "rgba(11,92,173,0.18)"
                        }
                        strokeWidth={
                          isActive
                            ? 0.72
                            : 0.34
                        }
                        strokeDasharray={
                          isActive
                            ? undefined
                            : "2 5"
                        }
                        pointerEvents="none"
                        style={{
                          transition:
                            "stroke 300ms ease, stroke-width 300ms ease, opacity 300ms ease",
                        }}
                      />
                    );
                  },
                )}

                {/* ===========================================
                    OUTER CONNECTORS
                   =========================================== */}

                {data?.outerTechs?.map(
                  (tech) => {
                    const pos =
                      toXY(
                        tech.angle,
                        tech.radius,
                      );

                    const isActive =
                      active?.name ===
                      tech.name;

                    return (
                      <line
                        key={
                          `outer-${tech.name}`
                        }
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={
                          isActive
                            ? tech.color
                            : "rgba(11,92,173,0.11)"
                        }
                        strokeWidth={
                          isActive
                            ? 0.52
                            : 0.24
                        }
                        strokeDasharray={
                          isActive
                            ? undefined
                            : "1.5 6"
                        }
                        pointerEvents="none"
                        style={{
                          transition:
                            "stroke 300ms ease, stroke-width 300ms ease, opacity 300ms ease",
                        }}
                      />
                    );
                  },
                )}

                {/* ===========================================
                    OUTER SUPPORTING SPHERES
                   =========================================== */}

                {data?.outerTechs?.map(
                  (
                    tech,
                    index,
                  ) => {
                    const pos =
                      toXY(
                        tech.angle,
                        tech.radius,
                      );

                    return (
                      <GlassSphere
                        key={
                          tech.name
                        }
                        cx={pos.x}
                        cy={pos.y}
                        r={3.9}
                        color={
                          tech.color
                        }
                        name={
                          tech.name
                        }
                        label={
                          tech.short
                        }
                        active={
                          active?.name ===
                          tech.name
                        }
                        onEnter={() =>
                          setHovered(
                            tech,
                          )
                        }
                        onLeave={() =>
                          setHovered(
                            null,
                          )
                        }
                        onTap={() =>
                          handleTap(
                            tech,
                          )
                        }
                        inView={
                          inView
                        }
                        delay={
                          0.85 +
                          index *
                            0.07
                        }
                      />
                    );
                  },
                )}

                {/* ===========================================
                    INNER PRIMARY SPHERES
                   =========================================== */}

                {data?.innerTechs?.map(
                  (
                    tech,
                    index,
                  ) => {
                    const pos =
                      toXY(
                        tech.angle,
                        tech.radius,
                      );

                    return (
                      <GlassSphere
                        key={
                          tech.name
                        }
                        cx={pos.x}
                        cy={pos.y}
                        r={5.2}
                        color={
                          tech.color
                        }
                        name={
                          tech.name
                        }
                        label={
                          tech.short
                        }
                        active={
                          active?.name ===
                          tech.name
                        }
                        onEnter={() =>
                          setHovered(
                            tech,
                          )
                        }
                        onLeave={() =>
                          setHovered(
                            null,
                          )
                        }
                        onTap={() =>
                          handleTap(
                            tech,
                          )
                        }
                        inView={
                          inView
                        }
                        delay={
                          0.5 +
                          index *
                            0.07
                        }
                      />
                    );
                  },
                )}

                {/* ===========================================
                    CENTER OASYS
                   =========================================== */}

                <motion.g
                  style={{
                    transformOrigin:
                      "50px 50px",

                    pointerEvents:
                      "none",
                  }}
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={
                    inView
                      ? {
                          opacity: 1,
                          scale: 1,
                        }
                      : {}
                  }
                  transition={{
                    type:
                      "spring",

                    stiffness:
                      180,

                    damping:
                      14,

                    delay:
                      0.25,
                  }}
                >
                  {/* Ambient pulse */}

                  <motion.circle
                    cx="50"
                    cy="50"
                    r="15.5"
                    fill="rgba(47,128,237,0.04)"
                    stroke="rgba(11,92,173,0.3)"
                    strokeWidth="0.45"
                    initial={{ r: 15.5 }}
                    animate={{
                      r: [
                        15.5,
                        19,
                        15.5,
                      ],

                      opacity: [
                        0.3,
                        0.06,
                        0.3,
                      ],
                    }}
                    transition={{
                      duration:
                        3.2,

                      repeat:
                        Infinity,

                      ease:
                        "easeInOut",
                    }}
                  />

                  {/* Aura */}

                  <circle
                    cx="50"
                    cy="50"
                    r="13.3"
                    fill="rgba(47,128,237,0.05)"
                    stroke="rgba(47,128,237,0.10)"
                    strokeWidth="0.3"
                  />

                  {/* Main center sphere */}

                  <circle
                    cx="50"
                    cy="50"
                    r="11.5"
                    fill="url(#centerGrad2)"
                    stroke="rgba(255,255,255,0.38)"
                    strokeWidth="0.45"
                    style={{
                      filter:
                        "drop-shadow(0 2px 3px rgba(11,92,173,0.22))",
                    }}
                  />

                  {/* Main reflection */}

                  <ellipse
                    cx="46.8"
                    cy="46.2"
                    rx="4.7"
                    ry="2.7"
                    fill="rgba(255,255,255,0.75)"
                  />

                  {/* Secondary reflection */}

                  <ellipse
                    cx="52.8"
                    cy="54.2"
                    rx="2.3"
                    ry="1.3"
                    fill="rgba(255,255,255,0.22)"
                  />

                  {/* Glass rim */}

                  <circle
                    cx="50"
                    cy="50"
                    r="11.5"
                    fill="none"
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="0.35"
                  />

                  {/* OASYS label */}

                  <text
                    x="50"
                    y="51.2"
                    textAnchor="middle"
                    fontFamily="'IBM Plex Sans', sans-serif"
                    fontSize="2.9"
                    fontWeight="800"
                    fill="white"
                    style={{
                      userSelect:
                        "none",

                      filter:
                        "drop-shadow(0 1px 1px rgba(0,35,75,0.25))",
                    }}
                  >
                    {/* OASYS  */} {data?.companyName}
                  </text>
                </motion.g>
              </svg>
            </div>

          
          </div>

          {/* =================================================
              RIGHT SIDE
             ================================================= */}

          <div
            className="
            w-full
            lg:w-[46%]
            flex
            flex-col
            min-h-[550px]
            relative
          "
        >
            {/* =================================================
                DETAIL / DEFAULT CONTENT
               ================================================= */}

            <AnimatePresence mode="wait" initial={false}>
              {active ? (
                <DetailCard
                  key={
                    active.name
                  }
                  tech={
                    active
                  }
                />
              ) : (
                <motion.div
                  key="default"
                  className="
                    flex-1
                    flex
                    flex-col
                    justify-between
                  "
                  initial={{
                    opacity: 0,
                    y: 6,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                  }}
                  transition={{
                    duration:
                      0.24,
                  }}
                >
                  {/* =========================================
                      DEFAULT INTRO
                     ========================================= */}

                  <div className="mb-6">
                    <h3
                      className="
                        text-2xl
                        font-semibold
                        tracking-tight
                        mb-3
                      "
                      style={{
                        color:
                          "#1B1F24",
                      }}
                    >
                      {/* Best-in-class
                      technologies, */}
                      {data?.heading}
                      <br />

                     
                    </h3>

                    <p
                      className="
                        text-base
                        leading-relaxed
                      "
                      style={{
                        color:
                          "#6B7280",
                      }}
                    >
                      {/* Explore the technologies
                      powering OASYS enterprise
                      platforms, intelligent
                      systems and digital
                      transformation solutions. */}
                      {data?.description}
                    </p>
                  </div>

                  {/* =========================================
                      PRIMARY TECHNOLOGY CARDS
                     ========================================= */}

                  <div
                    className="
                      grid
                      grid-cols-2
                      sm:grid-cols-4
                      gap-2.5
                      mb-5
                    "
                  >
                    {data?.innerTechs?.map(
                      (
                        tech,
                        index,
                      ) => {
                        const isActive =
                          active
                          tech.name;

                        return (
                          <motion.button
                            type="button"
                            key={
                              tech.name
                            }
                            className="
                              p-3.5
                              text-center
                              cursor-pointer
                            "
                            style={{
                                borderRadius:"10px",
                              background:
                                isActive
                                  ? `${tech.color}0F`
                                  : "rgba(255,255,255,0.88)",

                              border:
                                isActive
                                  ? `1px solid ${tech.color}35`
                                  : "1px solid rgba(11,92,173,0.08)",

                              boxShadow:
                                isActive
                                  ? `0 8px 24px ${tech.color}12`
                                  : "0 2px 12px rgba(11,92,173,0.04)",
                            }}
                            initial={{
                              opacity:
                                0,

                              scale:
                                0.8,

                              y:
                                14,
                            }}
                            animate={
                              inView
                                ? {
                                    opacity:
                                      1,

                                    scale:
                                      1,

                                    y:
                                      0,
                                  }
                                : {}
                            }
                            transition={{
                              type:
                                "spring",

                              stiffness:
                                300,

                              damping:
                                18,

                              delay:
                                0.4 +
                                index *
                                  0.065,
                            }}
                              whileHover={{
                              scale: 1.04,
                              background: `${tech.color}0F`,
                            }}
                            whileTap={{
                              scale:
                                0.98,
                            }}
                            onMouseEnter={() =>
                              setHovered(
                                tech,
                              )
                            }
                            onMouseLeave={() =>
                              setHovered(
                                null,
                              )
                            }
                            onClick={() =>
                              handleTap(
                                tech,
                              )
                            }
                          >
                            {/* Mini glass sphere */}

                            <div
                              className="
                                mx-auto
                                mb-2
                                rounded-full
                                flex
                                items-center
                                justify-center
                                text-white
                                text-[9px]
                                font-black
                                relative
                                overflow-hidden
                              "
                              style={{
                                width:
                                  30,

                                height:
                                  30,

                                background:
                                  `radial-gradient(
                                    circle at 32% 24%,
                                    rgba(255,255,255,0.98) 0%,
                                    rgba(255,255,255,0.32) 15%,
                                    ${tech.color}D9 40%,
                                    ${tech.color} 72%,
                                    ${tech.color}D0 100%
                                  )`,

                                boxShadow:
                                  isActive
                                    ? `0 6px 18px ${tech.color}55`
                                    : `0 5px 14px ${tech.color}35`,

                                border:
                                  isActive
                                    ? "1px solid rgba(255,255,255,0.95)"
                                    : "1px solid rgba(255,255,255,0.72)",
                              }}
                            >
                              <span
                                style={{
                                  position: "relative",
                                  zIndex: 2,
                                  width: 22,
                                  height: 22,
                                  borderRadius: "9999px",
                                  background: "rgba(255,255,255,0.95)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  padding: 3,
                                }}
                              >
                                <TechLogo id={tech.name} size={15} />
                              </span>
                            </div>

                            <div
                              className="
                                text-xs
                                font-bold
                              "
                              style={{
                                color:
                                  tech.color,
                              }}
                            >
                              {
                                tech.name
                              }
                            </div>

                            <div
                              className="
                                text-[9px]
                                leading-tight
                                mt-1
                              "
                              style={{
                                color:
                                  "#9CA3AF",
                              }}
                            >
                              {/* {
                                tech.desc
                              } */}
                            </div>
                          </motion.button>
                        );
                      },
                    )}
                  </div>

                  {/* =========================================
                      SUPPORTING TECHNOLOGIES
                     ========================================= */}

                  <div
                    className="
                      rounded-2xl
                      p-4
                    "
                    style={{
                      background:
                        "rgba(11,92,173,0.04)",

                      border:
                        "1px solid rgba(11,92,173,0.08)",
                    }}
                  >
                    <div
                      className="
                        flex
                        flex-wrap
                        gap-2
                      "
                    >
                      {data?.outerTechs?.map(
                        (tech) => {
                          const isActive =
                            active?.name ===
                            tech.name;

                          return (
                            <motion.button
                              type="button"
                              key={
                                tech.name
                              }
                              className="
                                px-3
                                py-1
                                text-xs
                                font-medium
                                cursor-pointer
                              "
                              style={{
                                borderRadius:"50px",
                                background:
                                  isActive
                                    ? `${tech.color}14`
                                    : "rgba(255,255,255,0.8)",

                                border:
                                  isActive
                                    ? `1px solid ${tech.color}38`
                                    : "1px solid rgba(11,92,173,0.1)",

                                color:
                                  isActive
                                    ? tech.color
                                    : "#374151",

                                boxShadow:
                                  isActive
                                    ? `0 4px 14px ${tech.color}12`
                                    : "none",
                              }}
                              whileHover={{
                                background:
                                  `${tech.color}12`,

                                color:
                                  tech.color,

                                scale:
                                  1.05,
                              }}
                              whileTap={{
                                scale:
                                  0.98,
                              }}
                              onMouseEnter={() =>
                                setHovered(
                                  tech,
                                )
                              }
                              onMouseLeave={() =>
                                setHovered(
                                  null,
                                )
                              }
                              onClick={() =>
                                handleTap(
                                  tech,
                                )
                              }
                            >
                              {
                                tech.name
                              }
                            </motion.button>
                          );
                        },
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
