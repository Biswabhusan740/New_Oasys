import { forwardRef } from "react";
import { ArrowRight } from "lucide-react";

const SAPHeroContent = forwardRef(function SAPHeroContent(_props, ref) {
  return (
    <div ref={ref} className="sap-hero-content">
      <h1 className="sap-hero-heading" id="sap-hero-heading">
        <span className="sap-hero-line-mask">
          <span className="sap-hero-line sap-hero-line--primary">
            Connected processes.
          </span>
        </span>
        <span className="sap-hero-line-mask">
          <span className="sap-hero-line sap-hero-line--accent">
            Intelligent enterprises.
          </span>
        </span>
      </h1>

      <p className="sap-hero-description">
        Transform your business with end-to-end SAP implementation, seamless
        integration and intelligent enterprise solutions that connect people,
        processes and technology.
      </p>

      <div className="sap-hero-actions">
        <a
          href="#services"
          className="oasys-cta oasys-cta--primary sap-hero-cta"
        >
          <span>Explore SAP Solutions</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="oasys-cta oasys-cta--secondary sap-hero-cta sap-hero-cta--secondary"
        >
          <span>Talk to an Expert</span>
        </a>
      </div>
    </div>
  );
});

export default SAPHeroContent;
