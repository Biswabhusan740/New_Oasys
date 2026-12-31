// Collection migration guards (B3). Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { createValidator } from "../scripts/lib/jsonschema.js";

const root = path.resolve(import.meta.dirname, "..");
const col = (n) => JSON.parse(fs.readFileSync(path.join(root, "src/content/collections", n + ".json"), "utf8"));
const { validate } = createValidator(path.join(root, "src/content/schemas"));

test("record counts match the pre-migration data modules", () => {
  const expected = { blogs: 14, "case-studies": 12, "press-releases": 6, webinars: 6, "white-papers": 6, jobs: 12 };
  for (const [name, n] of Object.entries(expected)) assert.equal(col(name).items.length, n, name);
});

test("first and last record keep their original order", () => {
  assert.equal(col("blogs").items[0].slug, "how-ai-is-transforming-odisha-grievance-redressal");
  assert.equal(col("case-studies").items[0].slug, "citizen-grievance-odisha");
  assert.equal(col("press-releases").items[0].slug, "oasys-wins-odisha-e-governance-platform-contract");
  assert.equal(col("white-papers").items[0].slug, "how-to-scope-a-gis-field-survey");
  assert.equal(col("webinars").items[0].id, "w001");
});

test("per-collection schemas reject malformed records", () => {
  const bad = col("blogs");
  bad.items[0] = { ...bad.items[0], featured: "yes", image: 5 };
  delete bad.items[1].excerpt;
  const errs = validate(bad, "blogs.schema.json");
  assert.ok(errs.some((e) => e.includes("/items/0/featured")) && errs.some((e) => e.includes('missing required "excerpt"')), errs.join("\n"));
});

test("collections hold no candidate or credential fields", () => {
  const forbidden = /password|token|secret|candidateId|applicantEmail|resume/i;
  for (const n of ["jobs", "blogs", "webinars"]) assert.ok(!forbidden.test(Object.keys(JSON.parse(JSON.stringify(col(n)))).concat(JSON.stringify(col(n)).match(/"[A-Za-z]+":/g)).join(" ")), n);
});

test("asset registry resolves keys and passes public URLs through", async () => {
  const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", logLevel: "silent", optimizeDeps: { noDiscovery: true } });
  try {
    const { resolveAsset, ASSETS } = await vite.ssrLoadModule("/src/assets/assetRegistry.js");
    assert.match(resolveAsset("assets/images/blog/sovereign-ai-center.webp"), /sovereign-ai-center\.webp/);
    assert.equal(resolveAsset("/images/oasys-ai-operations.webp"), "/images/oasys-ai-operations.webp");
    assert.equal(resolveAsset("https://example.com/a.png"), "https://example.com/a.png");
    assert.throws(() => resolveAsset("assets/images/nope.webp"), /Unregistered asset/);
    assert.equal(Object.keys(ASSETS).length, 149);
  } finally { await vite.close(); }
});
