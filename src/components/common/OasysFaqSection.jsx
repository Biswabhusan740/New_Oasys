import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

function normalizeFaqItem(item) {
  if (Array.isArray(item)) {
    return {
      question: item[0] || "",
      answer: item[1] || "",
      points: null,
    };
  }
  return {
    question: item.q || item.question || item.title || "",
    answer: item.a || item.answer || item.body || "",
    points: Array.isArray(item.points) ? item.points : null,
  };
}

export default function OasysFaqSection({ faqs = [], id = "faq" }) {
  const [active, setActive] = useState(0);
  const normalized = useMemo(() => faqs.map(normalizeFaqItem), [faqs]);
  const mid = Math.ceil(normalized.length / 2);
  const columns = useMemo(
    () => [normalized.slice(0, mid), normalized.slice(mid)],
    [normalized, mid]
  );

  return (
    <section
      id={id}
      className="relative overflow-hidden border-y border-slate-200/80 py-14 sm:py-16 lg:py-20"
      style={{
        background:
          "linear-gradient(135deg, #f0f9ff 0%, #f8fbff 52%, #fff7f2 100%)",
      }}
    >
      {/* Light OASYS Brand Ambient Color Glows (#00bbde, #0085B8, #F16a22) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "rgba(0, 187, 222, 0.12)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-[28rem] rounded-full blur-3xl"
        style={{ background: "rgba(241, 106, 34, 0.12)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[48rem] rounded-full blur-3xl"
        style={{ background: "rgba(0, 133, 184, 0.06)" }}
      />

      <div className="relative z-10 mx-auto w-[min(1260px,calc(100%-2.5rem))]">
        {/* Section Heading */}
        <div className="mb-8 sm:mb-10 flex flex-col items-center text-center">
          <h2
            className="m-0 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F2A45] leading-tight"
            style={{
              fontFamily:
                "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            }}
          >
            Frequently Asked{" "}
            <span style={{ color: "#F16a22" }}>Questions</span>
          </h2>
        </div>

        {/* Spacious 2-Column FAQ Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          role="region"
          aria-label="Frequently Asked Questions"
        >
          {columns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3.5 sm:gap-4">
              {colItems.map((item, itemIdx) => {
                const globalIdx = colIdx === 0 ? itemIdx : mid + itemIdx;
                const isOpen = active === globalIdx;

                return (
                  <div
                    key={item.question || globalIdx}
                    className="overflow-hidden transition-all duration-200"
                    style={{
                      borderRadius: "16px",
                      backgroundColor: isOpen ? "#fff7f2" : "#ffffff",
                      border: isOpen
                        ? "1.5px solid #F16a22"
                        : "1px solid #e2e8f0",
                      boxShadow: isOpen
                        ? "0 16px 34px -12px rgba(241, 106, 34, 0.18)"
                        : "0 10px 24px -12px rgba(15, 42, 69, 0.08)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(isOpen ? -1 : globalIdx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-4.5 text-left"
                    >
                      <span
                        className="text-base sm:text-[17px] font-bold leading-snug text-[#0F2A45] min-w-0"
                        style={{
                          fontFamily:
                            "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        }}
                      >
                        {item.question}
                      </span>

                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-200"
                        style={{
                          borderRadius: "9999px",
                          border: isOpen
                            ? "1px solid #F16a22"
                            : "1px solid #cbd5e1",
                          background: isOpen ? "#F16a22" : "#ffffff",
                          color: isOpen ? "#ffffff" : "#0F2A45",
                        }}
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-4 sm:pb-5 pt-0 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                            {item.answer && <p className="m-0">{item.answer}</p>}
                            {item.points && item.points.length > 0 && (
                              <ul className="mt-2.5 grid gap-2 m-0 p-0 list-none">
                                {item.points.map((pt, pIdx) => (
                                  <li
                                    key={pIdx}
                                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                                  >
                                    <span
                                      className="oasys-bullet mt-1.5"
                                      aria-hidden="true"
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
      </div>
    </section>
  );
}
