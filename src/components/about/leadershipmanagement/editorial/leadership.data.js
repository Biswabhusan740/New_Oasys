import p1 from "../../../../assets/images/leaders/leader-1.webp";
import p2 from "../../../../assets/images/leaders/leader-2.webp";
import p3 from "../../../../assets/images/leaders/leader-3.webp";
import p4 from "../../../../assets/images/leaders/leader-4.webp";
import p5 from "../../../../assets/images/leaders/leader-5.webp";
import p6 from "../../../../assets/images/leaders/leader-6.webp";
import p7 from "../../../../assets/images/leaders/leader-7.webp";
import p8 from "../../../../assets/images/leaders/leader-8.webp";

/**
 * PLACEHOLDER CONTENT — replace with approved OASYS leadership data.
 * Shapes:
 *   Leader          { id, name, designation, image, imageAlt, biography?, background?, linkedin? }
 *   LeadershipGroup { id, title, members: Leader[] }
 */
const PLACEHOLDER_BIO =
  "Placeholder biography. Actual leadership information will be integrated after design approval.";
const PLACEHOLDER_BACKGROUND =
  "Placeholder professional background. Replace with approved career highlights.";

const make = (n, image, designation) => ({
  id: `leader-${n}`,
  name: `Leader Name ${n}`,
  designation,
  image,
  imageAlt: `Portrait of Leader Name ${n}, ${designation}`,
  biography: PLACEHOLDER_BIO,
  background: PLACEHOLDER_BACKGROUND,
});

export const leadershipHero = {
  heading: "The people behind OASYS.",
  intro: "Placeholder introduction. Final copy will follow once the experience is approved.",
};

export const leadershipGroups = [
  {
    id: "board-executive",
    title: "Board & Executive Team",
    members: [
      make(1, p1, "Chief Executive Officer"),
      make(2, p2, "Managing Director"),
      make(3, p3, "Chief Operating Officer"),
      make(4, p4, "Chief Financial Officer"),
    ],
  },
  {
    id: "business-leadership",
    title: "Business Leadership",
    members: [
      make(5, p5, "Head of Enterprise Solutions"),
      make(6, p6, "Head of Government Business"),
      make(7, p7, "Head of Customer Success"),
      make(8, p8, "Head of Partnerships"),
      make(9, p3, "Head of Delivery"),
      make(10, p1, "Head of People"),
    ],
  },
  {
    id: "technology-leadership",
    title: "Technology Leadership",
    members: [
      make(11, p4, "Chief Technology Officer"),
      make(12, p2, "Head of Cloud & Infrastructure"),
      make(13, p6, "Head of Cybersecurity"),
      make(14, p7, "Head of Product Engineering"),
    ],
  },
];

/** Six portraits for the hero composition, drawn from the directory data. */
export const heroPortraits = leadershipGroups
  .flatMap((g) => g.members)
  .slice(0, 6);

/** Map a CMS LEADER_CARD component to the Leader shape. */
export const leaderFromCms = (c) => {
  const role = String(c.role || "").trim();
  return {
    id: `cms-${c.id ?? c.name}`,
    name: c.name,
    designation: role,
    image: c.image || c.imageUrl,
    imageAlt: `Portrait of ${c.name}, ${role}`,
    biography: c.biography || c.description || undefined,
    background: c.background || undefined,
    linkedin: c.linkedin || undefined,
  };
};

/** PLACEHOLDER founder copy — replace with approved biography. */
export const founderPlaceholderBio =
  "Placeholder biography. Approved founder profile copy will be integrated in the next iteration.";
