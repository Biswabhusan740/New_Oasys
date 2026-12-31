import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Accordion, ArrowLink, Reveal, SectionHeading } from "../components/ui";
import { getSection } from "@/services/content/pageContent";
import page_erp_hub from "@/content/pages/services/erp-hub.json";
import { resolveAsset } from "../../../assets/assetRegistry";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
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
// All editable content lives in content/pages/services/erp-hub.json
const hubPage = page_erp_hub;
const heroContent = getSection(hubPage, "erp-hub-hero");
const statsContent = getSection(hubPage, "erp-hub-stats");
const platformsContent = getSection(hubPage, "erp-hub-platforms");
const advantagesContent = getSection(hubPage, "erp-hub-advantages");
const matrixContent = getSection(hubPage, "erp-hub-matrix");
const faqContent = getSection(hubPage, "erp-hub-faq");
const contactContent = getSection(hubPage, "erp-hub-contact");
const hubPlatforms = platformsContent.items;
const hubAdvantages = advantagesContent.items;
const selectionMatrix = matrixContent.items;
const hubFaqs = faqContent.items;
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
    src={resolveAsset(heroContent.image.src)}
    alt={heroContent.image.alt}
    className="absolute inset-0 h-full w-full object-cover opacity-50"
    initial={{ scale: 1.06 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09130e]/95 via-[#09130e]/65 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-center items-center text-center py-16 md:py-20">
          <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
            <h1 className="hero-title">
              <span className="block text-white">{heroContent.titleTop}</span>
              <span className="block text-[#00bbde] mt-1">{heroContent.titleAccent}</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/70 text-center">
              {heroContent.intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href={heroContent.ctas[0].href} className="oasys-cta oasys-cta--primary">
                <span>{heroContent.ctas[0].label}</span>
                <span className="circle">→</span>
              </a>
              <a href={heroContent.ctas[1].href} className="oasys-cta oasys-cta--secondary-inverse">
                <span>{heroContent.ctas[1].label}</span>
              </a>
              <a href={heroContent.ctas[2].href} className="oasys-cta oasys-cta--secondary-inverse">
                <span>{heroContent.ctas[2].label}</span>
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
          {statsContent.items.map((stat) => (
            <div key={stat.label} className="border-l-2 border-white/25 pl-6">
              <div className="font-display text-4xl font-bold tracking-tight text-white">{stat.value}</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {
    /* ── 6 PLATFORM CARDS ── */
  }
      <section id="platforms" className="shell section-space">
        <SectionHeading title={platformsContent.heading} />
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {hubPlatforms.map((p) => <div
    key={p.name}
    className="flex flex-col justify-between border border-black/10 bg-white p-8 transition-shadow hover:shadow-xl"
  >
              <div>
                <h3 className="text-2xl font-medium tracking-tight text-[#171a18]">{p.name}</h3>
                <p className="mt-3 text-sm leading-7 text-black/65">{p.description}</p>
              </div>
              <div className="mt-8 border-t border-black/10 pt-6">
                <Link
    to={p.path}
    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#101411] transition hover:text-[#0070f3]"
  >
                  {platformsContent.linkPrefix}{p.name}{platformsContent.linkSuffix}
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
          <SectionHeading title={advantagesContent.heading} light />
          <div className="mt-20"><NumberedRows items={hubAdvantages} light /></div>
        </div>
      </section>

      {
    /* ── SELECTION MATRIX ── */
  }
      <section id="matrix" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading title={matrixContent.heading} />
            <p className="mt-6 text-base leading-7 text-black/60">
              {matrixContent.intro}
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
export default ErpHubPage;
