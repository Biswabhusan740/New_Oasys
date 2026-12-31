import { getCollectionItems } from "../services/content/collectionContent";
import { resolveAsset } from "../assets/assetRegistry";
/**
 * src/data/webinars.js
 * Technical practitioner sessions: live deep dives and on-demand recordings.
 */


export const WEBINAR_CATEGORIES = [
  "All Categories",
  "Artificial Intelligence",
  "Cybersecurity",
  "Cloud & Infrastructure",
  "Digital Transformation",
  "Enterprise ERP",
];

// Records live in content/collections/webinars.json; images are asset keys resolved here.
export const WEBINARS = getCollectionItems("webinars").map((webinar) => ({ ...webinar, thumbnail: resolveAsset(webinar.thumbnail) }));

export const SPEAKERS = [
  {
    name: "Alok Mishra",
    role: "Lead AI Architect",
    practice: "Artificial Intelligence",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Priyanka Sen",
    role: "Principal Security Engineer",
    practice: "Cybersecurity & Zero-Trust",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Debashish Roy",
    role: "Geospatial Engineering Lead",
    practice: "GIS & Digital Twins",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Sunita Patra",
    role: "IoT Systems Architect",
    practice: "Cloud & Edge Infrastructure",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=160&auto=format&fit=crop&q=80",
  },
  {
    name: "Tapan Mohanty",
    role: "Head of Engineering Quality",
    practice: "CMMI-DEV Level 5 & QMS",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&auto=format&fit=crop&q=80",
  },
];
