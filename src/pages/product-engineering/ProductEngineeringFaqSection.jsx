import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const NAVY = "#0b1324";
const ACCENT_BLUE = "#1657ff";
const MIST = "#f4f7fc";

import OasysFaqSection from "../../components/common/OasysFaqSection";

const productEngineeringFaqs = [
  {
    question: "What is the typical timeline to build and validate a functional hardware prototype?",
    answer:
      "Depending on product complexity, an initial proof-of-concept (PoC) takes 2 to 4 weeks. Full custom multi-layer PCB fabrication, SLA/CNC mechanical enclosure prototyping, and initial board bring-up typically take 6 to 10 weeks.",
    points: [
      "2 to 4 weeks for benchtop functional Proof-of-Concept (PoC)",
      "6 to 10 weeks for custom multi-layer PCB layout, SMT assembly & CNC casing",
      "Electrical, thermal boundary, and bare-metal firmware validation sprints"
    ]
  },
  {
    question: "Who owns the Intellectual Property (IP), schematics, and firmware source code?",
    answer:
      "You retain 100% full legal ownership of all intellectual property. Upon delivery, Oasys transfers all design files, 3D CAD models, PCB layout Gerber files, schematics, BOM documentation, and firmware source code with zero lock-in.",
    points: [
      "100% full legal assignment of all developed intellectual property",
      "Delivery of Gerber files, Altium/KiCad schematics, and 3D STEP files",
      "Complete bare-metal, RTOS, and Linux driver source code"
    ]
  },
  {
    question: "How does Oasys ensure Design for Manufacturing (DFM) and seamless factory production?",
    answer:
      "We integrate DFM and DFT (Design for Testing) principles right from the architecture phase, optimizing footprints for automated assembly lines and providing engineering oversight during pilot runs.",
    points: [
      "Optimization for high-speed automated pick-and-place manufacturing lines",
      "Custom bed-of-nails test fixtures and automated flash-programming jigs",
      "Senior engineering presence during initial factory pilot runs"
    ]
  },
  {
    question: "Can Oasys assist with regulatory compliance and certifications (FCC, CE, UL, RoHS)?",
    answer:
      "Yes. We conduct in-house pre-compliance scans for EMC/EMI, ESD resilience, and thermal safety, and coordinate with accredited labs to achieve FCC Part 15, CE, RoHS, UL, and ISO certifications.",
    points: [
      "In-house pre-compliance scans for conducted/radiated EMC and EMI emissions",
      "ESD surge protection, environmental stress screening & thermal safety",
      "Accredited laboratory coordination for FCC, CE, RoHS, and UL marks"
    ]
  },
  {
    question: "How do you mitigate component obsolescence and supply chain volatility?",
    answer:
      "We design hardware with multi-source footprint flexibility to avoid single-vendor dependencies, and provide rapid redesigns to replace discontinued chips while lowering overall BOM cost.",
    points: [
      "Dual-footprint PCB pad layouts for multi-vendor component sourcing",
      "Stocking coordination with franchised global silicon distributors",
      "Rapid re-spin engineering for discontinued microcontrollers and passives"
    ]
  },
  {
    question: "Does Oasys develop companion mobile apps and cloud IoT telemetry alongside hardware?",
    answer:
      "Yes. Alongside embedded firmware, our team builds iOS and Android companion apps, BLE/Wi-Fi/Cellular connectivity, and cloud dashboards for device monitoring.",
    points: [
      "Native iOS & Android apps with secure Bluetooth Low Energy (BLE) pairing",
      "Cellular NB-IoT, LTE-M, LoRaWAN, and Wi-Fi 6 wireless stacks",
      "Cloud IoT dashboards on AWS/GCP with MQTT over TLS encryption"
    ]
  },
  {
    question: "What post-launch engineering support and lifecycle services do you provide?",
    answer:
      "We provide Level-3 embedded engineering support, security patching, signed over-the-air (OTA) firmware fleet updates, root-cause analysis, and ongoing value engineering.",
    points: [
      "Level-3 embedded systems support and continuous RTOS security patches",
      "Cryptographically signed Over-The-Air (OTA) firmware rollout engine",
      "Formal 8D failure analysis and field telemetry monitoring"
    ]
  }
];

export default function ProductEngineeringFaqSection() {
  return (
    <OasysFaqSection
      id="faq"
      faqs={productEngineeringFaqs}
      background={MIST}
      subtitle="Technical specifications, custom hardware prototypes, IP ownership, and compliance certifications for production."
      searchPlaceholder="Search embedded systems, hardware prototypes, IP, or compliance..."
    />
  );
}
