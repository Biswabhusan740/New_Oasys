import { useState } from "react";
import { motion } from "motion/react";
import { BLUE } from "../sw.data";

const INK = "#0b1220";

const SOFT = "#5b6472";

const LINE = "#dce3ee";

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <article style={{ borderBottom: `1px solid ${LINE}` }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.5rem 0",
          textAlign: "left",
          cursor: "pointer",
          background: "none",
          border: "none",
        }}
      >
        <span style={{ fontSize: "1rem", fontWeight: 700, color: INK, lineHeight: 1.35 }}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          style={{
            width: "1.75rem",
            height: "1.75rem",
            borderRadius: "50%",
            border: `1.5px solid ${open ? BLUE : LINE}`,
            background: open ? BLUE : "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            color: open ? "white" : SOFT,
            fontSize: "1.1rem",
            fontWeight: 300,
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
          transition: "grid-template-rows 0.3s ease",
        }}
      >
        <p
          style={{
            overflow: "hidden",
            fontSize: "0.92rem",
            lineHeight: 1.75,
            color: SOFT,
            margin: "0 0 1.5rem 0",
          }}
        >
          {item.a}
        </p>
      </div>
    </article>
  );
}
