import { useState } from "react";
import { motion } from "motion/react";
import { BORDER_SUBTLE, BRAND_BLUE, BRAND_NAVY, TEXT_MUTED } from "../dt.data";

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <article style={{ borderBottom: `1px solid ${BORDER_SUBTLE}` }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.4rem 0",
          textAlign: "left",
          cursor: "pointer",
          background: "none",
          border: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            fontSize: "1.06rem",
            fontWeight: 700,
            color: BRAND_NAVY,
            lineHeight: 1.38,
          }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            width: "1.85rem",
            height: "1.85rem",
            borderRadius: "50%",
            border: `1.5px solid ${open ? BRAND_BLUE : "rgba(15, 42, 69, 0.16)"}`,
            background: open ? BRAND_BLUE : "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            color: open ? "#FFFFFF" : BRAND_NAVY,
            fontSize: "1.15rem",
            fontWeight: 500,
            lineHeight: 1,
          }}
        >
          +
        </motion.span>
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.28s ease",
        }}
      >
        <p
          style={{
            overflow: "hidden",
            fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
            fontSize: "1rem",
            lineHeight: 1.7,
            color: TEXT_MUTED,
            margin: open ? "0 0 1.4rem 0" : 0,
          }}
        >
          {item.a}
        </p>
      </div>
    </article>
  );
}
