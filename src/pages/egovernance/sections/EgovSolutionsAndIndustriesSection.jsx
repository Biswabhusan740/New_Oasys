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

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const MIST = "#f4f7fc";

const egovSolutions = [
  {
    icon: Globe2,
    title: "Citizen Service Portals",
    body: "Unified single-window portals for certificates, licenses, grievances, and multilingual public services."
  },
  {
    icon: FileCheck2,
    title: "Direct Benefit Transfer (DBT)",
    body: "Transparent beneficiary verification, automated approvals, and real-time fund disbursement tracking."
  },
  {
    icon: MapPin,
    title: "Geospatial & Land Governance",
    body: "GIS mapping, satellite & drone monitoring, and cadastral workflows for urban and revenue departments."
  },
  {
    icon: Cpu,
    title: "AI & Document Automation",
    body: "Automated file routing, OCR digitization, and smart triage to cut manual processing delays."
  },
  {
    icon: ShieldCheck,
    title: "Sovereign Cloud & Cyber Defense",
    body: "24/7 SOC monitoring, CERT-In & DPDP compliance, and secure India-hosted state data centers."
  },
  {
    icon: Users,
    title: "Departmental ERP & HRMS",
    body: "Integrated finance, procurement, payroll, and asset workflows built for public-sector accountability."
  }
];

const egovIndustries = [
  {
    icon: Landmark,
    title: "State Secretariats & Ministries",
    body: "End-to-end digital governance, file lifecycle management, and inter-departmental coordination."
  },
  {
    icon: Building2,
    title: "Municipalities & Smart Cities",
    body: "Property tax, building approvals, grievance redressal, and live urban command dashboards."
  },
  {
    icon: HeartPulse,
    title: "Public Health & Medical Councils",
    body: "Hospital workflow automation, practitioner registries, and statewide clinical data systems."
  },
  {
    icon: GraduationCap,
    title: "Universities & Education Boards",
    body: "Student lifecycle portals, examination systems, affiliation management, and scholarship disbursement."
  },
  {
    icon: Truck,
    title: "Civil Supplies & Agriculture",
    body: "Procurement tracking, warehouse IoT monitoring, and transparent PDS supply chain operations."
  },
  {
    icon: MapPin,
    title: "Urban Development Authorities",
    body: "Land allotment, real estate registries, CAD/GIS boundary checks, and citizen service portals."
  }
];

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
              Our E-Governance Solutions
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Modular, secure digital platforms built to simplify public administration and improve citizen trust.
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
              Industries &amp; Public Bodies We Serve
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Trusted across state departments, municipal bodies, universities, and public-sector undertakings.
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
              Ready to Modernize Public Service Delivery?
            </h2>
            <p
              className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Speak with our e-governance architects to plan secure citizen portals,
              workflow automation, or sovereign cloud migrations.
            </p>
          </div>

          <a href="#contact" className="oasys-cta oasys-cta--primary shrink-0">
            <span>Schedule a Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
