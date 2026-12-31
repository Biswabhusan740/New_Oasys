import ErpImplementationExperience from "../components/ErpImplementationExperience";
import { cases, casesContent } from "../erp.data";

export function CasesSection() {
  return <ErpImplementationExperience projects={cases} content={casesContent} />;
}
