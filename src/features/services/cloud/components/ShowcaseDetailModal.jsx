import { useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { gallery } from "./cloudGallery.data";

export function ShowcaseDetailModal({ item, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(3, 7, 19, 0.84)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.25rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(100%, 760px)",
          background: "linear-gradient(170deg, #071128 0%, #030816 100%)",
          borderRadius: "24px",
          border: "1px solid rgba(79, 209, 255, 0.35)",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(22, 87, 255, 0.25)",
          overflow: "hidden",
          color: "#ffffff",
        }}
      >
        {/* Top Image Window */}
        <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, #071128 0%, transparent 65%)",
            }}
          />

          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.25rem",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(3, 7, 19, 0.75)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.25rem",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "1.65rem 2rem 2rem 2rem" }}>
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: 800,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.03em",
              color: "#ffffff",
              margin: "0 0 0.75rem 0",
            }}
          >
            {item.title}
          </h2>

          <p
            style={{
              fontSize: "0.92rem",
              lineHeight: 1.65,
              color: "rgba(226, 232, 240, 0.82)",
              margin: "0 0 1.5rem 0",
            }}
          >
            {item.summary}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "0.85rem",
              marginBottom: "1.75rem",
            }}
          >
            {item.specs.map((spec, i) => (
              <div
                key={i}
                style={{
                  padding: "0.85rem 1.1rem",
                  borderRadius: "12px",
                  background: "rgba(15, 28, 60, 0.55)",
                  border: "1px solid rgba(79, 209, 255, 0.16)",
                }}
              >
                <div style={{ fontSize: "0.68rem", fontFamily: "monospace", color: "#94a3b8" }}>
                  {spec.label}
                </div>
                <div
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#ffffff",
                    marginTop: "0.2rem",
                  }}
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "0.8rem 1.65rem",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ffffff",
                fontSize: "0.88rem",
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: "pointer",
              }}
            >
              {gallery.modal.closeLabel}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(gallery.modal.cta.href);
              }}
              style={{
                padding: "0.8rem 1.85rem",
                borderRadius: "999px",
                background: "linear-gradient(135deg, #1657ff 0%, #0070f3 100%)",
                border: "none",
                color: "#ffffff",
                fontSize: "0.88rem",
                fontWeight: 700,
                fontFamily: "'Space Grotesk', sans-serif",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(22, 87, 255, 0.4)",
              }}
            >
              {gallery.modal.cta.label}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MASTER 3D GALLERY SECTION
   Optimized single-screen viewport fit with side chevrons
   ══════════════════════════════════════════════════════════════════ */
