import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { toCmsContract, cmsContractRoutes } from "../src/services/content/cmsContract.js";

const load = (name) => JSON.parse(fs.readFileSync(new URL(`../src/content/pages/company/${name}.json`, import.meta.url)));

test("Home/About/Leadership page JSON rebuilds the legacy CMS response shape", () => {
  const routes = cmsContractRoutes(["home", "about", "leadership-management"].map(load));
  assert.deepEqual(Object.keys(routes).sort(), [
    "/api/v1/pages/public/about",
    "/api/v1/pages/public/landing",
    "/api/v1/pages/public/leadership-management",
  ]);
  const landing = routes["/api/v1/pages/public/landing"];
  assert.equal(landing.status, 1);
  for (const key of ["hero", "services", "deploymentJourney", "offerings", "customerSuccess", "blogs", "partners", "careersHero"]) {
    assert.ok(landing[key], `landing.${key}`);
  }
  const about = routes["/api/v1/pages/public/about"];
  assert.deepEqual([about.pageTitle, about.slug, about.status], ["About Us", "/about-us", 1]);
});

test("toCmsContract keeps section content verbatim", () => {
  const page = load("about");
  const out = toCmsContract(page);
  for (const s of page.sections.filter((x) => x.cmsKey)) assert.strictEqual(out[s.cmsKey], s.content);
});
