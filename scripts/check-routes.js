// Verifies src/content/manifest.json against the executable route registry (src/routes/Router.jsx).
// Usage: npm run check:routes
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC, parseRouter } from "./lib/routes.js";

const manifest = JSON.parse(fs.readFileSync(path.join(SRC, "content/manifest.json"), "utf8"));
const { routes, components } = parseRouter();
const errors = [];

const manifestPaths = new Map();
const add = (p, id) => {
  if (manifestPaths.has(p)) errors.push(`Route "${p}" is mapped by both "${manifestPaths.get(p)}" and "${id}"`);
  manifestPaths.set(p, id);
};
for (const pg of manifest.pages) {
  if (pg.route) add(pg.route, pg.id);
  (pg.aliases || []).forEach((a) => add(a, pg.id));
  (pg.detailRoutes || []).forEach((a) => add(a, pg.id));
}
const redirectFrom = new Map(manifest.redirects.map((r) => [r.from, r.to]));

for (const r of routes) {
  if (r.kind === "redirect") {
    if (!redirectFrom.has(r.path)) errors.push(`Redirect ${r.path} is registered but missing from manifest.redirects`);
    else if (redirectFrom.get(r.path) !== r.target) errors.push(`Redirect ${r.path}: manifest target ${redirectFrom.get(r.path)} != router target ${r.target}`);
  } else if (!manifestPaths.has(r.path)) errors.push(`Route ${r.path} (${r.component}) has no manifest entry`);
  else {
    const pg = manifest.pages.find((p) => p.id === manifestPaths.get(r.path));
    if (pg.component !== r.component) errors.push(`Route ${r.path}: router renders ${r.component}, manifest says ${pg.component}`);
  }
}
const registered = new Set(routes.filter((r) => r.kind === "page").map((r) => r.path));
const registeredRedirects = new Set(routes.filter((r) => r.kind === "redirect").map((r) => r.path));
for (const p of manifestPaths.keys()) if (!registered.has(p)) errors.push(`Manifest route ${p} is not registered in Router.jsx`);
for (const f of redirectFrom.keys()) if (!registeredRedirects.has(f)) errors.push(`Manifest redirect ${f} is not registered in Router.jsx`);
for (const pg of manifest.pages) {
  if (pg.status !== "unrouted" && !components[pg.component] && pg.component !== "NotFoundPage") errors.push(`Page ${pg.id}: component ${pg.component} not found in Router.jsx imports`);
  if (components[pg.component] && !fs.existsSync(components[pg.component])) errors.push(`Page ${pg.id}: component file missing`);
}
const ids = manifest.pages.map((p) => p.id), files = manifest.pages.map((p) => p.contentFile);
ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => errors.push(`Duplicate page id ${x}`));
files.filter((x, i) => files.indexOf(x) !== i).forEach((x) => errors.push(`Content file ${x} is shared by multiple pages (must be one-to-one)`));

const pages = routes.filter((r) => r.kind === "page");
console.log(`Router: ${routes.length} routes (${pages.length} page, ${routes.length - pages.length} redirect) -> ${new Set(pages.map((r) => r.component)).size} unique components`);
console.log(`Manifest: ${manifest.pages.length} pages (${manifest.pages.filter((p) => p.status === "unrouted").length} unrouted), ${manifest.redirects.length} redirects, ${manifestPaths.size} mapped URLs`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n - ` + errors.join("\n - ")); process.exit(1); }
console.log("check-routes: OK");
