import { motion } from "motion/react";
import AccordionGallery from "../../components/AccordionGallery";

/* ══════════════════════════════════════════════════════════════════════════
   SOFTWARE DEVELOPMENT CHALLENGES — GSAP ACCORDION GALLERY
   • High-performance GSAP 3D Accordion Gallery
   • Smooth expand on hover / click with tilt, parallax, and grayscale transition
   • Zero negative spacing void
   • Small heading removed, prominent headline retained
   • Authentic engineering workspace photographic assets
   ══════════════════════════════════════════════════════════════════════════ */

const CHALLENGE_ITEMS = [
  {
    image: "/services/challenge-requirements-team.jpg",
    label: "01. Understand Requirements",
    alt: "Software development team reviewing wireframe sketches and project requirements",
    link: "#sd-services",
  },
  {
    image: "/services/challenge-cloud-tech-stack.webp",
    label: "02. Design & Plan",
    alt: "Cloud setup and database planning diagrams",
    link: "/cloud-computing",
  },
  {
    image: "/services/challenge-architecture-triple-monitor.jpg",
    label: "03. Build & Integrate",
    alt: "Developer workstation showing React and Docker code",
    link: "#software-development-services",
  },
  {
    image: "/services/challenge-test-assure.jpg",
    label: "04. Test & Assure",
    alt: "Automated software testing and quality checks",
    link: "#why-choose-oasys",
  },
  {
    image: "/services/challenge-maintenance-hub.webp",
    label: "05. Launch & Maintain",
    alt: "24/7 support and live system monitoring center",
    link: "/contact",
  },
];

export default function SoftwareChallengesSection() {
  return (
    <section
      id="challenges-section"
      data-section="sd-challenges"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background: "#040711",
        color: "#ffffff",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Space Grotesk', 'Inter', sans-serif",
        paddingTop: "clamp(3.5rem, 5.5vh, 5rem)",
        paddingBottom: "clamp(4rem, 6.5vh, 5.5rem)",
        boxShadow: "0 -35px 80px rgba(0, 0, 0, 0.85)",
      }}
    >
      {/* ═══ TOP ATMOSPHERIC BLEND (SEAMLESS CONTINUATION FROM HERO) ═══ */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "90px",
          background:
            "linear-gradient(to bottom, #040711 0%, rgba(4, 7, 17, 0.75) 50%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 4,
        }}
      />

      {/* Subtle Ambient Glow Behind Images */}
      <div
        style={{
          position: "absolute",
          top: "25%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "75%",
          maxWidth: "1100px",
          height: "400px",
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(56, 189, 248, 0.08) 0%, rgba(22, 87, 255, 0.04) 50%, transparent 75%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ═══ SECTION HEADER (TIGHT, COMPACT, NO SMALL HEADING) ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          maxWidth: "1400px",
          width: "100%",
          margin: "0 auto clamp(1.8rem, 3vh, 2.5rem) auto",
          paddingInline: "clamp(1.5rem, 5vw, 4rem)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: "-0.035em",
            margin: "0 0 0.55rem 0",
            color: "#ffffff",
          }}
        >
          Solving Common{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #38bdf8 0%, #60a5fa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "inline",
            }}
          >
            Development Challenges
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          style={{
            fontSize: "clamp(0.92rem, 1.1vw, 1.05rem)",
            lineHeight: 1.55,
            color: "rgba(255, 255, 255, 0.8)",
            margin: 0,
            maxWidth: "680px",
          }}
        >
          We work alongside your team to turn everyday bottlenecks and technical hurdles into
          dependable software that grows with you.
        </motion.p>
      </div>

      {/* ═══ ACCORDION GALLERY WRAPPER ═══ */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          maxWidth: "1400px",
          width: "100%",
          margin: "0 auto",
          paddingInline: "clamp(1.25rem, 4vw, 3.5rem)",
        }}
      >
        <AccordionGallery
          items={CHALLENGE_ITEMS}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#38bdf8"
          overlayColor="transparent"
          textColor="#ffffff"
          grayscale={false}
          dim={0}
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={520}
          gap={12}
          radius={20}
          orientation="horizontal"
        />
      </div>

      {/* ═══ BOTTOM ATMOSPHERIC SHADOW & BLUR TRANSITION ═══ */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "90px",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(4, 7, 17, 0.7) 60%, #040711 100%)",
          pointerEvents: "none",
          zIndex: 4,
        }}
      />
    </section>
  );
}
