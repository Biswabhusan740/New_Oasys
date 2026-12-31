import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

/* Clean, brand-aligned dropdown accordion FAQ shared across all pages.
   Brand palette: Navy #0F2A45, Blue #0085B5, Orange #F58220.
   Typography: Helvetica, Arial, sans-serif (18px Bold Q, 16px Regular A). */

const EASE = [0.22, 1, 0.36, 1];
const FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

function normalize(item) {
  if (Array.isArray(item)) {
    return { question: item[0] || "", answer: item[1] || "", points: null };
  }
  return {
    question: item.q || item.question || item.title || "",
    answer: item.a || item.answer || item.body || "",
    points: Array.isArray(item.points) ? item.points : null,
  };
}

export default function OasysFaqPremium({
  faqs = [],
  id = "faq",
  title = "Frequently Asked",
  accent = "Questions",
  subtitle,
  ctaText = "Didn't find your question? Our team will answer in plain words.",
  ctaLabel = "Talk to an Expert",
  ctaHref = "#contact",
  background = "#F5F8FC",
}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const items = useMemo(() => faqs.map(normalize), [faqs]);
  const mid = Math.ceil(items.length / 2);
  const columns = useMemo(
    () => [items.slice(0, mid), items.slice(mid)],
    [items, mid]
  );

  return (
    <section
      id={id}
      className="relative overflow-hidden py-16 lg:py-20"
      style={{
        ...FONT,
        background: `linear-gradient(180deg, ${background} 0%, #E7F2FB 28%, #DCEAF7 54%, #E8F2FA 80%, ${background} 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-12 h-[30rem] w-[36rem]"
        style={{ background: "radial-gradient(closest-side at 28% 50%, rgba(0,133,181,0.14), rgba(0,133,181,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-0 h-[26rem] w-[32rem]"
        style={{ background: "radial-gradient(closest-side at 72% 50%, rgba(245,130,32,0.1), rgba(245,130,32,0) 100%)" }}
      />

      <div className="relative mx-auto w-[min(1240px,calc(100%-36px))] sm:w-[min(1240px,calc(100%-64px))]">
        {/* Centered Heading */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            className="m-0 text-[28px] font-bold leading-tight text-[#0F2A45] sm:text-[36px]"
            style={FONT}
          >
            {title} <span className="text-[#0085B5]">{accent}</span>
          </h2>
          {subtitle && (
            <p className="m-0 mt-3 text-[16px] leading-relaxed text-[#475569]">
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* 2-Column Dropdown Accordion Grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 md:gap-5"
          role="region"
          aria-label="Frequently Asked Questions"
        >
          {columns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3.5 sm:gap-4">
              {colItems.map((item, itemIdx) => {
                const i = colIdx === 0 ? itemIdx : mid + itemIdx;
                const isOpen = active === i;
                return (
                  <div
                    key={item.question || i}
                    className="overflow-hidden rounded-2xl transition-all duration-200"
                    style={{
                      background: isOpen
                        ? "linear-gradient(148deg, #F0F8FD 0%, #FFFFFF 55%, #FFF3E8 100%)"
                        : "linear-gradient(155deg, #FFFFFF 0%, #FFFFFF 68%, #FFF7EF 100%)",
                      border: isOpen
                        ? "1px solid rgba(245, 130, 32, 0.45)"
                        : "1px solid rgba(245, 130, 32, 0.2)",
                      boxShadow: isOpen
                        ? "0 14px 30px -18px rgba(245, 130, 32, 0.26)"
                        : "0 8px 22px -16px rgba(15, 42, 69, 0.16)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      style={{ ...FONT, background: "transparent" }}
                    >
                      <span
                        className="min-w-0 truncate text-[14px] font-semibold leading-snug transition-colors duration-200 sm:text-[15px]"
                        style={{ color: isOpen ? "#0085B5" : "#0F2A45" }}
                        title={item.question}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300"
                        style={{
                          background: isOpen ? "#F58220" : "#FFF2E6",
                          color: isOpen ? "#FFFFFF" : "#F58220",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
                            {item.answer && (
                              <p className="m-0 text-[16px] leading-[1.7] text-[#334155]">
                                {item.answer}
                              </p>
                            )}
                            {item.points && item.points.length > 0 && (
                              <ul className="m-0 mt-3 grid list-none gap-2 p-0">
                                {item.points.map((pt, k) => (
                                  <li
                                    key={k}
                                    className="flex items-start gap-2.5 text-[16px] leading-relaxed text-[#334155]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]"
                                    />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Centered Closing Note (wrapper padding avoids m-0 cascade overriding margin-top) */}
        <div className="mx-auto max-w-2xl pt-10 text-center sm:pt-12">
          <p className="m-0 text-[16px] leading-[1.7] text-[#475569]">
            {ctaText || "Didn’t find what you were looking for? Our specialists are here to help."}
          </p>
          <p className="m-0 pt-1 text-[16px] leading-[1.7] text-[#475569]">
            <a
              href={ctaHref}
              className="font-bold text-[#0085B5] underline decoration-[#F58220] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#0F2A45]"
            >
              Visit our Let&rsquo;s Talk to an Expert section
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
