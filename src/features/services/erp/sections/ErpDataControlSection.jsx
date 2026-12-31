import { getSection } from "@/services/content/pageContent";
import { erpPage } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

const dataControlContent = getSection(erpPage, "erp-data-control");

const dataControl = dataControlContent.items;

export function DataControlSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {dataControlContent.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 m-0">
              {dataControlContent.intro}
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dataControl.map((item, idx) => {
              const isLastOdd = idx === dataControl.length - 1 && dataControl.length % 4 === 3;
              return (
                <div
                  key={item}
                  style={{ borderRadius: "16px" }}
                  className={`flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#f4f7fc] px-5 py-4 text-sm font-semibold text-[#0b1324] transition-colors hover:border-[#0085B8]/50 hover:bg-white ${isLastOdd ? "lg:col-span-2" : ""
                    }`}
                >
                  <span className="oasys-bullet" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
