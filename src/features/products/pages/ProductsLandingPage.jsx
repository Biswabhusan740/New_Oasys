import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { SmoothScrollProductHero } from "@/features/products/components/SmoothScrollProductHero";
import InteractiveSlatProductHero from "@/features/products/components/InteractiveSlatProductHero";
import { getSection } from "@/services/content/pageContent";
import page_products from "@/content/pages/products/index.json";

const cta = getSection(page_products, "products-cta");

export default function ProductsLandingPage() {
  const containerRef = useRef(null);
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85
    });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
  return <div
    ref={containerRef}
    className="bg-white text-[#111111] min-h-screen font-sans"
  >

      {
    /* ═══════════════════════════════════════════════════════════════════
       SECTION 1: HERO (INTERACTIVE RADIANT SLATS · EXACT REPLICATION)
      ═══════════════════════════════════════════════════════════════════ */
  }
      <InteractiveSlatProductHero />

      {
    /* ═══════════════════════════════════════════════════════════════════
       SECTION 2: SMOOTH SCROLL PARALLAX REVEAL (OASYS SOVEREIGN STACK)
       (Polygon Clip-Path Centerpiece · Floating Parallax Products · Active Deployments)
      ═══════════════════════════════════════════════════════════════════ */
  }
      <SmoothScrollProductHero />

      {
    /* ═══════════════════════════════════════════════════════════════════
       TECHNICAL AUDIT & ARCHITECTURE BRIEFING (PROMINENT BRAND CTA ABOVE FOOTER)
      ═══════════════════════════════════════════════════════════════════ */
  }
      <section
        className="relative z-10 py-28 lg:py-36 overflow-hidden border-t border-[#0085B8]/15"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 15% 15%, rgba(0, 187, 222, 0.14) 0%, transparent 60%), radial-gradient(ellipse 65% 55% at 88% 85%, rgba(241, 106, 34, 0.10) 0%, transparent 60%), linear-gradient(180deg, #f8fafc 0%, #ffffff 52%, #efefef 100%)",
        }}
      >
        {/* Subtle Architectural Grid & Top Brand Accent Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px]"
          style={{
            background: "linear-gradient(90deg, #00bbde 0%, #0085B8 50%, #F16a22 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(15, 42, 69, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 42, 69, 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 40%, transparent 100%)",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h2
            className="font-extrabold tracking-tight text-[#0F2A45] leading-[1.08] max-w-4xl mx-auto"
            style={{
              fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
              letterSpacing: "-0.03em",
            }}
          >
            <span className="block">{cta.headingLine}</span>
            <span
              className="block mt-1"
              style={{
                background: "linear-gradient(135deg, #0085B8 0%, #00bbde 55%, #F16a22 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {cta.headingAccent}
            </span>
          </h2>

          <p
            className="mt-6 text-[#475569] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)" }}
          >
            {cta.description}
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <Link
              to={cta.primaryCta.href}
              className="oasys-cta oasys-cta--primary"
            >
              <span>{cta.primaryCta.label}</span>
              <span className="circle" aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to={cta.secondaryCta.href}
              className="oasys-cta oasys-cta--secondary"
            >
              <span>{cta.secondaryCta.label}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

    </div>;
}
