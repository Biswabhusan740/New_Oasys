
import OasysFaqSection from "@/shared/components/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_cloud_computing from "@/content/pages/services/cloud-computing.json";

const faqSection = getSection(page_cloud_computing, "cloud-computing-faq");
const faqs = faqSection.items.map(({ question, answer }) => ({ q: question, a: answer }));


/* ══════════════════════════════════════════════════════════════════
   2-COLUMN CLOUD ARCHITECTURE FAQS SECTION
   ══════════════════════════════════════════════════════════════════ */
export default function CloudFaqSection() {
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

