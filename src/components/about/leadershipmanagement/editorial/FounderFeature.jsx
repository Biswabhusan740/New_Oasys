import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Globe, Linkedin, Mail } from "lucide-react";
import oasysLogo from "../../../../assets/images/brand_logo.png";
import founderOuterBackdrop from "../../../../assets/images/leaders/founder-outer-backdrop.webp";
import founderInnerBackdrop from "../../../../assets/images/leaders/founder-inner-backdrop.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Editorial Founder Showcase — dark framed panel floating over an atmospheric
 * monochrome backdrop, vertical rotated left rail, top-left OASYS wordmark,
 * cool lavender-ice portrait breaking out past the bottom edge, accent rule,
 * signature flourish, social row, and overlapping vertical orange arrow pager.
 */
export default function FounderFeature({ founder, founders = [] }) {
  const list = founders.length > 0 ? founders : founder ? [founder] : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = list[activeIdx % Math.max(1, list.length)];
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: ref.current, start: "top 78%", once: true },
      });
      tl.fromTo(
        ".lp-founder__panel",
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.95, clearProps: "transform,opacity" }
      )
        .fromTo(
          ".lp-founder__photo",
          { opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" },
          { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.05, clearProps: "all" },
          "-=0.65"
        )
        .fromTo(
          ".lp-founder__rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, transformOrigin: "left center", clearProps: "transform" },
          "-=0.6"
        )
        .fromTo(
          ".lp-founder__reveal",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.72, stagger: 0.09, clearProps: "all" },
          "-=0.5"
        )
        .fromTo(
          ".lp-founder__sig-path",
          { strokeDashoffset: 360 },
          { strokeDashoffset: 0, duration: 1.15, ease: "power2.out" },
          "-=0.45"
        )
        .fromTo(
          ".lp-founder__pager",
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.6, clearProps: "transform,opacity" },
          "-=0.6"
        );
    },
    { scope: ref }
  );

  if (!current) return null;

  const handleNext = () => {
    if (list.length > 1) {
      setActiveIdx((i) => (i + 1) % list.length);
    } else {
      document.getElementById("lp-directory")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrev = () => {
    if (list.length > 1) {
      setActiveIdx((i) => (i - 1 + list.length) % list.length);
    } else {
      document.getElementById("lp-hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="lp-founder"
      ref={ref}
      className="lp-founder-stage"
      aria-label={`${current.name}, ${current.designation}`}
    >
      {/* Full-bleed Gemini monochrome architectural mist backdrop behind the floating dark panel */}
      <div className="lp-founder-stage__backdrop" aria-hidden="true">
        <img src={founderOuterBackdrop} alt="" decoding="async" />
      </div>

      <div className="lp-founder">
        <div className="lp-founder__panel">
          {/* Bespoke low-key charcoal architectural texture & mist inside the dark panel */}
          <div className="lp-founder__texture" aria-hidden="true">
            <img src={founderInnerBackdrop} alt="" decoding="async" />
          </div>
          {/* Subtle analog film grain overlay matching editorial print texture */}
          <div className="lp-founder__grain" aria-hidden="true" />

          {/* Slim vertical rotated left rail matching the reference */}
          <nav className="lp-founder__rail" aria-label="Leadership sections">
            <a href="#lp-hero" className="lp-founder__rail-link">about</a>
            <a href="#lp-founder" className="lp-founder__rail-link is-active">founder</a>
            <a href="#lp-directory" className="lp-founder__rail-link">team</a>
            <Link to="/careers" className="lp-founder__rail-link">careers</Link>
          </nav>

          {/* Top-left real OASYS wordmark */}
          <div className="lp-founder__brand">
            <img src={oasysLogo} alt="OASYS" className="lp-founder__logo" />
          </div>

          {/* Main 2-column content area */}
          <div className="lp-founder__grid">
            {/* Cool ice-lavender portrait frame breaking out past the bottom edge */}
            <div className="lp-founder__photo">
              <img
                src={current.image}
                alt={current.imageAlt || `Portrait of ${current.name}`}
                width="800"
                height="1000"
                decoding="async"
              />
            </div>

            {/* Right editorial bio column */}
            <div className="lp-founder__body">
              <span className="lp-founder__rule" aria-hidden="true" />
              <h2 className="lp-founder__name lp-founder__reveal">{current.name}</h2>
              <p className="lp-founder__role lp-founder__reveal">{current.designation}</p>

              {current.biography && (
                <p className="lp-founder__bio lp-founder__reveal">{current.biography}</p>
              )}

              {/* Subtle handwritten signature stroke flourish */}
              <div className="lp-founder__signature lp-founder__reveal" aria-hidden="true">
                <svg viewBox="0 0 280 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    className="lp-founder__sig-path"
                    d="M8 42 C18 14, 34 8, 28 36 C25 48, 42 22, 54 18 C62 15, 58 39, 68 38 C76 37, 88 24, 98 22 C104 21, 96 42, 112 36 C126 30, 134 12, 144 10 C150 9, 136 44, 156 32 C172 22, 182 28, 198 24 C220 19, 246 18, 272 16"
                    stroke="rgba(255,255,255,0.72)"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="360"
                    strokeDashoffset="0"
                  />
                </svg>
              </div>

              {/* Minimal OASYS orange social icons */}
              <div className="lp-founder__socials lp-founder__reveal">
                {current.linkedin ? (
                  <a
                    href={current.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${current.name} on LinkedIn`}
                    className="lp-founder__social"
                  >
                    <Linkedin size={16} strokeWidth={1.8} />
                  </a>
                ) : (
                  <a
                    href="/contact"
                    aria-label={`Connect with ${current.name}`}
                    className="lp-founder__social"
                  >
                    <Linkedin size={16} strokeWidth={1.8} />
                  </a>
                )}
                <a
                  href="mailto:info@oasystspl.com"
                  aria-label={`Email ${current.name}`}
                  className="lp-founder__social"
                >
                  <Mail size={16} strokeWidth={1.8} />
                </a>
                <Link
                  to="/about-us"
                  aria-label="About OASYS"
                  className="lp-founder__social"
                >
                  <Globe size={16} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>

          {/* Overlapping vertical stacked OASYS orange arrow pager on bottom-right edge */}
          <div className="lp-founder__pager" aria-label="Founder navigation">
            <button
              type="button"
              onClick={handleNext}
              className="lp-founder__pager-btn"
              aria-label={list.length > 1 ? "Next founder" : "Scroll to leadership team"}
            >
              <ArrowRight size={17} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="lp-founder__pager-btn"
              aria-label={list.length > 1 ? "Previous founder" : "Back to top"}
            >
              <ArrowLeft size={17} strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
