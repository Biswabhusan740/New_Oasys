import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { MeetaTimeCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import meetatimeLaptop from "../../assets/images/products/meetatime-laptop.webp";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const MEETATIME_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=85",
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
export default function MeetaTimePage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = [
    {
      id: "scheduling-calendar",
      title: "Meeting Scheduling and Calendar",
      tagline: "Set the time and location and use the calendar to see upcoming board meetings and related events. Schedule recurring meetings for boards and committees that meet regularly.",
      points: [
        "Executive master calendar displaying corporate board & committee dates",
        "Automated recurrence rules for monthly, quarterly, and annual sessions",
        "Timezone-aware scheduling with automated calendar invitation sync",
        "Instant conflict alerts when overlapping executive meetings occur"
      ],
      metricNumber: "100%",
      metricLabel: "Quorum Alignment",
      badge: "Master Calendar",
      img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "agenda-management",
      title: "Board Agenda Management",
      tagline: "Add agenda items and discussion points so members can see what the meeting will cover and organisers can revisit topics at a future meeting.",
      points: [
        "Structured agenda outlines with estimated time allocations per topic",
        "Presenter tagging and document attachment links for each item",
        "Carry-over unfinished discussion points into upcoming board packs",
        "Real-time agenda re-ordering with automatic re-numbering"
      ],
      metricNumber: "Zero",
      metricLabel: "Omitted Discussion Points",
      badge: "Structured Agendas",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "document-sharing",
      title: "Board Document Sharing",
      tagline: "Upload reports, presentations and other meeting materials. Use permissions to manage who can view or edit documents and version history to keep track of updates.",
      points: [
        "Secure digital board pack compilation from multiple departmental reports",
        "Granular permission controls (Confidential, View Only, Full Board)",
        "Audit-logged version history preventing outdated briefing papers",
        "Encrypted digital reading environment accessible across devices"
      ],
      metricNumber: "256-Bit",
      metricLabel: "Encrypted Document Vault",
      badge: "Role-Governed Sharing",
      img: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "minutes-followup",
      title: "Meeting Minutes and Follow-Up",
      tagline: "Record notes and minutes during the meeting. Store them with the meeting materials and refer to previous discussion points when planning the next agenda.",
      points: [
        "In-meeting note capture mapped directly against specific agenda points",
        "Formalized minutes archival linked with historical board packs",
        "Action item tracking with assignee notifications and delivery dates",
        "One-click PDF export of official attested meeting minutes"
      ],
      metricNumber: "1-Click",
      metricLabel: "Attested Minutes Archival",
      badge: "Minutes & Actions",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=85"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Schedule the Meeting",
      desc: "Add meeting details and view the date on the calendar.",
      sub: "Define physical or hybrid location, attendee lists, and recurrence rules.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Build the Agenda",
      desc: "List discussion points and attach the documents members need to review.",
      sub: "Collate executive reports, financial statements, and board briefing notes.",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Share the Materials",
      desc: "Give authorised participants access to the agenda, reports and presentations.",
      sub: "Board members receive secure access to briefing packs ahead of the meeting.",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Record Minutes and Review Outcomes",
      desc: "Save notes and minutes with the meeting record. Use them to revisit discussions and prepare for the next meeting.",
      sub: "Create permanent meeting records and carry pending items into future agendas.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "Corporate Boards",
      highlight: "Enterprise Governance & Listed Companies",
      desc: "Give board members one place to see meeting dates, briefing materials and previous minutes. Maintain strict confidentiality around quarterly results, strategic acquisitions, and director resolutions.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Executive and Management Committees",
      highlight: "Leadership & Operational Councils",
      desc: "Use recurring scheduling to coordinate meetings and carry discussion points into the next agenda. Align C-suite executives around monthly operational metrics and cross-departmental initiatives.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Education & Academic Committees",
      highlight: "Universities, Trusts & Public Bodies",
      desc: "Organise agendas, reports and meeting records so committee members can prepare and find past materials. Ensure compliance with academic governing bodies, statutory filings, and grant approvals.",
      img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const allModules = [
    {
      title: "Meetings and Calendar",
      badge: "Scheduling Hub",
      desc: "Schedule one-time or recurring meetings and keep meeting details and related events in view.",
      details: ["Master board calendar with recurrence controls", "Room and hybrid meeting link integration", "Automated email notifications and reminder pings"]
    },
    {
      title: "Agendas and Discussion Points",
      badge: "Topic Sequencing",
      desc: "Build an agenda, add topics and use comments to discuss agenda items and documents.",
      details: ["Drag-and-drop agenda item sequencing", "Pre-meeting commentary and discussion threads", "Timekeeper guidance per agenda section"]
    },
    {
      title: "Minutes and Document Management",
      badge: "Records Archive",
      desc: "Record and store minutes, share materials and control document access.",
      details: ["In-session minutes recording template", "Encrypted document sharing with permission levels", "Historical minutes library searchable by date and keyword"]
    },
    {
      title: "Appointment Booking",
      badge: "Executive Scheduling",
      desc: "Accept online appointment requests and let staff enter bookings received by phone or email.",
      details: ["Director appointment request portal", "Front desk manual booking entry support", "Buffer time and availability rules"]
    },
    {
      title: "Meeting Analytics and Reporting",
      badge: "Governance Tracking",
      desc: "Review meeting outcomes and use reports to prepare for future sessions.",
      details: ["Director attendance and quorum percentages", "Resolution tracking and decision registries", "Meeting cycle time and agenda completion metrics"]
    }
  ];
  const faqs = [
    {
      q: "What is board meeting management software?",
      a: "Board meeting management software helps boards and committees organise their meetings in one place. MeetaTime brings together scheduling, agenda preparation, document sharing and minutes."
    },
    {
      q: "Can MeetaTime be used as a board portal?",
      a: "MeetaTime gives authorised members one place to view meeting details, agendas, documents and minutes. Access permissions can be set according to how your board shares materials."
    },
    {
      q: "Can I schedule recurring committee meetings?",
      a: "Yes. MeetaTime supports recurring meetings and appointments. Organisers can use the calendar to see upcoming dates."
    },
    {
      q: "Can board members access documents before a meeting?",
      a: "Yes. Organisers can upload reports, presentations and agendas and share them with participants. Access settings control who can view or edit documents."
    },
    {
      q: "Can we keep minutes from previous meetings?",
      a: "Yes. MeetaTime supports recording minutes and storing them with other meeting documents for later reference."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#4f46e5] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Organised Meetings. Clear Decisions."
      name="Meet MeetaTime."
      description="MeetaTime is board meeting management software from Oasys Tech Solutions. It helps meeting organisers schedule board and committee meetings, prepare agendas, share documents and keep the minutes accessible for follow-up."
      primaryCta={{ label: "Book a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Modules", href: "#modules" }}
      capabilities={[
        { title: "Meeting Scheduling", desc: "Board and committee meetings on one calendar." },
        { title: "Agenda Management", desc: "Prepare agendas and discussion points." },
        { title: "Document Sharing", desc: "Share board papers with the right people." },
        { title: "Minutes & Follow-Up", desc: "Keep decisions accessible for follow-up." },
      ]}
      image={meetatimeLaptop}
      imageAlt="Meet-A-Time Board and Meeting Management Dashboard on laptop"
      imageWidth={911}
      imageHeight={588}
    >
      <MeetaTimeCockpit />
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
            See a Board Meeting Come Together
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Follow a meeting from scheduling through follow-up. See how an organiser adds discussion points, shares reports with members and files the minutes where authorised participants can find them.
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
                alt="MeetaTime Board Meeting Platform Interface Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#4f46e5] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-indigo-500/25"
                  aria-label="Watch MeetaTime Demo"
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
                  Fiduciary Order & Clarity
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Give committee members and board secretariats one dedicated, role-governed environment where meeting notices, agenda packets, and formal minutes are accessible anytime.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Structured agenda packets distributed before session</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 flex-shrink-0" />
                  <span>Real-time in-meeting minutes and resolution recording</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 flex-shrink-0" />
                  <span>Permanent searchable historical minutes repository</span>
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
    <section className="py-24 bg-[#eef2ff]/30 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Give Members the Information They Need Before the Meeting
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Structured agenda planning, permission-controlled document distribution, and searchable minutes keep every committee aligned.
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
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#4f46e5] text-white shadow-lg shadow-indigo-600/25 ring-2 ring-indigo-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
                  <div className="inline-block px-3 py-1 rounded-md bg-indigo-50 text-[#4f46e5] text-xs font-bold uppercase tracking-wider mb-3">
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
                    <span className="text-slate-500 font-medium">Governance Metric:</span>
                    <span className="text-[#4f46e5]">{feat.metricNumber} {feat.metricLabel}</span>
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
            From Scheduling to the Next Agenda
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A smooth 4-step workflow that keeps secretariats and committee members aligned from invitation to follow-up.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#4f46e5"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES (BOARDS AND COMMITTEES THAT MEET REGULARLY)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Built for Boards and Committees That Meet Regularly
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Structured governance workflows for corporate boards, management committees, and trusts.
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
         6. ALL MODULES (EXPLORE MEETATIME MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Explore <span className="text-[#0085B5]">MeetaTime</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Manage everyday board and committee logistics through connected scheduling, agendas, document governance, and meeting analytics.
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
                  image={MEETATIME_MODULE_IMAGES[i % MEETATIME_MODULE_IMAGES.length]}
                  alt={mod.title}
                  eyebrow={`${String(i + 1).padStart(2, "0")} · ${mod.badge}`}
                  title={mod.title}
                  description={mod.desc}
                  imageHeight="h-44 sm:h-48"
                >
                  <ul className="mt-auto space-y-2 pt-4 border-t border-[#E1E8EF] list-none p-0 m-0">
                    {mod.details.map((d, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-[13px] text-[#334155] leading-snug"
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
      subtitle="Direct clarity on board portal access, recurring meetings, pre-meeting document access, and minutes preservation."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA (PLAN YOUR NEXT BOARD MEETING WITH MEETATIME)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Indigo Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Plan Your Next Board Meeting with MeetaTime
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Tell us how your board or committee schedules meetings, sends documents and records minutes today. We’ll walk through those steps in MeetaTime.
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
