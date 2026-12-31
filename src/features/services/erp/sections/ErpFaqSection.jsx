import OasysFaqSection from "@/components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import { MIST, erpPage } from "../erp.data";

const faqContent = getSection(erpPage, "erp-faq");

const faqs = faqContent.items;

export function FaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={faqs}
      background={MIST}
      subtitle={faqContent.subtitle}
      searchPlaceholder={faqContent.searchPlaceholder}
    />
  );
}
