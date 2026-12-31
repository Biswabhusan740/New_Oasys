import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";

import OasysFaqSection from "../../../components/common/OasysFaqSection";
import { getSection } from "@/services/content/pageContent";
import page_cloud_computing from "@/content/pages/services/cloud-computing.json";

const faqSection = getSection(page_cloud_computing, "cloud-computing-faq");
const faqs = faqSection.items.map(({ question, answer }) => ({ q: question, a: answer }));

function FaqItem({ item, isOpen, onToggle, reduceMotion }) {
  return (
    <div
      style={{
        borderRadius: "16px",
        background: "#ffffff",
        border: isOpen ? "1.5px solid #1657ff" : "1px solid #e2e8f0",
        boxShadow: isOpen
          ? "0 12px 30px -6px rgba(22, 87, 255, 0.12)"
          : "0 4px 16px -2px rgba(15, 23, 42, 0.04)",
        overflow: "hidden",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: "100%",
          padding: "1.35rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.25rem",
          textAlign: "left",
          background: "none",
          border: "none",
          cursor: "pointer",
          outline: "none",
        }}
      >
        <span
          style={{
            fontSize: "1.02rem",
            fontWeight: 800,
            color: isOpen ? "#1657ff" : "#0b1220",
            fontFamily: "'Space Grotesk', sans-serif",
            lineHeight: 1.35,
            transition: "color 0.2s ease",
          }}
        >
          {item.q}
        </span>

        {/* Rotating + button */}
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: isOpen ? "#1657ff" : "rgba(22, 87, 255, 0.08)",
            color: isOpen ? "#ffffff" : "#1657ff",
            border: isOpen ? "1.5px solid #1657ff" : "1px solid rgba(22, 87, 255, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.2rem",
            fontWeight: 300,
            flexShrink: 0,
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            transition: "all 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          +
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? false : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                fontSize: "0.88rem",
                lineHeight: 1.72,
                color: "#5b6472",
                padding: "0 1.5rem 1.5rem 1.5rem",
                margin: 0,
              }}
            >
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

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

