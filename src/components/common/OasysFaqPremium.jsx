import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/* FAQ as a conversation.
   The visitor picks a question: it appears as their own message, a short typing pause follows,
   then Oasys answers, and offers the next question the way a person would.
   No labels, icons or rules. Brand palette only: navy #0F2A45, blue #0085B5, orange #F58220. */

const EASE = [0.22, 1, 0.36, 1];
const HEADING = { fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" };

function normalize(item) {
  if (Array.isArray(item)) return { question: item[0] || "", answer: item[1] || "", points: null };
  return {
    question: item.q || item.question || item.title || "",
    answer: item.a || item.answer || item.body || "",
    points: Array.isArray(item.points) ? item.points : null,
  };
}

function useIsDesktop() {
  const get = () => (typeof window === "undefined" ? true : window.matchMedia("(min-width: 1024px)").matches);
  const [v, setV] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setV(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return v;
}

/* One exchange: your question, a typing pause, the reply, and a nudge to the next question */
function Thread({ item, next, onNext, reduce }) {
  const [typing, setTyping] = useState(!reduce);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setTyping(false), 850);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <div className="flex flex-col gap-4">
      {/* you */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="ml-auto max-w-[88%] origin-bottom-right px-6 py-4 text-white sm:max-w-[78%]"
        style={{ borderRadius: "26px 26px 6px 26px", background: "linear-gradient(115deg,#2D87B8 0%,#1E6D99 58%,#10496E 100%)", boxShadow: "0 18px 36px -20px rgba(16,73,110,0.65)" }}
      >
        <div role="heading" aria-level={3} className="text-[18px] font-semibold leading-snug sm:text-[20px]" style={HEADING}>
          {item.question}
        </div>
      </motion.div>

      {/* Oasys */}
      <AnimatePresence mode="wait" initial={false}>
        {typing ? (
          <motion.div
            key="typing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex w-fit items-center gap-1.5 px-5 py-4"
            style={{ borderRadius: "26px 26px 26px 6px", background: "linear-gradient(145deg, rgba(235,234,233,0.92) 0%, rgba(244,233,224,0.92) 100%)", boxShadow: "0 14px 32px -20px rgba(15,42,69,0.35)" }}
            aria-label="Oasys is typing"
          >
            {[0, 1, 2].map((d) => (
              <span key={d} className="faq-dot block h-2 w-2 rounded-full bg-[#0085B5]" style={{ animationDelay: `${d * 0.16}s` }} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="answer"
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-[94%] origin-bottom-left px-6 py-5 sm:max-w-[86%] sm:px-7 sm:py-6"
            style={{ borderRadius: "26px 26px 26px 6px", background: "linear-gradient(145deg, rgba(235,234,233,0.94) 0%, rgba(245,234,225,0.92) 100%)", boxShadow: "0 20px 42px -24px rgba(15,42,69,0.38)" }}
          >
            {item.answer && <p className="m-0 text-[17px] leading-[1.7] text-[#263547]" style={{ margin: 0 }}>{item.answer}</p>}
            {item.points && item.points.length > 0 && (
              <ul className="m-0 mt-4 grid list-none gap-2.5 p-0">
                {item.points.map((pt, k) => (
                  <li key={k} className="flex items-start gap-3 text-[16px] leading-relaxed text-[#334155]">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* what a person would ask next */}
      {!typing && next && (
        <motion.button
          type="button"
          onClick={onNext}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
          className="group mt-1 max-w-[94%] bg-transparent px-2 py-1 text-left text-[15px] font-medium text-[#0F2A45]/70 transition-colors duration-300 hover:text-[#0085B5] sm:max-w-[86%]"
          style={{ borderRadius: 0 }}
        >
          Next: <span className="underline decoration-[#F58220]/60 decoration-2 underline-offset-4 transition-all duration-300 group-hover:decoration-[#F58220]">{next.question}</span>
        </motion.button>
      )}
    </div>
  );
}

function HelpCta({ text, label, href }) {
  return (
    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <p className="m-0 max-w-md text-[16px] leading-relaxed text-[#475569]" style={{ margin: 0 }}>{text}</p>
      <a href={href} className="oasys-cta oasys-cta--primary shrink-0">
        <span>{label}</span>
        <span className="circle">→</span>
      </a>
    </div>
  );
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
  const desktop = useIsDesktop();
  const items = useMemo(() => faqs.map(normalize), [faqs]);
  const cur = items[active];
  const nextItem = items.length ? items[(active + 1) % items.length] : null;
  const goNext = () => setActive((a) => (a + 1) % items.length);

  return (
    <section
      id={id}
      className="relative overflow-hidden py-16 lg:py-20"
      style={{
        background: `linear-gradient(180deg, ${background} 0%, #E7F2FB 28%, #DCEAF7 54%, #E8F2FA 80%, ${background} 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-12 h-[32rem] w-[38rem]"
        style={{ background: "radial-gradient(closest-side at 28% 50%, rgba(0,133,181,0.16), rgba(0,133,181,0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-0 h-[28rem] w-[34rem]"
        style={{ background: "radial-gradient(closest-side at 72% 50%, rgba(245,130,32,0.11), rgba(245,130,32,0) 100%)" }}
      />

      <div className="relative mx-auto w-[min(1240px,calc(100%-40px))] md:w-[min(1240px,calc(100%-96px))]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="m-0 text-4xl font-bold leading-[1.08] tracking-tight text-[#0F2A45] sm:text-5xl" style={HEADING}>
            {title} <span className="text-[#0085B5]">{accent}</span>
          </h2>
          {subtitle && (
            <div style={{ paddingTop: 18 }}>
              <p className="m-0 text-[17px] leading-relaxed text-[#475569]">{subtitle}</p>
            </div>
          )}
        </motion.div>

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14" role="region" aria-label="Frequently Asked Questions">
          {/* questions, written the way people ask them */}
          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="m-0 flex list-none flex-col gap-1 p-0 lg:col-span-5"
          >
            {items.map((q, i) => {
              const on = i === active;
              return (
                <li key={q.question || i}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    aria-expanded={on}
                    className={`block w-full bg-transparent py-3 text-left text-[18px] leading-snug transition-all duration-500 sm:text-[19px] ${on ? "translate-x-2 font-bold text-[#0085B5]" : "font-medium text-[#0F2A45]/55 hover:translate-x-1 hover:text-[#0F2A45]"}`}
                    style={{ ...HEADING, borderRadius: 0 }}
                  >
                    {q.question}
                  </button>
                  {/* on small screens the conversation opens right under the question */}
                  {!desktop && on && cur && (
                    <div className="py-4">
                      <Thread key={active} item={cur} next={nextItem} onNext={goNext} reduce={reduce} />
                    </div>
                  )}
                </li>
              );
            })}
          </motion.ul>
          {!desktop && <HelpCta text={ctaText} label={ctaLabel} href={ctaHref} />}

          {/* the conversation */}
          {desktop && cur && (
            <div className="lg:col-span-7">
             <div className="lg:sticky lg:top-28">
              <div
                className="min-h-[480px] p-8 xl:p-10"
                style={{ borderRadius: 32, background: "linear-gradient(148deg,#CBE1F5 0%,#E6EFF8 42%,#F6EFEA 76%,#F3D9C3 100%)", boxShadow: "inset 0 0 0 1px rgba(15,42,69,0.08)" }}
              >
                <Thread key={active} item={cur} next={nextItem} onNext={goNext} reduce={reduce} />
              </div>
              <div className="pt-8">
                <HelpCta text={ctaText} label={ctaLabel} href={ctaHref} />
              </div>
             </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes faq-dot { 0%, 60%, 100% { transform: translateY(0); opacity: .45; } 30% { transform: translateY(-5px); opacity: 1; } }
        .faq-dot { animation: faq-dot 1s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .faq-dot { animation: none; } }
      `}</style>
    </section>
  );
}
