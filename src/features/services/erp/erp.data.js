import { getSection } from "@/services/content/pageContent";
import page_erp from "@/content/pages/services/erp.json";
import { resolveAsset } from "@/assets/assetRegistry";

// All editable content lives in content/pages/services/erp.json
export const erpPage = page_erp;

const statsContent = getSection(erpPage, "erp-stats");

export const servicesContent = getSection(erpPage, "erp-services");

export const platformsContent = getSection(erpPage, "erp-platforms");

export const modulesContent = getSection(erpPage, "erp-modules");

export const industriesContent = getSection(erpPage, "erp-industries");

export const casesContent = getSection(erpPage, "erp-cases");

export const reasonsContent = getSection(erpPage, "erp-reasons");

export const ERP_CARD_VISUALS = modulesContent.images.map(resolveAsset);

export const BLUE = "#0085B8";

export const MIST = "#f4f7fc";

export const stats = statsContent.items;

export const services = servicesContent.items.map((s) => ({ ...s, image: resolveAsset(s.image) }));

export const platforms = platformsContent.items;

export const modules = modulesContent.items;

export const industries = industriesContent.items.map((ind) => ({ ...ind, image: resolveAsset(ind.image) }));

export const cases = casesContent.items.map((c) => ({ ...c, image: resolveAsset(c.image) }));

export const reasons = reasonsContent.items.map((r) => ({ t: r.title, b: r.body }));
