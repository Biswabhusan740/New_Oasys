import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";

import OasysFaqSection from "../../components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_cybersecurity from "@/content/pages/services/cybersecurity.json";

const faqContent = getSection(page_cybersecurity, "cybersecurity-faq");
const cybersecurityFaqs = faqContent.items.map(({ question, answer }) => ({ question, answer }));

export default function CyberFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={cybersecurityFaqs}
      background="#f4f7fc"
      subtitle={faqContent.subtitle}
      searchPlaceholder={faqContent.searchPlaceholder}
    />
  );
}
