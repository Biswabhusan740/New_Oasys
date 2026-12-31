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
import { TechLogo } from "../../technology/TechLogos";
import { GlassSphere } from "./offering/GlassSphere";
import { DetailCard } from "./offering/DetailCard";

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
