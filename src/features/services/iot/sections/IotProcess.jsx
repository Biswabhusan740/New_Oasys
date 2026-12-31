import { useState } from "react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { page } from "../iot.data";
import { SectionTitle } from "../components/IotSectionTitle";

const processContent = getSection(page, "iot-process");

const PROCESS = processContent.steps.map((s) => ({ ...s, desc: s.description, img: resolveAsset(s.image) }));

export function Process() {
  const [active, setActive] = useState(0);
  const cur = PROCESS[active];
  return (
    <section id="process" className="relative overflow-x-clip bg-[#070e18] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle light center mb={48}>
          {`${processContent.headingLine} `}<span className="text-[#38bdf8]">{processContent.headingAccent}</span>
        </SectionTitle>
        <div className="relative">
          <div role="tablist" aria-label={processContent.tabListLabel} className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {PROCESS.map((w, i) => {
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
                  <span className={`text-[16px] font-semibold leading-snug transition-colors duration-300 ${on ? "text-white" : "text-slate-300 group-hover:text-white"}`}>{w.title}</span>
                  <span className={`text-[13.5px] font-normal leading-relaxed transition-colors duration-300 ${on ? "text-slate-200" : "text-slate-400"}`}>{w.desc}</span>
                </button>
              );
            })}
          </div>
          <div className="relative mt-5 hidden h-px bg-white/10 lg:block">
            <span className="absolute left-0 top-0 h-px bg-gradient-to-r from-[#0085B5] to-[#F58220] transition-all duration-700 ease-out" style={{ width: `${((active + 1) / PROCESS.length) * 100}%` }} />
          </div>
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-[920px] px-4 py-6 lg:mt-16 lg:px-8">
          <div className="relative mx-auto aspect-[16/9] w-full">
            {/* Back vibrant blue layered card (top-right offset) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px] transition-transform duration-700 ease-out"
              style={{
                background: "linear-gradient(145deg, #2b82d9 0%, #155aa8 55%, #0e3f7c 100%)",
                transform: "translate(18px, -16px) skewX(-5deg) rotate(1.6deg)",
                boxShadow: "0 28px 60px -20px rgba(0, 110, 210, 0.45)",
              }}
            />
            {/* Bottom-right warm orange edge accent layer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px]"
              style={{
                background: "linear-gradient(135deg, rgba(245,130,32,0) 45%, rgba(245,130,32,0.92) 85%, #ff9933 100%)",
                transform: "translate(10px, 8px) skewX(-5deg) rotate(-0.8deg)",
                boxShadow: "0 24px 48px -22px rgba(245, 130, 32, 0.55)",
              }}
            />
            {/* Main crisp rounded skewed glass photo card */}
            <div
              className="relative z-10 h-full w-full overflow-hidden rounded-[32px] border-[1.5px] border-white/75 bg-[#0b1a2c] shadow-[0_34px_80px_-20px_rgba(0,0,0,0.88)]"
              style={{ transform: "skewX(-5deg)" }}
            >
              {PROCESS.map((w, i) => (
                <img
                  key={w.title}
                  src={w.img}
                  alt={i === active ? w.title : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${i === active ? "scale-[1.12] opacity-100" : "scale-[1.18] opacity-0"}`}
                  style={{ transform: "skewX(5deg) scale(1.12)" }}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: "linear-gradient(0deg, rgba(3,8,18,0.8) 0%, rgba(3,8,18,0.12) 48%, rgba(3,8,18,0) 100%)" }}
              />
              <div
                className="absolute bottom-6 left-8 z-10 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#070e18]/72 px-4 py-2 text-[14px] font-bold tracking-[0.06em] text-[#F58220] backdrop-blur-md"
                style={{ transform: "skewX(5deg)" }}
              >
                <span>{`${processContent.stepLabel} `}{String(active + 1).padStart(2, "0")}{` ${processContent.ofLabel} `}{String(PROCESS.length).padStart(2, "0")}</span>
                <span className="text-white/40">·</span>
                <span className="text-white">{cur.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
