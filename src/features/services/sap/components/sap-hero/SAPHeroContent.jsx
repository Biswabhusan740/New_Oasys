import { forwardRef } from "react";
import { ArrowRight } from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_sap from "@/content/pages/services/sap.json";

// Editable copy lives in content/pages/services/sap.json (section sap-hero)
const hero = getSection(page_sap, "sap-hero");

const SAPHeroContent = forwardRef(function SAPHeroContent(_props, ref) {
  return (
    <div ref={ref} className="sap-hero-content">
      <h1 className="sap-hero-heading" id="sap-hero-heading">
        <span className="sap-hero-line-mask">
          <span className="sap-hero-line sap-hero-line--primary">
            {hero.headingLines[0]}
          </span>
        </span>
        <span className="sap-hero-line-mask">
          <span className="sap-hero-line sap-hero-line--accent">
            {hero.headingLines[1]}
          </span>
        </span>
      </h1>

      <p className="sap-hero-description">
        {hero.description}
      </p>

      <div className="sap-hero-actions">
        <a
          href={hero.primaryCta.href}
          className="oasys-cta oasys-cta--primary sap-hero-cta"
        >
          <span>{hero.primaryCta.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={hero.secondaryCta.href}
          className="oasys-cta oasys-cta--secondary sap-hero-cta sap-hero-cta--secondary"
        >
          <span>{hero.secondaryCta.label}</span>
        </a>
      </div>
    </div>
  );
});

export default SAPHeroContent;
