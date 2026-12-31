import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import {
  Award,
  Trophy,
  Medal,
  ShieldCheck,
  CheckCircle2,
  Star,
  Sparkles,
  ArrowUpRight,
  Crown,
  Layers,
  Building2,
  FileText,
} from "lucide-react";
import { hero, credentialsSection, journeySection, citationsSection, notice, cta, CREDENTIALS, SUCCESS_JOURNEY, CITATIONS } from "./awards.constants";
import { SvgBackdrop } from "./components/SvgBackdrop";
import { ParallaxCard } from "./components/ParallaxCard";
import { LightDisplayStage } from "./components/LightDisplayStage";
import { CredentialModal } from "./components/CredentialModal";

/* ──────────────────────────────────────────────────────────────────────────
   OASYS AWARDS & RECOGNITION — LIGHT EDITORIAL STORYTELLING JOURNEY
   • Aesthetic: Pure Alabaster, Warm Pearl & Crisp White Surfaces
   • Palette: Deep Obsidian/Slate Typography (#090d16), Imperial Gold (#d97706),
     Sapphire Blue (#1e40af), and Emerald Trust (#059669)
   • Rich Motion Graphics, Interactive 3D Perspective Tilt, and Animated Progress Timeline
   • Compelling 14-Year Success Journey & Institutional Verification Vault
   ────────────────────────────────────────────────────────────────────────── */

/* ──────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT: AWARDS & RECOGNITION (LIGHT STORYTELLING EDITION)
   ────────────────────────────────────────────────────────────────────────── */
export default function AwardsPage() {
  const [activeDialog, setActiveDialog] = useState(null);
  const activeCred = CREDENTIALS.find((c) => c.id === activeDialog) || null;

  // Scroll Progress Setup for Interactive Storytelling Path
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#eaf4fb] text-slate-900 font-sans overflow-x-hidden min-h-screen"
    >
      {/* ── ARCHITECTURAL LIGHT GRID & WARM PEARL GRADIENTS ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Radiant Subtle Ambient Gradients in Light Edition (Zero negative offsets) */}
      <div className="pointer-events-none absolute left-0 top-10 h-[700px] w-[700px] rounded-full bg-gradient-to-tr from-amber-200/20 via-orange-100/10 to-transparent blur-3xl" />
      <div className="absolute top-[600px] right-10 w-[650px] h-[650px] bg-gradient-to-br from-blue-200/15 via-sky-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[1800px] left-10 w-[600px] h-[600px] bg-gradient-to-tr from-emerald-200/15 via-teal-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-32 pb-16">
        {/* ══════════════════════════════════════════════════════════════════
            1. PROLOGUE: GRAND HERO STORYTELLING SECTION
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="hero-title"
          className="relative isolate grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16"
        >
          <SvgBackdrop variant={0} strength={50} />
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-slate-900 mb-6"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                fontWeight: "var(--font-hero-weight, 750)",
                lineHeight: "var(--font-hero-line-height, 1.08)",
                letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
              }}
            >
              {hero.headingLine} <br />
              <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                {hero.headingAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-8 max-w-xl text-[18px] font-normal leading-[1.6] text-slate-700"
            >
              {hero.description}
            </motion.p>

            {/* Direct Action Links (smooth scroll to sections) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-12 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(hero.actions[0].scrollTargetId)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="oasys-cta oasys-cta--primary cursor-pointer"
              >
                <span>{hero.actions[0].label}</span>
                <span className="text-lg leading-none">↓</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById(hero.actions[1].scrollTargetId)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="oasys-cta oasys-cta--secondary cursor-pointer"
              >
                <span>{hero.actions[1].label}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-600" />
              </button>
            </motion.div>

            {/* Trust Assurance Strip (Light Gold, Blue, Emerald Cards) */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-slate-200 text-xs">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-amber-800 font-mono">
                  {hero.trustStrip[0].label}
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  {hero.trustStrip[0].description}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-blue-800 font-mono">
                  {hero.trustStrip[1].label}
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  {hero.trustStrip[1].description}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 shadow-sm">
                <div className="font-extrabold text-lg sm:text-xl text-emerald-800 font-mono">
                  {hero.trustStrip[2].label}
                </div>
                <div className="text-slate-600 font-medium mt-0.5">
                  {hero.trustStrip[2].description}
                </div>
              </div>
            </div>
          </div>

          {/* Right Featured Credential Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex justify-center"
          >
            <LightDisplayStage cred={CREDENTIALS[0]} heroVariant />
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            3. CHAPTER STORYTELLING: THE 3 INSTITUTIONAL ACCREDITATIONS
            ══════════════════════════════════════════════════════════════════ */}
        <section
          id="credentials"
          aria-label="Credential collection"
          className="relative isolate py-16"
        >
          <SvgBackdrop variant={1} strength={70} />
          <div className="max-w-3xl mb-12">
            <h2 className="mb-4 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
              {credentialsSection.heading}
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
              {credentialsSection.description}
            </p>
          </div>

          {/* The Three Storytelling Chapters */}
          <div className="space-y-20">
            {CREDENTIALS.map((cred) => (
              <motion.article
                key={cred.id}
                id={cred.anchor}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Visual Stage */}
                <div
                  className={`lg:col-span-6 flex justify-center ${cred.reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                >
                  <ParallaxCard offset={26} className="flex w-full justify-center">
                    <LightDisplayStage cred={cred} />
                  </ParallaxCard>
                </div>

                {/* Narrative Details */}
                <div
                  className={`lg:col-span-6 ${cred.reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <h3 className="mb-2 text-[24px] font-bold leading-[1.24] tracking-tight text-slate-900 md:text-[28px]">
                    {cred.title}
                    <span
                      className="mt-1 block text-[20px] font-bold md:text-[22px]"
                      style={{ color: cred.style.accent }}
                    >
                      {cred.subtitle}
                    </span>
                  </h3>

                  <p className="mb-4 text-[16px] font-bold italic text-slate-600">
                    "{cred.tagline}"
                  </p>

                  <p className="mb-6 text-[16px] font-normal leading-[1.6] text-slate-700">
                    {cred.description}
                  </p>

                  {/* Discipline and Focus Card in Crisp Light Glass */}
                  <div
                    className={`mb-6 grid grid-cols-1 gap-4 rounded-2xl border bg-white p-5 shadow-sm sm:grid-cols-2 ${cred.style.cardBorder}`}
                  >
                    <div>
                      <div className="mb-1 text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        {credentialsSection.labels.discipline}
                      </div>
                      <div className="text-[16px] font-bold text-slate-900">
                        {cred.discipline}
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[12px] font-bold uppercase tracking-wider text-slate-500">
                        {credentialsSection.labels.focus}
                      </div>
                      <div className="text-[16px] font-bold text-slate-900">
                        {cred.focus}
                      </div>
                    </div>
                  </div>

                  {/* Audit Inspection Button */}
                  <button
                    type="button"
                    onClick={() => setActiveDialog(cred.id)}
                    className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-[16px] font-bold text-slate-900 shadow-sm transition-all hover:border-slate-400 hover:bg-slate-50"
                  >
                    <span>{credentialsSection.labels.inspectButton}</span>
                    <span
                      className="text-sm transition-transform group-hover:translate-x-1"
                      style={{ color: cred.style.accent }}
                    >
                      ↗
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            4. ACT II: THE 14-YEAR SUCCESS JOURNEY (INTERACTIVE TIMELINE)
            ══════════════════════════════════════════════════════════════════ */}
        <section
          id="success-journey"
          className="relative isolate py-16"
        >
          <SvgBackdrop variant={2} strength={70} />
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="mb-4 text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
              {journeySection.heading}
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
              {journeySection.description}
            </p>
          </div>

          {/* Timeline Cards Grid (Parallax + Fade-In Reveal) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SUCCESS_JOURNEY.map((m, idx) => (
              <ParallaxCard key={idx} offset={14} delay={idx * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl border bg-gradient-to-b p-7 shadow-md transition-shadow duration-300 hover:shadow-xl ${m.style.colorScheme}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className="rounded-full border bg-white/90 px-3 py-1 text-[12px] font-bold uppercase tracking-wider shadow-xs"
                        style={{ color: m.style.accent }}
                      >
                        {m.year}
                      </span>
                    </div>

                    <h3 className="mb-3 text-[20px] font-bold leading-[1.3] text-slate-900 md:text-[22px]">
                      {m.title}
                    </h3>
                    <p className="mb-5 text-[16px] font-normal leading-[1.6] text-slate-600">
                      {m.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 border-t border-slate-200/60 pt-4 text-[14px] font-normal text-slate-700">
                    <span className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: m.style.accent }}
                      />
                      <span>{m.badge}</span>
                    </span>
                    <span className="text-[14px] font-normal text-slate-600">
                      {m.stats}
                    </span>
                  </div>
                </div>
              </ParallaxCard>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            5. ACT III: HONORS & CITATIONS OF IMPACT
            ══════════════════════════════════════════════════════════════════ */}
        <section className="relative isolate py-16">
          <SvgBackdrop variant={3} strength={60} />
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <h2 className="text-[28px] font-bold leading-[1.18] tracking-tight text-slate-900 md:text-[36px]">
                {citationsSection.heading}
              </h2>
            </div>
            <p className="mt-4 max-w-md text-[16px] font-normal leading-[1.6] text-slate-600 md:mt-0">
              {citationsSection.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CITATIONS.map((c, i) => (
              <ParallaxCard key={i} offset={16} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                  <div>
                    <div className="mb-3 flex items-center justify-end">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-bold text-slate-600">
                        {c.highlight}
                      </span>
                    </div>
                    <h3 className="mb-1 text-[20px] font-bold leading-[1.3] text-slate-900 md:text-[22px]">
                      {c.title}
                    </h3>
                    <div className="mb-4 text-[14px] font-normal text-slate-500">
                      {c.org}
                    </div>
                    <p className="text-[16px] font-normal leading-[1.6] text-slate-600">
                      {c.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-[14px] font-normal text-slate-500">
                      {citationsSection.metricLabel}
                    </span>
                    <span className="text-[16px] font-bold text-slate-900">
                      {c.metric}
                    </span>
                  </div>
                </div>
              </ParallaxCard>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            6. SOURCE & AUDIT VERIFICATION NOTICE
            ══════════════════════════════════════════════════════════════════ */}
        <aside className="mb-12 mt-2 flex flex-col items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-[16px] font-normal leading-[1.6] text-slate-600 shadow-xs sm:flex-row sm:p-8">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-100 text-[16px] font-bold text-blue-800">
            ℹ
          </div>
          <div>
            <strong className="mb-1 block text-[16px] font-bold text-slate-900">
              {notice.heading}
            </strong>
            {notice.text}
          </div>
        </aside>

        {/* ══════════════════════════════════════════════════════════════════
            7. EPILOGUE: LUXURY LIGHT INSTITUTIONAL CTA
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="cta-title"
          className="rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row justify-between items-center gap-8 shadow-2xl"
        >
          {/* Subtle Golden Ambient Radial Halo (Zero negative offsets) */}
          <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative z-10 max-w-xl text-center lg:text-left">
            <h2
              id="cta-title"
              className="mb-3 text-[28px] font-bold leading-[1.18] tracking-tight text-white md:text-[36px]"
            >
              {cta.headingLine} <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
                {cta.headingAccent}
              </span>
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-slate-300">
              {cta.description}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap justify-center gap-4">
            <Link
              to={cta.actions[0].href}
              className="oasys-cta oasys-cta--primary"
            >
              {cta.actions[0].label}
            </Link>
            <Link
              to={cta.actions[1].href}
              className="oasys-cta oasys-cta--secondary-inverse"
            >
              {cta.actions[1].label}
            </Link>
          </div>
        </section>
      </div>

      {/* ── DETAIL MODAL INSPECTOR ── */}
      <AnimatePresence>
        {activeCred && (
          <CredentialModal
            key={activeCred.id}
            cred={activeCred}
            onClose={() => setActiveDialog(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
