import { motion } from "motion/react";
import { Accordion, ArrowLink, Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
const STEEL = "#111827";
const TEAL = "#0ea5e9";
const CYAN = "#38bdf8";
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
const infraServices = [
  { title: "Cloud Setup & Migration", body: "Move existing apps to the cloud, modernize workloads into containers, and set up secure accounts across AWS, Microsoft Azure, and Google Cloud.", meta: "Coverage: Cloud Adoption Framework \xB7 Automated Landing Zones \xB7 Kubernetes EKS/AKS/GKE \xB7 Zero-Downtime Migration" },
  { title: "Hybrid & Multi-Cloud Management", body: "Manage on-site servers and public clouds from one control panel—built for compliance, cloud cost control (FinOps), and automatic backup failover.", meta: "Capabilities: FinOps Cost Optimization \xB7 Multi-Cloud Kubernetes Mesh \xB7 Terraform Infrastructure-as-Code (IaC)" },
  { title: "Datacenter Upgrades & Virtualization", body: "Replace aging server racks with modern hyperconverged hardware (HCI), VMware vSphere or Nutanix virtualization, and fast shared storage.", meta: "Stack: Hyperconverged Infrastructure (HCI) \xB7 VMware Cloud \xB7 Nutanix \xB7 High-Throughput NVMe SAN" },
  { title: "Enterprise Networking & SD-WAN", body: "Build fast, reliable office and branch networks using SD-WAN, MPLS links, and automatic dual-ISP backups so offices stay connected.", meta: "Technologies: Cisco Enterprise Routing \xB7 SD-WAN \xB7 BGP / MPLS \xB7 Redundant Layer-3 Core Switching" },
  { title: "Cybersecurity & Zero-Trust Protection", body: "Protect networks with Palo Alto and Fortinet firewalls, SIEM threat alerts, identity controls (IAM), and endpoint protection (EDR).", meta: "Frameworks: Zero-Trust Network Access (ZTNA) \xB7 Next-Gen Firewalls \xB7 SIEM / SOC Monitoring \xB7 ISO 27001 Compliance" },
  { title: "24/7 Managed IT Operations & SRE", body: "Round-the-clock Network Operations Center (NOC) and Site Reliability Engineering (SRE) with live health tracking, auto-recovery, and a 15-minute response SLA.", meta: "SLA: 99.999% Availability Guarantee \xB7 15-Min Critical Response \xB7 Automated Failover \xB7 Disaster Recovery Drills" }
];
const infraTimeline = [
  { title: "1. System Audit & Dependency Check", body: "Review current server loads, network bottlenecks, database links, storage usage, and licence costs." },
  { title: "2. Capacity & Target Design", body: "Plan server sizing, high-availability backups, disaster recovery targets (RPO/RTO), and security rules." },
  { title: "3. Pilot Test & Sync", body: "Run test migrations, check data sync speed, measure latency, and prepare rollback steps." },
  { title: "4. Zero-Downtime Switchover", body: "Switch over during quiet hours with live database replication and instant DNS routing so users see no outage." },
  { title: "5. Security Hardening & Compliance", body: "Run security tests, verify backups and failover, and hand over ISO 27001 audit documentation." },
  { title: "6. 24/7 Ongoing Operations", body: "Monitor system health around the clock, apply security patches, block threats, and run regular DR drills." }
];
const whyPoints = [
  { title: "Certified Cloud & Network Partners", desc: "Certified partnerships and specialist support across AWS, Microsoft Azure, Google Cloud, Cisco, and VMware." },
  { title: "Proven in Public & Utility Systems", desc: "Track record running high-traffic state portals, utility data centers, and public distribution networks with zero downtime." },
  { title: "Proactive Issue Detection", desc: "Live performance monitoring spots memory spikes and slowdowns early—often fixing them before users notice." },
  { title: "99.999% Uptime SLA", desc: "Backed by contractual uptime commitments and our 24/7 Network Operations Center (NOC) engineers." }
];
const infraCases = [
  {
    title: "State-Wide PSU Datacenter Modernization",
    desc: "Consolidated 30 aging rack servers onto a modern private cloud with automatic replication to a backup disaster recovery site.",
    metrics: "99.99% Uptime \xB7 42% Power & Cooling Reduction \xB7 15-Min RTO"
  },
  {
    title: "Civil Supplies Corporation Multi-Region Cloud Migration",
    desc: "Completed a zero-downtime database move for state-wide grain distribution, connecting 30 district offices with automatic load scaling.",
    metrics: "Zero Downtime Cutover \xB7 3x Transaction Speed \xB7 Complete BCDR"
  },
  {
    title: "24/7 Water Utility Operations Center",
    desc: "Set up live monitoring and gateway connectivity for thousands of lift irrigation sensors with instant SMS alerts on faults.",
    metrics: "100k+ Sensors Monitored \xB7 Sub-10s Alert Speed \xB7 24/7 Managed NOC"
  }
];
const infraIndustries = [
  "Government & Smart Cities",
  "Banking & Financial Services",
  "Healthcare & Telemedicine",
  "Manufacturing & Supply Chain",
  "Higher Education & Universities",
  "Energy & Power Utilities",
  "Logistics & Ports"
];
const infraFaqs = [
  { title: "How does Oasys guarantee zero downtime during cloud or datacenter migration?", body: "We establish continuous asynchronous and synchronous data replication between source and target environments. The target system runs in parallel until full data parity is validated, allowing an instantaneous DNS cutover with zero downtime." },
  { title: "Can Oasys manage our hybrid infrastructure with both on-premise servers and cloud?", body: "Yes. The vast majority of our enterprise clients operate hybrid environments. We deploy unified monitoring, automated patch pipelines, and software-defined networks bridging your on-premise datacenters seamlessly with AWS, Azure, or GCP." },
  { title: "What certifications do Oasys infrastructure engineers hold?", body: "Our engineers hold certifications including AWS Certified Solutions Architect Professional, Azure Solutions Architect Expert, Google Cloud Professional Cloud Architect, Cisco CCNP/CCIE, and VMware VCP." },
  { title: "What are your disaster recovery (DR) response time commitments?", body: "Depending on your SLA tier, we architect Disaster Recovery solutions achieving an RPO (Recovery Point Objective) under 1 minute and an RTO (Recovery Time Objective) under 15 minutes, with quarterly automated failover drills." }
];
export function ItInfraPage() {
  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const selectedServices = [];
    form.forEach((val, key) => {
      if (key === "service") selectedServices.push(String(val));
    });
    const subject = encodeURIComponent(`IT Infrastructure enquiry: ${selectedServices.join(", ") || "General"}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Email: ${form.get("email")}
Company: ${form.get("company")}
Phone: ${form.get("phone")}
Services: ${selectedServices.join(", ")}

Project Scope:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };
  return <div className="bg-[#f4f3ef] text-[#171a18]">
      {
    /* ── HERO ── */
  }
      <section className="relative min-h-[820px] overflow-hidden bg-[#111827] text-white">
        <motion.img
    src={images.infra}
    alt="Enterprise cloud datacenter infrastructure"
    className="absolute inset-0 h-full w-full object-cover opacity-50"
    initial={{ scale: 1.06 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19]/95 via-[#0b0f19]/70 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-center items-center text-center py-16 md:py-20">
          <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
            <h1 className="hero-title">
              <span className="block text-white">Reliable Cloud & IT Infrastructure</span>
              <span className="block text-[#00bbde] mt-1">Cloud Setup, Datacenters & 24/7 Support</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/70 text-center">
              Keep your systems fast, secure, and always online. Oasys handles cloud migration, datacenter upgrades, zero-trust security, and 24/7 operations support.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="oasys-cta oasys-cta--primary">
                <span>Request Architecture Audit</span>
                <span className="circle">→</span>
              </a>
              <ArrowLink to="#services" light>Explore Infrastructure Services</ArrowLink>
              <ArrowLink to="#cases" light>Featured Case Studies</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {
    /* ── STAT BAR ── */
  }
      <section className="bg-[#0ea5e9] py-12 text-[#101411]">
        <div className="shell grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">99.999%</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/70">SLA Uptime Guarantee</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">24/7/365</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/70">NOC & SOC Monitoring</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">500+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/70">Enterprise Clusters Managed</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">Tier-III / IV</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/70">Datacenter Standards</div>
          </div>
        </div>
      </section>

      {
    /* ── 6 SERVICE ROWS ── */
  }
      <section id="services" className="shell section-space">
        <SectionHeading label="Core practices" title="6 Pillars of Modern Enterprise Infrastructure" />
        <div className="mt-16"><NumberedRows items={infraServices} /></div>
      </section>

      {
    /* ── 6-STEP ALTERNATING TIMELINE ── */
  }
      <section className="shell section-space border-t border-black/10">
        <SectionHeading label="Execution lifecycle" title="Structured 6-Step Infrastructure Transformation" />
        <div className="mt-16"><NumberedRows items={infraTimeline} /></div>
      </section>

      {
    /* ── 4 WHY-POINTS GRID ── */
  }
      <section className="bg-[#0e1422] py-28 text-white md:py-36">
        <div className="shell">
          <SectionHeading label="Why Oasys" title="Built for Non-Stop Operations" light />
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {whyPoints.map((w, idx) => <div key={w.title} className="border border-white/10 bg-white/[0.03] p-10">
                <span className="font-mono text-xs text-[#0ea5e9]">PILLAR 0{idx + 1}</span>
                <h3 className="mt-4 text-2xl font-medium text-white">{w.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{w.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {
    /* ── 3 FEATURED CASE STUDIES DARK SECTION ── */
  }
      <section id="cases" className="bg-[#090d16] py-28 text-white md:py-36 border-t border-white/10">
        <div className="shell">
          <SectionHeading label="Proven execution" title="Featured Infrastructure Case Studies" light />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {infraCases.map((c) => <div key={c.title} className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-8">
                <div>
                  <h3 className="text-xl font-medium text-white">{c.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{c.desc}</p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-4 font-mono text-xs text-[#0ea5e9]">
                  {c.metrics}
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {
    /* ── 7-INDUSTRY MOSAIC ── */
  }
      <section className="shell section-space border-t border-black/10">
        <SectionHeading label="Sectors" title="Industries Relying on Oasys Infrastructure" />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {infraIndustries.map((ind) => <div key={ind} className="border border-black/10 bg-white p-6 text-center shadow-xs">
              <span className="block text-xs font-semibold text-[#111827]">{ind}</span>
            </div>)}
        </div>
      </section>

      {
    /* ── PARTNERS & CERTIFICATIONS BADGES ── */
  }
      <section className="bg-[#111827] py-16 text-white">
        <div className="shell flex flex-wrap items-center justify-between gap-8 text-center md:text-left">
          <div>
            <div className="text-xl font-medium">CMMI Level 5 DEV · CMMI Level 3 SVC · ISO 27001 · ISO 9001</div>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-xs text-white/60">
            <span className="border border-white/20 px-4 py-2">AWS Partner</span>
            <span className="border border-white/20 px-4 py-2">Microsoft Cloud</span>
            <span className="border border-white/20 px-4 py-2">Google Cloud</span>
            <span className="border border-white/20 px-4 py-2">Cisco Premier</span>
          </div>
        </div>
      </section>

      {
    /* ── FAQ ── */
  }
      <OasysFaqSection
        faqs={infraFaqs}
        subtitle="Clear answers regarding our 24/7 SRE SLAs, multi-cloud disaster recovery architectures, and migration timelines."
      />

      {
    /* ── CHECKBOX SERVICE SELECTOR IN CONTACT FORM ── */
  }
      <section id="contact" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="Get in touch" title="Request an Infrastructure Architecture Review" />
            <p className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Planning a cloud migration, datacenter upgrade, or 24/7 NOC/SRE support? Talk with our infrastructure specialists today.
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
    placeholder="Organization *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
              <input
    name="phone"
    placeholder="Phone Number"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
            </div>

            {
    /* Checkbox Service Selector */
  }
            <div>
              <span className="block font-mono text-xs uppercase text-black/50 mb-3">Select Services Needed:</span>
              <div className="grid grid-cols-2 gap-2 text-xs text-black/75">
                {[
    "Cloud Migration (AWS/Azure/GCP)",
    "Hybrid / Multi-Cloud Setup",
    "Datacenter Modernization",
    "24/7 Managed NOC & SRE Support",
    "Cybersecurity & Zero-Trust",
    "Disaster Recovery / BCDR"
  ].map((s) => <label key={s} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" name="service" value={s} className="rounded accent-[#0ea5e9]" />
                    <span>{s}</span>
                  </label>)}
              </div>
            </div>

            <textarea
    name="requirements"
    rows={4}
    required
    placeholder="Tell us about your current servers, user loads, cloud providers, and target timelines *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black resize-vertical"
  />
            <button
              type="submit"
              className="mt-4 oasys-cta oasys-cta--primary self-start"
            >
              <span>Submit Infrastructure Request</span>
              <span className="circle">→</span>
            </button>
          </form>
        </div>
      </section>
    </div>;
}
export default ItInfraPage;
