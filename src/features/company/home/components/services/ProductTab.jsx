import { FONT_HEADING } from "./services.constants";

/* ─── Product tab ────────────────────────────────────────────────── */
export function ProductTab({ product, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer"
      style={{
        fontFamily: FONT_HEADING,
        background: isActive ? "var(--color-blue-dark, #0085B8)" : "#ffffff",
        color: isActive ? "#FFFFFF" : "var(--color-navy-dark, #0F2A45)",
        border: isActive
          ? "1px solid var(--color-blue-dark, #0085B8)"
          : "1px solid rgba(0, 133, 184, 0.2)",
        boxShadow: isActive ? "0 6px 20px rgba(0, 133, 184, 0.35)" : "none",
      }}
    >
      {product.label}
    </button>
  );
}
