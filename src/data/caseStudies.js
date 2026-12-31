import { getCollectionItems } from "../services/content/collectionContent";
import { resolveAsset } from "../assets/assetRegistry";
/**
 * src/data/caseStudies.js
 * Documented engineering outcomes with named clients, measured results and technical specifics.
 * Uses ultra-realistic, high-resolution enterprise photography.
 */


// Records live in content/collections/case-studies.json; images are asset keys resolved here.
export const CASE_STUDIES = getCollectionItems("case-studies").map((study) => ({ ...study, image: resolveAsset(study.image) }));

export const SECTORS = [
  "All",
  "AI & Vision",
  "Enterprise ERP & SAP",
  "E-Governance",
  "Cloud & Infrastructure",
  "Cybersecurity & PSU",
  "IoT & Telematics"
];
