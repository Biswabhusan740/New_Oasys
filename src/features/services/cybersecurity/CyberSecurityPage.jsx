import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { getSection } from "@/services/content/pageContent";
import page_cybersecurity from "@/content/pages/services/cybersecurity.json";
import "lenis/dist/lenis.css";
import CyberStrategiesSection from "./sections/CyberStrategiesSection";
import CyberServicesSection from "./sections/CyberServicesSection";
import CyberProcessSection from "./sections/CyberProcessSection";
import CyberWhySection from "./sections/CyberWhySection";
import CyberIndustriesSection from "./sections/CyberIndustriesSection";
import CyberFaqSection from "./sections/CyberFaqSection";
import CyberCtaSection from "./sections/CyberCtaSection";

const hero = getSection(page_cybersecurity, "cybersecurity-hero");

export default function CyberSecurityPage() {
  const reduceMotion = useReducedMotion();

  /* Always scroll to top on mount */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Smooth momentum scrolling via Lenis */
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    return () => {
      lenis.destroy();
    };
  }, [reduceMotion]);

  /* Refs for scroll-triggered section reveals */
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.1 });
  const videoRef = useRef(null);

  /* Ensure background video autoplays reliably across all browsers */
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Hero video autoplay fallback:", err);
        });
      }
    }
  }, []);


  return (
    <div className="cybersecurity-page min-h-screen bg-[var(--egov-mist)] text-[var(--egov-ink)] font-sans antialiased overflow-x-hidden">
      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1: HERO (Dark Section, Background Video, Centered)
          ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center pt-20 pb-16 lg:pt-24 lg:pb-20 px-6 sm:px-8 overflow-hidden text-center"
        style={{
          background: "#040816",
          color: "white",
        }}
      >
        {/* ── Background Video Container ── */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            src={hero.video.src}
            className="w-full h-full object-cover scale-[1.02]"
          >
            {hero.video.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>
        </div>

        {/* ── Atmospheric Contrast Overlay (Balanced so video is clearly visible while text has high contrast) ── */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(4,8,22,0.35) 0%, rgba(4,8,22,0.65) 75%, #040816 100%), linear-gradient(to bottom, rgba(4,8,22,0.40) 0%, rgba(4,8,22,0.15) 40%, rgba(4,8,22,0.65) 85%, #040816 100%)",
          }}
        />

        {/* Subtle Cyber Accents */}
        <div
          className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full pointer-events-none blur-3xl opacity-35 z-[1]"
          style={{
            background: "radial-gradient(circle, rgba(220,38,38,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none blur-3xl opacity-40 z-[1]"
          style={{
            background: "radial-gradient(circle, rgba(22,87,255,0.22) 0%, transparent 70%)",
          }}
        />

        {/* ── Centered Content Container (Shifted upwards for optimal focal positioning) ── */}
        <div className="relative z-10 max-w-[1600px] mx-auto w-full flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 lg:-mt-14">
          {/* Note: Floating icon / pill removed as requested */}

          {/* H1 Title: 90px heading with extended line length and clean balanced phrasing */}
          <h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[90px] font-black tracking-normal leading-[1.05] text-white max-w-[1550px] mx-auto mb-8 text-center"
            style={{
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              fontWeight: "var(--font-hero-weight, 750)",
              lineHeight: "var(--font-hero-line-height, 1.08)",
              letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
              textShadow: "0 4px 24px rgba(0, 0, 0, 0.75)",
            }}
          >
            <span className="block whitespace-normal lg:whitespace-nowrap">
              {hero.headingLine}
            </span>
            <span
              className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent whitespace-normal lg:whitespace-nowrap block mt-1"
              style={{
                textShadow: "none",
                filter: "drop-shadow(0 0 25px rgba(79, 209, 255, 0.35))",
              }}
            >
              {hero.headingAccent}
            </span>
          </h1>

          {/* Concise, impactful paragraph: shorter, high readability & contrast */}
          <p
            className="text-base sm:text-lg md:text-xl text-slate-100/90 leading-relaxed max-w-3xl mx-auto font-normal mb-10"
            style={{
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.85)",
            }}
          >
            {hero.description}
          </p>

          {/* Prominent, enlarged CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link
              to={hero.primaryCta.href}
              className="oasys-cta oasys-cta--primary group"
            >
              <span>{hero.primaryCta.label}</span>
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <a
              href={hero.secondaryCta.href}
              className="oasys-cta oasys-cta--secondary-inverse"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2: STRATEGIES (Interactive Illustration & Accordion)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberStrategiesSection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3: OUR SERVICES (Minimalist Premium Dark Section)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberServicesSection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4: PROCESS (Cybersecurity Atmospheric Timeline)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberProcessSection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 5: WHY CYBERSECURITY & WHY CHOOSE OASYS
          ═══════════════════════════════════════════════════════════════ */}
      <CyberWhySection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 6: INDUSTRIES WE SERVE (3×2 Split Cards with 4K Imagery)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberIndustriesSection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 7: FAQ (Replicated from E-Governance)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberFaqSection />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 8: INSTITUTIONAL DEFENSE CTA (Above Footer)
          ═══════════════════════════════════════════════════════════════ */}
      <CyberCtaSection />
    </div>
  );
}

