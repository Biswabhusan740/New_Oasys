import { AnimatePresence, motion } from "motion/react";
import { FONT_STACK, PREMIUM_EASE, clamp } from "./journey.constants";

/* =========================================================
   STORY CARD
   ========================================================= */

export function JourneyStoryCard({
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
