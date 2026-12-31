import { Link } from "react-router-dom";
import GeminiHydrogenBackground from "./GeminiHydrogenBackground";
import "./interactive-slat-hero.css";
import { getSection } from "@/services/content/pageContent";
import page_products from "@/content/pages/products/index.json";

const hero = getSection(page_products, "products-hero");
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
          <span style={{ display: "block" }}>{hero.headingLine}</span>
          <span className="hydrogen-headline-solid" style={{ display: "block", color: "var(--brand-blue, #0085B8)" }}>
            {hero.headingAccent}
          </span>
        </h1>

        {
    /* Solid Color Subtitle */
  }
        <p className="hydrogen-hero-subtitle">
          {hero.subtitle}
        </p>

        {
    /* Solid Color Descriptive Narrative */
  }
        <p className="hydrogen-hero-narrative">
          {hero.narrative}
        </p>

        {
    /* Centered CTA Buttons Matching Official OASYS Primary CTA */
  }
        <div className="hydrogen-cta-cluster">
          <a href={hero.primaryCta.href} className="btn-primary-oasys">
            <span>{hero.primaryCta.label}</span>
            <span className="circle">→</span>
          </a>

          <Link to={hero.secondaryCta.href} className="btn-ghost-oasys">
            <span>{hero.secondaryCta.label}</span>
            <span className="circle">↗</span>
          </Link>
        </div>
      </div>
    </section>;
}
