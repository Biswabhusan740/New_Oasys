import { Link } from "react-router-dom";
import GeminiHydrogenBackground from "./GeminiHydrogenBackground";
import "./interactive-slat-hero.css";
export default function InteractiveSlatProductHero() {
  return <section className="gemini-hydrogen-hero-section">
      {
    /* ── 100% PURE BLUE SILKY FLOWING WEBGL CANVAS ── */
  }
      <GeminiHydrogenBackground />

      {
    /* ── AMBIENT GLASS DIFFUSION (GUARANTEES HIGH TEXT CONTRAST) ── */
  }
      <div className="hydrogen-ambient-overlay" aria-hidden="true" />

      {
    /* ── ENTERPRISE CENTERED CONTENT (SOLID COLORS · ZERO GRADIENTS) ── */
  }
      <div className="hydrogen-hero-centered-content">
        {
    /* Grand Display Headline (100% SOLID JET BLACK · NO GRADIENTS) */
  }
        <h1 className="hydrogen-hero-headline">
          <span style={{ display: "block" }}>SOVEREIGN ENTERPRISE PRODUCT SUITE</span>
          <span className="hydrogen-headline-solid" style={{ display: "block", color: "var(--brand-blue, #0085B8)" }}>
            ENGINEERED FOR INSTITUTIONAL SCALE
          </span>
        </h1>

        {
    /* Solid Color Subtitle */
  }
        <p className="hydrogen-hero-subtitle">
          We engineer clean, rich, and sovereign software engines for institutional and industrial scale.
        </p>

        {
    /* Solid Color Descriptive Narrative */
  }
        <p className="hydrogen-hero-narrative">
          Human capital, materials supply chain, distributed dealer networks, and vehicle telematics — modular systems unified in one platform.
        </p>

        {
    /* Centered CTA Buttons Matching Official OASYS Primary CTA */
  }
        <div className="hydrogen-cta-cluster">
          <a href="#product-gallery" className="btn-primary-oasys">
            <span>Explore Product Suite</span>
            <span className="circle">→</span>
          </a>

          <Link to="/contact" className="btn-ghost-oasys">
            <span>Book Technical Demo</span>
            <span className="circle">↗</span>
          </Link>
        </div>
      </div>
    </section>;
}
