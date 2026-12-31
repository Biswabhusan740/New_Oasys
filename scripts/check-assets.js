// Verifies that asset paths referenced from JSON content resolve to real files.
//  - "/..." paths      -> public/...            (served as-is by Vite/Cloudflare)
//  - "assets/..." paths -> src/assets/...        (Vite-imported assets, resolved through the asset registry)
// Scans src/content/**/*.json (new content) and src/data/cms/*.json (legacy CMS snapshots).
// Usage: npm run check:assets [-- --verbose]
import fs from "node:fs";
import path from "node:path";
import { ROOT, SRC } from "./lib/routes.js";

const ASSET = /\.(png|jpe?g|webp|svg|gif|avif|mp4|webm|pdf|ico|woff2?)$/i;
const verbose = process.argv.includes("--verbose");
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".json") ? [path.join(d, e.name)] : [])) : []);
const files = [...walk(path.join(SRC, "content")).filter((f) => !f.includes("/schemas/")), ...walk(path.join(SRC, "data/cms"))];

let checked = 0;
const missing = [];
const legacy = []; // pre-existing gaps in legacy CMS snapshots: reported, not failing
function visit(v, file, where) {
  if (typeof v === "string") {
    const s = v.split("?")[0];
    if (!ASSET.test(s) || /^(https?:)?\/\//.test(s) || /\s/.test(s)) return;
    let target = null;
    if (s.startsWith("/")) target = path.join(ROOT, "public", s);
    else if (s.startsWith("assets/")) target = path.join(SRC, s);
    if (!target) return;
    checked++;
    if (!fs.existsSync(target)) (file.includes("/data/cms/") ? legacy : missing).push(`${path.relative(ROOT, file)} ${where}: ${s}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => visit(x, file, `${where}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) visit(x, file, where ? `${where}.${k}` : k);
}
for (const f of files) visit(JSON.parse(fs.readFileSync(f, "utf8")), f, "");
console.log(`check-assets: scanned ${files.length} JSON files, ${checked} local asset references`);
if (legacy.length) console.warn(`WARNING: ${legacy.length} pre-existing missing reference(s) in legacy CMS snapshots (baseline, not caused by the refactor):\n - ` + legacy.join("\n - "));
if (missing.length) {
  console.error(`${missing.length} missing asset reference(s):\n - ` + missing.join("\n - "));
  process.exit(1);
}
console.log("check-assets: OK");
