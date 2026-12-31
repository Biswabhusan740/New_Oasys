/**
 * Synchronous access to collection JSON (content/collections/*.json).
 *
 * Why separate from contentService.getCollection (async, lazy): the listing/detail pages and their derived data
 * modules read records at module load, and rendering them must not flash an empty state. Importing this file from a
 * route-level module bundles the collection into that route's chunk instead of the main bundle (contentService
 * itself is in the main bundle and must stay small). A future API provider replaces these reads with
 * contentService.getCollection plus loading states.
 */
const files = import.meta.glob("../../content/collections/*.json", { eager: true, import: "default" });

export function getCollectionSync(name) {
  const data = files[`../../content/collections/${name}.json`];
  if (!data) throw new Error(`Content not found: collection "${name}"`);
  return data;
}

export const getCollectionItems = (name) => getCollectionSync(name).items;
