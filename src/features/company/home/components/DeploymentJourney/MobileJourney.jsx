import { AnimatePresence, motion } from "motion/react";
import { FONT_STACK, PREMIUM_EASE } from "./journey.constants";

export function MobileJourney({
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
