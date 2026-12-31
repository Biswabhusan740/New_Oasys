import OasysConsultationSection from "../../components/OasysConsultationSection";
import { getSection } from "@/services/content/pageContent";
import { page } from "../iot.data";

const contactContent = getSection(page, "iot-contact");

/* Glossy glass enquiry card on a black field with deep-blue diagonal light beams */
function GlassField({ label, children }) {
  return (
    <label
      className="iot-glass-field relative block px-8 pb-3 pt-3.5"
      style={{
        borderRadius: 9999,
        background: "linear-gradient(180deg, rgba(150,160,200,0.30) 0%, rgba(40,46,90,0.55) 45%, rgba(10,14,40,0.78) 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 0 1px rgba(255,255,255,0.16), 0 10px 24px -14px rgba(0,0,0,0.9)",
      }}
    >
      <span className="block text-[13px] font-medium leading-none text-slate-300/80">{label}</span>
      {children}
    </label>
  );
}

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
