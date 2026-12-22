import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { SalesOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import salesOLaptop from "../../assets/images/products/sales-o-laptop.webp";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const SALES_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1100&auto=format&fit=crop&q=85",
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
export default function SalesOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [activeModuleTab, setActiveModuleTab] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = [
    {
      id: "performance-visibility",
      title: "Clear Visibility into Team Performance",
      tagline: "View individual and team performance through a central dashboard. Keep track of sales activity and use current information to identify where follow-up or support is needed.",
      points: [
        "Consolidated single-pane view of regional and individual sales reps",
        "Real-time pipeline tracking and scheduled vs actual client visits",
        "Instant identification of high-performing territories and stalled accounts",
        "Actionable drilldown into daily visit remarks and next-action plans"
      ],
      metricNumber: "100%",
      metricLabel: "Operational Oversight",
      badge: "Central Dashboard",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "daily-reporting",
      title: "Daily Sales Reporting from the Field",
      tagline: "Give your team a practical way to report their day through the mobile application. Record clients visited, orders received, follow-ups and pending tasks, with remarks that help managers understand the next steps.",
      points: [
        "Capture visit details and orders received on the move",
        "Record follow-ups, pending tasks and concrete next actions",
        "Voice-to-text remarks for quick end-of-visit note taking",
        "Instant supervisor notifications when orders are logged in real time"
      ],
      metricNumber: "3x",
      metricLabel: "Faster Report Submission",
      badge: "Mobile Field Entry",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "selfie-attendance",
      title: "Attendance with Location Details",
      tagline: "Record attendance through a selfie, with geo-tagging and timestamps that give managers visibility into where and when employees mark their attendance.",
      points: [
        "Selfie face-verification with integrated GPS geo-tagging",
        "Tamper-proof time stamping to prevent false check-ins",
        "Geofenced boundary validation around client hubs or regional branches",
        "Offline clock-in capture with automatic synchronization when online"
      ],
      metricNumber: "Zero",
      metricLabel: "Proxy Attendance",
      badge: "Geo-Tagged Selfie",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "travel-reimbursement",
      title: "Travel Records for Reimbursement",
      tagline: "Track daily travel distance and calculate eligible travel amounts using company expense policies, helping teams prepare reimbursement information with less manual calculation.",
      points: [
        "Automated GPS distance computation between customer visit points",
        "Configurable per-kilometer rates aligned with company policies",
        "Drastic reduction in manual logbooks, receipts, and calculation disputes",
        "Pre-formatted claim sheets ready for HR and Finance approval"
      ],
      metricNumber: "85%",
      metricLabel: "Reduction in Claim Disputes",
      badge: "Policy-Linked Travel",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "offline-reporting",
      title: "Reporting That Works Offline",
      tagline: "Keep daily sales reporting and attendance marking available when connectivity drops. Saved information syncs automatically once the internet connection returns.",
      points: [
        "Local encrypted device storage for uninterrupted remote field work",
        "Seamless background sync with zero manual re-entry required",
        "Preserves geo-coordinates and timestamps even in zero-network zones",
        "Conflict-free data merger when reconnecting to central servers"
      ],
      metricNumber: "100%",
      metricLabel: "Field Uptime Anywhere",
      badge: "Offline-First Engine",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=85"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Mark Attendance",
      desc: "Start the day with a selfie attendance entry that captures location and time.",
      sub: "GPS verified clock-in from the field before starting client routes.",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Record Customer Visits",
      desc: "Add clients visited, orders received and notes directly from the mobile application.",
      sub: "Log meeting outcomes, quantities ordered, and immediate client feedback.",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Track Field Travel",
      desc: "Record movement during office hours, including journey locations, travel duration and distance.",
      sub: "Automatic background distance logging according to expense guidelines.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Complete the Daily Report",
      desc: "Update follow-ups, pending tasks and the next action plan in the daily sales report.",
      sub: "End-of-day summary generated in seconds with zero paperwork.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "05",
      title: "Review Team Activity",
      desc: "Use performance dashboards and travel records to review field activity and plan follow-up.",
      sub: "Managers gain real-time oversight to coach reps and allocate resources.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "FMCG and Consumer Goods",
      highlight: "Retailer & Distributor Coverage",
      desc: "Record retailer visits, orders received and follow-ups across daily field activity. Ensure shelf visibility, stock replenishment, and order booking across thousands of retail outlets daily.",
      img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Manufacturing and Industrial Sales",
      highlight: "High-Value Capital & Component Deals",
      desc: "Keep customer meeting notes, pending requirements and next actions accessible to managers. Coordinate long-cycle quotes, plant visits, and technical specifications effortlessly.",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Wholesale and Distribution",
      highlight: "Stockist Networks & Territory Routes",
      desc: "Bring customer visit reports, sales updates and employee travel records together. Track dealer visit frequencies, pending payments collection, and order booking in real time.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Business Services",
      highlight: "Corporate Client Consulting & Accounts",
      desc: "Help representatives document client meetings, track follow-ups and report activity while travelling. Keep relationship notes centralized so any team member can step in.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const allModules = [
    {
      title: "Daily Sales Reporting",
      badge: "Core Field Reporting",
      desc: "Submit reports from the mobile application, including clients visited, orders received, follow-ups, pending tasks, remarks and next actions.",
      details: ["Client visit log with order booking values", "Pending follow-ups and reminder triggers", "Supervisor remarks and immediate feedback"]
    },
    {
      title: "Attendance Management",
      badge: "Geo & Face Verification",
      desc: "Capture selfie attendance with location details and timestamps. Employees can also mark attendance offline and sync their entries when connectivity returns.",
      details: ["Photo verification with live GPS coordinates", "Offline clock-in capture with background sync", "Late-in and early-out policy tracking"]
    },
    {
      title: "Movement and Travel Tracking",
      badge: "Live GPS Route Tracking",
      desc: "Track employee movement during office hours. Review journey start and end locations, travel duration and distance covered through GPS records.",
      details: ["Route visualization between visit locations", "Accurate travel duration and distance metrics", "Battery-optimized background GPS tracking"]
    },
    {
      title: "Travel Expense Reimbursement",
      badge: "Policy Automation",
      desc: "Calculate daily travel distance and eligible travel amounts according to company expense policies, supporting the preparation and review of reimbursement information.",
      details: ["Automatic per-kilometer calculation rules", "One-click expense sheet export for finance", "Elimination of fraudulent distance claims"]
    },
    {
      title: "Performance Analytics",
      badge: "Executive Dashboards",
      desc: "View individual and team performance dashboards to understand sales activity and identify areas that need closer attention.",
      details: ["Rep-wise target vs actual visit counters", "Order value conversion rates and pipeline velocity", "Territory heatmaps for strategic planning"]
    },
    {
      title: "Notifications",
      badge: "Real-Time Alerts",
      desc: "Receive alerts about opportunities and risks that may need action, helping teams keep important sales activity in view.",
      details: ["Order placed alerts sent to warehouse and billing", "Unvisited client alerts and missed appointment pings", "Manager escalation triggers for delayed reports"]
    },
    {
      title: "User Roles and Access",
      badge: "Enterprise Security",
      desc: "Provide different access levels for salespeople, supervisors and administrative teams, including HR and finance users involved in approvals.",
      details: ["Role-based permissions (Rep, Lead, Manager, Admin)", "Finance approval queues for travel payouts", "HR view for attendance integration"]
    }
  ];
  const faqs = [
    {
      q: "What is Sales-O?",
      a: "Sales-O is field sales management software from Oasys Tech Solutions. It brings together daily sales reporting, selfie attendance, GPS movement tracking, travel reimbursement information and performance dashboards."
    },
    {
      q: "What can employees include in a daily sales report?",
      a: "Employees can record clients visited, orders received, follow-ups, pending tasks, remarks and their next action plan directly from the mobile application."
    },
    {
      q: "Does Sales-O work without an internet connection?",
      a: "Daily sales report entry and attendance marking are available offline. The saved information automatically syncs when internet connectivity is restored."
    },
    {
      q: "How does Sales-O track field travel?",
      a: "Sales-O uses GPS logs to record employee movement during office hours. Travel records include start and end locations, journey duration and distance covered."
    },
    {
      q: "Does Sales-O support travel expense reimbursement?",
      a: "Sales-O calculates daily travel distance and uses company expense policies to calculate eligible travel amounts. You can discuss your reimbursement rules and approval requirements during the demo."
    },
    {
      q: "Can managers and employees have different access levels?",
      a: "Yes. The product supports different access levels for salespeople, team leaders or supervisors, and admin, HR and finance users."
    },
    {
      q: "How can we check pricing and implementation requirements?",
      a: "Book a demo with Oasys to discuss your team size, reporting process and operational requirements. The discussion can also cover deployment, integrations, onboarding and the applicable commercial proposal."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#d97706] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Track Field Sales. Stay Connected."
      name="Meet Sales-O."
      description="Manage daily sales reports, attendance, customer visits and travel expenses in one place. Sales-O helps field teams record their work on the move and gives managers a clearer view of everyday sales activity."
      primaryCta={{ label: "Book a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Modules", href: "#modules" }}
      capabilities={[
        { title: "Daily Sales Reporting", desc: "Field reports recorded on the move." },
        { title: "Attendance with Location", desc: "Check-ins with location details." },
        { title: "Travel & Expenses", desc: "Travel records ready for reimbursement." },
        { title: "Team Performance", desc: "A clear view of everyday sales activity." },
      ]}
      image={salesOLaptop}
      imageAlt="Sales-O CRM and Pipeline Management Dashboard on laptop"
      imageWidth={1023}
      imageHeight={639}
    >
      <SalesOCockpit />
    </ProductHero>

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. INTRODUCTION / DEMO VIDEO + WHY CHOOSE OASYS
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            See Sales-O in Action
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Follow a working day with Sales-O, from marking attendance and recording customer visits to submitting daily reports and reviewing team performance.
          </p>
        </SectionReveal>

        {
          /* Interactive Cinema Frame */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {
              /* Media Player Showcase */
            }
            <div className="lg:col-span-8 relative min-h-[320px] group">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1300&auto=format&fit=crop&q=85"
                alt="Sales-O Field Management Interface Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#d97706] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-amber-500/25"
                  aria-label="Watch Sales-O Demo"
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
              /* Sidebar Highlights */
            }
            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                  Real-Time Sales Operations
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Give reps the simplest on-the-go interface while providing supervisors with
                  unquestionable data on visits, orders, and reimbursements.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Selfie attendance with verified GPS stamp</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 flex-shrink-0" />
                  <span>Instant daily sales report generation</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>Policy-compliant automated travel expenses</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        {
          /* Why Choose Oasys Institutional Credibility Box */
        }
        <SectionReveal className="p-8 sm:p-12 rounded-3xl bg-[#f8fafd] border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-3">
                Why Choose Oasys
              </h3>
              <p className="text-base text-slate-600 leading-relaxed font-normal">
                Sales-O is backed by Oasys Tech Solutions’ experience in delivering technology solutions for government organisations and businesses across industries.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-4 text-center">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#d97706]">14+</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  Years of Technology Experience
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#070c18]">200+</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  Clients Served
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#d97706]">400+</div>
                <div className="text-xs font-semibold text-slate-600 mt-2 uppercase tracking-wide">
                  Projects Completed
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
    <section className="py-24 bg-[#fffdfa] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Built for Ground-Level Efficiency & Leadership Clarity
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Experience the core pillars of Sales-O designed to simplify everyday reporting for field reps while providing managers with verified operational truth.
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
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#d97706] text-white shadow-lg shadow-amber-600/25 ring-2 ring-amber-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
                  <div className="inline-block px-3 py-1 rounded-md bg-amber-50 text-[#d97706] text-xs font-bold uppercase tracking-wider mb-3">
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
                    <span className="text-slate-500 font-medium">Operational Guarantee:</span>
                    <span className="text-[#d97706]">{feat.metricNumber} {feat.metricLabel}</span>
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
         4. HOW IT WORKS / WORKFLOW (5-STEP NARRATIVE JOURNEY)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#070c18] text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            How Sales-O Works
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A streamlined day in the life of a field professional, from morning clock-in to evening report consolidation.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#d97706"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES (BUILT FOR TEAMS THAT SELL IN THE FIELD)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Built for Teams That Sell in the Field
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Sales-O supports the everyday reporting needs of teams that visit customers, travel between locations and manage sales activity away from the office.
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
         6. ALL MODULES (EXPLORE SALES-O MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Explore <span className="text-[#0085B5]">Sales-O</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Manage daily field activity through connected reporting, attendance, travel and performance tools.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {allModules.map((mod, i) => {
            const isFeaturedLast = i === allModules.length - 1;
            const accent = i % 3 === 1 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.05}
                className={isFeaturedLast ? "md:col-span-2 h-full" : "h-full"}
              >
                <OasysBrandFadeCard
                  image={SALES_MODULE_IMAGES[i % SALES_MODULE_IMAGES.length]}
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
      subtitle="Direct clarity on field sales capabilities, offline attendance, travel tracking, and implementation."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA (LET'S BRING IN ACTION)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Amber Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Let’s Bring in Action
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            See how Sales-O can bring daily reports, attendance and travel records into your team’s workflow. Share your requirements with Oasys and request a product walkthrough.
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
