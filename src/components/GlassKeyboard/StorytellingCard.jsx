import { memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useKeyboardStore, STORY_MODES } from "./keyboardStore";

/* ══════════════════════════════════════════════════════════════════════════
   HIGH-SPEED STORYTELLING ARCHITECTURE CARD
   - Instantaneous 0ms transition on keypress
   - Microsecond layout updates for real-time keystroke feedback
   ══════════════════════════════════════════════════════════════════════════ */

const STORY_KEYS = [
  { code: "KeyR", label: "R", name: "React" },
  { code: "KeyA", label: "A", name: "API" },
  { code: "KeyD", label: "D", name: "Database" },
  { code: "KeyC", label: "C", name: "Cloud" },
  { code: "KeyT", label: "T", name: "Testing" },
  { code: "KeyG", label: "G", name: "GitOps" },
  { code: "Enter", label: "↵", name: "Deploy" },
];

export const StorytellingCard = memo(function StorytellingCard({
  className = "",
  style = {},
}) {
  const activeStoryCode = useKeyboardStore((s) => s.activeStoryCode);
  const selectStory = useKeyboardStore((s) => s.selectStory);
  const deploymentRunning = useKeyboardStore((s) => s.deploymentRunning);

  const activeStory = STORY_MODES[activeStoryCode] || STORY_MODES.KeyR;

  return (
    <div
      className={`storytelling-card ${className}`}
      style={{
        position: "relative",
        borderRadius: "16px",
        background: "rgba(10, 16, 38, 0.78)",
        border: "1px solid rgba(56, 189, 248, 0.22)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5), 0 0 40px rgba(22, 87, 255, 0.15)",
        padding: "1.15rem 1.35rem",
        overflow: "hidden",
        textAlign: "left",
        ...style,
      }}
    >
      {/* ── Top Bar: Interactive Key Trigger Selector ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.8rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "0.62rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(148, 163, 184, 0.75)",
          }}
        >
          Interactive Storytelling:
        </span>

        {/* Quick Clickable Trigger Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
          {STORY_KEYS.map(({ code, label, name }) => {
            const isActive = activeStoryCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => selectStory(code)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.18rem 0.52rem",
                  borderRadius: "6px",
                  background: isActive
                    ? "rgba(255, 122, 39, 0.24)"
                    : "rgba(255, 255, 255, 0.05)",
                  border: isActive
                    ? "1px solid rgba(255, 122, 39, 0.55)"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  color: isActive ? "#ffb86b" : "rgba(203, 213, 245, 0.75)",
                  fontSize: "0.68rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "background 0.1s, border-color 0.1s",
                }}
              >
                <span>{label}</span>
                <span style={{ fontSize: "0.58rem", opacity: 0.8 }}>{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Active Story Content (Fast 120ms Spring Fade) ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStory.key}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.14, ease: "easeOut" }}
        >
          {/* Header Row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "0.35rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span
                style={{
                  padding: "0.2rem 0.55rem",
                  borderRadius: "5px",
                  background: "rgba(22, 87, 255, 0.25)",
                  border: "1px solid rgba(56, 189, 248, 0.4)",
                  color: "#38bdf8",
                  fontSize: "0.74rem",
                  fontWeight: 800,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                [{activeStory.key}]
              </span>
              <h3
                style={{
                  margin: 0,
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#ffffff",
                }}
              >
                {activeStory.headline}
              </h3>
            </div>

            {deploymentRunning && activeStory.key === "Enter" && (
              <span
                style={{
                  fontSize: "0.68rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#4ade80",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                >
                  ⚡
                </motion.span>
                DEPLOYING LIVE
              </span>
            )}
          </div>

          {/* Subtitle / Tech Spec */}
          <p
            style={{
              margin: "0 0 0.7rem",
              fontSize: "0.78rem",
              color: "rgba(56, 189, 248, 0.9)",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
            }}
          >
            {activeStory.tech}
          </p>

          {/* Real Code Snippet */}
          <div
            style={{
              padding: "0.7rem 0.85rem",
              borderRadius: "8px",
              background: "rgba(4, 7, 18, 0.88)",
              border: "1px solid rgba(56, 189, 248, 0.12)",
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              fontSize: "0.72rem",
              lineHeight: 1.48,
              color: "#e2e8f0",
              whiteSpace: "pre-wrap",
              marginBottom: "0.8rem",
              overflowX: "auto",
            }}
          >
            {activeStory.code}
          </div>

          {/* Real Technical Metrics Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0.6rem",
              borderTop: "1px solid rgba(56, 189, 248, 0.12)",
              paddingTop: "0.6rem",
            }}
          >
            {activeStory.metrics.map(({ label, value }) => (
              <div key={label}>
                <div
                  style={{
                    fontSize: "0.92rem",
                    fontWeight: 800,
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: "0.62rem",
                    color: "rgba(148, 163, 184, 0.75)",
                    marginTop: "0.15rem",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
});

export default StorytellingCard;
