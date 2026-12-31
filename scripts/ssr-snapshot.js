// Renders key components to static HTML (React SSR) so before/after refactors can be diffed byte for byte.
// Usage: node scripts/ssr-snapshot.js <outDir>      then:  diff -r <before> <after>   (strip "<!-- -->" first if needed)
// It bundles a throwaway entry with the project's own Vite config, so aliases/JSON/assets resolve exactly as in the app.
// Covers markup only (no scroll, hover or GSAP behaviour). Add components to TARGETS as batches migrate more of them.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { ROOT } from "./lib/routes.js";

const outDir = path.resolve(process.argv[2] || "ssr-snapshots");
const TARGETS = {
  Navbar: { file: "src/components/Navbar.jsx", props: "{ open: false, onToggle() {}, scrolled: false, navState: 'top' }" },
  MegaMenu: { file: "src/components/MegaMenu.jsx", props: "{ open: true, onClose() {} }" },
  MobileDrawer: { file: "src/components/MobileDrawer.jsx", props: "{ open: true, onClose() {} }" },
  Footer: { file: "src/components/Footer.jsx", props: "{}" },
  EnquiryForm: { file: "src/components/contact/EnquiryForm.jsx", props: "{}" },
  OfficeMap: { file: "src/components/contact/OfficeMap.jsx", props: "{}" },
  ContactPage: { file: "src/pages/ContactPage.jsx", props: "{}" },
};
const names = Object.keys(TARGETS);
const entry = path.join(ROOT, ".ssr-snapshot-entry.jsx");
const cfg = path.join(ROOT, ".ssr-snapshot.config.mjs");
const build = fs.mkdtempSync(path.join(os.tmpdir(), "oasys-ssr-"));
const entrySrc = `import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./src/store/store.js";
import { getPublicMenus, getPublicMenuByLocation } from "./src/store/website/menuThunk";
import { footerList, footerContent } from "./src/store/website/websiteThunk";
${names.map((n) => `import ${n} from "./${TARGETS[n].file}";`).join("\n")}
const props = { ${names.map((n) => `${n}: ${TARGETS[n].props}`).join(", ")} };
const comps = { ${names.join(", ")} };
export async function renderAll() {
  await Promise.all([store.dispatch(getPublicMenus()), ...["TOP_NAV", "MEGA_MENU", "MOBILE_DRAWER"].map((l) => store.dispatch(getPublicMenuByLocation(l))), store.dispatch(footerList()), store.dispatch(footerContent())]);
  const out = {};
  for (const [k, C] of Object.entries(comps)) {
    try { out[k] = renderToString(<Provider store={store}><StaticRouter location="/"><C {...props[k]} /></StaticRouter></Provider>); }
    catch (e) { out[k] = "FAILED: " + e.message; }
  }
  return out;
}`;
fs.writeFileSync(entry, entrySrc);
fs.writeFileSync(cfg, `import base from "./vite.config.js";\nimport { mergeConfig } from "vite";\nexport default mergeConfig(base, { ssr: { noExternal: true }, build: { rollupOptions: { output: { manualChunks: undefined } } } });\n`);
let code = 0;
try {
  const r = spawnSync("npx", ["vite", "build", "-c", cfg, "--ssr", entry, "--outDir", build, "--emptyOutDir", "--logLevel", "error"], { cwd: ROOT, stdio: "inherit" });
  if (r.status !== 0) throw new Error("ssr build failed");
  fs.mkdirSync(outDir, { recursive: true });
  const mod = await import(path.join(build, ".ssr-snapshot-entry.js"));
  const out = await mod.renderAll();
  for (const [k, v] of Object.entries(out)) {
    fs.writeFileSync(path.join(outDir, k + ".html"), v);
    console.log(`${k}: ${v.length} bytes${v.startsWith("FAILED") ? "  " + v : ""}`);
    if (v.startsWith("FAILED")) code = 1;
  }
} catch (e) { console.error(e.message); code = 1; }
finally { fs.rmSync(entry, { force: true }); fs.rmSync(cfg, { force: true }); fs.rmSync(build, { recursive: true, force: true }); }
process.exit(code);
