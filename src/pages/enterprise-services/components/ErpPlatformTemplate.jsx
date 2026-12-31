import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import { resolveAsset } from "../../../assets/assetRegistry";
import { ImagePanel, Reveal } from "./ui";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysConsultationSection from "../../../components/common/OasysConsultationSection";
import useSiena from "../../../common/customHooks/useSiena";
import "../enterprise.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

const CARD_ICONS = [Compass, Layers, Wrench, Cpu, ShieldCheck, CheckCircle2, Sparkles, Building2];

export default function ErpPlatformTemplate({ page }) {
  const pageId = page.pageId;
  // Optional sections (platforms, ai) are absent from some platform pages.
  const sec = (name) => (page.sections.some((x) => x.id === `${pageId}-${name}`) ? getSection(page, `${pageId}-${name}`) : undefined);
  const hero = sec("hero");
  const advantages = sec("advantages");
  const platforms = sec("platforms");
  const challenges = sec("challenges");
  const services = sec("services");
  const capabilities = sec("capabilities");
  const ai = sec("ai");
  const outcomes = sec("outcomes");
  const approach = sec("approach");
  const industries = sec("industries");
  const reasons = sec("reasons");
  const faq = sec("faq");
  const contact = sec("contact");
  const heroImage = resolveAsset(hero.image.src);

  const heroRef = useRef(null);
  const { layer } = useSiena();
  const [activeFaq, setActiveFaq] = useState(0);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 90, damping: 24, mass: 0.5 });
  const heroMediaY = useTransform(smoothHero, [0, 1], ["0%", "20%"]);
  const heroTextY = useTransform(smoothHero, [0, 1], ["0px", "-30px"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.75], [1, 0.2]);

  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${page.metadata.title} enquiry: ${form.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company")}\nPhone: ${form.get("phone")}\n\nRequirements:\n${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white text-[#0b1324]">
      {/* ── 1. HERO SECTION ── */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82vh] w-full items-center justify-center overflow-hidden bg-[#070e18] px-6 pt-32 pb-20 text-center text-white sm:pt-36 sm:pb-24"
      >
        <motion.img
          src={heroImage}
          alt={hero.image.alt}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 will-change-transform"
          style={{ y: heroMediaY, scale: 1.12 }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 35%, rgba(0, 133, 184, 0.28) 0%, rgba(7, 14, 24, 0.8) 55%, #070e18 100%)"
          }}
          aria-hidden="true"
        />

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        >
          <div style={layer(8)}>
            <h1
              className="font-bold text-white"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                lineHeight: 1.08,
                letterSpacing: "-0.015em"
              }}
            >
              <span className="block">{hero.titleTop}</span>
              <span className="block mt-1" style={{ color: "#38bdf8" }}>
                {hero.titleAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-200">
              {hero.intro}
            </p>
          </div>

          <div
            style={layer(12)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a href={hero.primaryCta.href} className="oasys-cta oasys-cta--primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="oasys-cta oasys-cta--secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
            >
              <span>{hero.secondaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── 2. ADVANTAGE ── */}
      <section className="shell py-20 lg:py-28">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {advantages.heading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.items.map((item, i) => {
            const Icon = CARD_ICONS[i % CARD_ICONS.length];
            return (
              <Reveal
                key={item.title}
                className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/60 p-7 transition-all duration-300 hover:bg-white hover:border-[#0085B8]/40 hover:shadow-md"
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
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
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                  {item.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── 3. PLATFORM OPTIONS ── */}
      {platforms && (
        <section className="py-20 lg:py-28" style={{ background: MIST }}>
          <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-start">
            <div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-10"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {platforms.heading}
              </h2>
              <div className="grid gap-4">
                {platforms.items.map((item) => (
                  <Reveal
                    key={item.title}
                    className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                  >
                    <h3
                      className="text-lg font-bold text-[#0b1324] mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                      {item.body}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-28">
              <ImagePanel
                src={heroImage}
                alt={platforms.imageAlt}
                caption={platforms.caption}
                className="rounded-2xl"
              />
            </div>
          </div>
        </section>
      )}

      {/* ── 4. CHALLENGES ── */}
      <section className="shell py-20 lg:py-28">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {challenges.heading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.items.map((c, i) => {
            const Icon = CARD_ICONS[i % CARD_ICONS.length];
            return (
              <Reveal
                key={c.title}
                className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7"
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="text-xl font-bold text-[#0b1324] mb-2.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {c.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                  {c.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── 5. SERVICES (Standardized OASYS Navy Cards, No Coverage Tags) ── */}
      <section
        id="services"
        className="py-20 lg:py-28 text-white"
        style={{ background: NAVY }}
      >
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {services.heading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.items.map((item, i) => {
              const Icon = CARD_ICONS[i % CARD_ICONS.length];
              return (
                <Reveal
                  key={item.title}
                  className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:border-[#0085B8]/60 hover:bg-white/[0.07]"
                >
                  <div
                    className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.2)", color: "#38bdf8" }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-xl font-bold text-white mb-2.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-300 m-0">
                    {item.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. CAPABILITIES (Standardized Cards, No Capability Tags) ── */}
      <section className="py-20 lg:py-28" style={{ background: MIST }}>
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {capabilities.heading}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.items.map((item, i) => {
              const Icon = CARD_ICONS[i % CARD_ICONS.length];
              return (
                <Reveal
                  key={item.title}
                  className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0085B8]/40 hover:shadow-md"
                >
                  <div
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0b1324] mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 m-0">
                    {item.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 7. AI & AUTOMATION ── */}
      {ai && (
        <section className="shell py-20 lg:py-28">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {ai.heading}
          </h2>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-slate-600 mb-12">
            {ai.intro}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ai.items.map((aiItem, i) => {
              const Icon = CARD_ICONS[i % CARD_ICONS.length];
              return (
                <Reveal
                  key={aiItem.title}
                  className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7"
                >
                  <div
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0b1324] mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {aiItem.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 m-0">
                    {aiItem.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ── 8. OUTCOMES & APPROACH ── */}
      <section className="py-20 lg:py-28" style={{ background: MIST }}>
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324] mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {outcomes.heading}
            </h2>
            <div className="grid gap-4">
              {outcomes.items.map((item) => (
                <Reveal
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                >
                  <h3
                    className="text-lg font-bold text-[#0b1324] mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight text-[#0b1324] mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {approach.heading}
            </h2>
            <div className="grid gap-4">
              {approach.items.map((item, idx) => (
                <Reveal
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                >
                  <h3
                    className="text-lg font-bold text-[#0b1324] mb-1.5"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 m-0">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. INDUSTRIES ── */}
      <section className="shell py-20 lg:py-28">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-12"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {industries.heading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.items.map((ind, i) => {
            const Icon = CARD_ICONS[i % CARD_ICONS.length];
            return (
              <Reveal
                key={ind.title}
                className="h-full rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7"
              >
                <div
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="text-lg font-bold text-[#0b1324] mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {ind.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 m-0">
                  {ind.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── 10. WHY OASYS ── */}
      <section className="py-20 lg:py-28 text-white" style={{ background: NAVY }}>
        <div className="shell">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {reasons.heading}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.items.map((item) => (
              <Reveal
                key={item.title}
                className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7"
              >
                <h3
                  className="text-lg font-bold text-white mb-2.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300 m-0">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. CONSISTENT FAQ ACCORDION ── */}
      <OasysFaqSection
        faqs={faq.items}
        background={MIST}
        subtitle={faq.subtitle}
      />

      {/* ── 12. STANDARDIZED CONTACT FORM ── */}
      <OasysConsultationSection
        id="contact"
        theme="dark"
        title={contact.heading}
        description={contact.description}
        services={contact.services}
        submitLabel={contact.submitLabel}
        subjectPrefix={contact.heading || "ERP enquiry"}
      />
    </div>
  );
}
