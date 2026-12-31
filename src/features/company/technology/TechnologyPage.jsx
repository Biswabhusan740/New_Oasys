import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValue, animate, AnimatePresence } from "motion/react";
import { Tech3DCardVisual, Independent3DLogo } from "./TechLogos";
import { BackgroundGradientAnimation } from "./components/background-gradient-animation";
import { TechnologyDetailModal } from "./components/TechnologyDetailModal";
import { SpatialScatterCanvas } from "./components/SpatialScatterCanvas";
import { BLUE, INK, MUTED, hero, phasesSection, cta, CARDS, PHASES } from "./technology.constants";

/* ─────────────────────────────────────────────
   PHASE FILTER BAR (LIGHT THEME)
───────────────────────────────────────────── */
function PhaseBar({ active, onChange }) {
  const btnBase = {
    padding: "6px 14px",
    fontSize: "0.72rem", fontWeight: 700,
    letterSpacing: "0.08em", textTransform: "uppercase",
    cursor: "pointer", transition: "all 0.18s", borderRadius: 9999,
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
      <button
        onClick={() => onChange(null)}
        style={{
          ...btnBase,
          border: `1.5px solid ${!active ? BLUE : "rgba(15, 23, 42, 0.12)"}`,
          background: !active ? BLUE : "#ffffff",
          color: !active ? "#ffffff" : "#475569",
        }}
      >
                {phasesSection.allLabel}
      </button>
      {PHASES.map((p) => (
        <button
          key={p.id}
          onClick={() => onChange(p.id)}
          style={{
            ...btnBase,
            border: `1.5px solid ${active === p.id ? p.color : "rgba(15, 23, 42, 0.12)"}`,
            background: active === p.id ? p.color : "#ffffff",
            color: active === p.id ? "#ffffff" : "#475569",
          }}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   GRID VIEW (WITH REAL 3D LOGOS - LIGHT THEME)
───────────────────────────────────────────── */
function GridView({ filter, onSelect }) {
  const cards = filter ? CARDS.filter((c) => c.phase === filter) : CARDS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(clamp(150px, 18vw, 220px), 1fr))",
        gap: "clamp(24px, 3.5vw, 48px) clamp(16px, 2.5vw, 32px)",
        padding: "clamp(24px, 4vw, 56px) clamp(20px, 5vw, 80px)",
        maxWidth: 1360,
        marginInline: "auto",
        position: "relative",
        zIndex: 10,
      }}
    >
      {cards.map((card, i) => (
        <Independent3DLogo
          key={card.id}
          id={card.id}
          size={90}
          label={card.label}
          index={i}
          themeMode="light"
          onClick={() => onSelect(card)}
        />
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE EXPORT (LIGHT VERSION ARCHITECTURAL THEME)
───────────────────────────────────────────── */
export default function TechnologyPage() {
  const [view, setView] = useState("scatter"); // Default to 3D scatter matching reference image!
  const [phaseFilter, setPhaseFilter] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  // Global Parallax transforms
  const heroTitleY = useTransform(scrollYProgress, [0, 0.22], [0, 48]);
  const heroSubY = useTransform(scrollYProgress, [0, 0.22], [0, 30]);
  const heroToggleY = useTransform(scrollYProgress, [0, 0.22], [0, 18]);
  const ctaContentY = useTransform(scrollYProgress, [0.65, 1], [40, -15]);
  const ctaGlowY = useTransform(scrollYProgress, [0.6, 1], [-50, 40]);

  const handleSelectCard = useCallback((card) => {
    setSelectedCard((prev) => (prev?.id === card?.id ? null : card));
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedCard(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const filteredCards = phaseFilter ? CARDS.filter((c) => c.phase === phaseFilter) : CARDS;

  const viewBtn = (id, label) => (
    <button
      onClick={() => setView(id)}
      style={{
        padding: "8px 18px",
        fontSize: "0.72rem", fontWeight: 700,
        letterSpacing: "0.08em", textTransform: "uppercase",
        background: view === id ? BLUE : "#ffffff",
        color: view === id ? "#ffffff" : "#475569",
        border: `1px solid ${view === id ? BLUE : "rgba(15, 23, 42, 0.12)"}`,
        cursor: "pointer", transition: "all 0.18s", borderRadius: 9999,
        boxShadow: view === id ? "0 2px 8px rgba(0, 136, 200, 0.25)" : "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      ref={pageRef}
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f4f8fe 10%, #edf5fd 22%, #e1effe 45%, #d8ecfd 72%, #e5f2fd 88%, #edf5fc 100%)",
        minHeight: "100vh",
        overflowX: "hidden",
        color: INK,
      }}
    >

      {/* ── HERO HEADER WITH SEAMLESS BLURRED ATMOSPHERE & PARALLAX ── */}
      <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        <BackgroundGradientAnimation
          containerClassName="w-full relative min-h-[460px] pt-[clamp(80px,10vw,120px)] pb-[clamp(36px,4.5vw,56px)] !bg-transparent"
          className="max-w-[1240px] mx-auto px-4 text-center relative z-20"
          gradientBackgroundStart="rgba(255, 255, 255, 0)"
          gradientBackgroundEnd="rgba(237, 245, 253, 0)"
          firstColor="219, 234, 254"
          secondColor="199, 210, 254"
          thirdColor="224, 231, 255"
          fourthColor="224, 242, 254"
          fifthColor="243, 232, 255"
          pointerColor="59, 130, 246"
          interactive={true}
        >
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              y: heroTitleY,
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              fontWeight: "var(--font-hero-weight, 750)",
              letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
              lineHeight: "var(--font-hero-line-height, 1.08)",
              color: INK,
              margin: "0 auto 1.2rem",
              maxWidth: "1200px",
              textAlign: "center",
            }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{ display: "block" }}>{hero.headingLine}</span>
            <span style={{
              display: "block",
              background: "linear-gradient(135deg, #00bbde 0%, #0085B8 50%, #F16a22 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              {hero.headingAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              y: heroSubY,
              fontSize: "clamp(0.95rem,1.3vw,1.1rem)",
              color: MUTED,
              maxWidth: "42rem", margin: "0 auto 2rem",
              lineHeight: 1.65, padding: "0 20px",
            }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {hero.description}
          </motion.p>

          {/* View toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              y: heroToggleY,
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: 10,
              marginBottom: view === "grid" ? 20 : 0,
            }}
            transition={{ delay: 0.55 }}
          >
            {viewBtn(hero.viewToggle[0].id, hero.viewToggle[0].label)}
            {viewBtn(hero.viewToggle[1].id, hero.viewToggle[1].label)}
          </motion.div>

          {/* Phase filter — grid only */}
          <AnimatePresence>
            {view === "grid" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: "hidden", marginTop: 16 }}
              >
                <PhaseBar active={phaseFilter} onChange={setPhaseFilter} />
              </motion.div>
            )}
          </AnimatePresence>
        </BackgroundGradientAnimation>

        {/* Smooth Seam-Free Atmospheric Transition into 3D Field */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: -2,
            left: 0,
            right: 0,
            height: 140,
            background:
              "linear-gradient(to bottom, rgba(237, 245, 253, 0) 0%, rgba(237, 245, 253, 0.58) 58%, #edf5fd 100%)",
            pointerEvents: "none",
            zIndex: 15,
          }}
        />
      </div>

      {/* ── SECTIONS 2 & 3: COHESIVE BLUISH ARCHITECTURAL ENVIRONMENT WITH PARALLAX ── */}
      <div
        style={{
          position: "relative",
          width: "100%",
          background: "transparent",
          overflow: "hidden",
        }}
      >
        {/* Soft Atmospheric Blend at top of 3D Field */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 120,
            background: "linear-gradient(to bottom, #edf5fd 0%, rgba(237, 245, 253, 0.5) 45%, transparent 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
        {/* Soft Background Sky-Blue Diffuse Ambient Glows with Scroll Parallax */}
        <motion.div
          style={{
            position: "absolute",
            top: 40,
            left: "4%",
            width: "clamp(460px, 55vw, 820px)",
            height: "clamp(460px, 55vw, 820px)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, transparent 70%)",
            filter: "blur(95px)",
            pointerEvents: "none",
            y: useTransform(scrollYProgress, [0, 1], [-80, 110]),
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            top: "42%",
            right: "3%",
            width: "clamp(500px, 60vw, 880px)",
            height: "clamp(500px, 60vw, 880px)",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 136, 200, 0.18) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 70%)",
            filter: "blur(100px)",
            pointerEvents: "none",
            y: useTransform(scrollYProgress, [0, 1], [90, -100]),
          }}
        />

        {/* ── VIEWS (SECOND SECTION) ── */}
        <AnimatePresence mode="wait">
          {view === "scatter" && (
            <motion.div
              key="scatter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ position: "relative", minHeight: "clamp(900px, 95vh, 1200px)" }}
            >
              <SpatialScatterCanvas
                cards={CARDS}
                selectedCard={selectedCard}
                onSelectCard={handleSelectCard}
              />
            </motion.div>
          )}

          {view === "grid" && (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <GridView filter={phaseFilter} onSelect={handleSelectCard} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── SEAMLESS BLURRED ATMOSPHERE & BOTTOM CTA (THIRD SECTION) ── */}
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "clamp(72px, 9vw, 120px) 24px clamp(56px, 7vw, 92px)",
            background: "linear-gradient(180deg, rgba(216, 236, 253, 0.6) 0%, rgba(226, 241, 254, 0.9) 45%, #edf5fd 100%)",
            borderTop: "none",
            overflow: "hidden",
          }}
        >
          {/* Luminous Diffuse Ambient Glow */}
          <motion.div
            style={{
              position: "absolute",
              top: -100,
              left: "50%",
              transform: "translateX(-50%)",
              width: "clamp(500px, 65vw, 900px)",
              height: 240,
              borderRadius: "50%",
              background: "radial-gradient(ellipse at center, rgba(0, 136, 200, 0.22) 0%, rgba(99, 102, 241, 0.10) 45%, transparent 75%)",
              filter: "blur(64px)",
              pointerEvents: "none",
              zIndex: 1,
              y: ctaGlowY,
            }}
          />

          {/* Frosted Horizon Blend */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 100,
              background: "linear-gradient(180deg, rgba(216, 236, 253, 0.8) 0%, rgba(216, 236, 253, 0.05) 100%)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          <motion.div style={{ position: "relative", zIndex: 10, y: ctaContentY }}>
            <h2 style={{
              fontSize: "clamp(1.8rem,3.5vw,3.4rem)",
              fontWeight: 700, letterSpacing: "-0.045em",
              color: INK, margin: "0 auto 1rem",
              maxWidth: "22ch", lineHeight: 1.1,
            }}>
              {cta.heading}
            </h2>
            <p style={{
              fontSize: "1rem",
              color: MUTED,
              marginBottom: "2rem",
            }}>
              {cta.description}
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href={cta.actions[0].href}
                className="oasys-cta oasys-cta--primary"
              >
                {cta.actions[0].label}
              </a>
              <a
                href={cta.actions[1].href}
                className="oasys-cta oasys-cta--secondary"
              >
                {cta.actions[1].label}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── HIGH-IMPACT TECHNOLOGY DETAIL MODAL (CLICK OUTSIDE TO REVERT) ── */}
      <AnimatePresence>
        {selectedCard && (
          <TechnologyDetailModal
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
