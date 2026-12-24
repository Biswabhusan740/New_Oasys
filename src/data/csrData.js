import food1 from "../assets/images/csr/samples/food-1.svg";
import food2 from "../assets/images/csr/samples/food-2.svg";
import food3 from "../assets/images/csr/samples/food-3.svg";
import food4 from "../assets/images/csr/samples/food-4.svg";
import cyclone1 from "../assets/images/csr/samples/cyclone-1.svg";
import cyclone2 from "../assets/images/csr/samples/cyclone-2.svg";
import cyclone3 from "../assets/images/csr/samples/cyclone-3.svg";
import cyclone4 from "../assets/images/csr/samples/cyclone-4.svg";
import blanket01 from "../assets/images/csr/csr-blanket-01.webp";
import blanket02 from "../assets/images/csr/csr-blanket-02.webp";
import blanket03 from "../assets/images/csr/csr-blanket-03.webp";
import blanket04 from "../assets/images/csr/csr-blanket-04.webp";
import blanket05 from "../assets/images/csr/csr-blanket-05.webp";
import blanket06 from "../assets/images/csr/csr-blanket-06.webp";

// Drop photographs into these folders and they appear on the page automatically
// (sorted by file name, first = lead photo). No code change needed.
const fromFolder = (files, id, title) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], i) => ({
      id: `${id}-img-${i + 1}`,
      src,
      alt: `${title} — photograph ${i + 1}`,
      order: i + 1,
    }));
// Sample illustrations shown only until real photographs are added to the folders below.
const sampleImages = (srcs, id, title) =>
  srcs.map((src, i) => ({
    id: `${id}-sample-${i + 1}`,
    src,
    alt: `Sample illustration for ${title}`,
    order: i + 1,
  }));
const foodSamples = sampleImages([food1, food2, food3, food4], "csr-2026-02", "Food Distribution through Saradhana");
const cycloneSamples = sampleImages([cyclone1, cyclone2, cyclone3, cyclone4], "csr-2026-03", "Cyclone Relief Distribution");
const foodFiles = import.meta.glob(
  "../assets/images/csr/food-distribution/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);
const cycloneFiles = import.meta.glob(
  "../assets/images/csr/cyclone-relief/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);

/**
 * CMS-ready CSR archive dataset.
 *
 * Schema matches backend/CMS editable fields:
 * - id: string
 * - title: string
 * - date: string (ISO YYYY-MM-DD or null)
 * - dateLabel: string (optional display label)
 * - year: number
 * - location: string (optional)
 * - description: string
 * - images: Array<{ id, src, alt, order }>
 * - displayOrder: number
 * - published: boolean
 * - createdAt: string (ISO)
 * - updatedAt: string (ISO)
 *
 * Note: Entries and photographs below are illustrative archive placeholders
 * ready to be replaced directly with live CMS records. No beneficiary counts,
 * dates, or corporate achievements have been fabricated.
 */
export const CSR_EVENTS_ARCHIVE = [
  {
    id: "csr-2026-01",
    title: "Winter Blanket Distribution",
    date: null,
    dateLabel: "",
    year: 2026,
    location: "Odisha",
    description:
      "Oasys Tech Solutions distributed warm woollen blankets to individuals and families during the winter season.",
    displayOrder: 1,
    published: true,
    createdAt: "2026-12-01T00:00:00Z",
    updatedAt: "2026-12-01T00:00:00Z",
    images: [
      {
        id: "csr-2026-01-img-1",
        src: blanket01,
        alt: "Volunteers handing warm woollen blankets to community elders during a winter morning outreach in Odisha",
        order: 1,
      },
      {
        id: "csr-2026-01-img-2",
        src: blanket02,
        alt: "Stacks of folded winter blankets arranged neatly on a distribution table prior to the community drive",
        order: 2,
      },
      {
        id: "csr-2026-01-img-3",
        src: blanket03,
        alt: "Team member offering a wrapped woollen blanket to a senior community member outdoors",
        order: 3,
      },
      {
        id: "csr-2026-01-img-4",
        src: blanket04,
        alt: "Community courtyard organized for orderly morning blanket distribution",
        order: 4,
      },
      {
        id: "csr-2026-01-img-5",
        src: blanket05,
        alt: "Volunteers preparing winter blanket bundles inside a sunlit community hall",
        order: 5,
      },
      {
        id: "csr-2026-01-img-6",
        src: blanket06,
        alt: "Colleagues conversing warmly with local community elders following the winter outreach",
        order: 6,
      },
    ],
  },
  {
    id: "csr-2026-02",
    title: "Food Distribution through Saradhana",
    date: null,
    dateLabel: "",
    year: 2026,
    location: "",
    description:
      "Community food distribution activity coordinated through Saradhana.",
    displayOrder: 2,
    published: true,
    createdAt: "2026-12-01T00:00:00Z",
    updatedAt: "2026-12-01T00:00:00Z",
    images: (() => { const r = fromFolder(foodFiles, "csr-2026-02", "Food Distribution through Saradhana"); return r.length ? r : foodSamples; })(),
  },
  {
    id: "csr-2026-03",
    title: "Cyclone Relief Distribution",
    date: null,
    dateLabel: "",
    year: 2026,
    location: "",
    description:
      "Essential relief material distribution supporting affected communities.",
    displayOrder: 3,
    published: true,
    createdAt: "2026-12-01T00:00:00Z",
    updatedAt: "2026-12-01T00:00:00Z",
    images: (() => { const r = fromFolder(cycloneFiles, "csr-2026-03", "Cyclone Relief Distribution"); return r.length ? r : cycloneSamples; })(),
  },
  {
    id: "csr-2025-01",
    title: "Community Outreach Initiative",
    date: null,
    dateLabel: "",
    year: 2025,
    location: "",
    description:
      "Our team's community work during 2025.",
    displayOrder: 1,
    published: true,
    createdAt: "2025-12-01T00:00:00Z",
    updatedAt: "2025-12-01T00:00:00Z",
    images: [],
  },
  {
    id: "csr-2024-01",
    title: "Annual Welfare Activity Archive",
    date: null,
    dateLabel: "",
    year: 2024,
    location: "",
    description:
      "Our team's community work during 2024.",
    displayOrder: 1,
    published: true,
    createdAt: "2024-12-01T00:00:00Z",
    updatedAt: "2024-12-01T00:00:00Z",
    images: [],
  },
];

/**
 * Groups published CSR events by year in descending chronological order,
 * hiding empty years automatically and sorting events by displayOrder.
 */
export function groupPublishedCsrEventsByYear(events = []) {
  const map = new Map();

  events
    .filter((ev) => ev && ev.published && Number.isFinite(Number(ev.year)))
    .forEach((ev) => {
      const year = Number(ev.year);
      if (!map.has(year)) map.set(year, []);
      map.get(year).push(ev);
    });

  const years = Array.from(map.keys()).sort((a, b) => b - a);
  const grouped = {};

  years.forEach((year) => {
    grouped[year] = map
      .get(year)
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  });

  return { years, grouped };
}
