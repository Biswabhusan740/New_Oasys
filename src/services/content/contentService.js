import { localContentProvider } from "./localContentProvider";
import { createApiContentProvider } from "./apiContentProvider";
import { normalizePage, normalizeCollection, normalizeGlobal } from "./contentAdapter";

/**
 * Single entry point for editorial content.
 *
 *   const page = await getPage("cloud-computing");   // pages/services/cloud-computing.json
 *   const blogs = await getCollection("blogs");      // collections/blogs.json
 *   const footer = await getGlobal("footer");        // global/footer.json
 *
 * Source is chosen by VITE_CONTENT_SOURCE ("local" is the default). Switching to a CMS backend later is a
 * provider change only: components keep calling getPage / getCollection / getGlobal.
 */
const provider = import.meta.env.VITE_CONTENT_SOURCE === "api" ? createApiContentProvider() : localContentProvider;

const cache = new Map();
const memo = (key, load) => {
  if (!cache.has(key)) cache.set(key, load().catch((e) => { cache.delete(key); throw e; }));
  return cache.get(key);
};

export const getPage = (pageId) => memo(`page:${pageId}`, async () => normalizePage(pageId, await provider.getPage(pageId)));
export const getCollection = (name) => memo(`collection:${name}`, async () => normalizeCollection(name, await provider.getCollection(name)));
export const getGlobal = (name) => memo(`global:${name}`, async () => normalizeGlobal(name, await provider.getGlobal(name)));
/**
 * Synchronous read of global content (header, footer, contact details ...). Global files are bundled with the app
 * so shared chrome renders on the first frame. A future API provider must preload them at bootstrap.
 */
export const getGlobalSync = (name) => {
  if (!provider.getGlobalSync) throw new Error(`Provider "${provider.name}" cannot read global content synchronously; preload it first`);
  return normalizeGlobal(name, provider.getGlobalSync(name));
};
export const getPageEntry = (pageId) => provider.getPageEntry(pageId);
export const contentSource = provider.name;
