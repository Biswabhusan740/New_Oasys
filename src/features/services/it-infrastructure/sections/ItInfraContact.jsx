import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import OasysConsultationSection from "../../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import { EASE, page } from "../itInfra.data";

const contactContent = getSection(page, "infra-contact");

/* Service names for the (currently unrendered) ServiceDropdown below; the rendered form takes its list from the page JSON. */
const FORM_SERVICES = [
  "Network and Infrastructure",
  "Cloud and Virtual Services",
  "Security and Data Protection",
  "Surveillance and Command Centres",
  "IoT and Connected Infrastructure",
  "Support and Maintenance",
];

/* ───────────────────────────── MOTION HELPERS ───────────────────────────── */

/* Required-service dropdown with a checklist */
function ServiceDropdown({ selected, setSelected, invalid }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const toggle = (s) => setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 text-left text-sm outline-none transition focus:border-black ${invalid ? "border-[#d33]" : "border-black/20"}`}
      >
        <span className={selected.length ? "text-[#0B2039]" : "text-black/50"}>
          {selected.length ? (selected.length === 1 ? selected[0] : `${selected.length} services selected`) : "Required Service *"}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-multiselectable="true"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-0 right-0 top-full z-20 mb-0 mt-2 list-none rounded-2xl border border-black/10 bg-white p-2 shadow-[0_30px_60px_-30px_rgba(11,32,57,0.5)]"
          >
            {FORM_SERVICES.map((s) => {
              const on = selected.includes(s);
              return (
                <li key={s} role="option" aria-selected={on}>
                  <button
                    type="button"
                    onClick={() => toggle(s)}
                    className="flex w-full items-center gap-3 rounded-xl bg-transparent px-3 py-2.5 text-left text-sm text-[#0B2039] transition-colors hover:bg-[#EAF3FA]"
                  >
                    <span
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors"
                      style={{ background: on ? "#0085B5" : "#fff", borderColor: on ? "#0085B5" : "rgba(0,0,0,0.25)" }}
                    >
                      {on && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                    </span>
                    {s}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  return (
    <OasysConsultationSection
      id="contact"
      theme="dark"
      title={contactContent.title}
      description={contactContent.description}
      services={contactContent.services}
      submitLabel={contactContent.submitLabel}
      subjectPrefix={contactContent.subjectPrefix}
    />
  );
}
