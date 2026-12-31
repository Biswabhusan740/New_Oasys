/**
 * Rebuilds legacy CMS API responses (GET /api/v1/pages/public/<name>) from page JSON under content/pages.
 *
 * Home, About and Leadership are still rendered from the CMS DTO via Redux (websiteThunk -> api.get). Their editorial
 * content now lives in one page JSON each; a page declares `cmsContract.endpoint` + `cmsContract.envelope`, and every
 * section with a `cmsKey` is the verbatim DTO subtree for that key. This adapter inverts that layout so the response
 * the components receive is identical to the former src/data/cms/page-*.json snapshot (verified by tests/cms-contract.test.mjs).
 * When a real CMS API is connected, it replaces the axios static adapter and this file becomes unused.
 */
export function toCmsContract(page) {
  const out = { ...page.cmsContract.envelope };
  for (const section of page.sections) {
    if (section.cmsKey) out[section.cmsKey] = section.content;
  }
  return out;
}

/** Map of endpoint path -> legacy response for every page JSON that declares a cmsContract. */
export function cmsContractRoutes(pages) {
  return Object.fromEntries(pages.filter((p) => p.cmsContract).map((p) => [p.cmsContract.endpoint, toCmsContract(p)]));
}
