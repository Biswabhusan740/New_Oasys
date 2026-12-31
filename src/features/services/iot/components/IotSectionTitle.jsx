import { HEADING } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";

export function SectionTitle({ children, sub, light = false, center = false, className = "", mb = 0 }) {
  return (
    <ScrollReveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <div style={{ marginBottom: mb }}>
        <h2
          className={`m-0 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.08] ${light ? "text-white" : "text-[#0B2039]"}`}
          style={HEADING}
        >
          {children}
        </h2>
        {sub && (
          <p className={`mb-0 mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-slate-300" : "text-[#475569]"}`}>{sub}</p>
        )}
      </div>
    </ScrollReveal>
  );
}

/* ───────────────────────────── HERO: field -> platform ───────────────────────────── */
