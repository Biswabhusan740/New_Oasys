import { memo } from "react";
import { KEYBOARD_LAYOUT } from "./keyboardLayout";
import { useKeyboardStore } from "./keyboardStore";

/* ══════════════════════════════════════════════════════════════════════════
   ACCESSIBILITY & LOW-POWER WEBGL FALLBACK
   - Pure CSS/HTML interactive glass keyboard fallback
   - Provides identical mechanical depression and storytelling events
   - Ensures zero degradation on devices without WebGL
   ══════════════════════════════════════════════════════════════════════════ */

export const GlassKeyboardFallback = memo(function GlassKeyboardFallback({
  className = "",
  style = {},
}) {
  const pressedKeys = useKeyboardStore((s) => s.pressedKeys);
  const activeStoryCode = useKeyboardStore((s) => s.activeStoryCode);
  const pressKey = useKeyboardStore((s) => s.pressKey);
  const releaseKey = useKeyboardStore((s) => s.releaseKey);

  return (
    <div
      className={`glass-keyboard-fallback ${className}`}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        padding: "16px",
        borderRadius: "16px",
        background: "rgba(6, 10, 26, 0.85)",
        border: "1px solid rgba(56, 189, 248, 0.22)",
        backdropFilter: "blur(16px)",
        maxWidth: "680px",
        margin: "0 auto",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "4px",
          justifyContent: "center",
        }}
      >
        {KEYBOARD_LAYOUT.keys.map((k) => {
          const isPressed = !!pressedKeys[k.code];
          const isStoryActive = activeStoryCode === k.code;
          const isStory = k.isStoryKey;

          return (
            <button
              key={k.code}
              type="button"
              onMouseDown={() => pressKey(k.code, "mouse")}
              onMouseUp={() => releaseKey(k.code)}
              onTouchStart={() => pressKey(k.code, "mouse")}
              onTouchEnd={() => releaseKey(k.code)}
              style={{
                flex: `${k.width} 0 auto`,
                height: "38px",
                minWidth: "28px",
                padding: "0 6px",
                borderRadius: "6px",
                background: isPressed
                  ? "rgba(255, 122, 39, 0.45)"
                  : isStoryActive
                  ? "rgba(22, 87, 255, 0.4)"
                  : "rgba(25, 18, 48, 0.7)",
                border: isStory
                  ? "1px solid rgba(255, 122, 39, 0.55)"
                  : "1px solid rgba(56, 189, 248, 0.2)",
                color: "#ffffff",
                fontSize: "11px",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                transform: isPressed ? "translateY(2px)" : "none",
                boxShadow: isPressed
                  ? "none"
                  : "0 3px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
                transition: "all 0.1s ease",
              }}
            >
              {k.label}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default GlassKeyboardFallback;

