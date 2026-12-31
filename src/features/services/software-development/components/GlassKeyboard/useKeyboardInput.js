import { useEffect } from "react";
import { useKeyboardStore } from "./keyboardStore";

/* ══════════════════════════════════════════════════════════════════════════
   USE KEYBOARD INPUT HOOK
   - Captures window keydown & keyup using event.code
   - Prevents handling if target is an input, textarea, or contentEditable
   - Drops event.repeat to ensure single mechanical trigger
   - Releases all held keys on window blur or visibilitychange
   ══════════════════════════════════════════════════════════════════════════ */

export function useKeyboardInput() {
  const pressKey = useKeyboardStore((s) => s.pressKey);
  const releaseKey = useKeyboardStore((s) => s.releaseKey);
  const releaseAll = useKeyboardStore((s) => s.releaseAll);

  useEffect(() => {
    function isEditableTarget(target) {
      if (!target || !(target instanceof HTMLElement)) return false;
      const tag = target.tagName.toLowerCase();
      return (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target.isContentEditable ||
        target.getAttribute("contenteditable") === "true"
      );
    }

    function handleKeyDown(e) {
      if (isEditableTarget(e.target)) return;
      if (e.repeat) return; // Prevent repeated keydown jitter

      const code = e.code;
      if (code) {
        pressKey(code, "physical");
      }
    }

    function handleKeyUp(e) {
      if (isEditableTarget(e.target)) return;
      const code = e.code;
      if (code) {
        releaseKey(code);
      }
    }

    function handleBlur() {
      releaseAll();
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        releaseAll();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pressKey, releaseKey, releaseAll]);
}

export default useKeyboardInput;

