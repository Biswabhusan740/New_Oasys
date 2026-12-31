import ErpVisualTemplate from "../components/ErpVisualTemplate";
import page_oracle_erp from "@/content/pages/services/oracle-erp.json";

export function OracleErpPage() {
  // All editable content (including image references) lives in content/pages/services/oracle-erp.json
  return <ErpVisualTemplate page={page_oracle_erp} />;
}

export default OracleErpPage;
