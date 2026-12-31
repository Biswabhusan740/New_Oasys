import { getCollectionItems } from "../services/content/collectionContent";
import { resolveAsset } from "../assets/assetRegistry";
/**
 * src/data/blog.js
 * Technical thinking, field observations and documented outcomes from Oasys practitioners.
 */


// Records live in content/collections/blogs.json; images are asset keys resolved here.
export const BLOG_POSTS = getCollectionItems("blogs").map((post) => ({ ...post, image: resolveAsset(post.image) }));

export const BLOG_CATEGORIES = [
  "All",
  "Artificial Intelligence",
  "Cybersecurity",
  "Digital Transformation",
  "Cloud",
  "E-Governance",
  "Enterprise Solutions",
];
