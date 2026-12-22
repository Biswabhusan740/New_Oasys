import { faqs } from "../egovData";
import OasysFaqSection from "../../../components/common/OasysFaqSection";

export default function EgovFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={faqs}
      background="#f4f7fc"
      subtitle="Need detail for an RFP, EOI or public-sector consultation?"
      searchPlaceholder="Search e-Governance, GIGW, CERT-In, or state portals..."
    />
  );
}
