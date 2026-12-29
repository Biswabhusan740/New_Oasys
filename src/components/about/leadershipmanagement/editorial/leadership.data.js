import p1 from "../../../../assets/images/leaders/leader-1.webp";
import p2 from "../../../../assets/images/leaders/leader-2.webp";
import p3 from "../../../../assets/images/leaders/leader-3.webp";
import p4 from "../../../../assets/images/leaders/leader-4.webp";
import p5 from "../../../../assets/images/leaders/leader-5.webp";
import p6 from "../../../../assets/images/leaders/leader-6.webp";
import valIntegrity from "../../../../assets/images/leaders/core-integrity.jpg";
import valExcellence from "../../../../assets/images/careers/hero-sovereign-team-wide.webp";
import valClientFocus from "../../../../assets/images/whitepapers/wp-hero.webp";
import valPublicService from "../../../../assets/images/csr/csr-blanket-01.webp";
import valTeamwork from "../../../../assets/images/contact/office-innovation-lab.jpg";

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

export const founderPlaceholderBio =
  "Founder biography will be added here once the approved profile copy is provided.";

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
const ph = (n, name, designation, category, image) => ({
  id: `placeholder-${n}`, name, designation, category, image,
  imageAlt: `Portrait of ${name}, ${designation}`, order: n,
});
export const placeholderLeaders = [
  ph(1, "Founder Name", "Founder & Managing Director", "founder", p1),
  ph(2, "Co-Founder Name", "Co-Founder & Director", "founder", p2),
  ph(3, "Executive Name 1", "Director", "executive", p3),
  ph(4, "Executive Name 2", "Head of Operations", "executive", p4),
  ph(5, "Team Member 1", "Manager", "management", p5),
  ph(6, "Team Member 2", "Manager", "management", p6),
];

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
    hero: { headline: l.hero?.headline || "Leadership", statement: a.hero?.subcopy || l.hero?.subcopy || "" },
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
const VALUE_IMAGE = {
  "Integrity & Trust": valIntegrity,
  "Excellence & Innovation": valExcellence,
  "Client Focus": valClientFocus,
  "Public Service": valPublicService,
  "Teamwork & Collaboration": valTeamwork,
};

const LEADER_BIOS = {
  "Manmohan Mishra":
    "Leading enterprise technology strategy, scalable engineering delivery, and modern digital platforms across client engagements.",
  "Sunyasis Mohanty":
    "Driving enterprise technology transformation and large-scale SAP/ERP delivery with a focus on operational efficiency and business impact.",
  "Prabhat Kumar Mohanty":
    "Guiding enterprise sales strategy, strategic partnerships, and long-term client growth across key markets.",
  "Bikram Kumar Samal":
    "Leading business development and enterprise client relationships to expand OASYS technology programs and partnerships.",
  "Deviprasad Pradhan":
    "Supporting revenue growth, public-sector outreach, and strategic enterprise opportunities across regional accounts.",
  "Abhiram Pradhan":
    "Driving consultative sales, solution alignment, and client acquisition across government and enterprise sectors.",
  "Sweety Pattnaik":
    "Shaping people strategy, organizational culture, and talent programs that support high-performing teams at OASYS.",
  "Prasanna Mohanty":
    "Overseeing enterprise IT infrastructure, cloud readiness, network resilience, and reliable operations across deployments.",
  "Avijit Nandi":
    "Streamlining delivery operations, governance processes, and cross-functional execution for consistent client outcomes.",
  "Sidharth Sankar Acharya":
    "Driving operational excellence, resource coordination, and dependable execution across multi-team enterprise programs.",
  "Bipin Bhiri Ojha":
    "Managing core IT systems, security standards, and technical enablement supporting internal teams and delivery environments.",
  "Soubhagaya Kumar Bal":
    "Leading product engineering roadmaps and end-to-end delivery quality from architecture through production launch.",
  "Samanta Bhadra Sahu":
    "Translating business needs into structured functional requirements and clear technical workflows for enterprise solutions.",
  "Suniti Padhi":
    "Managing vendor coordination, sourcing workflows, and procurement operations that keep delivery schedules on track.",
  "Jitesh Jena":
    "Coordinating project timelines, stakeholder alignment, and smooth enterprise rollouts across client sites.",
  "Rakesh Kumar Das":
    "Leading proposal strategy, technical bid documentation, and compliance readiness for strategic tenders and RFPs.",
  "Subrat Swain":
    "Shaping brand positioning, digital communications, and marketing initiatives that connect OASYS with enterprise audiences.",
  "Karan Verma":
    "Designing resilient, scalable enterprise architectures aligned with client goals, security standards, and performance needs.",
  "Lopamudra Bharati":
    "Coordinating bid responses, solution documentation, and cross-team reviews to deliver strong, timely proposals.",
  "Deepti Dash":
    "Connecting OASYS with skilled engineering and domain professionals through thoughtful, candidate-focused hiring.",
  "Jitendra Patro":
    "Driving end-to-end recruitment, talent pipelines, and hiring operations across technology and delivery teams.",
};

export const FOUNDER_SCENES = {};
export const sceneOf = (f) => FOUNDER_SCENES[(f?.name || "").split(" ")[0].toLowerCase()];
