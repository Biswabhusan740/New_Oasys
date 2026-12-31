import OasysConsultationSection from "../../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import { page } from "../iot.data";

const contactContent = getSection(page, "iot-contact");

/* Glossy glass enquiry card on a black field with deep-blue diagonal light beams */

export function Contact() {
  return (
    <OasysConsultationSection
      id="contact"
      theme="dark"
      title={contactContent.title}
      description={contactContent.description}
      services={contactContent.services}
      submitLabel={contactContent.submitLabel}
      subjectPrefix={contactContent.subjectPrefix}
    />
  );
}
