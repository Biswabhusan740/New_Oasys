// A feature may import shared code, but not another feature's internals (see docs/ARCHITECTURE.md rule 2).
// Reports every import from src/features/<a>/ into src/features/<b>/ (a != b). Known exceptions are listed in the baseline.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/routes.js";
import { buildGraph } from "./lib/importGraph.js";

const { graph } = buildGraph();
const feat = (f) => (path.relative(ROOT, f).match(/^src\/features\/([^/]+)\//) || [])[1];
const found = [];
for (const [f, deps] of graph) {
  const a = feat(f);
  if (!a) continue;
  for (const d of deps) {
    const b = feat(d.to);
    if (b && b !== a) found.push(`${path.relative(ROOT, f)} -> ${path.relative(ROOT, d.to)}`);
  }
}
const baselineFile = path.join(ROOT, "scripts/feature-boundaries.baseline.json");
const known = new Set(fs.existsSync(baselineFile) ? JSON.parse(fs.readFileSync(baselineFile, "utf8")) : []);
if (process.argv.includes("--write-baseline")) fs.writeFileSync(baselineFile, JSON.stringify(found.sort(), null, 2) + "\n");
const fresh = found.filter((x) => !known.has(x));
fresh.forEach((x) => console.error(`cross-feature import: ${x}`));
console.log(`check-feature-boundaries: ${found.length} cross-feature import(s), ${fresh.length} not in baseline`);
process.exit(fresh.length ? 1 : 0);
