import OasysConsultationSection from "../../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import { page } from "../itInfra.data";

const contactContent = getSection(page, "infra-contact");

/* Service names for the (currently unrendered) ServiceDropdown below; the rendered form takes its list from the page JSON. */

/* ───────────────────────────── MOTION HELPERS ───────────────────────────── */

/* Required-service dropdown with a checklist */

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
