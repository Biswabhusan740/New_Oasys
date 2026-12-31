/**
 * Normalises content coming from a provider into the shape components consume.
 *
 * Local JSON files already use the normalised shape, so they pass through unchanged.
 * Legacy CMS responses (src/data/cms/* and the Spring Boot /api/v1/pages/public/* contract)
 * are registered here, per page id, as they are migrated. Existing API contracts are NOT changed:
 * `api/` keeps serving them exactly as before; adapters only translate for the content layer.
 */
const pageAdapters = {};

/** Register a translator for a legacy API response: (rawResponse) => normalised page JSON. */
export function registerPageAdapter(pageId, fn) {
  pageAdapters[pageId] = fn;
}

export function normalizePage(pageId, raw) {
  const fn = pageAdapters[pageId];
  return fn ? fn(raw) : raw;
}

export const normalizeCollection = (_name, raw) => raw;
export const normalizeGlobal = (_name, raw) => raw;
