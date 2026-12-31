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
};

/** Resolve a JSON asset key to a URL. Unregistered "assets/..." keys fail loudly; any other string is returned as is. */
export function resolveAsset(src) {
  if (typeof src !== "string" || !src.startsWith("assets/")) return src;
  const url = ASSETS[src];
  if (url === undefined) throw new Error(`Unregistered asset: "${src}". Add it to src/assets/assetRegistry.js`);
  return url;
}
