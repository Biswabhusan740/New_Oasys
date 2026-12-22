import { useId } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";

const DEFAULT_SERVICES = [
  "ERP Consulting",
  "ERP Implementation",
  "Custom ERP Development",
  "ERP Customization",
  "ERP System Integration",
  "ERP Migration",
  "ERP Support & Maintenance",
];

const FIELD_CLASS =
  "w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2A45] placeholder:text-slate-400 outline-none focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/15 transition";

export default function OasysConsultationSection({
  id = "contact",
  title = "Planning an ERP Implementation?",
  description = "Whether you are evaluating a new ERP system, replacing legacy software, or connecting existing applications, Oasys can review your requirements and recommend the right approach.",
  links = [],
  services = DEFAULT_SERVICES,
  submitLabel = "Discuss Your ERP Requirements",
  subjectPrefix = "ERP enquiry",
  recipientEmail = "info@oasystspl.com",
}) {
  const uid = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${subjectPrefix}: ${f.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nCompany: ${f.get("company")}\nPhone: ${f.get("phone")}\n\nRequirements:\n${f.get("requirements")}`
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-2.5rem))] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading, Description & Platform Links */}
        <div className="lg:col-span-5 space-y-5">
          <h2
            className="m-0 text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-tight tracking-tight text-[#0F2A45]"
            style={{
              fontFamily:
                "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            }}
          >
            {title}
          </h2>

          <p className="m-0 text-base sm:text-lg leading-relaxed text-slate-600">
            {description}
          </p>

          {links.length > 0 && (
            <div className="pt-2 divide-y divide-slate-200 border-t border-b border-slate-200">
              {links.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center justify-between py-3.5 text-sm font-bold text-[#0085B8] hover:text-[#0F2A45] transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Clean, Aligned, Reusable Consultation Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:p-9 space-y-5 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${uid}-name`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
                >
                  Full Name *
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className={FIELD_CLASS}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${uid}-email`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
                >
                  Work Email *
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className={FIELD_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${uid}-company`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
                >
                  Company *
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  type="text"
                  required
                  placeholder="Company or organization"
                  className={FIELD_CLASS}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${uid}-phone`}
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
                >
                  Phone
                </label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  className={FIELD_CLASS}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor={`${uid}-service`}
                className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
              >
                Service Required *
              </label>
              <div className="relative">
                <select
                  id={`${uid}-service`}
                  name="service"
                  required
                  defaultValue=""
                  className={`${FIELD_CLASS} appearance-none pr-10 cursor-pointer`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor={`${uid}-requirements`}
                className="block text-xs font-bold uppercase tracking-wider text-[#0F2A45]"
              >
                Your Requirements *
              </label>
              <textarea
                id={`${uid}-requirements`}
                name="requirements"
                rows={4}
                required
                placeholder="Briefly describe your project scope, timeline, or integration needs..."
                className="w-full min-h-[120px] p-4 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2A45] placeholder:text-slate-400 outline-none focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/15 transition resize-y"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="oasys-cta oasys-cta--primary"
              >
                <span>{submitLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
