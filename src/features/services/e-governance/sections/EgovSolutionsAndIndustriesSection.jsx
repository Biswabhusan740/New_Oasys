import {
  ArrowRight,
  Building2,
  Cpu,
  FileCheck2,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  MapPin,
  ShieldCheck,
  Truck,
  Users
} from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const MIST = "#f4f7fc";

const solutionsContent = getSection(page_e_governance, "e-governance-solutions");
const industriesContent = getSection(page_e_governance, "e-governance-industries");
const ctaContent = getSection(page_e_governance, "e-governance-cta");

// Icon ids used by the JSON records map to the lucide components below.
const ICONS = { Globe2, FileCheck2, MapPin, Cpu, ShieldCheck, Users, Landmark, Building2, HeartPulse, GraduationCap, Truck };

const egovSolutions = solutionsContent.items.map((item) => ({ icon: ICONS[item.icon], title: item.title, body: item.description }));

const egovIndustries = industriesContent.items.map((item) => ({ icon: ICONS[item.icon], title: item.title, body: item.description }));

export default function EgovSolutionsAndIndustriesSection() {
  return (
    <>
      {/* ── 1. OUR E-GOVERNANCE SOLUTIONS ── */}
      <section id="solutions" className="py-20 lg:py-28" style={{ background: MIST }}>
        <div className="w-[min(100%-3rem,1280px)] mx-auto">
          <div className="max-w-3xl mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {solutionsContent.heading}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {solutionsContent.description}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {egovSolutions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="h-full rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#0085B8]/40 hover:shadow-md"
                >
                  <div
                    className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#0b1324] mb-2.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm sm:text-base leading-relaxed text-slate-600 m-0"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. INDUSTRIES WE SERVE ── */}
      <section id="industries" className="bg-white py-20 lg:py-28">
        <div className="w-[min(100%-3rem,1280px)] mx-auto">
          <div className="max-w-3xl mb-12">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {industriesContent.heading}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {industriesContent.description}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {egovIndustries.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7 transition-all duration-300 hover:bg-white hover:border-[#0085B8]/40 hover:shadow-md"
                >
                  <div
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#0b1324] mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm sm:text-base leading-relaxed text-slate-600 m-0"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. CTA BANNER ── */}
      <section
        id="egov-cta"
        className="relative overflow-hidden py-20 lg:py-24 text-white"
        style={{ background: NAVY }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 40%, rgba(0, 133, 184, 0.24) 0%, transparent 55%)"
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 w-[min(100%-3rem,1280px)] mx-auto flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {ctaContent.heading}
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {ctaContent.description}
            </p>
          </div>

          <a href={ctaContent.cta.href} className="oasys-cta oasys-cta--primary shrink-0">
            <span>{ctaContent.cta.label}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
