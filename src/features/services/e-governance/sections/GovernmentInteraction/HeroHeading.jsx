import { motion } from "motion/react";
import { Landmark } from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const heading = getSection(page_e_governance, "e-governance-interaction");

/**
 * HeroHeading Component
 * Second Section: Government Interaction Framework
 * User exact text:
 * Heading: "Elevating Government Interactions with Technology"
 * Subtitle: "Discover how Oasys Tech Solution uses technology to improve government processes, making them more efficient, accessible, transparent, and responsive for all stakeholders."
 * 
 * Perfect Typography & Line Gap Rhythm:
 * - Badge: mb-3.5
 * - Heading: leading-[1.2] (Playfair Display)
 * - Gap between Heading & Paragraph: mt-3.5 (consistent 14px cadence)
 * - Paragraph: leading-relaxed (1.625, Inter font) max-w-3xl mx-auto
 */
export default function HeroHeading() {
  return (
    <div className="relative z-20 max-w-4xl mx-auto px-4 text-center select-none pt-2 mb-6 sm:mb-8">
      {/* ─── Heading: Elevating Government Interactions with Technology ─── */}
      <motion.h2
        initial={{ opacity: 0, y: 22, filter: "blur(8px)", scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#0F172A] leading-[1.15]"
        style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}
      >
        {heading.headingLine}{" "}
        <span className="text-[#0085B8]">{heading.headingAccent}</span>
      </motion.h2>

      {/* ─── Description: Consistent Line Gap & Editorial Leading ─── */}
      <motion.p
        initial={{ opacity: 0, y: 20, filter: "blur(6px)", scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-3.5 text-[15px] sm:text-[16px] text-[#475569] leading-relaxed max-w-3xl mx-auto font-normal"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {heading.description}
      </motion.p>
    </div>
  );
}
