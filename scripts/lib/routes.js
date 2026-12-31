// Shared helpers: parse the React Router registry and analyse page import closures.
// Read-only; used by check-routes.js and audit-content.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const SRC = path.join(ROOT, "src");
const ROUTER = path.join(SRC, "routes/Router.jsx");
const EXTS = ["", ".jsx", ".js", ".json", "/index.jsx", "/index.js"];

export function resolveImport(fromFile, spec) {
  const base = spec.startsWith("@/") ? path.join(SRC, spec.slice(2)) : path.resolve(path.dirname(fromFile), spec);
  for (const e of EXTS) {
    const p = base + e;
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
}

/** Returns { routes, components } parsed from src/routes/Router.jsx. */
export function parseRouter() {
  const src = fs.readFileSync(ROUTER, "utf8");
  const components = {};
  for (const m of src.matchAll(/const (\w+) = lazy\(\(\) => import\("([^"]+)"\)\)/g)) {
    components[m[1]] = resolveImport(ROUTER, m[2]);
  }
  const routes = [];
  const idx = src.match(/index:\s*true,\s*element:\s*<(\w+)\s*\/>/);
  if (idx) routes.push({ path: "/", component: idx[1], props: {}, kind: "page" });
  const re = /path:\s*"([^"]+)",\s*element:\s*<(\w+)([^>]*?)\/>/g;
  for (const m of src.matchAll(re)) {
    if (m[1] === "/") continue; // layout wrapper
    const attrs = {};
    for (const a of m[3].matchAll(/(\w+)="([^"]*)"/g)) attrs[a[1]] = a[2];
    if (m[2] === "Navigate") {
      routes.push({ path: "/" + m[1], kind: "redirect", target: attrs.to, component: "Navigate", props: {} });
    } else if (m[2] === "RedirectToContactCareers") {
      routes.push({ path: "/" + m[1], kind: "redirect", target: "/contact/careers" + (attrs.subpath || (m[1].includes(":slug") ? "/:slug" : "")), component: m[2], props: attrs });
    } else {
      routes.push({ path: m[1] === "*" ? "*" : "/" + m[1], kind: "page", component: m[2], props: attrs });
    }
  }
  return { routes, components };
}

const IMPORT_RE = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g;
const STOP = ["/src/store/", "/src/api/", "/src/common/", "/src/layouts/", "/src/hooks/", "/src/lib/", "/src/utils/", "/src/services/"];
const ASSET = /\.(png|jpe?g|webp|svg|gif|mp4|webm|pdf|avif)$/i;

/** Import closure of a page: LOC, data modules, assets, and feature flags. */
export function analyse(entry) {
  const seen = new Set();
  const stats = { list: [], files: 0, loc: 0, cssLoc: 0, dataModules: [], cms: [], assets: 0, gsap: false, three: false, motion: false, api: false };
  const queue = [entry];
  while (queue.length) {
    const f = queue.pop();
    if (!f || seen.has(f)) continue;
    seen.add(f);
    if (f.endsWith(".json")) { if (f.includes("/data/cms/")) stats.cms.push(path.basename(f)); continue; }
    if (f.endsWith(".css")) { stats.cssLoc += fs.readFileSync(f, "utf8").split("\n").length; continue; }
    const code = fs.readFileSync(f, "utf8");
    stats.files++;
    stats.list.push(path.relative(SRC, f));
    stats.loc += code.split("\n").length;
    if (/\bgsap\b|ScrollTrigger|useGSAP/.test(code)) stats.gsap = true;
    if (/from\s*['"](three|@react-three)/.test(code)) stats.three = true;
    if (/from\s*['"](motion|framer-motion)/.test(code)) stats.motion = true;
    if (/\bdispatch\(|useSelector|axios|api\.(get|post)/.test(code)) stats.api = true;
    const rel = f.replace(ROOT, "");
    if (/\/data\/|\.data\.js$|Data\.js$/.test(rel) && f !== entry) stats.dataModules.push(path.relative(SRC, f));
    for (const m of code.matchAll(IMPORT_RE)) {
      const spec = m[1] || m[2] || m[3];
      if (!spec || !(spec.startsWith(".") || spec.startsWith("@/"))) continue;
      if (ASSET.test(spec)) { stats.assets++; continue; }
      const r = resolveImport(f, spec);
      if (!r) continue;
      if (STOP.some((s) => r.includes(s)) && !r.endsWith(".json")) { if (/store|api|services/.test(r)) stats.api = true; continue; }
      queue.push(r);
    }
  }
  stats.dataModules = [...new Set(stats.dataModules)];
  stats.cms = [...new Set(stats.cms)];
  return stats;
}

export const complexity = (s) => (s.loc < 1000 ? "Low" : s.loc < 3000 ? "Medium" : "High");
