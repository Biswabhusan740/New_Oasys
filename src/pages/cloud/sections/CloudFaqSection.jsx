import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";

import OasysFaqSection from "../../../components/common/OasysFaqSection";

const faqs = [
  {
    q: "How do you move systems to the cloud without downtime?",
    a: "We copy your data continuously in the background and run full test cutovers beforehand. When it is time to switch, we route traffic over during a planned window with instant rollback ready—so your users see zero interruption.",
  },
  {
    q: "Will we be locked into a single cloud provider?",
    a: "No. We build your setup using open tools like Terraform and standard Kubernetes (EKS, AKS, GKE). That makes it easy to run across AWS, Azure, Google Cloud, or private servers without rebuilding your apps.",
  },
  {
    q: "How much can we save on our monthly cloud bill?",
    a: "Clients cut their annual cloud spend by an average of 38.4% within 90 days. We do this by resizing oversized servers, cleaning up unused storage, reducing data transfer fees, and applying the right Savings Plans or Reserved Instances.",
  },
  {
    q: "Do you support government and India-hosted private clouds?",
    a: "Yes. We work with MeitY-empaneled cloud platforms and follow India's DPDP Act 2023 rules. We set up isolated private clouds inside India with hardware security modules (HSM) to keep sensitive data in-country.",
  },
  {
    q: "What disaster recovery guarantees do you offer?",
    a: "Depending on your setup, we replicate data across regions or clouds so your systems can recover in under 30 seconds with less than 1 second of data loss.",
  },
  {
    q: "How do you keep our cloud environment secure and compliant?",
    a: "We enforce strict user access controls, encrypt all data with AES-256 keys, scan continuously for misconfigurations, and generate audit reports aligned with ISO 27001, SOC 2 Type II, and CERT-In rules.",
  },
  {
    q: "Do you provide 24/7 support after migration?",
    a: "Yes. Our cloud operations team monitors your systems 24/7, handles regular updates and patching, and responds to urgent issues in under 10 minutes.",
  },
  {
    q: "How long does a typical cloud migration take?",
    a: "Setting up a core cloud foundation and moving a pilot app usually takes 4 to 6 weeks. Larger migrations with many applications typically take 8 to 16 weeks, delivered in clear weekly stages.",
  },
];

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
      subtitle="Clear answers to technical, financial, and regulatory questions surrounding enterprise cloud modernization."
      searchPlaceholder="Search cloud migration, FinOps, security, or multi-cloud..."
    />
  );
}

