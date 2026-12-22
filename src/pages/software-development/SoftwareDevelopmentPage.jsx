import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import { useNavigate } from "react-router-dom";
import SoftwareDevelopmentHero from "./SoftwareDevelopmentHero";
import SoftwareChallengesSection from "./SoftwareChallengesSection";
import SoftwareDeliveryApproachSection from "./SoftwareDeliveryApproachSection";
import SoftwareIndustriesSection from "./SoftwareIndustriesSection";
import OasysFaqSection from "../../components/common/OasysFaqSection";

/* ── Design tokens ─────────────────────────────────────────── */
const BLUE = "#1657ff";
const CYAN = "#4fd1ff";
const VIOLET = "#7c3aed";
const GREEN = "#22c55e";
const INK = "#0b1220";
const SOFT = "#5b6472";
const MIST = "#f4f7fc";
const LINE = "#dce3ee";
const DARK = "#060c1e";

/* ── Data ─────────────────────────────────────────────────── */
const challenges = [
  {
    number: "01",
    title: "Defining Requirements",
    description: "Clarifying your vision and turning business goals into clear, practical software plans.",
    color: BLUE,
  },
  {
    number: "02",
    title: "Choosing the Right Technology",
    description: "Picking the right tools and frameworks for your features, speed, and future growth.",
    color: "#0ea5e9",
  },
  {
    number: "03",
    title: "Development & Integration",
    description: "Building reliable, secure software that connects smoothly with your existing tools and workflows.",
    color: VIOLET,
  },
  {
    number: "04",
    title: "Quality Assurance",
    description: "Testing every feature for speed, security, and reliability before launch.",
    color: GREEN,
  },
  {
    number: "05",
    title: "Deployment & Maintenance",
    description: "Launching smoothly and providing ongoing updates and support to keep things running.",
    color: CYAN,
  },
];

const services = [
  {
    title: "Web Application Development",
    description: "Building custom web apps tailored to your daily workflows and customer needs.",
    color: BLUE,
    tags: ["React", "Vue", "Node.js", "Django"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Mobile Application Development",
    description: "Building fast, easy-to-use iOS and Android apps your customers and teams can rely on.",
    color: "#0ea5e9",
    tags: ["iOS", "Android", "React Native", "Flutter"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 18h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "API Development & Integration",
    description: "Connecting your apps and business tools so data flows safely and automatically.",
    color: VIOLET,
    tags: ["REST", "GraphQL", "Webhooks", "OAuth"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="6" y1="1" x2="6" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="10" y1="1" x2="10" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="1" x2="14" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Cloud-Based Development",
    description: "Building cloud software that stays fast, accessible, and easy to scale as you grow.",
    color: "#06b6d4",
    tags: ["AWS", "Azure", "GCP", "Serverless"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M17.5 19H6a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 9.2a5 5 0 0 1 .5 9.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Legacy System Modernization",
    description: "Updating older software so it runs faster, stays secure, and connects with modern tools.",
    color: "#f97316",
    tags: ["Migration", "Refactoring", "Integration", "Microservices"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <polyline points="23 4 23 10 17 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="1 20 1 14 7 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Software Maintenance & Support",
    description: "Keeping your software healthy, up to date, and secure with ongoing technical support.",
    color: GREEN,
    tags: ["SLA", "Monitoring", "Updates", "Hotfixes"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const whyUs = [
  "Experienced software developers and engineers",
  "Support from initial planning to launch and beyond",
  "Secure apps built to grow with your business",
  "Focus on speed, quality, and everyday reliability",
  "Ongoing updates, system upgrades, and technical support",
  "Practical software built around your real business goals",
];

const industries = [
  "Technology & Software",
  "Government & Public Sector",
  "Healthcare",
  "Banking & Financial Services",
  "Education & Academic Institutions",
  "Retail & E-commerce",
  "Manufacturing",
  "Professional Services",
];

const faqs = [
  {
    q: "What are software development services?",
    a: "Software development covers planning, building, testing, launching, and maintaining apps that run your business and serve your customers.",
  },
  {
    q: "What software services does Oasys Tech Solutions provide?",
    a: "We build web apps, mobile apps, and APIs, develop cloud software, modernize older systems, and provide ongoing maintenance and support.",
  },
  {
    q: "Can Oasys build custom software for our needs?",
    a: "Yes. We build custom software from the ground up to match your exact workflows, tools, and business goals.",
  },
  {
    q: "Do you develop mobile applications?",
    a: "Yes. We build mobile apps for both iOS and Android that are fast, reliable, and easy to use.",
  },
  {
    q: "What is API development and integration?",
    a: "APIs let your different apps and systems share data automatically and securely, so your team does not have to move information by hand.",
  },
  {
    q: "Can Oasys upgrade or modernize older systems?",
    a: "Yes. We update older software to improve speed, tighten security, and make it easier to maintain and connect with newer tools.",
  },
  {
    q: "Do you provide ongoing maintenance and support?",
    a: "Yes. After launch, we provide regular updates, bug fixes, security patches, and technical support to keep your software running smoothly.",
  },
  {
    q: "Can Oasys handle the entire project from start to finish?",
    a: "Yes. We guide you through every step—from defining requirements and picking the tech stack to coding, testing, launch, and long-term support.",
  },
];

/* ── Shared components ─────────────────────────────────────── */
function Shell({ children, style = {} }) {
  return (
    <div style={{ width: "min(100% - 2rem, 1240px)", marginInline: "auto", ...style }}>
      {children}
    </div>
  );
}

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <article style={{ borderBottom: `1px solid ${LINE}` }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          padding: "1.5rem 0",
          textAlign: "left",
          cursor: "pointer",
          background: "none",
          border: "none",
        }}
      >
        <span style={{ fontSize: "1rem", fontWeight: 700, color: INK, lineHeight: 1.35 }}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          style={{
            width: "1.75rem",
            height: "1.75rem",
            borderRadius: "50%",
            border: `1.5px solid ${open ? BLUE : LINE}`,
            background: open ? BLUE : "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            color: open ? "white" : SOFT,
            fontSize: "1.1rem",
            fontWeight: 300,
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
          transition: "grid-template-rows 0.3s ease",
        }}
      >
        <p
          style={{
            overflow: "hidden",
            fontSize: "0.92rem",
            lineHeight: 1.75,
            color: SOFT,
            margin: "0 0 1.5rem 0",
          }}
        >
          {item.a}
        </p>
      </div>
    </article>
  );
}

/* ── Animated code rain effect ─────────────────────────────── */
function CodeRain({ reduceMotion }) {
  if (reduceMotion) return null;
  const lines = [
    "const solution = await oasys.build();",
    "if (quality === 'premium') ship();",
    "export default BetterSoftware;",
    "npm run deploy --env=production",
    "git commit -m 'feat: delivered'",
    "const scale = Infinity;",
    "return { success: true };",
  ];
  return (
    <div
      style={{
        position: "absolute",
        right: "5%",
        top: "10%",
        bottom: "10%",
        width: "35%",
        overflow: "hidden",
        pointerEvents: "none",
        opacity: 0.07,
      }}
    >
      {lines.map((line, i) => (
        <motion.div
          key={i}
          style={{
            fontFamily: "monospace",
            fontSize: "0.72rem",
            color: CYAN,
            whiteSpace: "nowrap",
            marginBottom: "1.2rem",
            letterSpacing: "0.04em",
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: [0, 0.8, 0], x: [20, 0, -10] }}
          transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {line}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Floating tech badge ───────────────────────────────────── */
function TechBadge({ label, x, y, delay, color, reduceMotion }) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "0.3rem 0.75rem",
        borderRadius: 999,
        background: "rgba(255,255,255,0.05)",
        border: `1px solid ${color}44`,
        color,
        fontSize: "0.62rem",
        fontWeight: 700,
        letterSpacing: "0.1em",
        fontFamily: "monospace",
        backdropFilter: "blur(10px)",
        pointerEvents: "none",
        zIndex: 2,
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={
        reduceMotion
          ? { opacity: 0.6 }
          : { opacity: [0.4, 0.8, 0.4], y: [0, -6, 0] }
      }
      transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {label}
    </motion.div>
  );
}

/* ── Service card (bento style) ────────────────────────────── */
function ServiceCard({ item, index, inView, reduceMotion, featured = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={reduceMotion ? {} : { y: -8, transition: { duration: 0.25 } }}
      style={{
        position: "relative",
        padding: featured ? "2.5rem" : "2rem",
        borderRadius: "1.5rem",
        border: `1.5px solid ${hovered ? item.color + "55" : "rgba(255,255,255,0.08)"}`,
        background: hovered
          ? `linear-gradient(135deg, ${item.color}12, rgba(255,255,255,0.03))`
          : "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px ${item.color}22`
          : "0 8px 32px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        gap: "1.1rem",
        overflow: "hidden",
        transition:
          "border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease",
        cursor: "default",
        gridColumn: featured ? "span 2" : "span 1",
      }}
      className={featured ? "sd-service-featured" : ""}
    >
      {/* Top glow on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${item.color}${hovered ? "aa" : "33"}, transparent)`,
          transition: "all 0.3s ease",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div
          style={{
            width: "3.25rem",
            height: "3.25rem",
            borderRadius: "1rem",
            background: `${item.color}18`,
            border: `1.5px solid ${item.color}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: item.color,
            flexShrink: 0,
            boxShadow: hovered ? `0 0 20px ${item.color}30` : "none",
            transition: "box-shadow 0.3s ease",
          }}
        >
          {item.icon}
        </div>
        <motion.div
          animate={hovered && !reduceMotion ? { x: 4 } : { x: 0 }}
          transition={{ duration: 0.2 }}
          style={{ color: `${item.color}66`, marginTop: "0.25rem" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
      <h3
        style={{
          fontSize: featured ? "1.35rem" : "1.05rem",
          fontWeight: 700,
          color: "white",
          letterSpacing: "-0.03em",
          lineHeight: 1.25,
          fontFamily: "'Space Grotesk', sans-serif",
          margin: 0,
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          fontSize: "0.94rem",
          lineHeight: 1.65,
          color: "rgba(255,255,255,0.68)",
          margin: 0,
        }}
      >
        {item.description}
      </p>
      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${item.color}${hovered ? "88" : "33"}, transparent)`,
          transition: "all 0.3s ease",
        }}
      />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function SoftwareDevelopmentPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const challengesRef = useRef(null);
  const servicesRef = useRef(null);
  const whyUsRef = useRef(null);
  const industriesRef = useRef(null);
  const faqRef = useRef(null);
  const ctaRef = useRef(null);

  const challengesInView = useInView(challengesRef, { once: true, amount: 0.1 });
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.08 });
  const whyUsInView = useInView(whyUsRef, { once: true, amount: 0.1 });
  const industriesInView = useInView(industriesRef, { once: true, amount: 0.1 });
  const faqInView = useInView(faqRef, { once: true, amount: 0.1 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  // ── Global & Per-Section Scroll Parallax Drivers ──
  const { scrollYProgress } = useScroll();

  const globalOrb1Y = useTransform(scrollYProgress, [0, 1], [0, 520]);
  const globalOrb2Y = useTransform(scrollYProgress, [0, 1], [0, -620]);
  const smoothOrb1 = useSpring(globalOrb1Y, { stiffness: 55, damping: 24 });
  const smoothOrb2 = useSpring(globalOrb2Y, { stiffness: 55, damping: 24 });

  // Challenges Section Parallax
  const challengesFloatY = useTransform(scrollYProgress, [0.05, 0.4], [35, -35]);

  // Why Us Section Parallax
  const whyUsLeftY = useTransform(scrollYProgress, [0.35, 0.7], [-30, 30]);
  const whyUsRightY = useTransform(scrollYProgress, [0.35, 0.7], [30, -30]);

  // Industries Section Parallax
  const industriesFloatY = useTransform(scrollYProgress, [0.6, 0.9], [-25, 25]);

  // CTA Section Parallax
  const ctaGlowY = useTransform(scrollYProgress, [0.75, 1], [60, -60]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Software Development Services | Oasys Tech Solutions";
  }, []);

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      {/* ══ HERO — full-screen immersive Rising Lines ════════════════ */}
      <SoftwareDevelopmentHero />

      {/* ══ SECTION 2: COMPREHENSIVE SOFTWARE DEVELOPMENT SERVICES (4K SHOWCASE) ══ */}
      <SoftwareIndustriesSection />

      {/* ══ SECTION 3: WHY CHOOSE OASYS — DELIVERY APPROACH (EXACT REFERENCE REPLICA) ══ */}
      <SoftwareDeliveryApproachSection />

      {/* ══ SECTION 4: CHALLENGES — INTERACTIVE 5-STAGE ACCORDION GALLERY ══ */}
      <SoftwareChallengesSection />

      {/* ══ FAQ ═══════════════════════════════════════════════ */}
      <OasysFaqSection
        faqs={faqs}
        background="#ffffff"
        subtitle="Clear answers on custom software architecture, delivery timelines, security, and support."
        searchPlaceholder="Search software architecture, tech stack, or delivery..."
      />

      {/* ══ FINAL CTA — full premium dark ═════════════════════ */}
      <section
        ref={ctaRef}
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${VIOLET}20 0%, transparent 55%), radial-gradient(ellipse at 70% 30%, ${BLUE}18 0%, transparent 50%), linear-gradient(160deg, #0d0520 0%, #060c1e 50%, #030712 100%)`,
          paddingBlock: "clamp(6rem, 10vw, 10rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated background rings */}
        {!reduceMotion &&
          [100, 200, 300, 400].map((r, i) => (
            <motion.div
              key={r}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: r * 2,
                height: r * 2,
                borderRadius: "50%",
                border: `1px solid rgba(124,58,237,${0.12 - i * 0.025})`,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
            />
          ))}

        <Shell style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <motion.div style={{ y: ctaGlowY }}>
            <motion.div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem 1.1rem",
                borderRadius: 999,
                background: "rgba(124,58,237,0.12)",
                border: "1px solid rgba(124,58,237,0.3)",
                marginBottom: "1.5rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: VIOLET }} />
              <span
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#a78bfa",
                }}
              >
                Get Started
              </span>
            </motion.div>

            <motion.h2
              style={{
                fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
                fontWeight: 900,
                color: "white",
                letterSpacing: "-0.06em",
                lineHeight: 1.02,
                fontFamily: "'Space Grotesk', sans-serif",
                marginBottom: "1.5rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Build Better Software <br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${VIOLET}, ${BLUE}, ${CYAN})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                for Your Business
              </span>
            </motion.h2>

            <motion.p
              style={{
                fontSize: "1.08rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.5)",
                maxWidth: "40rem",
                marginInline: "auto",
                marginBottom: "0.75rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              From early planning to launch and ongoing support —
              Oasys Tech Solutions builds reliable software that helps your business
              run smoothly.
            </motion.p>

            <motion.p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.32)",
                maxWidth: "32rem",
                marginInline: "auto",
                marginBottom: "3rem",
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              Get in touch with Oasys Tech Solutions to talk through your software project.
            </motion.p>

            <motion.div
              style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <motion.button
                type="button"
                onClick={() => navigate("/contact")}
                className="oasys-cta oasys-cta--primary"
                whileHover={
                  reduceMotion
                    ? {}
                    : { scale: 1.05 }
                }
                whileTap={{ scale: 0.97 }}
              >
                Talk to Oasys Tech Solutions
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
            </motion.div>
          </motion.div>
        </Shell>
      </section>

      <style>{`
        @media (max-width: 1023px) {
          .sd-bento-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .sd-challenges-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .sd-connector-line { display: none !important; }
          .sd-service-featured { grid-column: span 1 !important; }
        }
        @media (max-width: 767px) {
          .sd-bento-grid { grid-template-columns: 1fr !important; }
          .sd-challenges-grid { grid-template-columns: 1fr 1fr !important; }
          .sd-why-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .sd-challenges-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

