import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const NAVY = "#0b1324";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

import OasysFaqSection from "../../components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_product_engineering from "@/content/pages/services/product-engineering.json";

const faq = getSection(page_product_engineering, "product-engineering-faq");

const productEngineeringFaqs = faq.items;

export default function ProductEngineeringFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={productEngineeringFaqs}
      background={MIST}
      subtitle={faq.subtitle}
      searchPlaceholder={faq.searchPlaceholder}
    />
  );
}
