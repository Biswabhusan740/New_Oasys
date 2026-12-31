/**
 * Synchronous access to page JSON (content/pages/<category>/*.json).
 *
 * Page components import their own JSON directly (e.g. `import page from "@/content/pages/services/cloud-computing.json"`)
 * so Vite places the content in that page's own lazy route chunk: opening one page never downloads another page's content.
 * (An earlier version aggregated every page through one eager import.meta.glob, which made every route chunk import all
 * others; do not reintroduce that.) A future API provider replaces these reads with contentService.getPage plus loading states.
 */

/** Returns the content object of the section with the given id (throws, so a typo cannot silently render nothing). */
export function getSection(page, id) {
  const s = page.sections.find((x) => x.id === id);
  if (!s) throw new Error(`Section "${id}" not found in page "${page.pageId}"`);
  return s.content;
}
