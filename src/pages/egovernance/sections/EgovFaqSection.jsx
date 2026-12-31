import { faqs } from "../egovData";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const faqSection = getSection(page_e_governance, "e-governance-faq");

export default function EgovFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={faqs}
      background="#f4f7fc"
      subtitle={faqSection.subtitle}
      searchPlaceholder={faqSection.searchPlaceholder}
    />
  );
}
