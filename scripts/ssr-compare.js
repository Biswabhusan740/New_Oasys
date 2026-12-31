// Compares two ssr-snapshot output directories. Only normalisation applied: React's "<!-- -->" text-node separators.
// Usage: node scripts/ssr-compare.js <before> <after>
import fs from "node:fs";
import path from "node:path";
const [a, b] = process.argv.slice(2).map((p) => path.resolve(p));
const norm = (s) => s.replace(/<!-- -->/g, "");
const names = new Set([...fs.readdirSync(a), ...fs.readdirSync(b)].filter((f) => f.endsWith(".html")));
let same = 0, diff = [], missing = [], empty = [];
for (const n of [...names].sort()) {
  if (!fs.existsSync(path.join(a, n)) || !fs.existsSync(path.join(b, n))) { missing.push(n); continue; }
  const x = fs.readFileSync(path.join(a, n), "utf8"), y = fs.readFileSync(path.join(b, n), "utf8");
  if (x === "<!--expected-empty-->" && y === x) { same++; continue; }
  if (x.trim().length < 150 || y.trim().length < 150 || x.startsWith("FAILED") || y.startsWith("FAILED")) { empty.push(n); continue; }
  if (x === y) same++;
  else if (norm(x) === norm(y)) same++;
  else {
    let i = 0; const nx = norm(x), ny = norm(y);
    while (i < nx.length && nx[i] === ny[i]) i++;
    diff.push(`${n} (first difference at char ${i}: before "${nx.slice(Math.max(0, i - 40), i + 60)}" | after "${ny.slice(Math.max(0, i - 40), i + 60)}")`);
  }
}
console.log(`compared ${names.size}: ${same} identical, ${diff.length} different, ${missing.length} missing, ${empty.length} empty/failed`);
if (empty.length) console.log("EMPTY OR FAILED (a blank snapshot is never a pass):\n - " + empty.join("\n - "));
if (diff.length) console.log("DIFFERENT:\n - " + diff.join("\n - "));
if (missing.length) console.log("MISSING:\n - " + missing.join("\n - "));
process.exit(diff.length || missing.length || empty.length ? 1 : 0);
