import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";

/* Post-wise FAQ (inside individual articles): plain questions with a plus button.
   Click a question to expand it, click again to collapse. Any number can be open. */

const EASE = [0.22, 1, 0.36, 1];
const FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

const normalize = (item) =>
  Array.isArray(item)
    ? { question: item[0] || "", answer: item[1] || "" }
    : { question: item.q || item.question || "", answer: item.a || item.answer || "" };

export default function PostFaq({
  faqs = [],
  id = "faq",
  title = "Frequently Asked",
  accent = "Questions",
  ctaText = "Didn’t find what you were looking for?",
  ctaLabel = "Talk to an Expert",
  ctaHref = "/contact",
}) {
  const [open, setOpen] = useState(() => new Set());
  const reduce = useReducedMotion();
  const items = useMemo(() => faqs.map(normalize).filter((f) => f.question && f.answer), [faqs]);
  if (!items.length) return null;

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id={id} className="scroll-mt-28" style={FONT} aria-label="Frequently Asked Questions">
      <h2 className="m-0 text-2xl font-bold leading-tight text-[#0F2A45] sm:text-3xl" style={FONT}>
        {title} <span className="text-[#0085B5]">{accent}</span>
      </h2>

      <div className="mt-5" style={{ borderTop: "1px solid #DCE3EB" }}>
        {items.map((item, i) => {
          const isOpen = open.has(i);
          const panelId = `${id}-panel-${i}`;
          return (
            <div key={item.question} style={{ borderBottom: "1px solid #DCE3EB" }}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 py-4 text-left sm:py-5"
                style={{ ...FONT, background: "transparent" }}
              >
                <span
                  className="min-w-0 text-[16px] font-semibold leading-snug transition-colors duration-200 sm:text-[17px]"
                  style={{ color: isOpen ? "#0085B5" : "#0F2A45" }}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center transition-colors duration-200"
                  style={{
                    borderRadius: 999,
                    background: isOpen ? "#0085B5" : "#EAF3FA",
                    color: isOpen ? "#FFFFFF" : "#0085B5",
                  }}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    key="a"
                    role="region"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="m-0 pb-5 pr-10 text-[16px] leading-[1.75] text-[#334155]">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <p className="m-0 pt-6 text-[16px] leading-[1.7] text-[#475569]">
        {ctaText}{" "}
        <a
          href={ctaHref}
          className="font-bold text-[#0085B5] underline decoration-[#F58220] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#0F2A45]"
        >
          {ctaLabel}
        </a>
        .
      </p>
    </section>
  );
}
