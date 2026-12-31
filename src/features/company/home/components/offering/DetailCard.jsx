import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { TechLogo } from "../../../technology/TechLogos";

/* =========================================================
   DETAIL CARD
   ========================================================= */

export function DetailCard({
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
