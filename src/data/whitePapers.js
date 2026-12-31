import { getCollectionItems } from "../services/content/collectionContent";
import { resolveAsset } from "../assets/assetRegistry";

export const WHITE_PAPER_HERO_IMAGE = resolveAsset("assets/images/whitepapers/wp-hero.webp");

export const WHITE_PAPER_TOPICS = [
  "All topics",
  "Geospatial & GIS",
  "Artificial Intelligence",
  "Enterprise ERP",
  "Internet of Things",
  "Cloud",
  "Cybersecurity",
];

// Records live in content/collections/white-papers.json (id = slug); cover images are asset keys resolved here.
export const WHITE_PAPERS = getCollectionItems("white-papers").map((paper) => ({ ...paper, coverImage: resolveAsset(paper.coverImage) }));

export function getWhitePaperBySlug(slug) {
  return WHITE_PAPERS.find((wp) => wp.slug === slug) || null;
}
