import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { PeopleOCockpit } from "../../components/products/ProductCockpits";
import PeopleOHero from "../../components/products/PeopleOHero";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const PEOPLE_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&auto=format&fit=crop&q=85",
];
const INK_DARK = "#070c18";
const INK_CARD = "#0d1527";
const BRAND_BLUE = "#0085B8";
const BRAND_BLUE_HOVER = "#006890";
const TEXT_MUTED = "#64748b";
const BORDER_LIGHT = "#e2e8f0";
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
export default function PeopleOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureSuccess, setBrochureSuccess] = useState(false);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const handleBrochureDownload = (e) => {
    e.preventDefault();
    if (brochureEmail.trim()) {
      setBrochureSuccess(true);
      const link = document.createElement("a");
      link.href = "/Oasys-E-Governance-Brochure.pdf";
      link.download = "People-O-HRMS-Product-Brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  const coreFeatures = [
    {
      id: "dashboard",
      title: "Central HR Dashboard",
      category: "Live HR Overview",
      tagline: "See team attendance, headcount, and department updates at a glance in one easy-to-use dashboard.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=85",
      points: [
        "Live headcount and staff turnover numbers by department",
        "Live biometric device sync across all office locations",
        "Quickly spot overtime costs and unusual attendance patterns",
        "One clear view for HR teams and company leaders"
      ],
      metricNumber: "100%",
      metricLabel: "Workforce Visibility",
      badge: "Live HR Overview"
    },
    {
      id: "payroll",
      title: "Accurate Payroll Engine",
      category: "Tax & Payroll Automation",
      tagline: "Automatically calculate salaries from gross to net pay, including variable pay, bonuses, and attendance deductions in real time.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85",
      points: [
        "Automatic EPF, ESI, and TDS calculations with ready-to-file reports",
        "Digital payslips employees can securely download anytime",
        "Easy handling of allowances, bonuses, and arrears",
        "Bank-ready RTGS/NEFT files for fast salary payouts"
      ],
      metricNumber: "99.999%",
      metricLabel: "Payroll Accuracy",
      badge: "Automated EPF / ESI / TDS"
    },
    {
      id: "onboarding",
      title: "Paperless Onboarding",
      category: "Fast New-Hire Setup",
      tagline: "Welcome new hires with paperless forms and guided onboarding checklists from day one.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85",
      points: [
        "Secure document upload and verification before day one",
        "Quick laptop setup, asset assignment, and policy sign-offs",
        "Digital offer letters with built-in e-signatures",
        "Role-based onboarding steps from day one through 90-day check-ins"
      ],
      metricNumber: "80%",
      metricLabel: "Time Saved in Onboarding",
      badge: "Paperless Onboarding"
    },
    {
      id: "attendance",
      title: "Attendance & Leave",
      category: "Biometric & GPS Check-In",
      tagline: "Track work hours accurately with biometric sync, GPS check-ins, and quick leave approvals.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=85",
      points: [
        "Direct sync with face, fingerprint, and RFID attendance devices",
        "Mobile GPS check-ins with selfies for field and remote teams",
        "Multi-step approval flows for leave requests and shift changes",
        "Leave balances that update and sync straight to payroll"
      ],
      metricNumber: "Zero",
      metricLabel: "Time Theft & Errors",
      badge: "Geofenced & Biometric"
    },
    {
      id: "assets",
      title: "Asset Management",
      category: "Company Asset Tracking",
      tagline: "Track every company laptop, phone, and license from purchase to return with easy audits.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=85",
      points: [
        "Full record of hardware serial numbers, software, and accessories",
        "Simple handover and return checklists during onboarding and exits",
        "Asset value tracking and faster audit checks",
        "Warranty reminders and repair tracking in one place"
      ],
      metricNumber: "100%",
      metricLabel: "Asset Tracking",
      badge: "Lifecycle Tracking"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Sign Up & Configure",
      sub: "Quick setup. Create your company profile in minutes.",
      desc: "Set up your company structure in minutes. Add branches, departments, job roles, tax rules (EPF, ESI, PT), and approval steps with no hassle.",
      action: "Company profile and approval rules ready",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Import Employee Data",
      sub: "Keep all HR records and teams in one place.",
      desc: "Upload existing employee records, ID documents, tax details, and job history safely with automatic error checks.",
      action: "Central employee database created",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Automate HR Workflows",
      sub: "Set up approvals, alerts, and reminders.",
      desc: "Cut down on manual follow-ups. Automate leave approvals, overtime alerts, review reminders, and tax filing deadlines.",
      action: "Automated approvals and reminders active",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Empower Your Team",
      sub: "Give employees mobile self-service.",
      desc: "Let employees download payslips, check in from mobile, track leave balances, and submit expense claims right from their phones.",
      action: "Mobile & web self-service ready",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "05",
      title: "Track, Analyze & Grow",
      sub: "Monitor KPIs, run reports, and scale easily.",
      desc: "Turn HR data into clear insights. Create leadership reports, audit-ready filings, and retention trends as your team grows from 100 to 50,000+.",
      action: "Live HR reports and insights",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "Government Institutions",
      highlight: "State Secretariats & Directorates",
      desc: "Built to handle public sector rules and complex structures. Supports state civil service rules, officer seniority lists, pay commissions, and treasury audit trails.",
      capabilities: [
        "Department and cadre hierarchy setup",
        "Public sector treasury & pension support",
        "Compliant with State Civil Service rules"
      ],
      img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Corporate Enterprises",
      highlight: "Multi-Location Conglomerates",
      desc: "Flexible HR workflows for multi-city teams. Run payroll across different state tax rules, manage shift schedules, and connect with SAP and Oracle.",
      capabilities: [
        "Multi-branch tax and payroll consolidation",
        "24/7 shift allowance & overtime automation",
        "Two-way sync with SAP and Oracle"
      ],
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "SMEs & Small Business",
      highlight: "Growing Teams & Manufacturers",
      desc: "Affordable HR software for growing businesses. Ditch messy spreadsheets, run monthly payroll in under an hour, and stay 100% compliant.",
      capabilities: [
        "48-hour setup without heavy IT effort",
        "Accurate EPF, ESI & TDS filings",
        "Clear, predictable pricing"
      ],
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Startups & Emerging Companies",
      highlight: "Fast-Growing & Remote Teams",
      desc: "Fast, flexible HR tools for growing teams. Speed up hiring, track ESOPs, simplify leave requests, and give remote teams a modern mobile app.",
      capabilities: [
        "Fast digital onboarding with paperless files",
        "Remote & hybrid GPS attendance check-ins",
        "Goal-linked performance reviews"
      ],
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const additionalModules = [
    {
      title: "Appraisal Management",
      badge: "Performance & Growth",
      desc: "Run performance reviews, OKRs, and 360-degree feedback cycles to reward top performers.",
      details: [
        "Ongoing feedback and goal tracking",
        "Multi-reviewer scorecards",
        "Pay raise and bonus planning"
      ],
      accent: "from-[#0085B8]/10 to-[#00bbde]/5"
    },
    {
      title: "Disciplinary Tracking",
      badge: "Workplace Compliance",
      desc: "Keep clear, confidential records for workplace conduct and grievance handling.",
      details: [
        "Structured notice and inquiry logs",
        "Private records for Internal Complaints Committee (ICC)",
        "Audit-ready action history"
      ],
      accent: "from-sky-600/10 to-blue-600/5"
    },
    {
      title: "Expense Management",
      badge: "Expense Control",
      desc: "Speed up travel and expense claims with mobile receipt uploads and multi-currency support.",
      details: [
        "Phone receipt scanning with auto-read",
        "Daily allowance rules and spending limits",
        "Multi-step approvals synced to payroll"
      ],
      accent: "from-[#F16a22]/10 to-[#0085B8]/5"
    }
  ];
  const faqs = [
    {
      q: "What is People-O HRMS?",
      a: "People-O is a human resource management system from Oasys Tech Solutions. It brings recruitment, onboarding, attendance, leave, payroll, performance reviews, and expense claims into one platform."
    },
    {
      q: "How does People-O use attendance and leave data in payroll?",
      a: "People-O uses leave and timesheet data when processing payroll. It supports variable pay, attendance-linked deductions, and digital payslip generation."
    },
    {
      q: "Can employees apply for leave and download payslips themselves?",
      a: "Yes. Employees can request leave for a single day or a date range, check their attendance, and download monthly payslips. They receive an email when a leave request is approved or rejected."
    },
    {
      q: "Does People-O support biometric and location-based attendance?",
      a: "Yes. People-O supports biometric integration and geofencing to help HR teams verify where employees check in and out."
    },
    {
      q: "Can HR teams manage recruitment and onboarding in People-O?",
      a: "Yes. HR teams can post vacancies, define hiring stages, and track candidates through the built-in applicant tracking system. After hiring, they can collect documents digitally and use onboarding templates tailored to different departments."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#0085B8] selection:text-white">
    <PeopleOHero onBookDemo={() => setOpenDemoModal(true)} />

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. INTRODUCTION / DEMO VIDEO SECTION
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Because Your People Come First
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            See how an all-in-one HRMS fits right into your daily workflow.
            Watch People-O in action.
          </p>
        </SectionReveal>

        {
          /* Interactive Cinema Frame for Demo */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            {
              /* Media Player Showcase */
            }
            <div className="lg:col-span-8 relative min-h-[340px] group">
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1300&auto=format&fit=crop&q=85"
                alt="People-O Application Interface Dashboard Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />

              {
                /* Dark Vignette Overlay */
              }
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              {
                /* Simulated Play Trigger */
              }
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-22 h-22 rounded-full bg-[#0085B8] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-blue-500/25"
                  aria-label="Play People-O Product Demonstration"
                >
                  <svg className="w-9 h-9 ml-1 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </motion.button>
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  Watch People-O Live Demo
                </span>
              </div>
            </div>

            {
              /* Sidebar Capabilities */
            }
            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                  One Connected HR System
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Replace scattered tools and spreadsheets. People-O keeps every HR task—from
                  hiring to payroll—connected and compliant.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F16a22] flex-shrink-0" />
                  <span>Live biometric attendance synced automatically</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>Automatic EPF, ESI, TDS, and PT tax calculations</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0" />
                  <span>Employee mobile app with GPS check-ins</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         3. KEY FEATURES / VALUE PROPOSITION (WITH 3D CARD STACKING)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-24 bg-[#f8fafd] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Everything Your HR Team Needs
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            From live HR dashboards to accurate payroll and asset tracking,
            see why teams choose People-O.
          </p>
        </SectionReveal>

        {
          /* Interactive Feature Switcher Tabs */
        }
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {coreFeatures.map((feat, idx) => <button
            key={feat.id}
            type="button"
            onClick={() => setActiveFeatureTab(idx)}
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#0085B8] text-white shadow-lg shadow-[#0085B8]/25 ring-2 ring-[#00bbde]" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
              const feat = coreFeatures[activeFeatureTab];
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
                  <div className="inline-block px-3 py-1 rounded-md bg-blue-50 text-[#0085B8] text-xs font-bold uppercase tracking-wider mb-3">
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
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F16a22] animate-pulse" />
                    <span className="text-slate-500 font-medium">Key Result:</span>
                    <span className="text-[#0085B8]">{feat.metricNumber} {feat.metricLabel}</span>
                  </div>
                </div>

                {
                  /* Right Column: 4K High-Res Visual */
                }
                <div className="lg:col-span-6">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl group">
                    <img
                      src={feat.image}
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
         4. HOW IT WORKS / WORKFLOW (5-STAGE INTERACTIVE PROGRESSION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section
      className="py-16 lg:py-20 text-white relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #081A2E 0%, #050F1D 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            5 Simple Steps to Get Started
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            From quick setup to automated workflows and clear reports,
            see how People-O simplifies HR.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#0085B8"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES ("WHY USE PEOPLE-O HRMS?")
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Why Use People-O HRMS?
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Trusted by government offices in Bhubaneswar and growing companies across India
            to manage their teams with ease.
          </p>
        </SectionReveal>

        <AccordionGallery
          items={industries.map((ind) => ({
            image: ind.img,
            label: ind.title,
            description: ind.desc,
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
         6. ADDITIONAL MODULES
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Additional <span className="text-[#0085B5]">HR</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Add performance reviews, workplace compliance, and expense tracking
            as your team grows.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {additionalModules.map((mod, i) => {
            const accent = i === 1 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.06}
                className="h-full"
              >
                <OasysBrandFadeCard
                  image={PEOPLE_MODULE_IMAGES[i % PEOPLE_MODULE_IMAGES.length]}
                  alt={mod.title}
                  eyebrow={`${String(i + 1).padStart(2, "0")} · ${mod.badge}`}
                  title={mod.title}
                  description={mod.desc}
                  imageHeight="h-40 sm:h-44"
                >
                  <ul className="mt-auto space-y-2 pt-4 border-t border-[#E1E8EF] list-none p-0 m-0">
                    {mod.details.map((d, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#334155] leading-snug"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </OasysBrandFadeCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. BROCHURE DOWNLOAD (TANGIBLE 3D PREVIEW & ONE ACTION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionReveal className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#f8fafd] via-white to-blue-50/40 border border-slate-200 shadow-xl text-center relative overflow-hidden">

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#070c18] mb-4">
            Download the People-O Brochure
          </h3>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8 font-normal">
            Get a quick overview of People-O in one PDF. See how payroll, leave, attendance, and employee onboarding work together.
          </p>

          {brochureSuccess ? <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 max-w-lg mx-auto shadow-sm">
            <div className="text-2xl mb-1">✓</div>
            <div className="font-bold text-lg mb-1">Brochure downloaded successfully.</div>
            <p className="text-xs text-emerald-700">
              Your PDF is ready. Our team is here if you have any questions or want a quick walkthrough.
            </p>
          </div> : <form
            onSubmit={handleBrochureDownload}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6"
          >
            <input
              type="email"
              required
              placeholder="Enter your work email"
              value={brochureEmail}
              onChange={(e) => setBrochureEmail(e.target.value)}
              className="w-full px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#0085B8] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <button
              type="submit"
              className="oasys-cta oasys-cta--primary w-full sm:w-auto whitespace-nowrap"
            >
              Download Brochure
            </button>
          </form>}

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5">✓ Product Overview PDF</span>
            <span className="flex items-center gap-1.5">✓ Full Feature List</span>
            <span className="flex items-center gap-1.5">✓ Instant Download</span>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         9. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#ffffff"
      subtitle="Clear answers about People-O features, payroll, attendance tracking, and onboarding."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         10. FINAL CTA (HIGH-IMPACT ENTERPRISE CONVERSION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Blue Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Ready to Simplify Your HR?
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Join organizations across India using People-O to save time and run
            error-free payroll.
          </p>

          <button
            type="button"
            onClick={() => setOpenDemoModal(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>Schedule Free Demo</span>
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
