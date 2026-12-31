// Minimal import-graph builder for src/ (no dependencies). Used by check-imports.js and move-files.js.
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./routes.js";

export const SRC = path.join(ROOT, "src");
const EXTS = ["", ".js", ".jsx", ".mjs", ".json", ".css"];
const CODE = /\.(jsx?|mjs)$/;

export function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// Every module specifier in a source file, with its character range so callers can rewrite it.
export function specifiers(text) {
  const res = [];
  const rx = [
    /\bfrom\s*(["'])([^"'\n]+)\1/g,
    /\bimport\s*(["'])([^"'\n]+)\1/g,
    /\bimport\s*\(\s*(["'])([^"'\n]+)\1\s*\)/g,
    /\bimport\.meta\.glob\(\s*(["'])([^"'\n]+)\1/g,
    /\bnew URL\(\s*(["'])([^"'\n]+)\1\s*,\s*import\.meta\.url/g,
  ];
  rx.forEach((r, i) => {
    let m;
    while ((m = r.exec(text))) {
      const start = m.index + m[0].indexOf(m[2], m[0].indexOf(m[1]) + 1);
      res.push({ spec: m[2], start, end: start + m[2].length, kind: i === 3 ? "glob" : i === 4 ? "url" : "import" });
    }
  });
  return res;
}

export function resolveSpec(fromFile, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(fromFile), spec);
  else return null; // package or absolute URL
  const q = base.split("?")[0];
  for (const ext of EXTS) {
    const f = q + ext;
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  for (const ext of EXTS.slice(1)) {
    const f = path.join(q, "index" + ext);
    if (fs.existsSync(f)) return f;
  }
  return undefined; // internal but unresolved
}

export function buildGraph() {
  const files = walk(SRC).filter((f) => CODE.test(f));
  const graph = new Map();
  const unresolved = [];
  for (const f of files) {
    const text = fs.readFileSync(f, "utf8");
    const deps = [];
    for (const s of specifiers(text)) {
      if (s.kind === "glob") continue;
      const r = resolveSpec(f, s.spec);
      if (r === undefined) unresolved.push({ file: f, spec: s.spec });
      else if (r) deps.push({ to: r, spec: s.spec, dynamic: /import\s*\(/.test(text.slice(Math.max(0, s.start - 12), s.start)) });
    }
    graph.set(f, deps);
  }
  return { graph, unresolved };
}

// Tarjan strongly connected components over static (non-dynamic) edges; returns cycles (size > 1 or self-loop).
export function cycles(graph) {
  let idx = 0;
  const st = [], on = new Set(), index = new Map(), low = new Map(), out = [];
  const visit = (v) => {
    index.set(v, idx); low.set(v, idx); idx++; st.push(v); on.add(v);
    for (const d of graph.get(v) || []) {
      if (d.dynamic || !graph.has(d.to)) continue;
      if (!index.has(d.to)) { visit(d.to); low.set(v, Math.min(low.get(v), low.get(d.to))); }
      else if (on.has(d.to)) low.set(v, Math.min(low.get(v), index.get(d.to)));
    }
    if (low.get(v) === index.get(v)) {
      const comp = [];
      let w;
      do { w = st.pop(); on.delete(w); comp.push(w); } while (w !== v);
      if (comp.length > 1 || (graph.get(v) || []).some((d) => d.to === v && !d.dynamic)) out.push(comp);
    }
  };
  for (const v of graph.keys()) if (!index.has(v)) visit(v);
  return out;
}
