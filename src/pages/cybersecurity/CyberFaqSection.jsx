import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";

import OasysFaqSection from "../../components/common/OasysFaqSection";

const cybersecurityFaqs = [
  {
    question: "How quickly can Oasys mobilize an incident response team during an active breach?",
    answer:
      "Our rapid response team is on standby 24/7/365. Initial triage starts within 15 minutes of an alert, with containment actions underway within 60 minutes."
  },
  {
    question: "What compliance standards and regulatory frameworks does Oasys help satisfy?",
    answer:
      "We systematically guide organizations through mandatory CERT-In cyber crisis directives, ISO/IEC 27001, SOC 2 Type II, PCI-DSS v4.0, HIPAA, and statutory DPDP (Digital Personal Data Protection) compliance with verifiable audit trails."
  },
  {
    question: "What is the difference between automated vulnerability scanning and Oasys VAPT?",
    answer:
      "Automated scanners only check for known CVE signatures. Oasys VAPT combines certified ethical red-team engineers, proprietary zero-day exploit chaining, and business logic analysis to expose complex lateral-movement vulnerabilities before adversaries can exploit them."
  },
  {
    question: "Can Oasys secure legacy on-premise infrastructure alongside multi-cloud systems?",
    answer:
      "Yes. We specialize in hybrid defense postures, implementing Zero-Trust micro-segmentation, Bastion access controls, and air-gapped OT/IT monitoring that safely bridges legacy mainframes with modern Kubernetes and multi-cloud workloads."
  },
  {
    question: "How does Oasys ensure confidentiality during penetration testing and continuous monitoring?",
    answer:
      "All audit findings, logs, and test reports are protected under strict NDAs and AES-256 encrypted storage handled solely by cleared security engineers."
  },
  {
    question: "How does Oasys ensure local data residency and privacy?",
    answer:
      "All security logs and monitoring data stay strictly within Indian borders, meeting DPDP Act privacy rules and government data residency requirements."
  }
];

export default function CyberFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={cybersecurityFaqs}
      background="#f4f7fc"
      subtitle="Need technical specifications for an RFP, CERT-In audit, or emergency incident triage?"
      searchPlaceholder="Search VAPT, CERT-In audits, SOC monitoring, or cloud security..."
    />
  );
}
