// Generates the route/page inventory (markdown) from Router.jsx, manifest.json and import-closure analysis.
// Usage: node scripts/audit-content.js > inventory.md
import fs from "node:fs";
import path from "node:path";
import { SRC, parseRouter, analyse, complexity } from "./lib/routes.js";

const manifest = JSON.parse(fs.readFileSync(path.join(SRC, "content/manifest.json"), "utf8"));
const { routes, components } = parseRouter();

// Where each page's editorial content lives TODAY (verified manually during the audit).
const CMS = { home: "CMS snapshot page-landing.json (+ JSX)", about: "CMS snapshot page-about.json (+ JSX, MissionVision DEFAULT)", "leadership-management": "CMS snapshot page-leadership-management.json + leadership.data.js", contact: "JSX consts (CONTACT_ITEMS/ORG_TYPES/INTERESTS/OFFICES); page-contact.json is NOT rendered" };
const row = (c) => c.map((x) => String(x ?? "").replace(/\|/g, "\\|")).join(" | ");
const out = [];

out.push("### Per-page inventory (one row per manifest page)\n");
out.push("| Page id | Component | Primary route | URLs | JSON target | Current content source | Section files | Closure LOC | Media imports | GSAP | 3D | Data/API | Complexity |");
out.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|");
let totalUrls = 0;
for (const p of manifest.pages) {
  const f = components[p.component];
  const a = f ? analyse(f) : null;
  const urls = [p.route, ...p.aliases, ...(p.detailRoutes || [])].filter(Boolean);
  totalUrls += urls.length;
  const src = CMS[p.id] || (a?.dataModules.length ? "JS data: " + a.dataModules.map((d) => d.replace(/^.*\//, "")).join(", ") : p.id === "404" ? "JSX" : "Hardcoded JSX");
  const dir = f ? path.relative(SRC, path.dirname(f)) : "";
  const sections = a ? a.list.filter((x) => x !== path.relative(SRC, f) && x.startsWith(dir + "/") && dir !== "pages").length : 0;
  out.push("| " + row([p.id, p.component, p.route ?? "(none)", urls.length, `content/${p.contentFile}`, src, sections, a?.loc ?? "–", a?.assets ?? "–", a ? (a.gsap ? "yes" : "no") : "–", a ? (a.three ? "yes" : "no") : "–", a ? (a.api ? "yes" : "no") : "–", a ? complexity(a) : "–"]) + " |");
}
out.push("\n### Per-URL route table (every registered route)\n");
out.push("| # | URL | Type | Renders / redirects to | Page id |");
out.push("|---|---|---|---|---|");
const byPath = new Map();
for (const p of manifest.pages) for (const u of [p.route, ...p.aliases, ...(p.detailRoutes || [])].filter(Boolean)) byPath.set(u, p.id);
routes.forEach((r, i) => {
  const extra = Object.keys(r.props || {}).length ? ` (${Object.entries(r.props).map(([k, v]) => `${k}="${v}"`).join(" ")})` : "";
  out.push("| " + row([i + 1, "`" + r.path + "`", r.kind === "redirect" ? "redirect" : /[:*]/.test(r.path) ? "dynamic" : "page", r.kind === "redirect" ? "`" + r.target + "`" : r.component + extra, r.kind === "redirect" ? "–" : byPath.get(r.path)]) + " |");
});
console.log(out.join("\n"));
