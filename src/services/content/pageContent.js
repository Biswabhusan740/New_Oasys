/**
 * Synchronous access to page JSON (content/pages/{company,products,services}/*.json).
 *
 * Same idea as collectionContent.js: page components are route-level lazy chunks, so importing this module from them
 * bundles the page JSON into the route chunk instead of the main bundle. Company, product and service pages are globbed;
 * widen the glob as later batches migrate other categories. A future API provider replaces these reads with
 * contentService.getPage plus loading states.
 */
const files = import.meta.glob("../../content/pages/{company,products,services}/*.json", { eager: true, import: "default" });

export function getPageSync(pageId) {
  const hit = Object.entries(files).find(([, data]) => data.pageId === pageId);
  if (!hit) throw new Error(`Content not found: page "${pageId}"`);
  return hit[1];
}

/** Returns the section with the given id from a page document (or throws, so a typo cannot silently render nothing). */
export function getSection(page, id) {
  const s = page.sections.find((x) => x.id === id);
  if (!s) throw new Error(`Section "${id}" not found in page "${page.pageId}"`);
  return s.content;
}
