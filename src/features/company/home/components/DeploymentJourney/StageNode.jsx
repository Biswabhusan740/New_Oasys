import { AnimatePresence, motion } from "motion/react";
import { FONT_STACK, PREMIUM_EASE } from "./journey.constants";

/* =========================================================
   STAGE NODE
   ========================================================= */

export function StageNode({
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
