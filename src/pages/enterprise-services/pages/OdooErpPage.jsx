import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import page_odoo_erp from "@/content/pages/services/odoo-erp.json";

export function OdooErpPage() {
  // All editable content lives in content/pages/services/odoo-erp.json
  return <ErpPlatformTemplate page={page_odoo_erp} />;
}

export default OdooErpPage;
