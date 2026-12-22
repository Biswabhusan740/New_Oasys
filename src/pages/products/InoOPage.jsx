import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { InoOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const INO_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1100&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1100&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1100&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1100&auto=format&fit=crop&q=85",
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
export default function InoOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [expandedModules, setExpandedModules] = useState({});
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = [
    {
      id: "geofencing",
      title: "Geofencing and Location Verification",
      tagline: "Define a virtual boundary for an office, school or worksite. Use location data to verify attendance and record entry or exit at that site.",
      points: [
        "Centimeter-precise virtual polygons for campuses, factories, and offices",
        "Automated entry and exit timestamping when crossing perimeter fences",
        "Multi-branch and multi-site configuration managed from one console",
        "Strict anti-spoofing algorithms preventing fake GPS coordinate injections"
      ],
      metricNumber: "100%",
      metricLabel: "Perimeter Accuracy",
      badge: "Geofenced Boundary",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "liveness",
      title: "Face Recognition with Liveness Detection",
      tagline: "Add a biometric identity check to the attendance workflow. Liveness detection helps identify attempts to use a photo or other spoofed input.",
      points: [
        "AI optical depth mesh verifying 3D facial topology and micro-expressions",
        "Sub-second biometric match against encrypted central facial templates",
        "Immediate rejection of printed photos, digital screens, or proxy attempts",
        "Touchless, hygienic clock-in designed for high-concurrency peak hours"
      ],
      metricNumber: "99.98%",
      metricLabel: "Anti-Spoof Precision",
      badge: "Liveness Biometrics",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "offline",
      title: "Offline Attendance",
      tagline: "Keep recording attendance where internet access is limited. This is useful for remote sites, plants and other locations with intermittent connectivity.",
      points: [
        "Fully standalone local authentication on secure mobile hardware",
        "Encrypted offline punch queue with tamper-evident digital signatures",
        "Automated background sync as soon as cellular or Wi-Fi data connects",
        "Zero workflow disruption in basements, rural fields, or remote facilities"
      ],
      metricNumber: "Zero",
      metricLabel: "Connectivity Downtime",
      badge: "Offline Storage Engine",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "alerts",
      title: "Attendance Alerts and Reporting",
      tagline: "Receive notifications for check-ins, check-outs and missed punches. Review discrepancies in attendance reports before records are used downstream.",
      points: [
        "Instant push notifications for late arrivals, early exits, and missing punches",
        "Audit-ready reconciliation dashboards for HR and operational managers",
        "Direct export to payroll systems with verified shift hours calculated",
        "Discrepancy review workflows with supervisor approval and note history"
      ],
      metricNumber: "Real-Time",
      metricLabel: "Discrepancy Alerts",
      badge: "Audited Reporting",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Set Attendance Locations",
      desc: "Define geofenced areas for offices, plants, worksites or classrooms.",
      sub: "Draw perimeter polygons on interactive maps with defined radius tolerances.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Record Attendance",
      desc: "Use location verification and face recognition as part of your attendance process.",
      sub: "Employees check in within boundary with instantaneous liveness confirmation.",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Review Exceptions",
      desc: "Check missed punches and other discrepancies, and review the relevant attendance records.",
      sub: "Supervisors resolve anomalies with full context, timestamps, and geolocation tags.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Prepare Records for Payroll",
      desc: "Review attendance reports and connect reviewed records to your payroll process where integration is configured.",
      sub: "One-click export of gross working hours, overtime, and validated timesheets.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "Offices and Multi-Site Businesses",
      highlight: "Corporate & Regional Branches",
      desc: "Verify check-ins at each designated office and review attendance across work locations. Eliminate proxy attendance, synchronize multi-branch working hours, and manage distributed hybrid personnel from a single administrative hub.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Plants and Remote Worksites",
      highlight: "Manufacturing, Mines & Logistics",
      desc: "Record attendance at site boundaries and keep recording when internet access is limited. Designed to handle rugged, low-bandwidth environments where shift handovers require high-speed biometric throughput without lag.",
      img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Schools, Colleges and Universities",
      highlight: "Classrooms, Faculties & Campuses",
      desc: "Use classroom-specific geofences. The supported classroom workflow includes a teacher-led group photo and a student self-attendance fallback, cutting roll-call duration from 15 minutes to under 30 seconds per lecture.",
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const allModules = [
    {
      title: "Mobile Attendance Tracking",
      badge: "Geofenced Mobile App",
      desc: "Record check-ins and check-outs within predefined zones, with attendance timestamps and location verification.",
      details: ["Real-time GPS validation against site bounds", "Automated entry/exit detection without manual tapping", "Multi-shift schedule support with grace periods"]
    },
    {
      title: "Biometric Verification",
      badge: "AI Facial Liveness",
      desc: "Use AI-powered face recognition and liveness detection to help verify identity when attendance is marked.",
      details: ["3D facial mesh liveness check to prevent photo spoofing", "Encrypted facial template storage compliant with privacy laws", "Sub-second verification even with facial accessories"]
    },
    {
      title: "Alerts and Reports",
      badge: "Discrepancy Intelligence",
      desc: "Review attendance history and receive status updates, including missed-punch and discrepancy alerts.",
      details: ["Instant push notifications for absent and late personnel", "Supervisor exception approval workflow", "Comprehensive monthly attendance summary sheets"]
    },
    {
      title: "Holiday Mapping & Payroll Integration",
      badge: "Payroll Harmonization",
      desc: "Account for holidays in attendance tracking and connect attendance data to an existing payroll system. Discuss your payroll system and requirements with Oasys during the demo.",
      details: ["Regional state holiday calendar mapping", "Direct sync with People-O, SAP, and custom ERP payroll engines", "Automated variable pay & overtime calculation inputs"]
    }
  ];
  const faqs = [
    {
      q: "What is a geofencing attendance app?",
      a: "A geofencing attendance app uses a virtual boundary around a physical location. INO-O uses that boundary to verify where attendance is marked and record entry or exit at designated sites."
    },
    {
      q: "Can employees mark attendance without internet access?",
      a: "Yes. INO-O supports offline attendance recording for locations with limited connectivity. Punches are encrypted locally and automatically synced once a network connection is available."
    },
    {
      q: "Can INO-O be used for school attendance?",
      a: "Yes. INO-O supports classroom-specific geofences, a teacher-led group photo option and student self-attendance as a fallback."
    },
    {
      q: "Can INO-O connect to our payroll software?",
      a: "INO-O supports payroll integration. The available connection and setup depend on your payroll system and attendance workflow."
    },
    {
      q: "How does INO-O handle attendance data?",
      a: "INO-O collects location data with user consent. Access to sensitive information is restricted to authorised users, and data is encrypted in transit and at rest."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#7c3aed] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Right Person. Right Place."
      name="Meet INO-O."
      description="INO-O is a geofencing attendance app from Oasys Tech Solutions. It records check-ins and check-outs at defined locations, uses face recognition with liveness detection and supports offline attendance where connectivity is limited."
      primaryCta={{ label: "Book a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Modules", href: "#modules" }}
      capabilities={[
        { title: "Geofenced Attendance", desc: "Check-ins at defined locations." },
        { title: "Face Recognition", desc: "Liveness detection against proxy attendance." },
        { title: "Offline Attendance", desc: "Record attendance without connectivity." },
        { title: "Alerts & Reports", desc: "Exceptions and payroll-ready records." },
      ]}
    >
      <InoOCockpit />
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
            See INO-O in Action
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Follow an attendance entry from a designated worksite or classroom to the attendance report. See how location verification, face recognition and missed-punch alerts help administrators review the record.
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
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1300&auto=format&fit=crop&q=85"
                alt="INO-O Attendance Management Mobile Interface Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-purple-500/25"
                  aria-label="Watch INO-O Demo"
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
                  Zero Proxy Attendance
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  By combining virtual geofences with neural facial liveness detection, INO-O ensures that every attendance record represents the right person, at the right site, at the exact required time.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Perimeter geofence check before camera opens</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span>Liveness validation rejects photos & screen spoofs</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>Automatic sync when returning from offline zones</span>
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
    <section className="py-24 bg-[#faf5ff]/40 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Know Who Checked In, Where and When
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Eliminate attendance ambiguities through high-precision geofencing, biometric validation, and automated discrepancy reporting.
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
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-600/25 ring-2 ring-purple-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
                  <div className="inline-block px-3 py-1 rounded-md bg-purple-50 text-[#7c3aed] text-xs font-bold uppercase tracking-wider mb-3">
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
                    <span className="text-slate-500 font-medium">Verified System Metric:</span>
                    <span className="text-[#7c3aed]">{feat.metricNumber} {feat.metricLabel}</span>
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
         4. HOW IT WORKS / WORKFLOW (4-STAGE PIPELINE)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-[#070c18] text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            From Check-In to Attendance Review
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A clear 4-step path from setting designated worksites to payroll integration.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#7c3aed"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES (WORKPLACES AND CAMPUSES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Attendance Tracking for Workplaces and Campuses
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Tailored boundary definitions and verification workflows for offices, industrial sites, and education campuses.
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
         6. ALL MODULES (EXPLORE INO-O MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Explore <span className="text-[#0085B5]">INO-O</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Manage everyday workforce attendance through connected geofencing, facial recognition, exception reporting, and payroll integration.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {allModules.map((mod, i) => {
            const accent = i === 2 ? "#F58220" : "#0085B5";
            const isLong = mod.desc && mod.desc.length > 135;
            const isExpanded = !!expandedModules[mod.title];
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.05}
                className="h-full"
              >
                <OasysBrandFadeCard
                  image={INO_MODULE_IMAGES[i % INO_MODULE_IMAGES.length]}
                  alt={mod.title}
                  eyebrow={`${String(i + 1).padStart(2, "0")} · ${mod.badge}`}
                  title={mod.title}
                  imageHeight="h-44 sm:h-48"
                >
                  <p
                    className={`m-0 text-sm sm:text-[15px] leading-relaxed text-[#475569] ${
                      isLong && !isExpanded ? "line-clamp-2" : ""
                    }`}
                  >
                    {mod.desc}
                  </p>
                  {isLong && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedModules((prev) => ({
                          ...prev,
                          [mod.title]: !prev[mod.title],
                        }))
                      }
                      className="mt-2 self-start text-xs font-semibold cursor-pointer bg-transparent border-0 p-0 hover:underline"
                      style={{ color: accent }}
                    >
                      {isExpanded ? "Show less" : "Read more"}
                    </button>
                  )}
                  <ul className="mt-auto space-y-2 pt-5 border-t border-[#E1E8EF] list-none p-0 m-0">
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
         7. FREQUENTLY ASKED QUESTIONS (FAQS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <OasysFaqSection
      faqs={faqs}
      background="#ffffff"
      subtitle="Direct clarity on geofencing boundaries, offline operation, classroom workflows, and payroll synchronization."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Violet Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            See How INO-O Would Work at Your Sites
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Tell us where your people check in and how you review attendance today. We’ll walk through geofencing, offline attendance and payroll integration for your setup.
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
