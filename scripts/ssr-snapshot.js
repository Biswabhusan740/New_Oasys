// Renders components/pages to static HTML (React SSR) so before/after refactors can be diffed.
// Usage: node scripts/ssr-snapshot.js <outDir> [targets.json ...]   (default targets: scripts/ssr-targets/*.json)
// Then compare two output dirs with:  node scripts/ssr-compare.js <before> <after>
// It bundles a throwaway entry with the project's own Vite config, so aliases/JSON/assets resolve exactly as in the app.
// Covers markup only (no scroll, hover, filters-after-click or GSAP behaviour).
// Target: { name, file, props?, route?, url? }  (route/url render the page inside <Routes> so useParams works)
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { ROOT } from "./lib/routes.js";

const outDir = path.resolve(process.argv[2] || "ssr-snapshots");
let files = process.argv.slice(3);
if (!files.length) {
  const dir = path.join(ROOT, "scripts/ssr-targets");
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => path.join(dir, f));
}
const targets = files.flatMap((f) => JSON.parse(fs.readFileSync(path.resolve(f), "utf8")));
const names = targets.map((t) => t.name);
// Guard against silent false positives: a target whose route cannot match its URL renders nothing.
const routeRx = (r) => new RegExp("^" + r.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/:[A-Za-z0-9_]+/g, "[^/]+").replace(/\*/g, ".*") + "/?$");
for (const t of targets) {
  if (t.route && !routeRx(t.route).test(t.url || "/")) throw new Error(`target "${t.name}": route "${t.route}" does not match url "${t.url || "/"}"`);
}
if (new Set(names).size !== names.length) throw new Error("duplicate target names");
const entry = path.join(ROOT, `.ssr-snapshot-entry-${process.pid}.jsx`);
const cfg = path.join(ROOT, `.ssr-snapshot-${process.pid}.config.mjs`);
const build = fs.mkdtempSync(path.join(os.tmpdir(), "oasys-ssr-"));
const namedExports = Object.fromEntries(targets.filter((t) => t.namedExport).map((t) => [t.file, t.namedExport]));
const namedFor = (f) => namedExports[f];
const uniqueFiles = [...new Set(targets.map((t) => t.file))];
const entrySrc = `import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./src/store/store.js";
import { getPublicMenus, getPublicMenuByLocation } from "./src/store/website/menuThunk";
import { footerList, footerContent, landingPage, aboutPage, leadershipManagement } from "./src/store/website/websiteThunk";
${uniqueFiles.map((f, i) => namedFor(f) ? `import { ${namedFor(f)} as C${i} } from "./${f}";` : `import C${i} from "./${f}";`).join("\n")}
const comps = [${uniqueFiles.map((f, i) => `C${i}`).join(", ")}];
const targets = ${JSON.stringify(targets.map((t) => ({ ...t, ci: uniqueFiles.indexOf(t.file) })))};
export async function renderAll() {
  // In-memory browser storage so pages that read localStorage (candidate portal) can render on the server.
  if (typeof globalThis.localStorage === "undefined") { const m = new Map(); globalThis.localStorage = { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), clear: () => m.clear() }; }
  await Promise.all([store.dispatch(getPublicMenus()), ...["TOP_NAV", "MEGA_MENU", "MOBILE_DRAWER"].map((l) => store.dispatch(getPublicMenuByLocation(l))), store.dispatch(footerList()), store.dispatch(footerContent()), store.dispatch(landingPage()), store.dispatch(aboutPage()), store.dispatch(leadershipManagement())]);
  const out = {};
  for (const t of targets) {
    const C = comps[t.ci];
    const el = t.route ? <Routes><Route path={t.route} element={<C {...(t.props || {})} />} /></Routes> : <C {...(t.props || {})} />;
    try { out[t.name] = renderToString(<Provider store={store}><StaticRouter location={t.url || "/"}>{el}</StaticRouter></Provider>); }
    catch (e) { out[t.name] = "FAILED: " + e.message; }
  }
  return out;
}`;
fs.writeFileSync(entry, entrySrc);
fs.writeFileSync(cfg, `import base from "./vite.config.js";\nimport { mergeConfig } from "vite";\nexport default mergeConfig(base, { ssr: { noExternal: true }, build: { rollupOptions: { output: { manualChunks: undefined } } } });\n`);
const EXPECTED_EMPTY = "<!--expected-empty-->";
const MIN_HTML = 150; // smallest legitimate snapshot is a few hundred chars
const ERROR_MARKERS = ["Something went wrong loading this section"]; // src/common/ErrorBoundary.jsx fallback
let code = 0;
try {
  const r = spawnSync("npx", ["vite", "build", "-c", cfg, "--ssr", entry, "--outDir", build, "--emptyOutDir", "--logLevel", "error"], { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) throw new Error("ssr build failed");
  fs.mkdirSync(outDir, { recursive: true });
  const mod = await import(path.join(build, `.ssr-snapshot-entry-${process.pid}.js`));
  const out = await mod.renderAll();
  let failed = 0;
  for (const n of names) if (!(n in out)) { failed++; console.log(`${n}: FAILED: no snapshot produced`); }
  for (const [k, v] of Object.entries(out)) {
    fs.writeFileSync(path.join(outDir, k + ".html"), v);
    let problem = null;
    const tgt = targets.find((t) => t.name === k);
    if (tgt?.expectEmpty) {
      if (v.trim().length === 0) fs.writeFileSync(path.join(outDir, k + ".html"), EXPECTED_EMPTY);
      else problem = "FAILED: marked expectEmpty but rendered content";
    } else if (v.startsWith("FAILED")) problem = v;
    else if (v.trim().length < MIN_HTML) problem = `FAILED: empty or near-empty HTML (${v.trim().length} chars)`;
    else if (ERROR_MARKERS.some((m) => v.includes(m))) problem = "FAILED: rendered an error boundary instead of the page";
    if (problem) { failed++; console.log(`${k}: ${problem}`); }
  }
  console.log(`snapshot: ${Object.keys(out).length} targets rendered, ${failed} failed -> ${outDir}`);
  if (failed) code = 1;
} catch (e) { console.error(e.message); code = 1; }
finally { fs.rmSync(entry, { force: true }); fs.rmSync(cfg, { force: true }); fs.rmSync(build, { recursive: true, force: true }); }
process.exit(code);
