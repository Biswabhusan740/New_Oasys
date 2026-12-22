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
import { ImagePanel, Reveal } from "./ui";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import useSiena from "../../../common/customHooks/useSiena";
import "../enterprise.css";

const NAVY = "#0b1324";
const BLUE = "#0085B8";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

const CARD_ICONS = [Compass, Layers, Wrench, Cpu, ShieldCheck, CheckCircle2, Sparkles, Building2];

export default function ErpPlatformTemplate({
  data,
  heroTitleTop,
  heroTitleAccent,
  heroPrimaryCta,
  platformsHeading,
  platformsCaption,
  challengesHeading,
  aiHeading,
  industriesHeading,
  faqSubtitle,
  contactHeading,
  contactSubtitle,
  contactServices,
  contactSelectLabel,
  submitLabel
}) {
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
    const subject = encodeURIComponent(`${data.name} enquiry: ${form.get("service")}`);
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
          src={data.image}
          alt={data.imageAlt}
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
              <span className="block">{heroTitleTop}</span>
              <span className="block mt-1" style={{ color: "#38bdf8" }}>
                {heroTitleAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-slate-200">
              {data.intro}
            </p>
          </div>

          <div
            style={layer(12)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#contact" className="oasys-cta oasys-cta--primary">
              <span>{heroPrimaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="oasys-cta oasys-cta--secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
            >
              <span>Explore Our Services</span>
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
          The {data.name} Advantage
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.advantages.map((item, i) => {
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
      {data.platforms && (
        <section className="py-20 lg:py-28" style={{ background: MIST }}>
          <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-start">
            <div>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-10"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {platformsHeading}
              </h2>
              <div className="grid gap-4">
                {data.platforms.map((item) => (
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
                src={data.image}
                alt={`${data.name} enterprise architecture`}
                caption={platformsCaption}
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
          {challengesHeading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.challenges.map((c, i) => {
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
            Our {data.name} Services
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((item, i) => {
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
            Core {data.name} Capabilities
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.capabilities.map((item, i) => {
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
      {data.ai && (
        <section className="shell py-20 lg:py-28">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324] mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {aiHeading}
          </h2>
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-slate-600 mb-12">
            {data.ai.intro}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.ai.items.map((aiItem, i) => {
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
              Measurable Outcomes
            </h2>
            <div className="grid gap-4">
              {data.outcomes.map((item) => (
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
              Implementation Approach
            </h2>
            <div className="grid gap-4">
              {data.approach.map((item, idx) => (
                <Reveal
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
                >
                  <span
                    className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-2.5"
                    style={{ backgroundColor: "rgba(0, 133, 184, 0.1)", color: BLUE }}
                  >
                    Step {String(idx + 1).padStart(2, "0")}
                  </span>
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
          {industriesHeading}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.industries.map((ind, i) => {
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
            Why Choose Oasys for {data.name}?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.reasons.map((item) => (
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
        faqs={data.faqs}
        background={MIST}
        subtitle={faqSubtitle}
      />

      {/* ── 12. STANDARDIZED CONTACT FORM ── */}
      <section id="contact" className="bg-white py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {contactHeading}
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              {contactSubtitle}
            </p>
          </Reveal>

          <form
            onSubmit={submit}
            className="grid gap-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-7 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Full Name*
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Work Email*
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Company*
                </span>
                <input
                  name="company"
                  type="text"
                  required
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Phone
                </span>
                <input
                  name="phone"
                  type="tel"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
                />
              </label>
            </div>

            <label className="grid gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Service Required*
              </span>
              <select
                name="service"
                required
                defaultValue=""
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8]"
              >
                <option value="" disabled>
                  {contactSelectLabel}
                </option>
                {contactServices.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Your Requirements*
              </span>
              <textarea
                name="requirements"
                rows={4}
                required
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0b1324] outline-none focus:border-[#0085B8] resize-y"
              />
            </label>

            <button
              type="submit"
              className="oasys-cta oasys-cta--primary justify-self-start mt-2"
            >
              <span>{submitLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
