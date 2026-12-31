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
const collectionCounts = {};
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
    if (page.route && page.route !== p.route) err(file, `route "${page.route}" != manifest route "${p.route}"`);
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
// Collections: per-collection schema (falls back to the base), unique ids/slugs, route relationships, collection rules.
const COLLECTION_DETAIL_PAGE = { blogs: "blog-detail", "case-studies": "case-study-detail", "press-releases": "press-detail", webinars: "webinar-detail", "white-papers": "white-paper-detail" };
const NEEDS_FEATURED = ["blogs"]; // resource center throws at load if no blog post is featured
for (const f of walk(path.join(CONTENT, "collections"))) {
  const c = read(f);
  if (!c) continue;
  const name = path.basename(f, ".json");
  const schemaFile = fs.existsSync(path.join(SCHEMAS, `${name}.schema.json`)) ? `${name}.schema.json` : "collection.schema.json";
  validate(c, schemaFile).forEach((m) => err(f, m));
  if (c.collection !== name) err(f, `collection "${c.collection}" does not match file name`);
  const ids = new Set(), slugs = new Set();
  for (const it of c.items || []) {
    if (ids.has(it.id)) err(f, `duplicate item id "${it.id}"`);
    if (it.slug && slugs.has(it.slug)) err(f, `duplicate item slug "${it.slug}"`);
    ids.add(it.id); if (it.slug) slugs.add(it.slug);
  }
  if (!(c.items || []).length) err(f, "collection is empty");
  if (NEEDS_FEATURED.includes(name) && !c.items.some((i) => i.featured)) err(f, "needs at least one featured record");
  const detail = COLLECTION_DETAIL_PAGE[name];
  if (detail && manifest && !manifest.pages.some((p) => p.id === detail)) err(f, `detail template page "${detail}" missing from manifest`);
  collectionCounts[name] = c.items?.length ?? 0;
}

const GLOBAL_SCHEMAS = {
  "navigation.json": "navigation.schema.json",
  "mobile-navigation.json": "navigation.schema.json",
  "mega-menu.json": "mega-menu.schema.json",
  "footer.json": "footer.schema.json",
  "company-information.json": "company-information.schema.json",
  "contact-details.json": "contact-details.schema.json",
  "enquiry-form.json": "enquiry-form.schema.json",
};
const globals = {};
for (const f of walk(path.join(CONTENT, "global"))) {
  const name = path.basename(f);
  if (name.startsWith("__")) continue; // test fixtures
  const g = read(f);
  if (!g) continue;
  globals[name] = g;
  const schema = GLOBAL_SCHEMAS[name];
  if (!schema) { err(f, "no schema registered for this global file (add it to GLOBAL_SCHEMAS in validate-content.js)"); continue; }
  validate(g, schema).forEach((m) => err(f, m));
}
// Cross-file references between global files.
const gf = (n) => path.join(CONTENT, "global", n);
const ids = (arr) => new Set((arr || []).map((x) => x.id));
const cd = globals["contact-details.json"], ci = globals["company-information.json"], ft = globals["footer.json"], mob = globals["mobile-navigation.json"], enq = globals["enquiry-form.json"];
if (ft && ci) for (const sid of ft.socials) if (!ids(ci.socials).has(sid)) err(gf("footer.json"), `social "${sid}" not found in company-information.json`);
if (ft && cd) {
  if (!ids(cd.phones).has(ft.contact.phone)) err(gf("footer.json"), `phone "${ft.contact.phone}" not found in contact-details.json`);
  if (!ids(cd.emails).has(ft.contact.email)) err(gf("footer.json"), `email "${ft.contact.email}" not found in contact-details.json`);
}
if (cd) {
  if (!ids(cd.phones).has(cd.officeContactDefaults.phone)) err(gf("contact-details.json"), "officeContactDefaults.phone not found");
  if (!ids(cd.emails).has(cd.officeContactDefaults.email)) err(gf("contact-details.json"), "officeContactDefaults.email not found");
  const dup = cd.offices.map((o) => o.id).filter((x, i, a) => a.indexOf(x) !== i);
  dup.forEach((d) => err(gf("contact-details.json"), `duplicate office id "${d}"`));
}
if (mob && cd) for (const so of mob.socials || []) if (so.contactRef) { const [kind, id] = so.contactRef.split("."); if (!ids(cd[kind === "email" ? "emails" : "phones"]).has(id)) err(gf("mobile-navigation.json"), `contactRef "${so.contactRef}" not found`); }
if (enq && cd) {
  if (!ids(cd.emails).has(enq.directContact.email)) err(gf("enquiry-form.json"), "directContact.email not found in contact-details.json");
  if (!ids(cd.emails).has(enq.failure.email)) err(gf("enquiry-form.json"), "failure.email not found in contact-details.json");
}
const dupIds = (list, file, what) => list.map((x) => x.id).filter((x, i, a) => a.indexOf(x) !== i).forEach((d) => err(file, `duplicate ${what} id "${d}"`));
for (const n of ["navigation.json", "mobile-navigation.json"]) if (globals[n]) { dupIds(globals[n].items, gf(n), "menu item"); globals[n].items.forEach((it) => dupIds(it.children || [], gf(n), `child of "${it.id}"`)); }
if (globals["mega-menu.json"]) dupIds(globals["mega-menu.json"].cards, gf("mega-menu.json"), "card");
if (ci) { dupIds(ci.socials, gf("company-information.json"), "social"); dupIds(ci.certifications, gf("company-information.json"), "certification"); }

// 4. Archived legacy content (docs/legacy-content) must never reach the app, the content service or a build.
{
  const archive = path.join(ROOT, "docs/legacy-content");
  if (fs.existsSync(archive)) {
    for (const base of ["src", "public", "index.html"]) {
      const p = path.join(ROOT, base);
      if (!fs.existsSync(p)) continue;
      const stack = [p];
      while (stack.length) {
        const cur = stack.pop();
        const st = fs.statSync(cur);
        if (st.isDirectory()) { for (const n of fs.readdirSync(cur)) stack.push(path.join(cur, n)); continue; }
        if (!/\.(jsx?|json|html|css|mjs|cjs)$/.test(cur)) continue;
        if (/legacy-content/.test(fs.readFileSync(cur, "utf8"))) err(cur, "references docs/legacy-content (archive must not be imported or served)");
      }
    }
    for (const f of fs.readdirSync(archive)) if (f.endsWith(".json")) read(path.join(archive, f)); // syntax only
  }
}

console.log(`collections: ${Object.entries(collectionCounts).map(([k, v]) => `${k}=${v}`).join(", ")}`);
console.log(`validate-content: ${all.length} JSON files parsed; manifest ${manifest?.pages.length ?? 0} pages (${ready} ready, ${pending} pending extraction)`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n - ` + errors.join("\n - ")); process.exit(1); }
console.log("validate-content: OK");

