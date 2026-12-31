import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, X } from "lucide-react";
import { EASE, COPY, INTERESTS, inputCls } from "./enquiryForm.constants";

export function InterestsDropdown({ selected, onToggle, onClear }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const summary =
    selected.length === 0
      ? COPY.interests.placeholder
      : selected.length <= 2
      ? selected.join(", ")
      : `${selected.slice(0, 2).join(", ")} +${selected.length - 2} ${COPY.interests.moreLabel}`;

  return (
    <div ref={wrapRef} className="relative z-20 min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor="cf-interests-btn" className="block text-[14px] font-bold text-[#0F2A45]">
          {COPY.interests.label}{" "}
          <span className="font-normal text-[#64748B]">{COPY.optionalLabel}</span>
        </label>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[12.5px] font-bold text-[#0085B5] transition-colors hover:text-[#0F2A45]"
          >
            <X className="h-3 w-3" />
            {COPY.interests.clearLabel} ({selected.length})
          </button>
        )}
      </div>

      <button
        id="cf-interests-btn"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className={`${inputCls} flex cursor-pointer items-center justify-between gap-2 text-left font-normal ${
          open ? "border-[#0085B5] shadow-[0_0_0_3px_rgba(0,133,181,0.14)]" : "border-[#CBD5E1]/90"
        }`}
        style={{ borderRadius: 12, fontWeight: 400, fontSize: 15 }}
      >
        <span
          className={`truncate ${selected.length ? "text-[#0F2A45]" : "text-[#8E9CAC]"}`}
          style={{ fontWeight: 400, fontSize: 15 }}
        >
          {summary}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#0F2A45] transition-transform duration-200 ${open ? "rotate-180 text-[#0085B5]" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-multiselectable="true"
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="m-0 mt-1.5 max-h-[250px] list-none overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(15,42,69,0.28)]"
          >
            {INTERESTS.map((item) => {
              const checked = selected.includes(item);
              return (
                <li key={item} role="option" aria-selected={checked} className="m-0 p-0">
                  <button
                    type="button"
                    onClick={() => onToggle(item)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-0 px-3.5 py-2.5 text-left text-[14.5px] transition-colors ${
                      checked
                        ? "bg-[#EAF4FB] font-bold text-[#0F2A45]"
                        : "bg-transparent font-normal text-[#334155] hover:bg-[#F4F8FC]"
                    }`}
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                        checked
                          ? "border-[#0085B5] bg-[#0085B5] text-white"
                          : "border-[#CBD5E1] bg-white"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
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
