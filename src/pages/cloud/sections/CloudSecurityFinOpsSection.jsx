import { ShieldCheck, TrendingDown } from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_cloud_computing from "@/content/pages/services/cloud-computing.json";
import { resolveAsset } from "@/assets/assetRegistry";

const secFinOps = getSection(page_cloud_computing, "cloud-computing-security-finops");
const securityPoints = secFinOps.security.points;
const finOpsPoints = secFinOps.finOps.points;
const cloudSecImg = resolveAsset(secFinOps.security.image);
const finOpsImg = resolveAsset(secFinOps.finOps.image);

export default function CloudSecurityFinOpsSection() {
  return (
    <section
      id="security-finops"
      className="py-20 lg:py-28"
      style={{ background: "#f4f7fc" }}
    >
      <div className="mx-auto w-[min(100%-3rem,1280px)]">
        <div className="max-w-3xl mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {secFinOps.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            {secFinOps.description}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Security Card with Top Photo */}
          <div className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/40 hover:shadow-lg">
            <div className="relative h-56 overflow-hidden bg-[#0b1324]">
              <img
                src={cloudSecImg}
                alt={secFinOps.security.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1324]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#0085B8] shadow-md">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {secFinOps.security.title}
                </h3>
              </div>
            </div>

            <div className="divide-y divide-slate-100 p-6 sm:p-8">
              {securityPoints.map((pt) => (
                <div key={pt.title} className="py-4 first:pt-0 last:pb-0">
                  <h4
                    className="text-base font-bold text-[#0b1324] mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pt.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 m-0">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FinOps Card with Top Photo */}
          <div className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#1657ff]/40 hover:shadow-lg">
            <div className="relative h-56 overflow-hidden bg-[#0b1324]">
              <img
                src={finOpsImg}
                alt={secFinOps.finOps.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1324]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#1657ff] shadow-md">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {secFinOps.finOps.title}
                </h3>
              </div>
            </div>

            <div className="divide-y divide-slate-100 p-6 sm:p-8">
              {finOpsPoints.map((pt) => (
                <div key={pt.title} className="py-4 first:pt-0 last:pb-0">
                  <h4
                    className="text-base font-bold text-[#0b1324] mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pt.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 m-0">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
