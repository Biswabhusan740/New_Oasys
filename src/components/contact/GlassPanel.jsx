import { useRef } from "react";
import { cn } from "./lib/utils";

/**
 * Liquid glass surface: frosted transparency, edge highlight, internal
 * reflection sheen and a cursor-reactive specular highlight.
 */
export function GlassPanel({
  children,
  className,
  interactive = true,
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (!interactive || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    ref.current.style.setProperty("--mx", `${x}%`);
    ref.current.style.setProperty("--my", `${y}%`);
    ref.current.style.setProperty("--tilt-x", `${(y - 50) / -22}deg`);
    ref.current.style.setProperty("--tilt-y", `${(x - 50) / 22}deg`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--tilt-x", "0deg");
    ref.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn("liquid-glass", className)}
    >
      {children}
    </div>
  );
}
