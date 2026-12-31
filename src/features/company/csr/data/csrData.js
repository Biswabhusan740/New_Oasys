import { getSection } from "@/services/content/pageContent";
import page_csr from "@/content/pages/company/csr.json";
import { resolveAsset } from "@/assets/assetRegistry";

// Drop photographs into these folders and they appear on the page automatically
// (sorted by file name, first = lead photo). No code change needed. The folder-to-story mapping lives in
// content/pages/company/csr.json (imageDropFolders); when a folder is empty the story keeps the images listed in the JSON.
const folderFiles = {
  "food-distribution": import.meta.glob(
    "../../../../assets/images/csr/food-distribution/*.{jpg,jpeg,png,webp}",
    { eager: true, import: "default" }
  ),
  "cyclone-relief": import.meta.glob(
    "../../../../assets/images/csr/cyclone-relief/*.{jpg,jpeg,png,webp}",
    { eager: true, import: "default" }
  ),
};
const fromFolder = (files, id, title) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src], i) => ({
      id: `${id}-img-${i + 1}`,
      src,
      alt: `${title} — photograph ${i + 1}`,
      order: i + 1,
    }));

const csr = getSection(page_csr, "csr-stories");

/**
 * CMS-ready CSR archive: the records live in content/pages/company/csr.json (sections[csr-stories].events).
 * Field contract: id, title, date, dateLabel, year, location, description, images[{id,src,alt,order}],
 * displayOrder, published, createdAt, updatedAt.
 */
export const CSR_EVENTS_ARCHIVE = csr.events.map((ev) => {
  const folder = csr.imageDropFolders[ev.id];
  const dropped = folder ? fromFolder(folderFiles[folder], ev.id, ev.title) : [];
  return {
    ...ev,
    images: dropped.length ? dropped : ev.images.map((img) => ({ ...img, src: resolveAsset(img.src) })),
  };
});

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
