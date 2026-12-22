import { ShieldCheck, TrendingDown } from "lucide-react";
import cloudSecImg from "../../../assets/images/cybersecurity/cloud-security.jpg";
import finOpsImg from "../../../assets/images/cybersecurity/threat-dashboard.jpg";

const securityPoints = [
  {
    title: "Strong Data Encryption",
    desc: "Your data is encrypted at rest with AES-256 hardware-backed keys and protected in transit with TLS 1.3."
  },
  {
    title: "Strict Access Controls",
    desc: "Role-based permissions, multi-factor login, and temporary access keys ensure only authorized users get in."
  },
  {
    title: "24/7 Configuration Checks",
    desc: "Automatic scans spot misconfigurations and container vulnerabilities early and block suspicious activity."
  },
  {
    title: "Multi-Region Backup & Recovery",
    desc: "Automated backups across regions recover your systems in under 30 seconds with minimal data loss."
  }
];

const finOpsPoints = [
  {
    title: "Automatic Server Sizing",
    desc: "We track CPU and memory usage and adjust server sizes so you never pay for unused capacity."
  },
  {
    title: "Smarter Discount Plans",
    desc: "Combine Reserved Instances, Savings Plans, and Spot servers to save up to 70% on compute costs."
  },
  {
    title: "Idle Resource Cleanup",
    desc: "Automatically shut down unused storage volumes, idle load balancers, and off-hours test environments."
  },
  {
    title: "Real-Time Spend Alerts",
    desc: "See costs clearly by team or project and get instant alerts if spending spikes."
  }
];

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
            Cloud Security &amp; Cost Optimization
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Keep your cloud infrastructure protected, compliant, and cost-efficient as workloads grow.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Security Card with Top Photo */}
          <div className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-[#0085B8]/40 hover:shadow-lg">
            <div className="relative h-56 overflow-hidden bg-[#0b1324]">
              <img
                src={cloudSecImg}
                alt="Cloud security and zero-trust infrastructure"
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
                  Cloud Security &amp; Compliance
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
                alt="Cloud cost optimization and telemetry dashboard"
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
                  Cloud Cost Optimization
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
