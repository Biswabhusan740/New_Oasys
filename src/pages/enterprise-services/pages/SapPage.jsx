import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import OasysFaqPremium from "../../../components/common/OasysFaqPremium";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import { ArrowRight } from "lucide-react";
import { ImagePanel, Reveal } from "../components/ui";
import { getSection } from "@/services/content/pageContent";
import page_sap from "@/content/pages/services/sap.json";
import { resolveAsset } from "../../../assets/assetRegistry";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import SAPHero from "../components/sap-hero/SAPHero";
import useSiena from "../../../common/customHooks/useSiena";
import "../sap.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

// All editable content lives in content/pages/services/sap.json (icons and image keys are mapped here)
const sapPage = page_sap;
const overviewContent = getSection(sapPage, "sap-overview");
const servicesContent = getSection(sapPage, "sap-services");
const statsContent = getSection(sapPage, "sap-stats");
const modulesContent = getSection(sapPage, "sap-modules");
const capabilitiesContent = getSection(sapPage, "sap-capabilities");
const supportContent = getSection(sapPage, "sap-support");
const industriesContent = getSection(sapPage, "sap-industries");
const environmentsContent = getSection(sapPage, "sap-environments");
const faqContent = getSection(sapPage, "sap-faq");
const contactContent = getSection(sapPage, "sap-contact");

const sapServices = servicesContent.items;
const modules = modulesContent.items;
const capabilities = capabilitiesContent.items;
const industries = industriesContent.items;
const faqs = faqContent.items;

export function SapPage() {
  const { layer } = useSiena();
  const [activeFaq, setActiveFaq] = useState(0);

  const submitEnquiry = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = `${data.get("firstName") ?? ""} ${data.get("lastName") ?? ""}`.trim();
    const subject = encodeURIComponent(`SAP enquiry: ${data.get("enquiry") ?? "General"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation")}\nContact number: ${data.get("phone")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* ── 1. HERO SECTION: Enterprise Orchestration ── */}
      <SAPHero />

      {/* ── 2. OVERVIEW ── */}
      <section id="overview" className="shell py-20 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {overviewContent.heading}
            </h2>
          </Reveal>
          <Reveal className="text-base sm:text-lg leading-relaxed text-slate-600 lg:col-span-6 lg:col-start-7">
            <p>
              {overviewContent.paragraph}
            </p>
          </Reveal>
        </div>
        <ImagePanel
          src={resolveAsset(overviewContent.image.src)}
          alt={overviewContent.image.alt}
          className="mt-14 aspect-[16/7] rounded-2xl"
        />
      </section>

      {/* ── 3. CORE SERVICES ── */}
      <section id="services" className="py-20 lg:py-28" style={{ background: MIST }}>
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {servicesContent.heading}
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sapServices.map(({ title, body, image }) => (
              <OasysBrandFadeCard
                key={title}
                image={resolveAsset(image)}
                title={title}
                description={body}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. EXECUTIVE STATS BAND ── */}
      <section
        className="py-12 text-white"
        style={{
          background: `linear-gradient(135deg, ${BLUE} 0%, #0284c7 50%, ${ACCENT_BLUE} 100%)`
        }}
      >
        <div className="shell grid grid-cols-2 gap-8 md:grid-cols-4">
          {statsContent.items.map(({ value: number, label }) => (
            <div key={label} className="border-l-2 border-white/30 pl-5">
              <strong
                className="block text-2xl sm:text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {number}
              </strong>
              <span className="mt-1.5 block text-sm text-white/85">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. SAP MODULES & ARCHITECTURE ── */}
      <section id="modules" className="shell py-20 lg:py-28">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {modulesContent.heading}
        </h2>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <ImagePanel
              src={resolveAsset(modulesContent.image.src)}
              alt={modulesContent.image.alt}
              className="aspect-[4/5] rounded-2xl"
            />
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {modules.map(({ title, body }) => (
              <Reveal key={title} className="py-7">
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#0b1324]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                  {body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. BUSINESS CAPABILITIES ── */}
      <section
        id="capabilities"
        className="py-20 lg:py-28 text-white"
        style={{ background: NAVY }}
      >
        <div className="shell">
          <h2
            className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {capabilitiesContent.heading}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => (
              <OasysBrandFadeCard
                key={cap.title}
                dark
                image={resolveAsset(cap.image)}
                title={cap.title}
                description={cap.body}
                imageHeight="h-36 sm:h-40"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. SUPPORTING SERVICES ── */}
      <section className="shell py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {supportContent.heading}
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600">
              {supportContent.paragraph}
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {supportContent.tags.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <ImagePanel
            src={resolveAsset(supportContent.image.src)}
            alt={supportContent.image.alt}
            className="aspect-[4/5] rounded-2xl"
          />
        </div>
      </section>

      {/* ── 8. INDUSTRIES ── */}
      <section
        id="industries"
        className="border-y border-slate-200 py-20 lg:py-28"
        style={{ background: MIST }}
      >
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {industriesContent.heading}
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <OasysBrandFadeCard
                key={ind.title}
                image={resolveAsset(ind.image)}
                title={ind.title}
                imageHeight="h-36 sm:h-40"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. COMPLEX OPERATING ENVIRONMENTS ── */}
      <section className="grid min-h-[540px] text-white lg:grid-cols-2" style={{ background: NAVY }}>
        <div className="flex flex-col justify-center p-8 md:p-16 lg:p-20">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {environmentsContent.heading}
          </h2>
          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-slate-300">
            {environmentsContent.description}
          </p>
          <div className="mt-8">
            <Link to={environmentsContent.action.href} className="oasys-cta oasys-cta--primary">
              <span>{environmentsContent.action.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <ImagePanel
          src={resolveAsset(environmentsContent.image.src)}
          alt={environmentsContent.image.alt}
          className="min-h-[380px]"
        />
      </section>

      {/* ── 10. CONSISTENT FAQ ACCORDION ── */}
      <OasysFaqPremium
        id="faqs"
        faqs={faqs}
        background={MIST}
        ctaText={faqContent.ctaText}
      />

      {/* ── 11. CONTACT SECTION (Consistent ERP Form Design) ── */}
      <OasysConsultationSection
        id="contact"
        theme="dark"
        title={contactContent.heading}
        description={contactContent.description}
        services={contactContent.services}
        submitLabel={contactContent.submitLabel}
        subjectPrefix={contactContent.subjectPrefix}
      />
    </>
  );
}

export default SapPage;
