import { services, servicesContent } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="max-w-3xl mb-14">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {servicesContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              {servicesContent.intro}
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const isLastOdd = i === services.length - 1 && services.length % 3 === 1;
            return (
              <FadeUp
                key={s.title}
                delay={i * 0.04}
                className={isLastOdd ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <div
                  className={`group h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/50 hover:shadow-lg ${isLastOdd ? "grid grid-cols-1 lg:grid-cols-12 items-center" : "flex flex-col"
                    }`}
                >
                  <div
                    className={`relative overflow-hidden bg-slate-900 ${isLastOdd ? "h-52 lg:h-60 lg:col-span-5" : "h-44 w-full"
                      }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent ring-1 ring-inset ring-white/30" />
                  </div>
                  <div className={`p-6 ${isLastOdd ? "lg:col-span-7 lg:p-8" : "flex-1"}`}>
                    <h3
                      className={`font-bold text-[#0b1324] mb-2 ${isLastOdd ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                        }`}
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                      {s.body}
                    </p>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
