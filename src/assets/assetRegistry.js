/**
 * Asset registry: the single place where build-managed assets (Vite-imported images) are imported.
 *
 * JSON content stores serializable keys such as "assets/images/blog/sovereign-ai-center.webp" (the path relative to src/).
 * resolveAsset(key) returns the hashed URL Vite emits for that file in dev and production.
 * Public URLs ("/images/x.webp", "https://...") are not registered: they pass through resolveAsset unchanged.
 *
 * This is a technical resolver only. It holds no titles, descriptions or other editorial text.
 * To reference a new image from JSON: add one import + one registry entry here (scripts/check-assets.js verifies both).
 */
import aiArchitectureTopology from "./images/ai-architecture-topology.webp";
import aiDeliveryLifecycle from "./images/ai-delivery-lifecycle.webp";
import aiGovernanceAudit from "./images/ai-governance-audit.webp";
import blogSovereignAiCenter from "./images/blog/sovereign-ai-center.webp";
import caseStudiesCs01 from "./images/case-studies/cs-01.webp";
import caseStudiesCs02 from "./images/case-studies/cs-02.webp";
import caseStudiesCs03 from "./images/case-studies/cs-03.webp";
import caseStudiesCs04 from "./images/case-studies/cs-04.webp";
import caseStudiesCs05 from "./images/case-studies/cs-05.webp";
import caseStudiesCs06 from "./images/case-studies/cs-06.webp";
import caseStudiesCs07 from "./images/case-studies/cs-07.webp";
import caseStudiesCs08 from "./images/case-studies/cs-08.webp";
import caseStudiesCs09 from "./images/case-studies/cs-09.webp";
import caseStudiesCs10 from "./images/case-studies/cs-10.webp";
import caseStudiesCs11 from "./images/case-studies/cs-11.webp";
import caseStudiesCs12 from "./images/case-studies/cs-12.webp";
import csrBlanket01 from "./images/csr/csr-blanket-01.webp";
import csrBlanket02 from "./images/csr/csr-blanket-02.webp";
import csrBlanket03 from "./images/csr/csr-blanket-03.webp";
import csrBlanket04 from "./images/csr/csr-blanket-04.webp";
import csrBlanket05 from "./images/csr/csr-blanket-05.webp";
import csrBlanket06 from "./images/csr/csr-blanket-06.webp";
import csrSamplesFood1 from "./images/csr/samples/food-1.svg";
import csrSamplesFood2 from "./images/csr/samples/food-2.svg";
import csrSamplesFood3 from "./images/csr/samples/food-3.svg";
import csrSamplesFood4 from "./images/csr/samples/food-4.svg";
import csrSamplesCyclone1 from "./images/csr/samples/cyclone-1.svg";
import csrSamplesCyclone2 from "./images/csr/samples/cyclone-2.svg";
import csrSamplesCyclone3 from "./images/csr/samples/cyclone-3.svg";
import csrSamplesCyclone4 from "./images/csr/samples/cyclone-4.svg";
import contactContactHero4k from "./images/contact/contact-hero-4k.jpg";
import contactOfficeGlassHq from "./images/contact/office-glass-hq.jpg";
import leadersLeader1 from "./images/leaders/leader-1.webp";
import leadersLeader2 from "./images/leaders/leader-2.webp";
import leadersLeader3 from "./images/leaders/leader-3.webp";
import leadersLeader4 from "./images/leaders/leader-4.webp";
import leadersLeader5 from "./images/leaders/leader-5.webp";
import leadersLeader6 from "./images/leaders/leader-6.webp";
import leadersCoreIntegrity from "./images/leaders/core-integrity.jpg";
import careersHeroSovereignTeamWide from "./images/careers/hero-sovereign-team-wide.webp";
import contactOfficeCommandCenter from "./images/contact/office-command-center.jpg";
import contactOfficeInnovationLab from "./images/contact/office-innovation-lab.jpg";
import customerSuccessGisIntelligence from "./images/customer-success/gis-intelligence.webp";
import customerSuccessManufacturing from "./images/customer-success/manufacturing.webp";
import customerSuccessSmartGovernment from "./images/customer-success/smart-government.webp";
import cybersecurityAiThreatDefense from "./images/cybersecurity/ai-threat-defense.jpg";
import cybersecurityCloudSecurity from "./images/cybersecurity/cloud-security.jpg";
import cybersecurityOasysBuildingOriginal from "./images/cybersecurity/oasys-building-original.webp";
import cybersecuritySecurityOperationsCenter from "./images/cybersecurity/security-operations-center.jpg";
import cybersecurityWhyThreatAnalyst from "./images/cybersecurity/why-threat-analyst.webp";
import pressNewsPr02 from "./images/press-news/pr-02.webp";
import pressNewsPr05 from "./images/press-news/pr-05.webp";
import pressNewsPr06 from "./images/press-news/pr-06.webp";
import pressNewsPrOdishaGov from "./images/press-news/pr-odisha-gov.webp";
import pressNewsPrOdishaTransit from "./images/press-news/pr-odisha-transit.webp";
import whitepapersWpAi from "./images/whitepapers/wp-ai.webp";
import whitepapersWpCloud from "./images/whitepapers/wp-cloud.webp";
import whitepapersWpErp from "./images/whitepapers/wp-erp.webp";
import whitepapersWpGis from "./images/whitepapers/wp-gis.webp";
import whitepapersWpHero from "./images/whitepapers/wp-hero.webp";
import cyberIndustriesBanking from "./images/cybersecurity/industries/industry-banking.webp";
import cyberIndustriesEducation from "./images/cybersecurity/industries/industry-education.webp";
import cyberIndustriesGovernment from "./images/cybersecurity/industries/industry-government.webp";
import cyberIndustriesHealthcare from "./images/cybersecurity/industries/industry-healthcare.webp";
import cyberIndustriesManufacturing from "./images/cybersecurity/industries/industry-manufacturing.webp";
import cyberIndustriesSoftware from "./images/cybersecurity/industries/industry-software.webp";
import cybersecurityCyberMonitoringAi from "./images/cybersecurity/cyber-monitoring-ai.jpg";
import journeyJourneyGovernment from "./images/journey/journey-government.jpg";
import journeyJourneyAi from "./images/journey/journey-ai.jpg";
import journeyJourneyCity from "./images/journey/journey-city.jpg";
import journeyJourneyDashboard from "./images/journey/journey-dashboard.jpg";
import journeyJourneyCloud from "./images/journey/journey-cloud.jpg";
import aiCaseStudiesPreview from "./images/ai-case-studies-preview.webp";
import whyChooseOasysAiBg from "./images/why-choose-oasys-ai-bg.webp";
import iotIotHero from "./images/iot/iot-hero.jpg";
import iotIotIrrigation from "./images/iot/iot-irrigation.jpg";
import iotIotSmartCity from "./images/iot/iot-smart-city.jpg";
import iotIotScada from "./images/iot/iot-scada.jpg";
import iotIotFleet from "./images/iot/iot-fleet.jpg";
import iotIotEdge from "./images/iot/iot-edge.jpg";
import journeyJourneyOffice from "./images/journey/journey-office.jpg";
import infraInfraHero from "./images/infra/infra-hero.jpg";
import infraInfraCloud from "./images/infra/infra-cloud.jpg";
import infraInfraDatacenter from "./images/infra/infra-datacenter.jpg";
import infraInfraNetwork from "./images/infra/infra-network.jpg";
import infraInfraNoc from "./images/infra/infra-noc.jpg";
import infraInfraSecurity from "./images/infra/infra-security.jpg";
import customerSuccessHealthcareAi from "./images/customer-success/healthcare-ai.webp";
import infraLogosDell from "./images/infra/logos/dell.svg";
import infraLogosHp from "./images/infra/logos/hp.svg";
import infraLogosCisco from "./images/infra/logos/cisco.svg";
import infraLogosMicrosoft from "./images/infra/logos/microsoft.svg";
import infraLogosAws from "./images/infra/logos/aws.svg";
import infraLogosOracle from "./images/infra/logos/oracle.svg";
import infraLogosSap from "./images/infra/logos/sap.svg";
import infraLogosSalesforce from "./images/infra/logos/salesforce.svg";
import infraLogosOdoo from "./images/infra/logos/odoo.svg";
import infraLogosZoho from "./images/infra/logos/zoho.svg";
import gisBentoGis01 from "./images/gis-bento/gis-01.webp";
import gisBentoGis02 from "./images/gis-bento/gis-02.webp";
import gisBentoGis03 from "./images/gis-bento/gis-03.webp";
import gisBentoGis04 from "./images/gis-bento/gis-04.webp";
import gisBentoGis05 from "./images/gis-bento/gis-05.webp";
import gisBentoGis06 from "./images/gis-bento/gis-06.webp";
import gisBentoGis07 from "./images/gis-bento/gis-07.webp";
import gisBentoGis08 from "./images/gis-bento/gis-08.webp";
import gisBentoGis09 from "./images/gis-bento/gis-09.webp";
import gisBentoGis10 from "./images/gis-bento/gis-10.webp";
import productsDravyaOLaptop from "./images/products/dravya-o-laptop.webp";
import productsMeetatimeLaptop from "./images/products/meetatime-laptop.webp";
import productsPeopleOLaptop from "./images/products/people-o-laptop.webp";
import productsSalesOLaptop from "./images/products/sales-o-laptop.webp";
import productsVimsOLaptop from "./images/products/vims-o-laptop.webp";
import erpOracleAiAutomation from "./images/erp/oracle-ai-automation.webp";
import erpOracleHero3d from "./images/erp/oracle-hero-3d.webp";
import erpOraclePlatforms from "./images/erp/oracle-platforms.webp";
import erpOracleServices3d from "./images/erp/oracle-services-3d.webp";
import erpOracleWhyOasys from "./images/erp/oracle-why-oasys.webp";
import deploymentArchitect from "./images/deployment/architect.webp";
import deploymentBuild from "./images/deployment/build.webp";
import deploymentDeploy from "./images/deployment/deploy.webp";
import deploymentDiscover from "./images/deployment/discover.webp";
import deploymentIntegrate from "./images/deployment/integrate.webp";
import deploymentOptimize from "./images/deployment/optimize.webp";
import deploymentValidate from "./images/deployment/validate.webp";
import cyberWhyOasysHq from "./images/cybersecurity/why-oasys-hq.webp";
import contactHeroCampus4k from "./images/contact/hero-campus-4k.webp";
import blogArchitectureLens from "./images/blog/architecture-lens.webp";
import cybersecurityLifecycle01Assessment from "./images/cybersecurity/lifecycle-01-assessment.webp";
import cybersecurityLifecycle02Testing from "./images/cybersecurity/lifecycle-02-testing.webp";
import cybersecurityLifecycle03Hardening from "./images/cybersecurity/lifecycle-03-hardening.webp";
import cybersecurityLifecycle04Monitoring from "./images/cybersecurity/lifecycle-04-monitoring.webp";
import cybersecurityThreatDashboard from "./images/cybersecurity/threat-dashboard.jpg";
import deploymentAssess from "./images/deployment/assess.webp";
import conceptToProductionThumb01Concept from "./images/concept-to-production/thumb_01_concept.jpg";
import conceptToProductionThumb02Engineering from "./images/concept-to-production/thumb_02_engineering.jpg";
import conceptToProductionThumb03Testing from "./images/concept-to-production/thumb_03_testing.jpg";
import conceptToProductionThumb04Manufacturing from "./images/concept-to-production/thumb_04_manufacturing.jpg";
import conceptToProductionThumb05Scale from "./images/concept-to-production/thumb_05_scale.jpg";
import egovGovernanceSummitThumb from "./images/egov/governance-summit-thumb.webp";
import careersCareersHeroGlossy from "./images/careers/careers-hero-glossy.webp";
import careersHeroGemini4k from "./images/careers/hero-gemini-4k.webp";
import careersOasysTeamCollaboration from "./images/careers/oasys-team-collaboration.jpg";
import leadersLeader1Jpg from "./images/leaders/leader-1.jpg";
import leadersLeader2Jpg from "./images/leaders/leader-2.jpg";
import leadersLeader3Jpg from "./images/leaders/leader-3.jpg";
import leadersLeader4Jpg from "./images/leaders/leader-4.jpg";
import leadersLeader6Jpg from "./images/leaders/leader-6.jpg";
// @@registry-imports-end (insert new imports above this line)
import whitepapersWpIot from "./images/whitepapers/wp-iot.webp";

export const ASSETS = {
  "assets/images/ai-architecture-topology.webp": aiArchitectureTopology,
  "assets/images/ai-delivery-lifecycle.webp": aiDeliveryLifecycle,
  "assets/images/ai-governance-audit.webp": aiGovernanceAudit,
  "assets/images/blog/sovereign-ai-center.webp": blogSovereignAiCenter,
  "assets/images/case-studies/cs-01.webp": caseStudiesCs01,
  "assets/images/case-studies/cs-02.webp": caseStudiesCs02,
  "assets/images/case-studies/cs-03.webp": caseStudiesCs03,
  "assets/images/case-studies/cs-04.webp": caseStudiesCs04,
  "assets/images/case-studies/cs-05.webp": caseStudiesCs05,
  "assets/images/case-studies/cs-06.webp": caseStudiesCs06,
  "assets/images/case-studies/cs-07.webp": caseStudiesCs07,
  "assets/images/case-studies/cs-08.webp": caseStudiesCs08,
  "assets/images/case-studies/cs-09.webp": caseStudiesCs09,
  "assets/images/case-studies/cs-10.webp": caseStudiesCs10,
  "assets/images/case-studies/cs-11.webp": caseStudiesCs11,
  "assets/images/case-studies/cs-12.webp": caseStudiesCs12,
  "assets/images/csr/csr-blanket-01.webp": csrBlanket01,
  "assets/images/csr/csr-blanket-02.webp": csrBlanket02,
  "assets/images/csr/csr-blanket-03.webp": csrBlanket03,
  "assets/images/csr/csr-blanket-04.webp": csrBlanket04,
  "assets/images/csr/csr-blanket-05.webp": csrBlanket05,
  "assets/images/csr/csr-blanket-06.webp": csrBlanket06,
  "assets/images/csr/samples/food-1.svg": csrSamplesFood1,
  "assets/images/csr/samples/food-2.svg": csrSamplesFood2,
  "assets/images/csr/samples/food-3.svg": csrSamplesFood3,
  "assets/images/csr/samples/food-4.svg": csrSamplesFood4,
  "assets/images/csr/samples/cyclone-1.svg": csrSamplesCyclone1,
  "assets/images/csr/samples/cyclone-2.svg": csrSamplesCyclone2,
  "assets/images/csr/samples/cyclone-3.svg": csrSamplesCyclone3,
  "assets/images/csr/samples/cyclone-4.svg": csrSamplesCyclone4,
  "assets/images/contact/contact-hero-4k.jpg": contactContactHero4k,
  "assets/images/contact/office-glass-hq.jpg": contactOfficeGlassHq,
  "assets/images/leaders/leader-1.webp": leadersLeader1,
  "assets/images/leaders/leader-2.webp": leadersLeader2,
  "assets/images/leaders/leader-3.webp": leadersLeader3,
  "assets/images/leaders/leader-4.webp": leadersLeader4,
  "assets/images/leaders/leader-5.webp": leadersLeader5,
  "assets/images/leaders/leader-6.webp": leadersLeader6,
  "assets/images/leaders/core-integrity.jpg": leadersCoreIntegrity,
  "assets/images/careers/hero-sovereign-team-wide.webp": careersHeroSovereignTeamWide,
  "assets/images/contact/office-command-center.jpg": contactOfficeCommandCenter,
  "assets/images/contact/office-innovation-lab.jpg": contactOfficeInnovationLab,
  "assets/images/customer-success/gis-intelligence.webp": customerSuccessGisIntelligence,
  "assets/images/customer-success/manufacturing.webp": customerSuccessManufacturing,
  "assets/images/customer-success/smart-government.webp": customerSuccessSmartGovernment,
  "assets/images/cybersecurity/ai-threat-defense.jpg": cybersecurityAiThreatDefense,
  "assets/images/cybersecurity/cloud-security.jpg": cybersecurityCloudSecurity,
  "assets/images/cybersecurity/oasys-building-original.webp": cybersecurityOasysBuildingOriginal,
  "assets/images/cybersecurity/security-operations-center.jpg": cybersecuritySecurityOperationsCenter,
  "assets/images/cybersecurity/why-threat-analyst.webp": cybersecurityWhyThreatAnalyst,
  "assets/images/press-news/pr-02.webp": pressNewsPr02,
  "assets/images/press-news/pr-05.webp": pressNewsPr05,
  "assets/images/press-news/pr-06.webp": pressNewsPr06,
  "assets/images/press-news/pr-odisha-gov.webp": pressNewsPrOdishaGov,
  "assets/images/press-news/pr-odisha-transit.webp": pressNewsPrOdishaTransit,
  "assets/images/whitepapers/wp-ai.webp": whitepapersWpAi,
  "assets/images/whitepapers/wp-cloud.webp": whitepapersWpCloud,
  "assets/images/whitepapers/wp-erp.webp": whitepapersWpErp,
  "assets/images/whitepapers/wp-gis.webp": whitepapersWpGis,
  "assets/images/whitepapers/wp-hero.webp": whitepapersWpHero,
  "assets/images/whitepapers/wp-iot.webp": whitepapersWpIot,
  "assets/images/cybersecurity/industries/industry-banking.webp": cyberIndustriesBanking,
  "assets/images/cybersecurity/industries/industry-education.webp": cyberIndustriesEducation,
  "assets/images/cybersecurity/industries/industry-government.webp": cyberIndustriesGovernment,
  "assets/images/cybersecurity/industries/industry-healthcare.webp": cyberIndustriesHealthcare,
  "assets/images/cybersecurity/industries/industry-manufacturing.webp": cyberIndustriesManufacturing,
  "assets/images/cybersecurity/industries/industry-software.webp": cyberIndustriesSoftware,
  "assets/images/cybersecurity/cyber-monitoring-ai.jpg": cybersecurityCyberMonitoringAi,
  "assets/images/journey/journey-government.jpg": journeyJourneyGovernment,
  "assets/images/journey/journey-ai.jpg": journeyJourneyAi,
  "assets/images/journey/journey-city.jpg": journeyJourneyCity,
  "assets/images/journey/journey-dashboard.jpg": journeyJourneyDashboard,
  "assets/images/journey/journey-cloud.jpg": journeyJourneyCloud,
  "assets/images/ai-case-studies-preview.webp": aiCaseStudiesPreview,
  "assets/images/why-choose-oasys-ai-bg.webp": whyChooseOasysAiBg,
  "assets/images/iot/iot-hero.jpg": iotIotHero,
  "assets/images/iot/iot-irrigation.jpg": iotIotIrrigation,
  "assets/images/iot/iot-smart-city.jpg": iotIotSmartCity,
  "assets/images/iot/iot-scada.jpg": iotIotScada,
  "assets/images/iot/iot-fleet.jpg": iotIotFleet,
  "assets/images/iot/iot-edge.jpg": iotIotEdge,
  "assets/images/journey/journey-office.jpg": journeyJourneyOffice,
  "assets/images/infra/infra-hero.jpg": infraInfraHero,
  "assets/images/infra/infra-cloud.jpg": infraInfraCloud,
  "assets/images/infra/infra-datacenter.jpg": infraInfraDatacenter,
  "assets/images/infra/infra-network.jpg": infraInfraNetwork,
  "assets/images/infra/infra-noc.jpg": infraInfraNoc,
  "assets/images/infra/infra-security.jpg": infraInfraSecurity,
  "assets/images/customer-success/healthcare-ai.webp": customerSuccessHealthcareAi,
  "assets/images/infra/logos/dell.svg": infraLogosDell,
  "assets/images/infra/logos/hp.svg": infraLogosHp,
  "assets/images/infra/logos/cisco.svg": infraLogosCisco,
  "assets/images/infra/logos/microsoft.svg": infraLogosMicrosoft,
  "assets/images/infra/logos/aws.svg": infraLogosAws,
  "assets/images/infra/logos/oracle.svg": infraLogosOracle,
  "assets/images/infra/logos/sap.svg": infraLogosSap,
  "assets/images/infra/logos/salesforce.svg": infraLogosSalesforce,
  "assets/images/infra/logos/odoo.svg": infraLogosOdoo,
  "assets/images/infra/logos/zoho.svg": infraLogosZoho,
  "assets/images/gis-bento/gis-01.webp": gisBentoGis01,
  "assets/images/gis-bento/gis-02.webp": gisBentoGis02,
  "assets/images/gis-bento/gis-03.webp": gisBentoGis03,
  "assets/images/gis-bento/gis-04.webp": gisBentoGis04,
  "assets/images/gis-bento/gis-05.webp": gisBentoGis05,
  "assets/images/gis-bento/gis-06.webp": gisBentoGis06,
  "assets/images/gis-bento/gis-07.webp": gisBentoGis07,
  "assets/images/gis-bento/gis-08.webp": gisBentoGis08,
  "assets/images/gis-bento/gis-09.webp": gisBentoGis09,
  "assets/images/gis-bento/gis-10.webp": gisBentoGis10,
  "assets/images/products/dravya-o-laptop.webp": productsDravyaOLaptop,
  "assets/images/products/meetatime-laptop.webp": productsMeetatimeLaptop,
  "assets/images/products/people-o-laptop.webp": productsPeopleOLaptop,
  "assets/images/products/sales-o-laptop.webp": productsSalesOLaptop,
  "assets/images/products/vims-o-laptop.webp": productsVimsOLaptop,
  "assets/images/erp/oracle-ai-automation.webp": erpOracleAiAutomation,
  "assets/images/erp/oracle-hero-3d.webp": erpOracleHero3d,
  "assets/images/erp/oracle-platforms.webp": erpOraclePlatforms,
  "assets/images/erp/oracle-services-3d.webp": erpOracleServices3d,
  "assets/images/erp/oracle-why-oasys.webp": erpOracleWhyOasys,
  "assets/images/deployment/architect.webp": deploymentArchitect,
  "assets/images/deployment/build.webp": deploymentBuild,
  "assets/images/deployment/deploy.webp": deploymentDeploy,
  "assets/images/deployment/discover.webp": deploymentDiscover,
  "assets/images/deployment/integrate.webp": deploymentIntegrate,
  "assets/images/deployment/optimize.webp": deploymentOptimize,
  "assets/images/deployment/validate.webp": deploymentValidate,
  "assets/images/cybersecurity/why-oasys-hq.webp": cyberWhyOasysHq,
  "assets/images/contact/hero-campus-4k.webp": contactHeroCampus4k,
  "assets/images/blog/architecture-lens.webp": blogArchitectureLens,
  "assets/images/cybersecurity/lifecycle-01-assessment.webp": cybersecurityLifecycle01Assessment,
  "assets/images/cybersecurity/lifecycle-02-testing.webp": cybersecurityLifecycle02Testing,
  "assets/images/cybersecurity/lifecycle-03-hardening.webp": cybersecurityLifecycle03Hardening,
  "assets/images/cybersecurity/lifecycle-04-monitoring.webp": cybersecurityLifecycle04Monitoring,
  "assets/images/cybersecurity/threat-dashboard.jpg": cybersecurityThreatDashboard,
  "assets/images/deployment/assess.webp": deploymentAssess,
  "assets/images/concept-to-production/thumb_01_concept.jpg": conceptToProductionThumb01Concept,
  "assets/images/concept-to-production/thumb_02_engineering.jpg": conceptToProductionThumb02Engineering,
  "assets/images/concept-to-production/thumb_03_testing.jpg": conceptToProductionThumb03Testing,
  "assets/images/concept-to-production/thumb_04_manufacturing.jpg": conceptToProductionThumb04Manufacturing,
  "assets/images/concept-to-production/thumb_05_scale.jpg": conceptToProductionThumb05Scale,
  "assets/images/egov/governance-summit-thumb.webp": egovGovernanceSummitThumb,
  "assets/images/careers/careers-hero-glossy.webp": careersCareersHeroGlossy,
  "assets/images/careers/hero-gemini-4k.webp": careersHeroGemini4k,
  "assets/images/careers/oasys-team-collaboration.jpg": careersOasysTeamCollaboration,
  "assets/images/leaders/leader-1.jpg": leadersLeader1Jpg,
  "assets/images/leaders/leader-2.jpg": leadersLeader2Jpg,
  "assets/images/leaders/leader-3.jpg": leadersLeader3Jpg,
  "assets/images/leaders/leader-4.jpg": leadersLeader4Jpg,
  "assets/images/leaders/leader-6.jpg": leadersLeader6Jpg,
  // @@registry-entries-end (insert new entries above this line)
};

/** Resolve a JSON asset key to a URL. Unregistered "assets/..." keys fail loudly; any other string is returned as is. */
export function resolveAsset(src) {
  if (typeof src !== "string" || !src.startsWith("assets/")) return src;
  const url = ASSETS[src];
  if (url === undefined) throw new Error(`Unregistered asset: "${src}". Add it to src/assets/assetRegistry.js`);
  return url;
}
