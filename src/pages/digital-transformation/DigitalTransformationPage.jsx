import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CrystalizedBall from "../../components/CrystalizedBall";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import bankImg from "../../assets/images/cybersecurity/industries/industry-banking.webp";
import healthImg from "../../assets/images/cybersecurity/industries/industry-healthcare.webp";
import mfgImg from "../../assets/images/cybersecurity/industries/industry-manufacturing.webp";
import itImg from "../../assets/images/cybersecurity/industries/industry-software.webp";
import govImg from "../../assets/images/cybersecurity/industries/industry-government.webp";
import eduImg from "../../assets/images/cybersecurity/industries/industry-education.webp";

const BRAND_NAVY = "#0F2A45";
const BRAND_BLUE = "#0085B8";
const BRAND_CYAN = "#38BDF8";
const TEXT_MUTED = "#475569";
const SURFACE_MIST = "#F8FAFC";
const BORDER_SUBTLE = "rgba(15, 42, 69, 0.08)";

const TRANSFORMATION_CHALLENGES = [
  {
    id: "fragmented-data",
    num: "01",
    title: "Fragmented Data & Tools",
    description:
      "Departments rely on separate spreadsheets and disconnected tools, hiding real-time visibility when decisions matter.",
    image: "/digital-transformation/bento_data_silos_v2.webp",
    backupImage: "/digital-transformation/bento_data_silos.webp",
  },
  {
    id: "legacy-systems",
    num: "02",
    title: "Aging Core Systems",
    description:
      "Legacy software slows daily work, blocks integrations with modern partners, and becomes costlier to maintain every year.",
    image: "/digital-transformation/card_legacy.png",
    backupImage: "/digital-transformation/bento_legacy.webp",
  },
  {
    id: "security-gaps",
    num: "03",
    title: "Security & Compliance Gaps",
    description:
      "Adding new cloud tools without unified access control and audit trails exposes sensitive organizational records.",
    image: "/digital-transformation/bento_security.webp",
    backupImage: "/digital-transformation/card_security.png",
  },
  {
    id: "adoption-friction",
    num: "04",
    title: "Team Adoption Friction",
    description:
      "Even strong software fails when new workflows disrupt how teams work instead of making daily tasks simpler.",
    image: "/digital-transformation/bento_resistance_v2.webp",
    backupImage: "/digital-transformation/bento_resistance.webp",
  },
];

const TRANSFORMATION_PILLARS = [
  {
    id: "connect-systems",
    step: "01",
    title: "Connect Systems & Data",
    description:
      "Bring isolated databases, ERPs, and field applications together into a single, reliable source of operational truth.",
    image: "/digital-transformation/solution_data_analysis.webp",
  },
  {
    id: "automate-workflows",
    step: "02",
    title: "Automate Daily Workflows",
    description:
      "Replace manual reconciliations and slow approvals with resilient automation, connected IoT telemetry, and clean APIs.",
    image: "/digital-transformation/solution_hero_advanced_tech.webp",
  },
  {
    id: "actionable-clarity",
    step: "03",
    title: "Turn Data Into Decisions",
    description:
      "Equip leadership and operations teams with clear real-time dashboards that reveal trends early and guide confident action.",
    image: "/digital-transformation/solution_business_intelligence.webp",
  },
];

const INDUSTRY_ITEMS = [
  {
    image: bankImg,
    label: "Banking & Financial Services",
    link: "/industries",
  },
  {
    image: healthImg,
    label: "Healthcare & Life Sciences",
    link: "/industries",
  },
  {
    image: mfgImg,
    label: "Smart Manufacturing & IoT",
    link: "/services/iot-solutions",
  },
  {
    image: itImg,
    label: "Technology & Software",
    link: "/software-development",
  },
  {
    image: govImg,
    label: "Government & Public Sector",
    link: "/e-governance",
  },
  {
    image: eduImg,
    label: "Education & Learning Systems",
    link: "/industries",
  },
];

const FAQS = [
  {
    q: "How do we start modernizing without disrupting daily operations?",
    a: "We phase upgrades around your live workflows—connecting existing databases first through clean APIs and migrating modules step-by-step so your teams never lose continuity.",
  },
  {
    q: "Can OASYS integrate with our existing ERP, CRM, or legacy databases?",
    a: "Yes. Most clients begin with a mix of SAP, Oracle, custom portals, and regional tools. We build structured integration layers that synchronize data reliably across all of them.",
  },
  {
    q: "How long does a typical digital transformation engagement take?",
    a: "Initial discovery and architecture alignment take 2 to 4 weeks, followed by phased production releases every 6 to 10 weeks so measurable value lands early.",
  },
  {
    q: "How is sensitive organizational data protected during cloud migration?",
    a: "Every architecture follows role-based access control, encrypted transport and storage, automated compliance logging, and strict network boundaries aligned to Indian institutional standards.",
  },
  {
    q: "What happens after the new platform goes live?",
    a: "We train your internal teams, hand over clear documentation, and provide ongoing monitoring and enhancements so adoption stays strong long after launch.",
  },
];

/**
 * Full-hero particle sprinkle canvas synchronized to the CrystalizedBall center.
 * Fires a 200ms radial burst when the user reacts over the orb or clicks the hero,
 * scattering luminous particles gently across the entire hero section.
 */
function HeroOrbSprinkleCanvas({ orbWrapRef, burstTriggerRef }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let R = 170;
    let sparkles = [];
    let shockwaves = [];
    let time = 0;
    let lastBurstAt = 0;
    let mouse = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function measureOrb() {
      const cRect = canvas.getBoundingClientRect();
      if (orbWrapRef?.current) {
        const oRect = orbWrapRef.current.getBoundingClientRect();
        cx = oRect.left - cRect.left + oRect.width / 2;
        cy = oRect.top - cRect.top + oRect.height / 2;
        R = Math.min(oRect.width, oRect.height) * 0.4;
      } else {
        cx = W * 0.72;
        cy = H * 0.5;
        R = Math.min(W, H) * 0.25;
      }
    }

    function createSpark(fromOrbRim = true, speedScale = 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = fromOrbRim
        ? R * (0.76 + Math.random() * 0.3)
        : Math.random() * Math.max(W, H) * 0.5;
      const speed = (2.4 + Math.random() * 6.0) * speedScale;
      const paletteRoll = Math.random();
      const rgb =
        paletteRoll > 0.65
          ? "0,133,184"
          : paletteRoll > 0.3
            ? "0,102,255"
            : "56,189,248";

      return {
        x: fromOrbRim ? cx + Math.cos(angle) * radius : Math.random() * W,
        y: fromOrbRim ? cy + Math.sin(angle) * radius : Math.random() * H,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (0.2 + Math.random() * 0.5),
        size: 1.4 + Math.random() * 2.6,
        alpha: 0.62 + Math.random() * 0.3,
        life: 0,
        maxLife: 115 + Math.random() * 115,
        drag: 0.968 + Math.random() * 0.016,
        phase: Math.random() * Math.PI * 2,
        rgb,
      };
    }

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.max(1, W * dpr);
      canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureOrb();

      if (sparkles.length === 0) {
        for (let i = 0; i < 42; i++) {
          const s = createSpark(false, 0.22);
          s.life = Math.random() * s.maxLife * 0.5;
          sparkles.push(s);
        }
      }
    }

    function triggerBurst(count = 64) {
      const now = performance.now();
      if (now - lastBurstAt < 200) return;
      lastBurstAt = now;

      shockwaves.push({ start: now, duration: 200 });

      for (let i = 0; i < count; i++) {
        sparkles.push(createSpark(true, 1.35));
      }
      if (sparkles.length > 300) {
        sparkles.splice(0, sparkles.length - 300);
      }
    }

    if (burstTriggerRef) {
      burstTriggerRef.current = () => triggerBurst(74);
    }

    const mountBurst = setTimeout(() => {
      triggerBurst(80);
    }, 200);

    const periodicBurst = setInterval(() => {
      if (!document.hidden) {
        triggerBurst(36);
      }
    }, 2600);

    function draw() {
      const now = performance.now();
      ctx.clearRect(0, 0, W, H);
      time += 0.016;
      measureOrb();

      /* 200ms subtle azure burst ripple around the crystal orb */
      shockwaves = shockwaves.filter((sw) => now - sw.start <= sw.duration + 180);
      for (const sw of shockwaves) {
        const progress = Math.min(1, (now - sw.start) / sw.duration);
        const radius = R * (0.9 + progress * 0.65);
        const alpha = (1 - progress) * 0.35;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,133,184,${alpha.toFixed(2)})`;
        ctx.lineWidth = 2.2 * (1 - progress * 0.5);
        ctx.stroke();
      }

      /* Gentle ongoing trickle of sprinkled orb dust */
      if (Math.random() < 0.28 && sparkles.length < 220) {
        sparkles.push(createSpark(true, 0.52));
      }

      const next = [];
      for (const sp of sparkles) {
        sp.life += 1;
        if (sp.life >= sp.maxLife) continue;

        if (mouse.active) {
          const dx = sp.x - mouse.x;
          const dy = sp.y - mouse.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > 1 && dSq < 15000) {
            const dist = Math.sqrt(dSq);
            const push = (1 - dist / 125) * 0.35;
            sp.vx += (dx / dist) * push;
            sp.vy += (dy / dist) * push;
          }
        }

        sp.vx *= sp.drag;
        sp.vy *= sp.drag;
        sp.x += sp.vx + Math.sin(time * 1.4 + sp.phase) * 0.16;
        sp.y += sp.vy - 0.04;

        if (sp.x < -30 || sp.x > W + 30 || sp.y < -30 || sp.y > H + 30) {
          continue;
        }

        const lifeRatio = sp.life / sp.maxLife;
        const fadeIn = Math.min(1, sp.life / 12);
        const fadeOut = 1 - Math.pow(lifeRatio, 1.8);
        const twinkle = 0.68 + 0.32 * Math.sin(time * 4 + sp.phase);
        const fa = Math.max(0, Math.min(1, sp.alpha * fadeIn * fadeOut * twinkle));

        ctx.fillStyle = `rgba(${sp.rgb},${fa.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();

        if (sp.size > 2.3 && fa > 0.3) {
          ctx.fillStyle = `rgba(${sp.rgb},${(fa * 0.2).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        next.push(sp);
      }
      sparkles = next;

      rafRef.current = requestAnimationFrame(draw);
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= W && mouse.y >= 0 && mouse.y <= H;

      const dx = mouse.x - cx;
      const dy = mouse.y - cy;
      if (mouse.active && dx * dx + dy * dy <= R * R * 1.35) {
        triggerBurst(48);
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    resize();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      clearTimeout(mountBurst);
      clearInterval(periodicBurst);
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [orbWrapRef, burstTriggerRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

function Shell({ children, style = {}, maxWidth = "1280px" }) {
  return (
    <div
      style={{
        width: `min(100% - 2.5rem, ${maxWidth})`,
        marginInline: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <article style={{ borderBottom: `1px solid ${BORDER_SUBTLE}` }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.4rem 0",
          textAlign: "left",
          cursor: "pointer",
          background: "none",
          border: "none",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            fontSize: "1.06rem",
            fontWeight: 700,
            color: BRAND_NAVY,
            lineHeight: 1.38,
          }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          style={{
            width: "1.85rem",
            height: "1.85rem",
            borderRadius: "50%",
            border: `1.5px solid ${open ? BRAND_BLUE : "rgba(15, 42, 69, 0.16)"}`,
            background: open ? BRAND_BLUE : "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            color: open ? "#FFFFFF" : BRAND_NAVY,
            fontSize: "1.15rem",
            fontWeight: 500,
            lineHeight: 1,
          }}
        >
          +
        </motion.span>
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.28s ease",
        }}
      >
        <p
          style={{
            overflow: "hidden",
            fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
            fontSize: "1rem",
            lineHeight: 1.7,
            color: TEXT_MUTED,
            margin: open ? "0 0 1.4rem 0" : 0,
          }}
        >
          {item.a}
        </p>
      </div>
    </article>
  );
}

export default function DigitalTransformationPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const orbWrapRef = useRef(null);
  const burstTriggerRef = useRef(null);
  const challengesRef = useRef(null);

  const { scrollYProgress: challengesScroll } = useScroll({
    target: challengesRef,
    offset: ["start end", "end start"],
  });
  const sectionParallaxY = useTransform(
    challengesScroll,
    [0, 1],
    reduceMotion ? ["0px", "0px"] : ["20px", "-20px"]
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Digital Transformation Services | OASYS Tech Solutions";
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        overflowX: "hidden",
        background: "#FFFFFF",
        color: BRAND_NAVY,
      }}
    >
      <style>{`
        .dt-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          align-items: center;
          gap: 2.5rem;
        }
        .dt-challenges-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        .dt-pillars-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .dt-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .dt-pillars-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .dt-hero-grid {
            grid-template-columns: 1.12fr 0.88fr;
            gap: 3.5rem;
          }
          .dt-pillars-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>

      {/* ══ 1. HERO SECTION (Clean Light Ambient + 200ms Orb Burst Sprinkles) ═════════════════════ */}
      <section
        ref={heroRef}
        onClick={() => burstTriggerRef.current?.()}
        style={{
          position: "relative",
          minHeight: "92vh",
          paddingTop: "clamp(6.5rem, 11vh, 8.2rem)",
          paddingBottom: "clamp(3.5rem, 6vh, 5rem)",
          background:
            "radial-gradient(ellipse 85% 75% at 82% 58%, rgba(0, 133, 184, 0.2) 0%, rgba(56, 189, 248, 0.14) 38%, transparent 76%), " +
            "radial-gradient(ellipse 75% 65% at 15% 25%, rgba(255, 252, 246, 0.96) 0%, rgba(241, 247, 254, 0.72) 55%, transparent 90%), " +
            "linear-gradient(150deg, #FFFFFF 0%, #F4F9FF 48%, #E6F2FE 100%)",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Full-Hero 200ms Particle Burst & Sprinkle Layer */}
        <HeroOrbSprinkleCanvas
          orbWrapRef={orbWrapRef}
          burstTriggerRef={burstTriggerRef}
        />

        <Shell>
          <div
            className="dt-hero-grid"
            style={{ width: "100%", position: "relative", zIndex: 2 }}
          >
            {/* Left Column: Simple Narrative Headline & Single Brand CTA */}
            <div>
              <motion.h1
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                  fontWeight: "var(--font-hero-weight, 800)",
                  lineHeight: "var(--font-hero-line-height, 1.05)",
                  letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
                  color: BRAND_NAVY,
                  margin: "0 0 1.35rem 0",
                }}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span style={{ display: "block" }}>Modernizing Systems</span>
                <span
                  style={{
                    display: "block",
                    background: "linear-gradient(135deg, #0085B8 0%, #00bbde 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  for What Comes Next
                </span>
              </motion.h1>

              <motion.p
                style={{
                  fontFamily:
                    "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                  fontSize: "clamp(1.12rem, 1.35vw, 1.3rem)",
                  lineHeight: 1.68,
                  color: TEXT_MUTED,
                  maxWidth: "38rem",
                  margin: "0 0 2.25rem 0",
                }}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
              >
                We replace fragmented spreadsheets, manual handoffs, and rigid legacy tools with connected digital platforms that grow smoothly with your organization.
              </motion.p>

              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/contact");
                }}
                className="oasys-cta oasys-cta--primary"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26 }}
                whileHover={reduceMotion ? {} : { scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Right Column: Interactive Crystalized Orb */}
            <motion.div
              ref={orbWrapRef}
              onMouseEnter={() => burstTriggerRef.current?.()}
              style={{
                position: "relative",
                width: "100%",
                height: "clamp(380px, 44vw, 560px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ width: "100%", height: "100%", position: "relative" }}>
                <CrystalizedBall
                  preset="abyss"
                  theme="light"
                  color="#0085B8"
                  size={0.9}
                  crackle={0.4}
                  flares={0}
                  fill={0.8}
                  interactive
                  hoverStrength={0.9}
                  glow={0}
                  sparks={0.35}
                  particleCount={22000}
                  motion="orbit"
                  particleShape="round"
                  depth={0.8}
                  sway={0.8}
                  twinkle={0.5}
                  haze={0}
                  dustSpeed={1.4}
                  speed={1.3}
                />
              </div>
            </motion.div>
          </div>
        </Shell>
      </section>

      {/* ══ 2. STORY CHAPTER 1: WHERE ORGANIZATIONS GET STUCK ═══════════════════════════════ */}
      <section
        ref={challengesRef}
        id="barriers"
        style={{
          background: SURFACE_MIST,
          paddingBlock: "clamp(4.5rem, 7vw, 7rem)",
          borderTop: `1px solid ${BORDER_SUBTLE}`,
          borderBottom: `1px solid ${BORDER_SUBTLE}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Shell>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.75rem)",
              y: sectionParallaxY,
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: BRAND_NAVY,
                margin: "0 0 1rem 0",
              }}
            >
              Where Teams{" "}
              <span style={{ color: BRAND_BLUE }}>Lose Momentum</span>
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: TEXT_MUTED,
                margin: 0,
              }}
            >
              Before technology can accelerate growth, organizations have to clear the everyday bottlenecks holding systems and people back.
            </p>
          </motion.div>

          {/* Uniform 2x2 Premium Light Cards */}
          <div className="dt-challenges-grid">
            {TRANSFORMATION_CHALLENGES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -4,
                        boxShadow:
                          "0 22px 44px -14px rgba(15, 42, 69, 0.14), 0 0 0 1px rgba(0, 133, 184, 0.25)",
                      }
                }
                style={{
                  background: "#FFFFFF",
                  borderRadius: "1.25rem",
                  border: `1px solid ${BORDER_SUBTLE}`,
                  boxShadow: "0 10px 28px -12px rgba(15, 42, 69, 0.08)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "box-shadow 0.25s ease",
                }}
              >
                {/* Clean Faded Header Image */}
                <div
                  style={{
                    position: "relative",
                    height: "200px",
                    width: "100%",
                    overflow: "hidden",
                    background: "#EBF4FC",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      if (item.backupImage) e.currentTarget.src = item.backupImage;
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15, 42, 69, 0.04) 0%, rgba(255, 255, 255, 0.35) 62%, #FFFFFF 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                {/* Clean Card Body */}
                <div
                  style={{
                    padding: "1.5rem 1.75rem 1.85rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.65rem",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 32,
                        height: 32,
                        borderRadius: "999px",
                        background: "rgba(0, 133, 184, 0.10)",
                        color: BRAND_BLUE,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {item.num}
                    </span>
                    <h3
                      style={{
                        fontFamily:
                          "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        fontSize: "1.3rem",
                        fontWeight: 750,
                        color: BRAND_NAVY,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.25,
                        margin: 0,
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontFamily:
                        "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                      fontSize: "1rem",
                      lineHeight: 1.65,
                      color: TEXT_MUTED,
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </Shell>
      </section>

      {/* ══ 3. STORY CHAPTER 2: HOW WE REBUILD MOMENTUM (3-Step Navy Band) ═════════════════════ */}
      <section
        style={{
          background:
            "linear-gradient(160deg, #091B2E 0%, #0F2A45 55%, #091829 100%)",
          paddingBlock: "clamp(4.75rem, 7.5vw, 7.25rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle Brand Blue Atmospheric Pool */}
        <div
          style={{
            position: "absolute",
            top: "-18%",
            right: "-8%",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0, 133, 184, 0.18) 0%, transparent 70%)",
            filter: "blur(90px)",
            pointerEvents: "none",
          }}
        />

        <Shell style={{ position: "relative", zIndex: 1 }}>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.75rem)",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
                margin: "0 0 1rem 0",
              }}
            >
              A Clear{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #38BDF8 0%, #0085B8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Three-Step Path
              </span>{" "}
              Forward
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: "rgba(226, 232, 240, 0.82)",
                margin: 0,
              }}
            >
              Instead of disruptive overhauls, we connect what works, automate what slows you down, and give every team real-time clarity.
            </p>
          </motion.div>

          {/* Uniform 3-Column Dark Glass Cards */}
          <div className="dt-pillars-grid">
            {TRANSFORMATION_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  reduceMotion
                    ? {}
                    : {
                        y: -4,
                        borderColor: "rgba(56, 189, 248, 0.42)",
                        boxShadow: "0 24px 48px -12px rgba(2, 12, 27, 0.55)",
                      }
                }
                style={{
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(56, 189, 248, 0.16)",
                  boxShadow: "0 14px 36px -14px rgba(2, 12, 27, 0.45)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    height: "195px",
                    width: "100%",
                    overflow: "hidden",
                    background: "#0B1F36",
                  }}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15, 42, 69, 0.08) 0%, rgba(15, 42, 69, 0.6) 65%, #0F2A45 100%)",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                <div
                  style={{
                    padding: "1.5rem 1.75rem 1.9rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.7rem",
                    flex: 1,
                    background:
                      "linear-gradient(180deg, #0F2A45 0%, rgba(15, 42, 69, 0.94) 100%)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.7rem",
                    }}
                  >
                    <span
                      style={{
                        width: 4,
                        height: "1.35rem",
                        borderRadius: 2,
                        background: BRAND_CYAN,
                        flexShrink: 0,
                      }}
                    />
                    <h3
                      style={{
                        fontFamily:
                          "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                        fontSize: "1.28rem",
                        fontWeight: 750,
                        color: "#FFFFFF",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.25,
                        margin: 0,
                      }}
                    >
                      {pillar.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontFamily:
                        "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                      fontSize: "0.98rem",
                      lineHeight: 1.65,
                      color: "rgba(226, 232, 240, 0.78)",
                      margin: 0,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "2.75rem" }}>
            <motion.button
              type="button"
              onClick={() => navigate("/contact")}
              className="oasys-cta oasys-cta--primary"
              whileHover={reduceMotion ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Discuss Your Transformation Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </Shell>
      </section>

      {/* ══ 4. INDUSTRIES WE TRANSFORM (Clean White Section) ═════════════════════════════════ */}
      <section
        style={{
          background: "#FFFFFF",
          paddingBlock: "clamp(4.75rem, 7.5vw, 7.5rem)",
        }}
      >
        <Shell>
          <motion.div
            style={{
              textAlign: "center",
              maxWidth: "46rem",
              marginInline: "auto",
              marginBottom: "clamp(2.5rem, 4vw, 3.25rem)",
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2rem, 3.8vw, 3.25rem))",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: BRAND_NAVY,
                margin: "0 0 1rem 0",
              }}
            >
              Built for{" "}
              <span style={{ color: BRAND_BLUE }}>Real-World Sectors</span>
            </h2>
            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: TEXT_MUTED,
                margin: 0,
              }}
            >
              Every solution adapts to the compliance rules, scale, and operational tempo of your industry.
            </p>
          </motion.div>

          <AccordionGallery
            items={INDUSTRY_ITEMS}
            defaultIndex={2}
            expandRatio={0.52}
            trigger="hover"
            accentColor="#ffffff"
            overlayColor="#061324"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.6}
            ease="power3.out"
            parallax={0.5}
            tilt={8}
            stagger={0.06}
            height={460}
            gap={10}
            radius={16}
            orientation="horizontal"
          />
        </Shell>
      </section>

      {/* ══ 5. FREQUENTLY ASKED QUESTIONS ════════════════════════════════════════ */}
      <OasysFaqSection
        faqs={FAQS}
        background={SURFACE_MIST}
        subtitle="Answers to common questions about enterprise modernization, legacy migration, and digital transformation."
        searchPlaceholder="Search digital transformation, legacy modernization, or governance..."
      />

      {/* ══ 6. FINAL CTA BAND (Brand Navy — Cohesive End Chapter) ════════════════════════════ */}
      <section
        style={{
          background:
            "linear-gradient(155deg, #091A2E 0%, #0F2A45 55%, #0A2540 100%)",
          paddingBlock: "clamp(4.75rem, 8vw, 7.5rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 560,
            height: 280,
            borderRadius: "50%",
            filter: "blur(95px)",
            background: "radial-gradient(ellipse, rgba(0, 133, 184, 0.24) 0%, transparent 72%)",
            pointerEvents: "none",
          }}
        />
        <Shell style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <h2
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "var(--font-section-size, clamp(2.2rem, 4.4vw, 3.6rem))",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                margin: "0 0 1.15rem 0",
              }}
            >
              Build a Stronger{" "}
              <span style={{ color: BRAND_CYAN }}>Digital Foundation</span>
            </h2>

            <p
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                fontSize: "1.12rem",
                lineHeight: 1.68,
                color: "rgba(226, 232, 240, 0.80)",
                maxWidth: "38rem",
                marginInline: "auto",
                marginBottom: "2.25rem",
              }}
            >
              Start with an architecture conversation tailored to your existing systems, teams, and operational goals.
            </p>

            <motion.button
              type="button"
              onClick={() => navigate("/contact")}
              className="oasys-cta oasys-cta--primary"
              whileHover={reduceMotion ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </Shell>
      </section>
    </div>
  );
}
