import { useState } from "react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { SectionTitle } from "../components/ItInfraSectionTitle";

const journeyContent = getSection(page, "infra-journey");

const JOURNEY = journeyContent.steps.map((s) => ({ ...s, desc: s.description, img: resolveAsset(s.image) }));

const JOURNEY_SHAPE = "polygon(5% 11%, 7% 8.5%, 11% 7%, 74% 1.5%, 93% 0, 98% 3%, 100% 9%, 100% 84%, 97% 90%, 90% 96%, 80% 100%, 3% 100%, 0 97%, 1% 90%)";

const JOURNEY_ACCENT = "polygon(62% 0, 94% 0, 100% 0, 100% 12%, 96% 5%, 84% 2%, 70% 3%)";

/* Same process-step design used on the other service pages: numbered tracker, one detail panel, angled photo */
export function Journey() {
  const [active, setActive] = useState(0);
  const cur = JOURNEY[active];
  return (
    <section id="journey" className="relative overflow-x-clip bg-[#070e18] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center sub={journeyContent.subtitle} mb={48}>
          {`${journeyContent.headingLine} `}<span className="text-[#38bdf8]">{journeyContent.headingAccent}</span>
        </SectionTitle>
        <div className="relative">
          <div role="tablist" aria-label={journeyContent.tabListLabel} className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {JOURNEY.map((w, i) => {
              const on = i === active;
              return (
                <button
                  key={w.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex cursor-pointer flex-col items-center gap-3 bg-transparent px-1 text-center"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full border text-sm font-bold transition-all duration-300 ${on ? "scale-110 border-[#0085B5] bg-[#0085B5] text-white shadow-[0_0_0_6px_rgba(0,133,181,0.18),0_12px_30px_-8px_rgba(0,133,181,0.7)]" : "border-white/15 bg-white/[0.04] text-slate-300 group-hover:border-white/40 group-hover:text-white"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`text-sm font-semibold leading-snug transition-colors duration-300 sm:text-[15px] ${on ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>{w.title}</span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-5 hidden h-px bg-white/10 lg:block">
            <span className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-all duration-700 ease-out" style={{ width: `${((active + 1) / JOURNEY.length) * 100}%` }} />
          </div>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div key={active} className="iot-step-in flex flex-col items-start gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F58220]">{`${journeyContent.stepLabel} `}{String(active + 1).padStart(2, "0")}{` ${journeyContent.ofLabel} `}{String(JOURNEY.length).padStart(2, "0")}</span>
            <div role="heading" aria-level={3} className="m-0 font-bold leading-tight tracking-tight text-white" style={{ ...HEADING, fontSize: "clamp(28px,3.4vw,42px)" }}>{cur.title}</div>
            <p className="m-0 font-medium leading-snug text-[#7dd3fc]" style={{ fontSize: "clamp(17px,1.5vw,21px)" }}>{cur.tag}</p>
            <p className="m-0 max-w-lg leading-relaxed text-slate-300" style={{ fontSize: 16 }}>{cur.desc}</p>
            <span className="mt-2 inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-3 pr-4 text-sm font-semibold text-[#7dd3fc] ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
              {`${journeyContent.outcomeLabel} `}{cur.outcome}
            </span>
          </div>
          <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
            <div className="absolute inset-0" style={{ clipPath: JOURNEY_ACCENT, background: "linear-gradient(120deg,#F58220,#E06A0C)" }} aria-hidden="true" />
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0b1a2c]" style={{ clipPath: JOURNEY_SHAPE }}>
              {JOURNEY.map((w, i) => (
                <img
                  key={w.title}
                  src={w.img}
                  alt={i === active ? w.title : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
