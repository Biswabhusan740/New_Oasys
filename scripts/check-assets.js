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

// Registry: every "assets/..." key referenced from content must be registered, and every registered file must exist.
const registrySrc = fs.readFileSync(path.join(SRC, "assets/assetRegistry.js"), "utf8");
const registryKeys = new Set([...registrySrc.matchAll(/^  "(assets\/[^"]+)":/gm)].map((m) => m[1]));
const registryErrors = [];
for (const k of registryKeys) if (!fs.existsSync(path.join(SRC, k))) registryErrors.push(`assetRegistry.js: registered file missing: ${k}`);
for (const m of registrySrc.matchAll(/^import \w+ from "\.\/([^"]+)";/gm)) if (!registryKeys.has("assets/" + m[1])) registryErrors.push(`assetRegistry.js: import ./${m[1]} has no registry entry`);
// Assets referenced by the CMS content that were already missing from the repository before the refactor
// (verbatim CMS values, kept as-is; see docs/CONTENT_CONFLICTS.md). Reported as warnings, not errors.
const KNOWN_MISSING = new Set([
  "/api/v1/storage/assets/cms/20260827_223025_In_house_video.mp4",
  "/assets/images/partners/kbyai.svg",
  "/api/v1/storage/assets/cms/20260827_201405_MD_sir_video.mp4",
  "/api/v1/storage/assets/cms/20260827_201051_MD_sir_video.mp4",
  "/assets/images/concept-to-production/thumb_01_concept.jpg",
  "/assets/images/concept-to-production/thumb_02_engineering.jpg",
  "/assets/images/concept-to-production/thumb_03_testing.jpg",
  "/assets/images/concept-to-production/thumb_04_manufacturing.jpg",
  "/assets/images/concept-to-production/thumb_05_scale.jpg",
]);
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
    if (s.startsWith("assets/") && !registryKeys.has(s)) missing.push(`${path.relative(ROOT, file)} ${where}: ${s} is not registered in src/assets/assetRegistry.js`);
    if (!fs.existsSync(target)) (file.includes("/data/cms/") || KNOWN_MISSING.has(s) ? legacy : missing).push(`${path.relative(ROOT, file)} ${where}: ${s}`);
  } else if (Array.isArray(v)) v.forEach((x, i) => visit(x, file, `${where}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) visit(x, file, where ? `${where}.${k}` : k);
}
for (const f of files) visit(JSON.parse(fs.readFileSync(f, "utf8")), f, "");
console.log(`check-assets: registry has ${registryKeys.size} assets;`);
console.log(`check-assets: scanned ${files.length} JSON files, ${checked} local asset references`);
if (legacy.length) console.warn(`WARNING: ${legacy.length} pre-existing missing reference(s) in CMS content (baseline, not caused by the refactor):\n - ` + legacy.join("\n - "));
missing.push(...registryErrors);
if (missing.length) {
  console.error(`${missing.length} missing asset reference(s):\n - ` + missing.join("\n - "));
  process.exit(1);
}
console.log("check-assets: OK");
