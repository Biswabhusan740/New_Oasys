import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import page_microsoft_dynamics from "@/content/pages/services/microsoft-dynamics.json";

export function MicrosoftDynamicsPage() {
  // All editable content lives in content/pages/services/microsoft-dynamics.json
  return <ErpPlatformTemplate page={page_microsoft_dynamics} />;
}

export default MicrosoftDynamicsPage;
