import ErpVisualTemplate from "../components/ErpVisualTemplate";
import { oracleData } from "../data/platforms";
import oracleHero3d from "../../../assets/images/erp/oracle-hero-3d.webp";
import oraclePlatforms from "../../../assets/images/erp/oracle-platforms.webp";
import oracleAiAutomation from "../../../assets/images/erp/oracle-ai-automation.webp";
import oracleServices3d from "../../../assets/images/erp/oracle-services-3d.webp";
import oracleWhyOasys from "../../../assets/images/erp/oracle-why-oasys.webp";

export function OracleErpPage() {
  return (
    <ErpVisualTemplate
      data={oracleData}
      visuals={{
        platforms: oraclePlatforms,
        ai: oracleAiAutomation,
        whyOasys: oracleWhyOasys,
        capabilitiesVisual: oracleServices3d,
        services: [
          oraclePlatforms,
          oracleHero3d,
          oracleServices3d,
          oracleAiAutomation,
          oracleWhyOasys,
          oracleHero3d,
          oracleServices3d,
          oraclePlatforms,
        ],
      }}
      heroTitleTop="Oracle ERP Consulting"
      heroTitleAccent="Implementation, Migration & Support"
      heroPrimaryCta="Discuss Your Oracle Requirements"
      platformsHeading="Which Oracle Platform Suits Your Operations?"
      platformsCaption="Oracle Fusion Cloud ERP, NetSuite & E-Business Suite implementations tailored to enterprise scale."
      challengesHeading="Common ERP Challenges We Solve"
      aiHeading="Intelligent Oracle Automation"
      industriesHeading="Industries We Support with Oracle ERP"
      faqSubtitle="Clear answers to common questions about Oracle ERP consulting, licensing, integration, and implementations."
      contactHeading="Discuss Your Oracle ERP Requirements"
      contactSubtitle="Whether you are evaluating Oracle Fusion Cloud ERP, migrating from Oracle EBS, or optimizing your current environment, our specialists are ready to help."
      contactSelectLabel="Select Oracle Service *"
      contactServices={[
        "Oracle Fusion Cloud ERP Implementation",
        "Oracle NetSuite Deployment",
        "Oracle E-Business Suite Modernization",
        "Oracle ERP Integration & Reporting",
        "Managed Support & SLA"
      ]}
      submitLabel="Submit Oracle Enquiry"
    />
  );
}

export default OracleErpPage;
