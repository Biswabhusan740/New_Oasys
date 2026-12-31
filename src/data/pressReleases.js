import { getCollectionItems } from "../services/content/collectionContent";
import { resolveAsset } from "../assets/assetRegistry";
/**
 * src/data/pressReleases.js
 * Company announcements: project wins, government partnerships, certification milestones, leadership appointments.
 */


// Records live in content/collections/press-releases.json; images are asset keys resolved here.
export const PRESS_RELEASES = getCollectionItems("press-releases").map((release) => ({ ...release, image: resolveAsset(release.image) }));

export const MEDIA_CONTACT = {
  office: "Oasys Press & Communications Office",
  name: "Priyadarshini Dash",
  title: "Head of Communications & Public Affairs",
  email: "press@oasystspl.com",
  phone: "+91 (0674) 230-0199",
  address: "Oasys Towers, Infocity Avenue, Chandaka Industrial Estate, Bhubaneswar, Odisha 751024",
  boilerplate: [
    "Oasys Tech Solutions Pvt. Ltd. is an Indian technology company delivering cloud infrastructure, e-governance portals, custom enterprise software, and AI solutions for public departments, universities, and businesses.",
    "Founded in 2012 and headquartered in Bhubaneswar, Oasys focuses on reliable engineering, strong data security, and dependable systems built for large-scale public use.",
  ],
};
