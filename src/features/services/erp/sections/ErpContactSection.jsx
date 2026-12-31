import OasysConsultationSection from "../../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import { erpPage, platforms, services } from "../erp.data";

const contactContent = getSection(erpPage, "erp-contact");

export function ContactSection() {
  return (
    <OasysConsultationSection
      id="contact"
      title={contactContent.heading}
      description={contactContent.description}
      services={services.map((s) => s.title)}
      links={platforms}
      submitLabel={contactContent.submitLabel}
      subjectPrefix={contactContent.subjectPrefix}
    />
  );
}
