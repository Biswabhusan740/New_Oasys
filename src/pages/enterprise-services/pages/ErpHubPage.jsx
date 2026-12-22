import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Accordion, ArrowLink, Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
export function NumberedRows({ items, light = false }) {
  return <div className={`border-t ${light ? "border-white/20" : "border-black/15"}`}>
      {items.map((item, index) => <Reveal
    key={item.title}
    className={`grid gap-4 border-b py-8 md:grid-cols-[64px_.8fr_1.25fr] ${light ? "border-white/20" : "border-black/15"}`}
  >
          <span className={`text-xs ${light ? "text-white/35" : "text-black/35"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <div>
            <p className={`leading-7 ${light ? "text-white/60" : "text-black/60"}`}>
              {item.body}
            </p>
            {item.meta && <p className={`mt-4 text-xs font-medium leading-5 ${light ? "text-white/45" : "text-black/45"}`}>
                {item.meta}
              </p>}
          </div>
        </Reveal>)}
    </div>;
}
const hubPlatforms = [
  {
    num: "01",
    name: "SAP S/4HANA & ECC",
    badge: "SAP GOLD PARTNER",
    color: "#0070f3",
    desc: "Fast real-time accounting, modern Fiori apps, and RISE/GROW cloud upgrades for enterprises and public agencies.",
    path: "/services/sap-solutions",
    subPath: "/services/sap-solutions/s4hana",
    subLabel: "S/4HANA Migration"
  },
  {
    num: "02",
    name: "Oracle Fusion ERP & NetSuite",
    badge: "ORACLE CLOUD PRACTICE",
    color: "#c74634",
    desc: "Multi-company financial management, intercompany accounting, automated purchasing, and Oracle E-Business Suite upgrades.",
    path: "/services/erp-solutions/oracle-erp",
    subPath: "/services/erp-solutions/oracle-erp",
    subLabel: "Oracle Practice"
  },
  {
    num: "03",
    name: "Microsoft Dynamics 365",
    badge: "MICROSOFT CLOUD ECOSYSTEM",
    color: "#0078d4",
    desc: "Dynamics 365 Finance & Supply Chain, Business Central, and Power Platform workflows built to work with Microsoft 365.",
    path: "/services/erp-solutions/microsoft-dynamics",
    subPath: "/services/erp-solutions/microsoft-dynamics",
    subLabel: "Dynamics Practice"
  },
  {
    num: "04",
    name: "Odoo Enterprise & Community",
    badge: "AGILE MODULAR ERP",
    color: "#875A7B",
    desc: "Flexible, cost-effective modular business apps uniting inventory, manufacturing, accounting, POS, and CRM.",
    path: "/services/erp-solutions/odoo-erp",
    subPath: "/services/erp-solutions/odoo-erp",
    subLabel: "Odoo Practice"
  },
  {
    num: "05",
    name: "Zoho One & Zoho Finance",
    badge: "CLOUD CLUSTER",
    color: "#E42527",
    desc: "Connected cloud apps for finance, inventory, sales, and HR designed for quick setup and easy daily use.",
    path: "/services/erp-solutions/zoho-erp",
    subPath: "/services/erp-solutions/zoho-erp",
    subLabel: "Zoho Practice"
  },
  {
    num: "06",
    name: "Salesforce & CRM Integration",
    badge: "ENTERPRISE CRM",
    color: "#00A1E0",
    desc: "Connect sales pipelines, customer support, and billing directly to your core ERP system.",
    path: "/services/erp-solutions/salesforce",
    subPath: "/services/erp-solutions/salesforce",
    subLabel: "CRM Sync Practice"
  }
];
const hubAdvantages = [
  { title: "Unbiased Platform Advice", body: "We do not push a single vendor. We review your workflows, budget, and team skills to recommend the best fit: SAP, Oracle, Microsoft, Odoo, or Zoho." },
  { title: "Connect All Your Systems", body: "Link your core ERP with existing portals, legacy databases, banking gateways, and public service apps." },
  { title: "Proven Public & Private Scale", body: "Real deployments across 30 district offices, state civil supplies corporations, universities, and manufacturing companies." },
  { title: "End-to-End Support", body: "One partner for planning, licensing, data migration, customization, user training, and 24/7 support." }
];
const selectionMatrix = [
  { title: "Large Multi-Entity Enterprises ($100M+)", body: "Recommended: SAP S/4HANA or Oracle Fusion Cloud ERP. Strong audit controls, multi-currency consolidation, and deep supply chain tools." },
  { title: "Mid-Market Organizations ($10M - $100M)", body: "Recommended: Microsoft Dynamics 365 or SAP Business One. Rich business features, built-in Microsoft Office/Teams integration, and faster rollout." },
  { title: "Agile & Growing Companies ($1M - $25M)", body: "Recommended: Odoo Enterprise or Zoho One. Lower software costs, quick 6-week setup, and a modern, easy-to-learn interface." },
  { title: "Government & Regulated Public Sector", body: "Recommended: SAP ERP or Custom Enterprise ERP. Built for budget tracking, digital file workflows (e-Office), and PSU compliance." }
];
const hubFaqs = [
  { title: "How does Oasys help us choose between SAP, Oracle, and Microsoft Dynamics?", body: "We run a 2-week Fit-Gap review looking at your process complexity, user count, current software, compliance needs, and total 5-year cost." },
  { title: "Can Oasys manage data migration from an obsolete legacy system?", body: "Yes. We clean, map, and move your accounts, vendor lists, customer records, and open balances, checking totals against your old system." },
  { title: "Does Oasys support ongoing ERP maintenance after go-live?", body: "Yes. We provide 24/7 support, dedicated functional and technical help, security updates, and ongoing improvements." }
];
export function ErpHubPage() {
  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`ERP Partner Hub enquiry: ${form.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Email: ${form.get("email")}
Company: ${form.get("company")}
Phone: ${form.get("phone")}

Requirements:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };
  return <div className="bg-[#f4f3ef] text-[#171a18]">
      {
    /* ── HERO ── */
  }
      <section className="relative min-h-[820px] overflow-hidden bg-[#0c1813] text-white">
        <motion.img
    src={images.office}
    alt="Oasys enterprise ERP partner hub"
    className="absolute inset-0 h-full w-full object-cover opacity-50"
    initial={{ scale: 1.06 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09130e]/95 via-[#09130e]/65 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-center items-center text-center py-16 md:py-20">
          <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
            <h1 className="hero-title">
              <span className="block text-white">The Complete Enterprise ERP</span>
              <span className="block text-[#00bbde] mt-1">Practice & Consulting Hub</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/70 text-center">
              One technology partner for leading ERP platforms. Oasys sets up, connects, and manages SAP, Oracle, Microsoft Dynamics, Odoo, and Zoho systems built for your business.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="oasys-cta oasys-cta--primary">
                <span>Schedule Advisory Call</span>
                <span className="circle">→</span>
              </a>
              <a href="#platforms" className="oasys-cta oasys-cta--secondary-inverse">
                <span>Explore All 6 Platforms</span>
              </a>
              <a href="#matrix" className="oasys-cta oasys-cta--secondary-inverse">
                <span>Selection Matrix</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {
    /* ── STATS BAR ── */
  }
      <section className="bg-gradient-to-r from-[#1657ff] to-[#0b3fd6] py-12 text-white">
        <div className="shell grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="border-l-2 border-white/25 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight text-white">14+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">Years ERP Delivery</div>
          </div>
          <div className="border-l-2 border-white/25 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight text-white">500+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">Enterprise Clients</div>
          </div>
          <div className="border-l-2 border-white/25 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight text-white">600+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">Engineers & Consultants</div>
          </div>
          <div className="border-l-2 border-white/25 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight text-white">SAP Gold</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">Partner Certified</div>
          </div>
        </div>
      </section>

      {
    /* ── 6 PLATFORM CARDS ── */
  }
      <section id="platforms" className="shell section-space">
        <SectionHeading label="Practice areas" title="Our 6 Enterprise ERP Practices" />
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hubPlatforms.map((p) => <div
    key={p.name}
    className="flex flex-col justify-between border border-black/10 bg-white p-8 transition-shadow hover:shadow-xl"
  >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-black/35">{p.num}</span>
                  <span
    className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
    style={{ background: `${p.color}15`, color: p.color }}
  >
                    {p.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#171a18]">{p.name}</h3>
                <p className="mt-3 text-sm leading-7 text-black/65">{p.desc}</p>
              </div>
              <div className="mt-8 border-t border-black/10 pt-6">
                <Link
    to={p.path}
    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#101411] transition hover:text-[#0070f3]"
  >
                  Explore {p.name} →
                </Link>
              </div>
            </div>)}
        </div>
      </section>

      {
    /* ── ADVANTAGE ── */
  }
      <section className="bg-[#121915] py-28 text-white md:py-36">
        <div className="shell">
          <SectionHeading label="The advantage" title="The Multi-Platform Advantage" light />
          <div className="mt-20"><NumberedRows items={hubAdvantages} light /></div>
        </div>
      </section>

      {
    /* ── SELECTION MATRIX ── */
  }
      <section id="matrix" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="Selection framework" title="Choosing the Right ERP Platform" />
            <p className="mt-6 text-base leading-7 text-black/60">
              Every organization works differently. We compare your workflows and requirements to help you pick the platform with the best return and smoothest rollout.
            </p>
          </div>
          <NumberedRows items={selectionMatrix} />
        </div>
      </section>

      {
    /* ── FAQ ── */
  }
      <OasysFaqSection
        faqs={hubFaqs}
        subtitle="Clear answers on choosing, migrating, connecting, and supporting your ERP system."
      />

      {
    /* ── CONTACT ── */
  }
      <section id="contact" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="Get in touch" title="Schedule an Enterprise ERP Consultation" />
            <p className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Talk with Oasys ERP specialists to review your workflows, compare platforms, and plan your ERP upgrade.
            </p>
          </div>
          <form onSubmit={submit} className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input
    name="name"
    required
    placeholder="Your Name *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
              <input
    name="email"
    type="email"
    required
    placeholder="Work Email *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <input
    name="company"
    required
    placeholder="Company / Organization *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
              <input
    name="phone"
    placeholder="Phone Number"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
            </div>
            <select
    name="service"
    required
    defaultValue=""
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  >
              <option value="" disabled>Select Target ERP Practice *</option>
              <option>SAP S/4HANA / SAP ERP</option>
              <option>Oracle Fusion Cloud ERP / NetSuite</option>
              <option>Microsoft Dynamics 365 / Business Central</option>
              <option>Odoo Enterprise / Community</option>
              <option>Zoho One ERP</option>
              <option>Multi-Platform Selection & Advisory</option>
            </select>
            <textarea
    name="requirements"
    rows={4}
    required
    placeholder="Tell us about your current systems, number of users, and project objectives *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black resize-vertical"
  />
            <button
              type="submit"
              className="mt-4 oasys-cta oasys-cta--primary self-start"
            >
              <span>Request Advisory Call</span>
              <span className="circle">→</span>
            </button>
          </form>
        </div>
      </section>
    </div>;
}
export default ErpHubPage;
