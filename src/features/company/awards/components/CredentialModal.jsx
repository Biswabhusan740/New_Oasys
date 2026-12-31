import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { credentialsSection } from "../awards.constants";

/* ──────────────────────────────────────────────────────────────────────────
   MODAL INSPECTOR FOR DETAILED AUDIT DOSSIER
   ────────────────────────────────────────────────────────────────────────── */
export function CredentialModal({ cred, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden overscroll-contain bg-slate-900/60 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-modal-title"
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div className="p-6 sm:p-10">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2
                id="credential-modal-title"
                className="m-0 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]"
              >
                {cred.title}
                <span
                  className="mt-1 block text-[20px] font-bold leading-[1.3] md:text-[22px]"
                  style={{ color: cred.style.accent }}
                >
                  {cred.subtitle}
                </span>
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[16px] font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              aria-label="Close dialog"
            >
              ✕
            </button>
          </div>

          {/* Badge Showcase Card */}
          <div
            className={`relative mb-6 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b ${cred.style.badgeHalo} p-6`}
          >
            <img
              src={cred.badge}
              alt={`${cred.title} badge`}
              className="relative z-10 h-32 w-32 object-contain filter drop-shadow-md"
            />
            <div className="relative z-10 mt-3 text-[16px] font-bold text-slate-900">
              {credentialsSection.modal.certifiedEntity}
            </div>
            <div className="relative z-10 mt-1 text-center text-[14px] font-normal leading-[1.6] text-slate-600">
              {credentialsSection.modal.scopeLabel} {cred.scope}
            </div>
          </div>

          {/* Narrative Overview */}
          <p className="mb-6 text-[16px] font-normal leading-[1.6] text-slate-700">
            {cred.dialogDesc}
          </p>

          {/* Key Empirical Metrics */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {cred.stats.map((s, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 text-center ${cred.style.statsBg}`}
              >
                <div className="text-[14px] font-normal leading-[1.4] text-slate-600">
                  {s.label}
                </div>
                <div
                  className="mt-1 text-[20px] font-bold leading-[1.25] md:text-[22px]"
                  style={{ color: cred.style.accent }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Source Verification Link */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px] font-normal leading-[1.6] text-slate-700">
            <span dangerouslySetInnerHTML={{ __html: cred.dialogSource }} />
          </div>

          {/* Action Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-slate-900 px-6 py-3 text-[16px] font-bold text-white transition-colors hover:bg-slate-800"
            >
              {credentialsSection.modal.closeButton}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
