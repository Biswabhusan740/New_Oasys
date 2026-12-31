import manifest from "@/content/manifest.json";

/**
 * Local provider: serves the JSON files under src/content through Vite's import.meta.glob,
 * so every file becomes its own lazily loaded chunk (a page only downloads its own content).
 */
const pageFiles = import.meta.glob("../../content/pages/**/*.json");
const collectionFiles = import.meta.glob("../../content/collections/*.json");
// Global content (navigation, footer, contact details ...) is needed by every page, so it is bundled eagerly.
// That allows synchronous reads (getGlobalSync) and avoids a loading flash in the header/footer.
const globalFiles = import.meta.glob("../../content/global/*.json", { eager: true });

const pick = (files, rel) => files[`../../content/${rel}`];

export class ContentNotFoundError extends Error {
  constructor(kind, key) {
    super(`Content not found: ${kind} "${key}"`);
    this.name = "ContentNotFoundError";
    this.kind = kind;
    this.key = key;
  }
}

const unwrap = (mod) => mod.default ?? mod;

export const localContentProvider = {
  name: "local",

  /** Page entry from manifest.json (id, route, contentFile, status ...). */
  getPageEntry(pageId) {
    return manifest.pages.find((p) => p.id === pageId) || null;
  },

  async getPage(pageId) {
    const entry = this.getPageEntry(pageId);
    const loader = entry && pick(pageFiles, entry.contentFile);
    if (!loader) throw new ContentNotFoundError("page", pageId);
    return unwrap(await loader());
  },

  async getCollection(name) {
    const loader = pick(collectionFiles, `collections/${name}.json`);
    if (!loader) throw new ContentNotFoundError("collection", name);
    return unwrap(await loader());
  },

  getGlobalSync(name) {
    const mod = pick(globalFiles, `global/${name}.json`);
    if (!mod) throw new ContentNotFoundError("global", name);
    return unwrap(mod);
  },

  async getGlobal(name) {
    return this.getGlobalSync(name);
  },
};
