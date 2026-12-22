import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { VimsOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import vimsOLaptop from "../../assets/images/products/vims-o-laptop.webp";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const VIMS_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&auto=format&fit=crop&q=85",
];
function SectionReveal({
  children,
  className = "",
  delay = 0
}) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>;
}
function Eyebrow() {
  return null;
}
export default function VimsOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = [
    {
      id: "vendor-onboarding",
      title: "Vendor Onboarding and Supplier Records",
      tagline: "Register suppliers and keep vendor profiles and documents in one place. Use performance scorecards to review supplier activity over time.",
      points: [
        "Digital vendor self-service onboarding portal with KYC and GST validation",
        "Centralized contract, bank mandate, and tax certificate repository",
        "Automated vendor risk profiling and historical fulfillment scorecards",
        "Direct communication log linked with purchase agreements"
      ],
      metricNumber: "100%",
      metricLabel: "Supplier Traceability",
      badge: "Supplier Master",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "ocr-processing",
      title: "OCR Invoice Processing",
      tagline: "Use optical character recognition (OCR) to extract information from submitted invoices. Validate invoice formats and process multiple submissions with bulk uploads.",
      points: [
        "AI-powered multi-format invoice reading (PDF, scanned paper, image)",
        "Automated field extraction: line items, tax numbers, PO codes, and dates",
        "Bulk upload queue with automated duplicate invoice detection",
        "Instant format verification preventing incomplete accounting submissions"
      ],
      metricNumber: "99.5%",
      metricLabel: "OCR Data Extraction Accuracy",
      badge: "Intelligent OCR",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "po-matching",
      title: "Two-Way and Three-Way PO Matching",
      tagline: "Compare an invoice with its purchase order. For three-way matching, also check the goods receipt. Flag differences for review and handle partial purchase orders.",
      points: [
        "Algorithmic two-way matching comparing invoice line items against active POs",
        "Automated three-way matching integrating physical Goods Received Notes (GRN)",
        "Configurable price and quantity tolerance thresholds for automated approvals",
        "Instant discrepancy flags for partial shipments and over-billing"
      ],
      metricNumber: "Zero",
      metricLabel: "Mismatched Invoices Disbursed",
      badge: "3-Way Matching",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "approval-workflows",
      title: "Invoice Approval Workflows",
      tagline: "Route invoices to the appropriate approvers using configurable role-based rules. Escalate outstanding approvals and keep vendors and finance teams informed with status updates.",
      points: [
        "Role-based dynamic approval hierarchies based on spend amounts and cost centers",
        "Automated escalation triggers preventing invoice approval bottlenecks",
        "Real-time status tracking for internal finance teams and external suppliers",
        "Audit-ready digital approvals with verified timestamps"
      ],
      metricNumber: "4x",
      metricLabel: "Faster Cycle Times",
      badge: "Dynamic Routing",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Register the Vendor",
      desc: "Create or update the supplier profile and collect the supporting documents.",
      sub: "Centralize bank details, GSTIN, PAN, and MSME certificates with zero paperwork.",
      img: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Capture the Invoice",
      desc: "Accept submissions, extract invoice data with OCR and check for duplicates.",
      sub: "Auto-extract headers, line items, and taxes from digital files or scanned paper.",
      img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Match and Validate",
      desc: "Compare the invoice with its purchase order and, where applicable, the goods received note (GRN). Flag mismatches for review.",
      sub: "Automated verification against approved PO quantities, prices, and warehouse receipts.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Route for Approval",
      desc: "Send the invoice to the right approvers according to your finance workflow.",
      sub: "Contextual approval queues sent to budget owners and finance controllers.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "05",
      title: "Track Payment and Review Outstanding Invoices",
      desc: "Follow invoice status and use payment advice, invoice ageing and vendor payment reports to review outstanding items.",
      sub: "Seamless disbursement with auto-generated payment advice and bank integration.",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const teams = [
    {
      title: "Procurement Teams",
      highlight: "Supplier Relationships & Sourcing",
      desc: "Organise supplier onboarding, keep vendor documents accessible and use scorecards to review supplier performance. Maintain complete transparency across pricing contracts and fulfillment timelines.",
      img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Accounts Payable Teams",
      highlight: "Invoice Processing & Reconciliation",
      desc: "Capture invoices, review matching exceptions and check the approval status of each invoice. Eliminate manual data entry and resolve PO line-item discrepancies with clarity.",
      img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Finance and Audit Teams",
      highlight: "Compliance, Cash Flow & Audit Defense",
      desc: "Review payment records, tax summaries and audit logs alongside the documents behind each invoice. Ensure 100% compliance with statutory TDS, GST e-invoicing, and internal fiscal controls.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const allModules = [
    {
      title: "Vendor Management",
      badge: "Master Governance",
      desc: "Register suppliers, maintain documents and review vendor profiles, risk indicators and performance scorecards.",
      details: ["Digital vendor onboarding and profile management", "Tax, bank, and regulatory document repository", "Fulfillment scorecards and risk ratings"]
    },
    {
      title: "Invoice Capture and Validation",
      badge: "AI Extraction",
      desc: "Extract invoice data using OCR, identify duplicate invoices and apply GST validation and TDS calculation where configured.",
      details: ["Optical Character Recognition (OCR) data capture", "Automated duplicate invoice detection", "Real-time GSTIN validation and TDS tax calculation"]
    },
    {
      title: "PO Matching and Approvals",
      badge: "Reconciliation Core",
      desc: "Run two-way and three-way matching, review discrepancies and route invoices through role-based approvals.",
      details: ["Automated 2-way and 3-way matching engine", "Exception review console for pricing or quantity variances", "Configurable multi-level approval hierarchies"]
    },
    {
      title: "Payments and Reporting",
      badge: "Financial Settlement",
      desc: "Track invoice and payment status, generate payment advice and review invoice ageing, tax summaries and supplier spend.",
      details: ["Invoice status tracking from receipt to clearance", "Automated payment advice generation", "Invoice ageing, tax summaries, and supplier spend analytics"]
    },
    {
      title: "Document Management, Access & Integration",
      badge: "System Connectivity",
      desc: "Store invoices, purchase orders and GRNs with role-based access and audit logs. Discuss the ERP, accounting and bank API connections available for your setup during the demo.",
      details: ["Encrypted vault linking Invoices, POs, and GRNs", "Comprehensive tamper-proof audit trails", "Seamless ERP, accounting software, and bank API connectors"]
    }
  ];
  const faqs = [
    {
      q: "What is VIMS-O?",
      a: "VIMS-O helps organisations manage suppliers and automate accounts payable tasks, from invoice capture and matching to approval and payment tracking."
    },
    {
      q: "What\u2019s the difference between two-way and three-way invoice matching?",
      a: "Two-way matching compares the invoice with the purchase order. Three-way matching also compares the invoice and purchase order with the goods received note, which records what was delivered."
    },
    {
      q: "Does VIMS-O support GST invoice validation and TDS calculation?",
      a: "Yes. These are available as part of the invoice validation workflow. Discuss your organisation\u2019s configuration and review requirements with Oasys during the demo."
    },
    {
      q: "Can VIMS-O flag duplicate invoices and mismatches?",
      a: "Yes. VIMS-O can flag duplicate invoices and differences found during PO matching so the finance team can investigate them."
    },
    {
      q: "Can VIMS-O connect to our ERP or accounting software?",
      a: "VIMS-O supports ERP and accounting integrations. Share the systems you use and the data you need to exchange so Oasys can review the applicable options."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#e11d48] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Capture Invoices. Pay with Confidence."
      name="Meet VIMS-O."
      description="VIMS-O is vendor invoice management and accounts payable automation software from Oasys Tech Solutions. It helps procurement and finance teams register suppliers, capture invoices, match them to purchase orders and goods receipts, and track approvals and payments."
      primaryCta={{ label: "Book a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Modules", href: "#modules" }}
      capabilities={[
        { title: "Vendor Management", desc: "Onboarding and supplier records." },
        { title: "OCR Invoice Capture", desc: "Read and validate invoices automatically." },
        { title: "PO Matching", desc: "Two-way and three-way validation." },
        { title: "Approvals & Payments", desc: "Route invoices and track payments." },
      ]}
      image={vimsOLaptop}
      imageAlt="VIMS-O Fleet and Vehicle Tracking Dashboard on laptop"
      imageWidth={953}
      imageHeight={612}
    >
      <VimsOCockpit />
    </ProductHero>

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. INTRODUCTION / DEMO VIDEO
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Follow a Vendor Invoice Through VIMS-O
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            See how an invoice moves from submission and data capture through purchase order matching, exception review and approval. Follow its status as it moves towards payment.
          </p>
        </SectionReveal>

        {
          /* Interactive Cinema Frame for Demo */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {
              /* Media Preview Showcase */
            }
            <div className="lg:col-span-8 relative min-h-[320px] group">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1300&auto=format&fit=crop&q=85"
                alt="VIMS-O Vendor Invoice Workflow Interface Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#e11d48] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-rose-500/25"
                  aria-label="Watch VIMS-O Demo"
                >
                  <svg className="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </motion.button>
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  Watch Demo
                </span>
              </div>
            </div>

            {
              /* Sidebar Capabilities */
            }
            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                  Zero-Touch Invoice Processing
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Eliminate manual re-typing, lost paper slips, and rogue disbursements. VIMS-O automatically validates incoming invoices against signed purchase orders and warehouse receipts.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Instant OCR extraction from PDFs and scans</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400 flex-shrink-0" />
                  <span>Automated duplicate invoice detection</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>Direct ERP ledger and bank payment file creation</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         3. KEY FEATURES / VALUE PROPOSITION (3D INTERACTIVE CARD STACKING)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#fff1f2]/30 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            See Which Invoices Are Ready for Approval and Which Need Review
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            From supplier onboarding and OCR data capture to 3-way matching and dynamic approval hierarchies, maintain full fiscal governance.
          </p>
        </SectionReveal>

        {
          /* Interactive Feature Switcher Tabs */
        }
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {keyFeatures.map((feat, idx) => <button
            key={feat.id}
            type="button"
            onClick={() => setActiveFeatureTab(idx)}
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#e11d48] text-white shadow-lg shadow-rose-600/25 ring-2 ring-rose-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
          >
            {feat.title}
          </button>)}
        </div>

        {
          /* Active 3D Feature Card Stage */
        }
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xl transition-all">
          <AnimatePresence mode="wait">
            {(() => {
              const feat = keyFeatures[activeFeatureTab];
              return <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {
                  /* Left Column: Narrative Details */
                }
                <div className="lg:col-span-6">
                  <div className="inline-block px-3 py-1 rounded-md bg-rose-50 text-[#e11d48] text-xs font-bold uppercase tracking-wider mb-3">
                    {feat.badge}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                    {feat.title}
                  </h3>

                  <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                    {feat.tagline}
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {feat.points.map((pt, i) => <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>)}
                  </ul>

                  <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#070c18]">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-500 font-medium">Guaranteed AP Metric:</span>
                    <span className="text-[#e11d48]">{feat.metricNumber} {feat.metricLabel}</span>
                  </div>
                </div>

                {
                  /* Right Column: 4K High-Res Visual */
                }
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl group">
                    <img
                      src={feat.img}
                      alt={feat.title}
                      className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070c18]/70 via-transparent to-transparent flex items-end p-6">
                    </div>
                  </div>
                </div>
              </motion.div>;
            })()}
          </AnimatePresence>
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         4. HOW IT WORKS / WORKFLOW (5-STAGE CONNECTED PIPELINE)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#070c18] text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            From Supplier Registration to Payment Tracking
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A comprehensive 5-stage accounts payable pipeline standardizing supplier transactions.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#e11d48"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. TEAMS AND USE CASES
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            For Teams That Share Responsibility for Vendor Invoices
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Tailored interfaces and controls for procurement, accounts payable, and executive audit teams.
          </p>
        </SectionReveal>

        <AccordionGallery
          items={teams.map((team) => ({
            image: team.img,
            label: team.title,
            description: team.desc,
            link: "/contact",
          }))}
          defaultIndex={0}
          expandRatio={0.5}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#061324"
          textColor="#ffffff"
          showLabels
          height={420}
          gap={10}
          radius={16}
          orientation="horizontal"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         6. ALL MODULES (EXPLORE VIMS-O MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Explore <span className="text-[#0085B5]">VIMS-O</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Manage everyday supplier transactions through connected vendor master management, OCR capture, 3-way matching, and automated reporting.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {allModules.map((mod, i) => {
            const accent = i === 1 || i === 4 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.05}
                className={i === allModules.length - 1 ? "md:col-span-2 h-full" : "h-full"}
              >
                <OasysBrandFadeCard
                  image={VIMS_MODULE_IMAGES[i % VIMS_MODULE_IMAGES.length]}
                  alt={mod.title}
                  eyebrow={`${String(i + 1).padStart(2, "0")} · ${mod.badge}`}
                  title={mod.title}
                  description={mod.desc}
                  imageHeight="h-44 sm:h-48"
                />
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#ffffff"
      subtitle="Direct clarity on accounts payable automation, 3-way matching, GST/TDS validation, and ERP integrations."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA (WALK THROUGH YOUR INVOICE APPROVAL PROCESS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Rose Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Walk Through Your Invoice Approval Process
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Bring a sample invoice workflow, including how you match purchase orders and handle exceptions. See where VIMS-O can help your team standardise the process.
          </p>

          <button
            type="button"
            onClick={() => setOpenDemoModal(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>Book a Demo</span>
            <span className="text-xl">→</span>
          </button>
        </SectionReveal>
      </div>
    </section>

    {
      /* ── Demo / Strategy Call Booking Modal ── */
    }
    {openDemoModal && <BookStrategyCall onClose={() => setOpenDemoModal(false)} />}
  </div>;
}
