import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { DravyaOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import dravyaOLaptop from "../../assets/images/products/dravya-o-laptop.webp";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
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
export default function DravyaOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [brochureName, setBrochureName] = useState("");
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureSuccess, setBrochureSuccess] = useState(false);
  const handleBrochureDownload = (e) => {
    e.preventDefault();
    if (brochureEmail.trim() && brochureName.trim()) {
      setBrochureSuccess(true);
      const link = document.createElement("a");
      link.href = "/Oasys-E-Governance-Brochure.pdf";
      link.download = "Dravya-O-Inventory-Management-Brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  const workflowSteps = [
    {
      num: "01",
      title: "Organize Your Materials",
      desc: "Create a central item list with unique codes so every warehouse tracks stock the same way.",
      sub: "Item codes, units of measure, and clear product categories.",
      img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Manage Purchasing",
      desc: "Create purchase orders and keep supplier records organized for the materials you need.",
      sub: "Vendor quotes, rate contracts, delivery times, and purchase approvals.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Record Incoming Stock",
      desc: "Log received materials right away so available stock counts stay accurate.",
      sub: "Goods Receipt Notes (GRN), barcode/RFID intake, and quality checks.",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Track Transfers & Issues",
      desc: "Follow stock moving between warehouses and record items sold or issued for daily use.",
      sub: "Warehouse transfer notes, material issue slips, and dispatches.",
      img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "05",
      title: "Monitor & Replenish",
      desc: "Track stock levels and expiry dates with automatic alerts when it is time to reorder.",
      sub: "Smart reorder triggers, low-stock alerts, and usage tracking.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "06",
      title: "Verify Your Inventory",
      desc: "Compare physical stock with system counts and fix mismatches quickly.",
      sub: "Regular stock counts, mobile scanner checks, and easy updates.",
      img: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "07",
      title: "Review & Improve",
      desc: "Use stock reports, supplier scores, and cost insights to make better buying plans.",
      sub: "Fast-moving item reports, lower storage costs, and supplier delivery tracking.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "Manufacturing",
      highlight: "Plant Floor & Production Stores",
      desc: "Help factories track raw materials and daily usage so purchasing stays ahead of production. Stop costly assembly line delays with timely restock alerts.",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Healthcare",
      highlight: "Hospitals, Pharmacies & Clinical Stores",
      desc: "Help hospitals and pharmacies monitor essential supplies, batch expiry dates, and restock needs. Keep clear records for medicines and surgical supplies.",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Retail",
      highlight: "Multi-Store & Central Distribution",
      desc: "Give stores a clear view of what is on the shelf, what is moving, and what to reorder. Keep shelves stocked without tying up cash in unsold items.",
      img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Construction",
      highlight: "Job Sites, Yards & Contractors",
      desc: "Help contractors track bought materials, site transfers, and daily usage across job sites. Reduce waste and match deliveries to actual project use.",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const whyUsePoints = [
    {
      title: "Stock Auditing & Reconciliation",
      badge: "Accurate Counts",
      desc: "Compare physical stock with system counts and spot mismatches early so your numbers stay reliable.",
      details: ["Barcode & RFID stock counts", "Clear mismatch logs and history", "Instant stock balance updates"]
    },
    {
      title: "Inventory Valuation & Cost Control",
      badge: "Cost Control",
      desc: "See the real value of your stock on hand and spot where storage or ordering costs are creeping up.",
      details: ["FIFO, LIFO & Weighted Average costing", "Lower storage and holding costs", "Spot slow-moving stock early"]
    },
    {
      title: "Connected Systems & Mobile Access",
      badge: "ERP & Mobile Sync",
      desc: "Sync stock data with your ERP via API. Let teams check stock and approve requests on the mobile app.",
      details: ["Two-way SAP & Oracle sync", "Mobile barcode scanning", "Works offline and syncs later"]
    },
    {
      title: "Role-Based Access Control",
      badge: "Access & Security",
      desc: "Control who can view, edit, or approve stock records based on their job role.",
      details: ["Permissions for Storekeepers, Buyers & Managers", "Approval steps for stock dispatch", "Secure, audit-ready logs"]
    }
  ];
  const faqs = [
    {
      q: "What is Dravya-O inventory management software?",
      a: "Dravya-O is inventory management software from OASYS Tech Solutions. It helps businesses handle purchasing, track stock, monitor material transfers, and review stock reports from order to use."
    },
    {
      q: "Can Dravya-O manage stock across multiple warehouses?",
      a: "Yes. Dravya-O tracks stock levels across multiple warehouses and logs every transfer between locations."
    },
    {
      q: "How does Dravya-O help reduce stock shortages and excess inventory?",
      a: "Dravya-O uses low-stock alerts, usage trends, and smart reorder reminders based on supplier delivery times so you buy just what you need."
    },
    {
      q: "Can Dravya-O connect with our ERP and barcode or RFID systems?",
      a: "Yes. Dravya-O connects with ERPs via API and works with barcode scanners, RFID readers, and IoT devices."
    },
    {
      q: "Can teams use Dravya-O on mobile or without an internet connection?",
      a: "Yes. Teams can check stock and approve requests on the mobile app, and record entries offline—everything syncs once back online."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#059669] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Control Materials. Master Inventory."
      name="Meet Dravya-O."
      description="A complete inventory tool for businesses that rely on accurate stock. Dravya-O connects purchasing, warehouses, and operations so you have clear control from order to use."
      primaryCta={{ label: "Request a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Capabilities", href: "#features" }}
      capabilities={[
        { title: "Material Organisation", desc: "Structured item and category records." },
        { title: "Purchasing & Receipts", desc: "Orders and incoming stock in one flow." },
        { title: "Transfers & Issues", desc: "Track stock movement across locations." },
        { title: "Audit & Valuation", desc: "Reconcile stock and control costs." },
      ]}
      image={dravyaOLaptop}
      imageAlt="Dravya-O Inventory and Material Management Dashboard on laptop"
      imageWidth={956}
      imageHeight={682}
    >
      <DravyaOCockpit />
    </ProductHero>

    {
      /* ══════════════════════════════════════════════════════════════════════
         2. PRODUCT INTRODUCTION / VIDEO
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="pt-8 sm:pt-10 lg:pt-12 pb-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4 leading-tight">
            Your Business Moves Every Day. Know Where Your Materials Stand.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            What’s available? What’s running low? What needs to be ordered next? Dravya-O brings these answers together, so your team spends less time chasing stock updates.
          </p>
        </SectionReveal>

        {
          /* Interactive Cinema Frame for Demo */
        }
        <SectionReveal className="relative rounded-3xl overflow-hidden border border-slate-300 shadow-2xl bg-[#070c18] text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[400px]">
            {
              /* Media Preview Showcase */
            }
            <div className="lg:col-span-8 relative aspect-video lg:aspect-auto min-h-[240px] group overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1300&auto=format&fit=crop&q=85"
                alt="Dravya-O Inventory Application Interface Showcase"
                className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#059669] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-emerald-500/25"
                  aria-label="See Dravya-O in Action"
                >
                  <svg className="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </motion.button>
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  See Dravya-O in Action
                </span>
              </div>
            </div>

            {
              /* Sidebar Capabilities */
            }
            <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                  From Purchase to Use
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Link daily stock tracking with smarter buying. Follow every item, catch shortages early, and avoid tying up cash in extra stock.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Live stock levels across all warehouses</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>Smart reorder point alerts</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400 flex-shrink-0" />
                  <span>Batch expiry & FIFO rotation reminders</span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         3. KEY FEATURES (MAJOR & SMALL CARDS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="features" className="py-24 bg-[#f8fafd] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Know Your Stock. Plan Your Next Move.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Get a clear view of stock levels, supplier deliveries, and transfers across every location.
          </p>
        </SectionReveal>

        {
          /* Major Cards (2 Big Cards) */
        }
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {
            /* Major Card 1 */
          }
          <SectionReveal className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-50 text-[#059669] text-xs font-bold uppercase tracking-wider mb-4">
                Live Stock View
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                Centralized Inventory Control
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                See all item records and stock levels in one place. Track quantities across warehouses and check turnover and supplier performance at a glance.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>Live stock tracking across all warehouse locations</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>Stock turnover reports and supplier scorecards</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=900&auto=format&fit=crop&q=85"
                alt="Centralized inventory dashboard oversight"
                className="w-full h-[220px] object-cover"
              />
            </div>
          </SectionReveal>

          {
            /* Major Card 2 */
          }
          <SectionReveal className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-50 text-[#059669] text-xs font-bold uppercase tracking-wider mb-4">
                Smart Restocking
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#070c18] mb-4">
                Intelligent Stock Planning
              </h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6 font-normal">
                Plan reorders around actual usage, seasonal spikes, and supplier delivery times. Smart alerts help you buy what you need when you need it.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>Usage-based demand forecasts and reorder alerts</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="oasys-bullet mt-0.5" aria-hidden="true" />
                  <span>Cost insights for smarter purchasing decisions</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=85"
                alt="Intelligent stock planning and demand analytics"
                className="w-full h-[220px] object-cover"
              />
            </div>
          </SectionReveal>
        </div>

        {
          /* Small Cards (3 Focused Cards) */
        }
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SectionReveal delay={0.05} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <div className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
              Procurement
            </div>
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              Purchase & Supplier Management
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Create purchase orders and manage supplier information in one place, keeping purchasing organized around your material requirements.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.1} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <div className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
              Logistics & Dispatch
            </div>
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              Stock Movement & Material Issues
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Track warehouse transfers, sales and material issues, with stock deductions that keep inventory records aligned with outgoing quantities.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.15} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] transition-all">
            <div className="inline-block px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
              Loss Prevention
            </div>
            <h4 className="text-xl font-bold text-[#070c18] mb-3">
              Expiry Tracking & Stock Alerts
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Monitor batch-wise expiry dates and receive low-stock reminders, helping your team act before materials run out or become unusable.
            </p>
          </SectionReveal>
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         4. HOW DRAVYA-O WORKS (7-STAGE CONNECTED WORKFLOW)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#070c18] text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            From Purchase to Consumption, Keep Every Stage Connected
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A 7-stage operational workflow that provides complete material visibility and financial control.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#059669"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRY USE CASES
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Built for Businesses Where Every Material Matters
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            When missing stock delays work or excess inventory ties up money, better visibility makes a difference. Dravya-O helps teams across these industries manage the materials their daily operations depend on.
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
         6. WHY USE DRAVYA-O? (4 CORE CAPABILITIES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#f8fafd] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Stronger Control Behind Every Stock Decision
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Eliminate guesswork with rigorous reconciliation, cost accounting, and mobile-enabled controls.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUsePoints.map((item, i) => <SectionReveal
            key={item.title}
            delay={i * 0.08}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:border-[#059669] hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-50 text-[#059669] text-xs font-bold uppercase tracking-wider mb-4">
                {item.badge}
              </div>
              <h3 className="text-xl font-bold text-[#070c18] mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                {item.desc}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100">
              {item.details.map((d, dIdx) => <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>{d}</span>
              </div>)}
            </div>
          </SectionReveal>)}
        </div>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         7. BROCHURE DOWNLOAD (NAME & EMAIL FORM)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionReveal className="p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-[#f8fafd] via-white to-emerald-50/40 border border-slate-200 shadow-xl text-center relative overflow-hidden">

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#070c18] mb-4">
            Get a Closer Look at Dravya-O
          </h3>

          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8 font-normal">
            Explore how Dravya-O brings material tracking, inventory planning and operational control together. Download the brochure for a closer look at its capabilities and how they could fit your business.
          </p>

          {brochureSuccess ? <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 max-w-lg mx-auto shadow-sm">
            <div className="text-2xl mb-1">✓</div>
            <div className="font-bold text-lg mb-1">Brochure downloaded successfully.</div>
            <p className="text-xs text-emerald-700">
              Your PDF overview is ready. Our material management specialists are on standby
              to walk you through any architecture questions.
            </p>
          </div> : <form
            onSubmit={handleBrochureDownload}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-4xl mx-auto mb-6"
          >
            <input
              type="text"
              required
              placeholder="Your Full Name"
              value={brochureName}
              onChange={(e) => setBrochureName(e.target.value)}
              className="w-full sm:flex-1 min-w-[200px] px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#059669] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <input
              type="email"
              required
              placeholder="Corporate Email Address"
              value={brochureEmail}
              onChange={(e) => setBrochureEmail(e.target.value)}
              className="w-full sm:flex-1 min-w-[220px] px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-[#059669] text-sm text-[#070c18] bg-white shadow-inner"
            />
            <button
              type="submit"
              className="oasys-cta oasys-cta--primary w-full sm:w-auto shrink-0 whitespace-nowrap"
            >
              Download Dravya-O Brochure
            </button>
          </form>}

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5">✓ Institutional PDF</span>
            <span className="flex items-center gap-1.5">✓ Full Feature Matrix</span>
            <span className="flex items-center gap-1.5">✓ Instant Download</span>
          </div>
        </SectionReveal>
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#f4f7fc"
      subtitle="Find answers to key architectural, warehouse synchronization, and ERP questions regarding Dravya-O."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         9. FINAL CTA (MAKE YOUR NEXT STOCK DECISION WITH CONFIDENCE)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Emerald Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Make Your Next Stock Decision with Confidence
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            See how Dravya-O can help your team organize materials, plan purchases and keep daily operations moving.
          </p>

          <button
            type="button"
            onClick={() => setOpenDemoModal(true)}
            className="oasys-cta oasys-cta--primary"
          >
            <span>Request a Demo</span>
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
