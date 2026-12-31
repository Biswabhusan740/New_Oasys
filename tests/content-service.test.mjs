// Run with: npm test  (node:test, no extra dependencies). Boots Vite in SSR mode so import.meta.glob works.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { createValidator } from "../scripts/lib/jsonschema.js";

const root = path.resolve(import.meta.dirname, "..");
// Temporary fixture so the success path of import.meta.glob loading is exercised.
const fixture = path.join(root, "src/content/global/__test-fixture.json");
fs.mkdirSync(path.dirname(fixture), { recursive: true });
fs.writeFileSync(fixture, JSON.stringify({ ok: true }, null, 2) + "\n");
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", logLevel: "silent", optimizeDeps: { noDiscovery: true } });
test.after(async () => { await vite.close(); fs.rmSync(fixture, { force: true }); try { fs.rmdirSync(path.dirname(fixture)); } catch {} });

test("contentService resolves manifest entries and rejects unknown/pending content", async () => {
  const svc = await vite.ssrLoadModule("/src/services/content/contentService.js");
  assert.equal(svc.contentSource, "local");
  assert.equal(svc.getPageEntry("home").route, "/");
  assert.equal(svc.getPageEntry("nope"), null);
  await assert.rejects(() => svc.getPage("nope"), { name: "ContentNotFoundError" });
  // Migrated pages resolve; pages still 'pending' extraction have no JSON file yet.
  assert.equal((await svc.getPage("home")).pageId, "home");
  await assert.rejects(() => svc.getPage("careers"), { name: "ContentNotFoundError" });
  await assert.rejects(() => svc.getCollection("does-not-exist"), { name: "ContentNotFoundError" });
  assert.equal((await svc.getCollection("blogs")).items.length, 14);
  await assert.rejects(() => svc.getGlobal("does-not-exist"), { name: "ContentNotFoundError" });
  assert.equal(svc.getGlobalSync("footer").location, "FOOTER");
  assert.deepEqual(await svc.getGlobal("__test-fixture"), { ok: true });
});

test("contentAdapter applies registered adapters and passes through otherwise", async () => {
  const a = await vite.ssrLoadModule("/src/services/content/contentAdapter.js");
  const raw = { x: 1 };
  assert.equal(a.normalizePage("home", raw), raw);
  a.registerPageAdapter("t", (r) => ({ y: r.x }));
  assert.deepEqual(a.normalizePage("t", raw), { y: 1 });
});

test("schema validator accepts a valid page and reports violations", () => {
  const { validate } = createValidator(path.join(root, "src/content/schemas"));
  const ok = { schemaVersion: "1.0.0", pageId: "x", category: "services", metadata: { title: "T" }, sections: [{ id: "x-hero", type: "hero", order: 1, enabled: true, content: {} }] };
  assert.deepEqual(validate(ok, "service.schema.json"), []);
  const bad = { ...ok, category: "company", sections: [{ id: "Bad Id", type: "hero", order: 0, enabled: "yes" }] };
  const errs = validate(bad, "service.schema.json");
  assert.ok(errs.length >= 4, errs.join("\n"));
});

test("validate-content passes on the repository content tree", async () => {
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync("node", ["scripts/validate-content.js"], { cwd: root, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});
