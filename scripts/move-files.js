// Moves files under src/ with git mv and rewrites every import, dynamic import, import.meta.glob and new URL specifier
// that points at them (plus file paths mentioned in scripts/ssr-targets/*.json and tests/).
// Usage: node scripts/move-files.js <plan.json> [--dry]     plan.json = { "src/old/path.jsx": "src/new/path.jsx", ... }
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT } from "./lib/routes.js";
import { SRC, walk, specifiers, resolveSpec } from "./lib/importGraph.js";

const planFile = process.argv[2];
const dry = process.argv.includes("--dry");
const plan = JSON.parse(fs.readFileSync(path.resolve(planFile), "utf8"));
const abs = (p) => path.join(ROOT, p);
const map = new Map(Object.entries(plan).map(([a, b]) => [abs(a), abs(b)]));
const errors = [];
for (const [a, b] of map) {
  if (!fs.existsSync(a)) errors.push(`missing source ${path.relative(ROOT, a)}`);
  if (fs.existsSync(b)) errors.push(`target exists ${path.relative(ROOT, b)}`);
}
if (new Set(map.values()).size !== map.size) errors.push("duplicate targets in plan");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const newOf = (f) => map.get(f) || f;
const strip = (p) => p.split(path.sep).join("/");
const CODE_EXT = /\.(jsx?|mjs)$/;

function rewrite(file, text) {
  const newFile = newOf(file);
  const edits = [];
  for (const s of specifiers(text)) {
    let newSpec = null;
    if (s.kind === "glob" || s.kind === "url") {
      if (!s.spec.startsWith(".")) continue;
      if (newFile === file) continue;
      const target = path.resolve(path.dirname(file), s.spec);
      let rel = strip(path.relative(path.dirname(newFile), target));
      if (!rel.startsWith(".")) rel = "./" + rel;
      newSpec = rel;
    } else {
      const R = resolveSpec(file, s.spec);
      if (!R) continue;
      const newR = newOf(R);
      if (newR === R && newFile === file) continue;
      const q = s.spec.includes("?") ? "?" + s.spec.split("?")[1] : "";
      let p;
      const alias = s.spec.startsWith("@/");
      if (path.basename(R).startsWith("index.") && !/index(\.\w+)?$/.test(s.spec.split("?")[0])) p = strip(path.relative(SRC, path.dirname(newR)));
      else {
        p = strip(path.relative(SRC, newR));
        const hadExt = /\.\w+$/.test(s.spec.split("?")[0]) && path.extname(s.spec.split("?")[0]) === path.extname(R);
        if (!hadExt && CODE_EXT.test(p)) p = p.replace(/\.(jsx?|mjs)$/, "");
      }
      if (alias) newSpec = "@/" + p + q;
      else {
        let rel = strip(path.relative(path.dirname(newFile), path.join(SRC, p)));
        if (!rel.startsWith(".")) rel = "./" + rel;
        newSpec = (rel.split("../").length - 1 >= 3 ? "@/" + p : rel) + q;
      }
    }
    if (newSpec !== null && newSpec !== s.spec) edits.push({ ...s, newSpec });
  }
  if (!edits.length) return null;
  edits.sort((a, b) => b.start - a.start);
  let out = text;
  for (const e of edits) out = out.slice(0, e.start) + e.newSpec + out.slice(e.end);
  return { out, count: edits.length };
}

const writes = [];
for (const f of walk(SRC).filter((p) => CODE_EXT.test(p))) {
  const text = fs.readFileSync(f, "utf8");
  const r = rewrite(f, text);
  if (r) writes.push([f, r.out, r.count]);
}
console.log(`${map.size} file(s) to move, ${writes.length} file(s) with rewritten specifiers (${writes.reduce((n, w) => n + w[2], 0)} specifiers)`);
if (dry) process.exit(0);
for (const [f, out] of writes) fs.writeFileSync(f, out);
for (const [a, b] of map) {
  fs.mkdirSync(path.dirname(b), { recursive: true });
  const r = spawnSync("git", ["mv", a, b], { cwd: ROOT, encoding: "utf8" });
  if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
}
// Paths mentioned in SSR target files and tests
const others = [...walk(path.join(ROOT, "scripts/ssr-targets")), ...walk(path.join(ROOT, "tests"))].filter((f) => /\.(json|mjs|js)$/.test(f));
for (const f of others) {
  let t = fs.readFileSync(f, "utf8"), changed = false;
  for (const [a, b] of map) {
    const ra = strip(path.relative(ROOT, a)), rb = strip(path.relative(ROOT, b));
    if (t.includes(ra)) { t = t.split(ra).join(rb); changed = true; }
  }
  if (changed) fs.writeFileSync(f, t);
}
