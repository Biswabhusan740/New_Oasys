import { resolveAsset } from "../../../../assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_leadership_management from "@/content/pages/company/leadership-management.json";

// Leadership copy that is not part of the CMS response (founder placeholder, fallback team, biographies, value images)
// lives in content/pages/company/leadership-management.json (section "leadership-management-fallback").
const fallback = getSection(page_leadership_management, "leadership-management-fallback");

/**
 * Leader shape (API / CMS compatible):
 *   { id, name, designation, category, image, imageAlt, biography?, order, linkedin? }
 * category: "founder" | "mentor" | "executive" | "management"
 */
export const CATEGORIES = ["founder", "mentor", "executive", "management"];

/* The two founders, as confirmed for this project. Everyone else is placed by
 * category (if the CMS provides one) or by the designation rule below. */
const FOUNDER_NAMES = [/pradeepta/i, /manini/i];
/* Designations treated as executive leadership. Anything else → management.
 * This is a presentation rule, easy to replace once the CMS carries a category. */
const EXECUTIVE_ROLE = /\b(director|vp|avp|head|general manager)\b/i;

export const founderPlaceholderBio = fallback.founderPlaceholderBio;

export function categorize(c) {
  const declared = String(c.category || "").toLowerCase();
  if (CATEGORIES.includes(declared)) return declared;
  if (FOUNDER_NAMES.some((rx) => rx.test(c.name || ""))) return "founder";
  if (EXECUTIVE_ROLE.test(c.role || c.designation || "")) return "executive";
  return "management";
}

/** Map a CMS LEADER_CARD component to the Leader shape. */
export const leaderFromCms = (c, i = 0) => {
  const designation = String(c.role || c.designation || "").trim();
  const category = categorize(c);
  return {
    id: `cms-${c.id ?? i}`,
    name: String(c.name).trim(),
    designation,
    category,
    image: c.image || c.imageUrl,
    imageAlt: `Portrait of ${String(c.name).trim()}, ${designation}`,
    biography: c.biography || c.description || LEADER_BIOS[String(c.name || "").trim()] || undefined,
    order: c.displayOrder ?? i,
    linkedin: c.linkedin || undefined,
  };
};

/** Placeholder fallback — only used when the CMS returns nothing. */
const ph = ({ n, name, designation, category, image }) => ({
  id: `placeholder-${n}`, name, designation, category, image: resolveAsset(image),
  imageAlt: `Portrait of ${name}, ${designation}`, order: n,
});
export const placeholderLeaders = fallback.placeholderLeaders.map(ph);

/** Small (360px) thumbnail for decorative strips/walls; falls back to the full image. */
export const thumbOf = (src) =>
  typeof src === "string" && src.includes("/assets/cms/") && !src.includes("/thumbs/")
    ? src.replace("/assets/cms/", "/assets/cms/thumbs/")
    : src;

/** Approved CMS copy → the shape the story chapters render. Missing sections simply don't render. */
const clean = (t) => (typeof t === "string" ? t.replace(/^[\s"“”]+/, "").trim() : "");
export function buildContent(about, lead) {
  const a = about || {}, l = lead || {};
  const items = (s) => (s?.components || []).filter((c) => c && c.status !== 0).sort((x, y) => (x.displayOrder || 0) - (y.displayOrder || 0));
  const vis = (a.ourStory?.components || []).find((c) => /vision/i.test(c?.title || ""));
  return {
    hero: { headline: l.hero?.headline || fallback.heroHeadlineFallback, statement: a.hero?.subcopy || l.hero?.subcopy || "" },
    story: a.ourStory?.paragraph ? { title: a.ourStory.title, paragraph: clean(a.ourStory.paragraph) } : null,
    vision: vis?.description ? { title: vis.title, text: clean(vis.description) } : null,
    mission: undefined, // no approved Mission statement exists yet
    values: a.coreValues ? {
      heading: a.coreValues.heading, sub: clean(a.coreValues.subcopy),
      items: items(a.coreValues).map((c, i) => ({ n: c.number || String(i + 1).padStart(2, "0"), title: c.title, desc: clean(c.description), image: VALUE_IMAGE[c.title] || c.image })),
    } : null,
    think: l.howWeThink ? {
      title: `${l.howWeThink.title} ${l.howWeThink.blueTitle}`.trim(), sub: clean(l.howWeThink.subTitle),
      items: items(l.howWeThink).map((c) => ({ title: c.title, sub: c.sub, text: clean(c.text) })),
    } : null,
    flow: l.decisionFramework ? {
      title: `${l.decisionFramework.title} ${l.decisionFramework.blueTitle}`.trim(), sub: clean(l.decisionFramework.subTitle),
      steps: items(l.decisionFramework).map((c) => ({ label: c.label, desc: c.desc })),
    } : null,
    closing: l.finalCta ? {
      title: l.finalCta.title, blue: l.finalCta.blueTitle, text: clean(l.finalCta.subTitle),
      link: l.finalCta.buttonLink, button: l.finalCta.buttonText,
    } : null,
  };
}

/**
 * Optional documentary background per founder (key = lowercase first name).
 * Drop authentic event photographs (2560×1440 WebP, no text baked in) in /public/leadership/scenes/
 * and register them here, e.g.  pradeepta: "/leadership/scenes/pradeepta.webp".
 * Until a photo exists the hero uses the real team portraits as the "crowd".
 */
/**
 * The CMS attaches one approved image to each core value, but their order does not follow the titles
 * (e.g. the handshake sits on "Excellence"). This pairs the same approved CMS assets by meaning;
 * unlisted titles fall back to the CMS-assigned image.
 */
const VALUE_IMAGE = Object.fromEntries(Object.entries(fallback.valueImages).map(([k, v]) => [k, resolveAsset(v)]));

const LEADER_BIOS = fallback.biographies;

export const FOUNDER_SCENES = {};
export const sceneOf = (f) => FOUNDER_SCENES[(f?.name || "").split(" ")[0].toLowerCase()];
