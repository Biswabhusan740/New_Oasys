import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import page_zoho_erp from "@/content/pages/services/zoho-erp.json";

export function ZohoErpPage() {
  // All editable content lives in content/pages/services/zoho-erp.json
  return <ErpPlatformTemplate page={page_zoho_erp} />;
}

export default ZohoErpPage;
