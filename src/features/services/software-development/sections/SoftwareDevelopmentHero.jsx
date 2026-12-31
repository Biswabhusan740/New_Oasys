import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import GlassKeyboard from "@/features/services/software-development/components/GlassKeyboard/GlassKeyboard";
import { getSection } from "@/services/content/pageContent";
import page_software_development from "@/content/pages/services/software-development.json";

/* ══════════════════════════════════════════════════════════════════════════
   SOFTWARE DEVELOPMENT HERO — CLEAN EXECUTIVE GLASS KEYBOARD EDITION
   - Pure, uncluttered, expansive typography
   - Full-background 3D Liquid Glass Mechanical Keyboard
   - Completely clean: no floating story badges, no HUD clutter
   - Interactive tactile keys with smooth mechanical travel & ripple lighting
   ══════════════════════════════════════════════════════════════════════════ */

const hero = getSection(page_software_development, "software-development-hero");

const WORDS = hero.cyclingWords;

function CyclingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span style={{ display: "inline-block", minWidth: "2ch" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          style={{
            color: "#F16a22",
            display: "inline-block",
            textShadow: "0 4px 28px rgba(5, 9, 23, 0.95), 0 0 18px rgba(241, 106, 34, 0.35)",
          }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function SoftwareDevelopmentHero() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const tl = gsap.timeline({ delay: 0.15 });

    tl.fromTo(
      ".sdh-word",
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
      }
    )
      .fromTo(
        ".sdh-sub",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
        "-=0.35"
      )
      .fromTo(
        ".sdh-ctas",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.25"
      )
      .fromTo(
        ".sdh-keyboard-bg",
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.35"
      );
  }, [mounted]);

  const handleStartProject = useCallback(() => {
    navigate(hero.actions[0].href);
  }, [navigate]);

  const handleExploreServices = useCallback(() => {
    const el = document.getElementById(hero.actions[1].scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  }, []);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        background: "#0a0a0a",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "6.5rem",
        paddingBottom: "3.5rem",
      }}
    >
      {/* ═══ 1. BACKGROUND ATMOSPHERE (NAVY BLUEPRINT & VOLUMETRIC HAZE) ═══ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(rgba(56, 189, 248, 0.015) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(56, 189, 248, 0.015) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "48px 48px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Volumetric Radial Ambient Haze */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "70%",
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(59, 0, 198, 0.22) 0%, rgba(255, 184, 107, 0.08) 45%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ═══ 2. FULL BACKGROUND 3D INTERACTIVE INDEPENDENT GLASS KEYS ═══ */}
      <div
        className="sdh-keyboard-bg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          pointerEvents: "auto",
          opacity: 0,
        }}
      >
        <GlassKeyboard style={{ width: "100%", height: "100%" }} />
      </div>

      {/* ═══ 3. SIGNATURE BOTTOM AMBIENT EMBER GLOW ═══ */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          height: "280px",
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(59, 0, 198, 0.45) 0%, rgba(255, 184, 107, 0.20) 42%, transparent 75%)",
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Center whisper vignette: keeps text readable while letting prominent liquid glass gleam */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "500px",
          background:
            "radial-gradient(ellipse at center, rgba(5, 9, 23, 0.78) 0%, rgba(5, 9, 23, 0.44) 58%, transparent 80%)",
          filter: "blur(40px)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* ═══ 4. FOREGROUND HEADLINE & CTAS (POINTER PASSTHROUGH TO 3D BG) ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1080px",
          width: "100%",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 3rem)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        {/* Monumental Headline */}
        <h1
          style={{
            margin: "0 auto 1.2rem",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            maxWidth: "1100px",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <span
            className="sdh-word"
            style={{
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              fontWeight: "var(--font-hero-weight, 750)",
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              color: "#ffffff",
              display: "block",
              opacity: 0,
              textShadow: "0 4px 32px rgba(5, 9, 23, 0.95), 0 0 12px rgba(0, 0, 0, 0.8)",
            }}
          >
            {hero.headingLine}
          </span>
          <span
            className="sdh-word"
            style={{
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              fontWeight: "var(--font-hero-weight, 750)",
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              color: "#ffffff",
              display: "block",
              marginTop: "0.25rem",
              opacity: 0,
              textShadow: "0 4px 32px rgba(5, 9, 23, 0.95), 0 0 14px rgba(0, 0, 0, 0.85)",
            }}
          >
            {hero.headingAccent + " "}<CyclingWord />
          </span>
        </h1>

        {/* Subtitle with Expansive, Breathable Line Length */}
        <p
          className="sdh-sub"
          style={{
            fontSize: "clamp(1.02rem, 1.25vw, 1.18rem)",
            color: "rgba(241, 245, 249, 0.95)",
            lineHeight: 1.7,
            maxWidth: "46rem",
            margin: "0 auto 2rem",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            opacity: 0,
            pointerEvents: "none",
            textShadow: "0 2px 20px rgba(5, 9, 23, 0.9)",
          }}
        >
          {hero.description}
        </p>

        {/* Action Buttons */}
        <div
          className="sdh-ctas"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "1rem",
            opacity: 0,
            pointerEvents: "auto",
          }}
        >
          <motion.button
            type="button"
            onClick={handleStartProject}
            className="oasys-cta oasys-cta--primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {hero.actions[0].label}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>

          <motion.button
            type="button"
            onClick={handleExploreServices}
            className="oasys-cta oasys-cta--secondary-inverse"
            whileTap={{ scale: 0.97 }}
          >
            {hero.actions[1].label}
          </motion.button>
        </div>
      </div>

      {/* ═══ 4. ATMOSPHERIC CINEMATIC TRANSITION SEAM (HERO → CHALLENGES) ═══ */}
      {/* Soft gradient fade into deep navy #07111F */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "220px",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(7, 17, 31, 0.45) 40%, rgba(7, 17, 31, 0.92) 80%, #07111F 100%)",
          pointerEvents: "none",
          zIndex: 4,
        }}
      />

      {/* Radiant Cyan & Indigo Ambient Glow Seam */}
      <div
        style={{
          position: "absolute",
          bottom: "-40px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "75%",
          maxWidth: "1200px",
          height: "120px",
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(56, 189, 248, 0.22) 0%, rgba(99, 102, 241, 0.12) 50%, transparent 75%)",
          filter: "blur(32px)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Cinematic Blur Mask along bottom boundary to eliminate partition lines */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "90px",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskImage: "linear-gradient(to bottom, transparent, black)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
    </section>
  );
}
