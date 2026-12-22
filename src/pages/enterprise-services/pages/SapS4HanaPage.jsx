import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Accordion, ArrowLink, ImagePanel, Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
import "../sap.css";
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
const s4HanaAdvantages = [
  { title: "Fast Real-Time Data", body: "SAP HANA stores data in memory so you can run daily transactions and live reports at the same time—without waiting." },
  { title: "One Unified Ledger (ACDOCA)", body: "Brings General Ledger, Controlling, Asset Accounting, and Material Ledger into one place—ending manual checks and speeding up month-end close." },
  { title: "Modern SAP Fiori Interface", body: "Replaces old text-heavy screens with clean, role-based Fiori apps that work on desktops, tablets, and phones." },
  { title: "Built-In AI & Automation", body: "Speed up invoice matching, financial clearing, delivery dates, and stock planning with built-in AI tools." },
  { title: "Clean Core on SAP BTP", body: "Keep your main SAP system clean and easy to upgrade by building custom apps and integrations separately on SAP Business Technology Platform (BTP)." }
];
const s4HanaDeployments = [
  { title: "RISE with SAP (S/4HANA Cloud Private Edition)", body: "A complete cloud package that bundles dedicated servers, managed support, and continuous updates.", meta: "Ideal for: Businesses with custom code and industry workflows moving to the cloud." },
  { title: "GROW with SAP (S/4HANA Cloud Public Edition)", body: "Ready-to-use cloud ERP built on standard industry workflows with automatic twice-yearly updates and fast setup.", meta: "Ideal for: Growing mid-market companies that want fast setup and standard processes." },
  { title: "SAP S/4HANA On-Premise / Private Cloud", body: "Full control over servers, databases, and update timing—hosted in your own data center or preferred cloud.", meta: "Ideal for: Public sector agencies, defense, and organizations with strict data rules." },
  { title: "System Conversion (Brownfield Migration)", body: "Upgrade your existing ECC system to S/4HANA while keeping your history, settings, and key custom workflows.", meta: "Ideal for: Teams with mature ECC setups who want minimal disruption and a faster switch." }
];
const s4HanaChallenges = [
  { title: "ECC 2027 Support Deadline", body: "Mainstream support for older SAP ECC systems is ending, making the move to S/4HANA essential for security and updates." },
  { title: "Unused Custom Code (Z-Programs)", body: "Years of old custom programs in ECC that slow down your system and complicate upgrades." },
  { title: "Business Partner (BP) Sync", body: "Customer and vendor lists must be merged into SAP's unified Business Partner format before upgrading." },
  { title: "Cutover Downtime Risks", body: "Concerns about long system downtime affecting factory lines, shipping, and finance teams." },
  { title: "Large Historical Data", body: "Years of old transaction logs that should be archived before moving to in-memory servers to save hosting costs." }
];
const s4HanaServices = [
  { title: "S/4HANA Readiness Check & Roadmap", body: "We run the SAP Readiness Check, review custom code, size your database, and build a clear migration plan.", meta: "Coverage: Readiness Check 2.0 \xB7 Custom Code Worklist \xB7 Sizing & Archiving \xB7 Migration Strategy" },
  { title: "Greenfield (Fresh Setup)", body: "Start fresh using SAP Best Practices so you leave old complexity behind and build clean workflows from day one.", meta: "Coverage: Best Practice Model Company \xB7 Clean Core Design \xB7 Data Extraction & Load \xB7 Fiori Architecture" },
  { title: "Brownfield (System Conversion)", body: "Upgrade your current SAP ERP 6.0 system directly to S/4HANA using automated migration tools and code updates.", meta: "Coverage: Maintenance Planner \xB7 DMO with SUM \xB7 CVI Business Partner Sync \xB7 Functional Testing" },
  { title: "SAP BTP Extensions & Integrations", body: "Build side-by-side apps, mobile tools, and automated workflows using SAP Integration Suite and SAP Build.", meta: "Coverage: SAP Integration Suite \xB7 Cloud Integration (CPI) \xB7 Event Mesh \xB7 Low-Code App Development" },
  { title: "Fiori UX Rollout", body: "Set up role-based Fiori launchpads, KPI tiles, live dashboards, and simple approval apps for your teams.", meta: "Coverage: Fiori Launchpad \xB7 Standard & Custom Fiori Apps \xB7 OData Services \xB7 Security Authorizations" },
  { title: "24/7 SAP Support & Maintenance", body: "Round-the-clock functional and technical help, database checks, backup testing, and ongoing improvements.", meta: "Coverage: Incident & Problem Management \xB7 Basis Support \xB7 Security Patches \xB7 Enhancement Releases" }
];
const s4HanaOutcomes = [
  { title: "5x Faster Processing", body: "In-memory speed makes material planning, batch runs, and billing much faster." },
  { title: "70% Smaller Database", body: "Better data compression and simpler tables cut server and memory costs." },
  { title: "Minimal Downtime Cutover", body: "Planned switchovers fit into a single weekend so your business keeps moving." },
  { title: "Live Executive Dashboards", body: "See profit margins, cash flow, and stock levels in real time on Fiori apps." }
];
const s4HanaApproach = [
  { title: "1. Discover", body: "Run SAP Readiness Check, review business needs, and build the migration plan." },
  { title: "2. Prepare", body: "Set up project teams, timelines, test servers, and governance." },
  { title: "3. Explore", body: "Compare workflows against standard SAP, list gaps, and design integrations." },
  { title: "4. Realize", body: "Configure the system, update custom code, test data loads, and run full integration tests." },
  { title: "5. Deploy", body: "Complete user sign-off, run dress rehearsals, cut over, and go live." },
  { title: "6. Run", body: "Provide launch support, fine-tune speed, train admins, and hand over to 24/7 support." }
];
const s4HanaFaqs = [
  { title: "What is the difference between Greenfield and Brownfield S/4HANA migration?", body: "Greenfield is a fresh start using standard SAP best practices, leaving old complexity behind. Brownfield upgrades your existing ECC system while keeping your past data and core setups. Oasys supports both." },
  { title: "What is RISE with SAP, and does Oasys support it?", body: "RISE with SAP bundles S/4HANA Cloud licences, hosting (AWS, Azure, GCP, or SAP), and managed technical support into one contract. Oasys handles planning, migration, and daily support on RISE." },
  { title: "How does Oasys manage custom code during S/4HANA conversion?", body: "We scan your ECC code, remove unused Z-programs, fix outdated syntax, and move custom logic to SAP BTP so your core system stays clean." },
  { title: "Can we migrate to S/4HANA in phases?", body: "Yes. Many companies first upgrade the system technically, then roll out Fiori apps, and finally improve workflows step by step." }
];
export function SapS4HanaPage() {
  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`SAP S/4HANA enquiry: ${form.get("service")}`);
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
      {/* ── 1. GRAND CENTERED S/4HANA HERO ── */}
      <section className="sap-hero-section">
        <motion.img
          className="sap-hero-bg-media"
          src={images.factory}
          alt="SAP S/4HANA intelligent enterprise manufacturing"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="sap-hero-overlay" aria-hidden="true" />
        <div className="sap-hero-mesh" aria-hidden="true" />

        <div className="sap-hero-container">
          {/* Centered Breadcrumbs with Back-Link */}
          <div className="sap-hero-breadcrumbs">
            <Link to="/services">Services</Link>
            <span>/</span>
            <Link to="/services/sap-solutions">SAP Solutions</Link>
            <span>/</span>
            <span>SAP S/4HANA</span>
          </div>

          {/* Centered Display Headline (Increased Font Size) */}
          <motion.h1
            className="sap-hero-title"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
          >
            ENTERPRISE ERP <br />
            <span className="sap-hero-title-accent">SAP S/4HANA UPGRADES & SETUP</span>
          </motion.h1>

          {/* Centered High-Contrast Subtitle */}
          <motion.p
            className="sap-hero-subtitle"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          >
            Move to a faster, modern SAP system. We handle ECC-to-S/4HANA upgrades, RISE with SAP cloud moves, fresh setups, and clean extensions.
          </motion.p>

          {/* Centered Dual CTA Matching OASYS Design System */}
          <motion.div
            className="sap-hero-cta-cluster"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
          >
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>Plan Your S/4HANA Roadmap</span>
              <span className="circle">→</span>
            </a>

            <a href="#services" className="sap-btn-ghost">
              <span>Explore S/4HANA Services</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── 2. STICKY SUBNAV BAR ── */}
      <nav className="sap-subnav" aria-label="S/4HANA sections">
        <span className="sap-subnav-brand">
          <span className="sap-hero-beacon" />
          SAP S/4HANA
        </span>
        <div className="sap-subnav-links">
          <a href="#advantages">Advantages</a>
          <a href="#pathways">Pathways</a>
          <a href="#challenges">Challenges</a>
          <a href="#services">Services</a>
          <a href="#outcomes">Outcomes</a>
          <a href="#faqs">FAQs</a>
          <a href="#contact">Assessment</a>
        </div>
        <Link
          to="/services/sap-solutions"
          className="sap-btn-ghost !min-h-0 !py-2 !px-4 !text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All SAP Solutions</span>
        </Link>
      </nav>

      {/* ── ADVANTAGE ── */}
      <section id="advantages" className="shell section-space">
        <SectionHeading label="The advantage" title="The S/4HANA Architectural Advantage" />
        <div className="mt-20"><NumberedRows items={s4HanaAdvantages} /></div>
      </section>

      {/* ── DEPLOYMENT OPTIONS ── */}
      <section id="pathways" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <SectionHeading label="Transformation pathways" title="Choose the Right S/4HANA Pathway" />
            <div className="mt-20"><NumberedRows items={s4HanaDeployments} /></div>
          </div>
          <ImagePanel
            src={images.servers}
            alt="SAP in-memory cloud infrastructure"
            caption="Greenfield implementation, system conversion (Brownfield), and cloud migration backed by certified SAP architects."
          />
        </div>
      </section>

      {/* ── CHALLENGES ── */}
      <section id="challenges" className="shell section-space border-t border-black/10">
        <SectionHeading label="The challenges" title="Overcoming S/4HANA Transition Hurdles" />
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {s4HanaChallenges.map((c, i) => (
            <Reveal key={c.title} className="border-t border-black/15 pt-6">
              <span className="text-xs text-black/35">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-medium">{c.title}</h3>
              <p className="mt-3 text-sm leading-7 text-black/60">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="bg-[#0b1520] py-28 text-white md:py-36">
        <div className="shell">
          <SectionHeading label="Services" title="Our Complete SAP S/4HANA Services" light />
          <div className="mt-20"><NumberedRows items={s4HanaServices} light /></div>
        </div>
      </section>

      {/* ── OUTCOMES & APPROACH ── */}
      <section id="outcomes" className="shell section-space border-t border-black/10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading label="Business outcomes" title="Proven Value Delivery" />
            <div className="mt-10"><NumberedRows items={s4HanaOutcomes} /></div>
          </div>
          <div>
            <SectionHeading label="SAP Activate" title="Proven Implementation Methodology" />
            <div className="mt-10"><NumberedRows items={s4HanaApproach} /></div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <OasysFaqSection
        id="faqs"
        faqs={s4HanaFaqs}
        subtitle="Insights on Greenfield vs. Brownfield paths, custom code remediation, RISE with SAP packaging, and implementation timelines."
      />

      {
    /* ── CONTACT ── */
  }
      <section id="contact" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="Get in touch" title="Request an S/4HANA Readiness Assessment" />
            <p className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Talk with our SAP Gold Partner specialists to review your current system, estimate upgrade costs, and choose the best path to S/4HANA.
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
              <option value="" disabled>Select S/4HANA Service *</option>
              <option>S/4HANA Readiness Assessment</option>
              <option>ECC 6.0 to S/4HANA System Conversion (Brownfield)</option>
              <option>Greenfield S/4HANA Implementation</option>
              <option>RISE with SAP / Cloud Transformation</option>
              <option>SAP BTP Extension & Integration</option>
              <option>SAP AMS & 24/7 Support</option>
            </select>
            <textarea
    name="requirements"
    rows={4}
    required
    placeholder="Tell us about your current SAP version, user count, database size, and target go-live *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black resize-vertical"
  />
            <button
              type="submit"
              className="mt-4 oasys-cta oasys-cta--primary self-start"
            >
              <span>Submit S/4HANA Enquiry</span>
              <span className="circle">→</span>
            </button>
          </form>
        </div>
      </section>
    </div>;
}
export default SapS4HanaPage;
