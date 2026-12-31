// Validates everything under src/content (and JSON syntax of legacy src/data/cms snapshots).
// Usage: npm run validate:content
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC } from "./lib/routes.js";
import { createValidator } from "./lib/jsonschema.js";

const CONTENT = path.join(SRC, "content");
const SCHEMAS = path.join(CONTENT, "schemas");
const { validate } = createValidator(SCHEMAS);
const errors = [];
const err = (f, m) => errors.push(`${path.relative(ROOT, f)}: ${m}`);
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".json") ? [path.join(d, e.name)] : [])) : []);
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { err(f, `invalid JSON (${e.message})`); return null; } };

// 1. JSON syntax + two-space pretty-print check for every content file.
const all = [...walk(CONTENT), ...walk(path.join(SRC, "data/cms"))];
for (const f of all) {
  const raw = fs.readFileSync(f, "utf8");
  const data = read(f);
  if (data === null) continue;
  if (f.startsWith(CONTENT) && raw !== JSON.stringify(data, null, 2) + "\n") err(f, "not formatted as 2-space indented JSON with trailing newline");
}

// 2. Manifest.
const manifestFile = path.join(CONTENT, "manifest.json");
const manifest = read(manifestFile);
const sectionTypes = Object.keys(read(path.join(SCHEMAS, "section-types.json"))?.types || {});
const mappedFiles = new Set();
let ready = 0, pending = 0;
if (manifest) {
  validate(manifest, "manifest.schema.json").forEach((m) => err(manifestFile, m));
  const ids = new Set();
  for (const p of manifest.pages) {
    if (ids.has(p.id)) err(manifestFile, `duplicate page id "${p.id}"`);
    ids.add(p.id);
    mappedFiles.add(p.contentFile);
    const file = path.join(CONTENT, p.contentFile);
    const exists = fs.existsSync(file);
    if (p.contentStatus === "pending") { pending++; if (exists) err(manifestFile, `"${p.id}" is marked pending but ${p.contentFile} exists - set contentStatus to "ready"`); continue; }
    ready++;
    if (!exists) { err(manifestFile, `"${p.id}" is ready but ${p.contentFile} is missing`); continue; }
    const page = read(file);
    if (!page) continue;
    const schema = p.category === "products" ? "product.schema.json" : p.category === "services" ? "service.schema.json" : "page.schema.json";
    validate(page, schema).forEach((m) => err(file, m));
    if (page.pageId !== p.id) err(file, `pageId "${page.pageId}" != manifest id "${p.id}"`);
    if (page.category !== p.category) err(file, `category "${page.category}" != manifest category "${p.category}"`);
    const secIds = new Set(), orders = new Set();
    for (const s of page.sections || []) {
      if (!sectionTypes.includes(s.type)) err(file, `section "${s.id}": unsupported type "${s.type}" (register it in schemas/section-types.json)`);
      if (secIds.has(s.id)) err(file, `duplicate section id "${s.id}"`);
      if (orders.has(s.order)) err(file, `duplicate section order ${s.order}`);
      secIds.add(s.id); orders.add(s.order);
    }
  }
}

// 3. Orphaned page files + collections + global navigation.
for (const f of walk(path.join(CONTENT, "pages"))) {
  const rel = path.relative(CONTENT, f);
  if (!mappedFiles.has(rel)) err(f, "orphaned content file (not referenced by manifest.json)");
}
for (const f of walk(path.join(CONTENT, "collections"))) {
  const c = read(f);
  if (!c) continue;
  validate(c, "collection.schema.json").forEach((m) => err(f, m));
  if (c.collection !== path.basename(f, ".json")) err(f, `collection "${c.collection}" does not match file name`);
  const ids = new Set(), slugs = new Set();
  for (const it of c.items || []) {
    if (ids.has(it.id)) err(f, `duplicate item id "${it.id}"`);
    if (slugs.has(it.slug)) err(f, `duplicate item slug "${it.slug}"`);
    ids.add(it.id); slugs.add(it.slug);
  }
}
for (const f of walk(path.join(CONTENT, "global"))) {
  const g = read(f);
  if (g?.location) validate(g, "navigation.schema.json").forEach((m) => err(f, m));
}

console.log(`validate-content: ${all.length} JSON files parsed; manifest ${manifest?.pages.length ?? 0} pages (${ready} ready, ${pending} pending extraction)`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n - ` + errors.join("\n - ")); process.exit(1); }
console.log("validate-content: OK");
