import { BLUE, stats } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

const ACCENT_BLUE = "#1657ff";

const WHITE = "#ffffff";

export function StatBar() {
  return (
    <section
      className="relative z-10 py-12"
      style={{
        background: `linear-gradient(135deg, ${BLUE} 0%, #0284c7 50%, ${ACCENT_BLUE} 100%)`,
        color: WHITE,
        boxShadow: "0 10px 30px rgba(0, 133, 184, 0.2)"
      }}
    >
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))] grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <FadeUp key={s.value} delay={i * 0.06}>
            <div className="border-l-2 border-white/30 pl-5">
              <strong
                className="block text-3xl sm:text-4xl font-bold leading-none text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {s.value}
              </strong>
              <span className="mt-2 block text-sm text-white/85 leading-snug">
                {s.label}
              </span>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
