import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Accordion, ArrowLink, ImagePanel, Reveal, SectionHeading } from "../components/ui";
import { getSection } from "@/services/content/pageContent";
import page_sap_s4hana from "@/content/pages/services/sap-s4hana.json";
import { resolveAsset } from "../../../assets/assetRegistry";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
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
// All editable content lives in content/pages/services/sap-s4hana.json
const s4Page = page_sap_s4hana;
const heroContent = getSection(s4Page, "sap-s4hana-hero");
const subnavContent = getSection(s4Page, "sap-s4hana-subnav");
const advantagesContent = getSection(s4Page, "sap-s4hana-advantages");
const pathwaysContent = getSection(s4Page, "sap-s4hana-pathways");
const challengesContent = getSection(s4Page, "sap-s4hana-challenges");
const servicesContent = getSection(s4Page, "sap-s4hana-services");
const outcomesContent = getSection(s4Page, "sap-s4hana-outcomes");
const approachContent = getSection(s4Page, "sap-s4hana-approach");
const faqContent = getSection(s4Page, "sap-s4hana-faq");
const contactContent = getSection(s4Page, "sap-s4hana-contact");
const s4HanaAdvantages = advantagesContent.items;
const s4HanaDeployments = pathwaysContent.items;
const s4HanaChallenges = challengesContent.items;
const s4HanaServices = servicesContent.items;
const s4HanaOutcomes = outcomesContent.items;
const s4HanaApproach = approachContent.items;
const s4HanaFaqs = faqContent.items;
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
          src={resolveAsset(heroContent.image.src)}
          alt={heroContent.image.alt}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="sap-hero-overlay" aria-hidden="true" />
        <div className="sap-hero-mesh" aria-hidden="true" />

        <div className="sap-hero-container">
          {/* Centered Breadcrumbs with Back-Link */}
          <div className="sap-hero-breadcrumbs">
            <Link to={heroContent.breadcrumbs[0].href}>{heroContent.breadcrumbs[0].label}</Link>
            <span>/</span>
            <Link to={heroContent.breadcrumbs[1].href}>{heroContent.breadcrumbs[1].label}</Link>
            <span>/</span>
            <span>{heroContent.breadcrumbs[2].label}</span>
          </div>

          {/* Centered Display Headline (Increased Font Size) */}
          <motion.h1
            className="sap-hero-title"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
          >
            {heroContent.titleTop} <br />
            <span className="sap-hero-title-accent">{heroContent.titleAccent}</span>
          </motion.h1>

          {/* Centered High-Contrast Subtitle */}
          <motion.p
            className="sap-hero-subtitle"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          >
            {heroContent.subtitle}
          </motion.p>

          {/* Centered Dual CTA Matching OASYS Design System */}
          <motion.div
            className="sap-hero-cta-cluster"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
          >
            <a href={heroContent.primaryCta.href} className="oasys-cta oasys-cta--primary">
              <span>{heroContent.primaryCta.label}</span>
              <span className="circle">→</span>
            </a>

            <a href={heroContent.secondaryCta.href} className="sap-btn-ghost">
              <span>{heroContent.secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── 2. STICKY SUBNAV BAR ── */}
      <nav className="sap-subnav" aria-label={subnavContent.ariaLabel}>
        <span className="sap-subnav-brand">
          <span className="sap-hero-beacon" />
          {subnavContent.brand}
        </span>
        <div className="sap-subnav-links">
          {subnavContent.links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </div>
        <Link
          to={subnavContent.backLink.href}
          className="sap-btn-ghost !min-h-0 !py-2 !px-4 !text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{subnavContent.backLink.label}</span>
        </Link>
      </nav>

      {/* ── ADVANTAGE ── */}
      <section id="advantages" className="shell section-space">
        <SectionHeading title={advantagesContent.heading} />
        <div className="mt-20"><NumberedRows items={s4HanaAdvantages} /></div>
      </section>

      {/* ── DEPLOYMENT OPTIONS ── */}
      <section id="pathways" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <SectionHeading title={pathwaysContent.heading} />
            <div className="mt-20"><NumberedRows items={s4HanaDeployments} /></div>
          </div>
          <ImagePanel
            src={resolveAsset(pathwaysContent.image.src)}
            alt={pathwaysContent.image.alt}
          />
        </div>
      </section>

      {/* ── CHALLENGES ── */}
      <section id="challenges" className="shell section-space border-t border-black/10">
        <SectionHeading title={challengesContent.heading} />
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {s4HanaChallenges.map((c, i) => (
            <Reveal key={c.title} className="border-t border-black/15 pt-6">
              <h3 className="text-xl font-medium">{c.title}</h3>
              <p className="mt-3 text-sm leading-7 text-black/60">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="bg-[#0b1520] py-28 text-white md:py-36">
        <div className="shell">
          <SectionHeading title={servicesContent.heading} light />
          <div className="mt-20"><NumberedRows items={s4HanaServices} light /></div>
        </div>
      </section>

      {/* ── OUTCOMES & APPROACH ── */}
      <section id="outcomes" className="shell section-space border-t border-black/10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading title={outcomesContent.heading} />
            <div className="mt-10"><NumberedRows items={s4HanaOutcomes} /></div>
          </div>
          <div>
            <SectionHeading title={approachContent.heading} />
            <div className="mt-10"><NumberedRows items={s4HanaApproach} /></div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <OasysFaqSection
        id="faqs"
        faqs={s4HanaFaqs}
        subtitle={faqContent.subtitle}
      />

      {
    /* ── CONTACT ── */
  }
      <OasysConsultationSection
        id="contact"
        theme="dark"
        title={contactContent.heading}
        description={contactContent.description}
        services={contactContent.services}
        submitLabel={contactContent.submitLabel}
        subjectPrefix={contactContent.subjectPrefix}
      />
    </div>;
}
export default SapS4HanaPage;
