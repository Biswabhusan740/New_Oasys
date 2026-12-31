// Verifies every internal import in src/ resolves and reports static import cycles.
// Usage: node scripts/check-imports.js [--baseline <file>]   (exit 1 on unresolved imports or on cycles not in the baseline)
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/routes.js";
import { buildGraph, cycles } from "./lib/importGraph.js";

const rel = (f) => path.relative(ROOT, f);
const { graph, unresolved } = buildGraph();
const cyc = cycles(graph).map((c) => c.map(rel).sort());
const key = (c) => c.join(" | ");
const baselineFile = process.argv.includes("--baseline") ? process.argv[process.argv.indexOf("--baseline") + 1] : path.join(ROOT, "scripts/import-cycles.baseline.json");
const known = fs.existsSync(baselineFile) ? new Set(JSON.parse(fs.readFileSync(baselineFile, "utf8")).map(key)) : new Set();
let errors = 0;
for (const u of unresolved) { console.error(`unresolved import: ${rel(u.file)} -> ${u.spec}`); errors++; }
const fresh = cyc.filter((c) => !known.has(key(c)));
for (const c of fresh) { console.error(`new import cycle: ${c.join(" -> ")}`); errors++; }
console.log(`check-imports: ${graph.size} modules, ${unresolved.length} unresolved, ${cyc.length} cycle(s) (${cyc.length - fresh.length} in baseline)`);
if (process.argv.includes("--write-baseline")) fs.writeFileSync(baselineFile, JSON.stringify(cyc, null, 2) + "\n");
process.exit(errors ? 1 : 0);
