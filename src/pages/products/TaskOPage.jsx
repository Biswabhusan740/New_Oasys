import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import BookStrategyCall from "../../form/BookStrategyCall";
import { TaskOCockpit } from "../../components/products/ProductCockpits";
import ProductHero from "../../components/products/ProductHero";
import ProductWorkflowFlow from "../../components/products/ProductWorkflowFlow";
import AccordionGallery from "../../components/AccordionGallery";
import OasysFaqSection from "../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../components/common/OasysBrandFadeCard";

const TASK_MODULE_IMAGES = [
  "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=85",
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
export default function TaskOPage() {
  const [openDemoModal, setOpenDemoModal] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const keyFeatures = [
    {
      id: "gantt-planning",
      title: "Project Planning and Gantt Charts",
      tagline: "Create project schedules with milestones and task dependencies. Use the Gantt chart to see how one deadline affects the work that follows.",
      points: [
        "Interactive Gantt timelines with visual critical-path highlights",
        "Automated dependency cascade adjustments when schedules shift",
        "Clear milestone markers tied to major contract deliverables",
        "Multi-project portfolio view to align departmental roadmaps"
      ],
      metricNumber: "100%",
      metricLabel: "Timeline Clarity",
      badge: "Gantt Dependencies",
      img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "task-tracking",
      title: "Task Ownership and Progress Tracking",
      tagline: "Assign and prioritise tasks. Use status updates and a project tracking dashboard to see what\u2019s in progress and what needs a follow-up.",
      points: [
        "Single task owners with granular co-assignee contributor roles",
        "Kanban status boards with customizable sprint columns",
        "Automated follow-up reminders and impending deadline alerts",
        "Centralized project dashboard with real-time completion tracking"
      ],
      metricNumber: "3x",
      metricLabel: "Faster Follow-ups",
      badge: "Accountability Matrix",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "resource-allocation",
      title: "Resource Allocation",
      tagline: "Allocate people and materials across tasks. Review workloads when schedules change or several projects need the same resources.",
      points: [
        "Workload capacity heatmaps showing over- and under-allocated staff",
        "Material inventory allocations connected directly to project tasks",
        "Conflict detection when multiple projects request the same specialists",
        "Dynamic re-balancing of tasks with one-click reassignments"
      ],
      metricNumber: "Zero",
      metricLabel: "Resource Burnout",
      badge: "Workload Balancing",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=85"
    },
    {
      id: "budget-risk",
      title: "Project Budget and Risk Management",
      tagline: "Estimate costs, track expenditure and flag delivery risks alongside the project plan.",
      points: [
        "Pre-project cost estimation versus live actual expenditure burn",
        "Early warning risk registries with severity and probability matrix",
        "Automated alerts when tasks exceed budget threshold caps",
        "Executive financial health reports ready for stakeholder review"
      ],
      metricNumber: "Zero",
      metricLabel: "Unmonitored Cost Overruns",
      badge: "Budget & Risk Control",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85"
    }
  ];
  const workflowSteps = [
    {
      num: "01",
      title: "Set the Schedule",
      desc: "Define deliverables, milestones, deadlines and dependencies.",
      sub: "Map project scope into connected timeline sequences and critical paths.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "02",
      title: "Assign Work and Resources",
      desc: "Give tasks to an owner and allocate the people or materials needed.",
      sub: "Ensure every task has accountable leadership and required supplies.",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "03",
      title: "Track Delivery",
      desc: "Review progress on dashboards and Gantt charts. Use reminders to keep upcoming work in view.",
      sub: "Maintain operational momentum through real-time status updates.",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&auto=format&fit=crop&q=85"
    },
    {
      num: "04",
      title: "Review Costs and Risks",
      desc: "Compare expenditure with the budget, track risks and use reports to review how the project is progressing.",
      sub: "Deliver projects on time, on budget, and within contractual expectations.",
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const industries = [
    {
      title: "IT and Consulting",
      highlight: "Client Engagements & Tech Deliverables",
      desc: "Track client deliverables, internal responsibilities and deadlines across several projects simultaneously. Manage scope changes, sprint cycles, and billable hour utilization from a central command hub.",
      img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Marketing Teams",
      highlight: "Campaign Timelines & Creative Pipelines",
      desc: "Coordinate campaign timelines, creative handoffs and shared files. Prevent bottlenecks between copywriters, designers, and media planners with transparent stage handovers.",
      img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Engineering Teams",
      highlight: "Cross-Functional Dependencies",
      desc: "Track work across departments, identify task dependencies and review the effect of schedule changes. Maintain technical documentation and QA checkpoints in lockstep with mechanical and software builds.",
      img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=85"
    },
    {
      title: "Distributed Teams",
      highlight: "Asynchronous Multi-Location Collaboration",
      desc: "Share files and project updates in one workspace when colleagues work from different locations. Ensure remote team members have equal visibility into project milestones and priority shifts.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=85"
    }
  ];
  const allModules = [
    {
      title: "Planning and Task Management",
      badge: "Gantt & Kanban",
      desc: "Build schedules, set dependencies, prioritise tasks and track milestones.",
      details: ["Drag-and-drop Gantt timeline with dependency links", "Agile Kanban boards with custom swimlanes", "Milestone checklists and automated reminder pings"]
    },
    {
      title: "Resource Management & Budgeting",
      badge: "Workload & Finance",
      desc: "Assign people and materials, estimate costs and monitor actual expenditure.",
      details: ["Team capacity calendars and workload balancing", "Material asset allocation and tracking", "Live budget consumption versus estimated targets"]
    },
    {
      title: "Risk Management and Reporting",
      badge: "Tracking & Accountability",
      desc: "Review project risks, create project summaries and use dashboards to spot work that needs attention.",
      details: ["Risk probability and impact matrix logging", "Automated executive delivery summary reports", "Slippage flags and bottleneck notification triggers"]
    },
    {
      title: "Team Collaboration & Workflows",
      badge: "Workspace Synchronicity",
      desc: "Use chat and file sharing to coordinate project work. Discuss workflow and integration requirements with Oasys during the demo.",
      details: ["Contextual in-task discussion threads", "Secure document repository with version controls", "Integration hooks for enterprise communications"]
    }
  ];
  const faqs = [
    {
      q: "What is Task-O?",
      a: "Task-O combines project planning, task management, resource allocation, budget tracking and team collaboration in one workspace."
    },
    {
      q: "Does Task-O have Gantt charts and task dependencies?",
      a: "Yes. Task-O supports Gantt charts, task dependencies and milestones so teams can see how work is sequenced and track progress against the plan."
    },
    {
      q: "Can I track project costs and resources in the same tool?",
      a: "Yes. You can allocate people and materials, estimate project budgets and track expenditure as the project progresses."
    },
    {
      q: "Is Task-O suitable for small teams and multi-team projects?",
      a: "Task-O is designed for teams ranging from startups and small businesses to larger organisations coordinating work across departments."
    },
    {
      q: "Can Task-O integrate with tools we already use?",
      a: "Task-O supports integrations and workflow customisation. Share the tools and processes you need to connect during the demo so Oasys can review the requirements."
    }
  ];
  return <div className="relative w-full bg-white text-[#070c18] overflow-x-hidden selection:bg-[#0891b2] selection:text-white">
    {
      /* ══════════════════════════════════════════════════════════════════════
         1. HERO SECTION (WITH 3D PARALLAX & MOTION GRAPHICS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <ProductHero
      headline="Plan Projects. Deliver on Time."
      name="Meet Task-O."
      description="Task-O is project management software from Oasys Tech Solutions. It brings task management, project schedules, resource allocation and budget tracking into one workspace so teams can see what\u2019s due, who owns it and what needs attention."
      primaryCta={{ label: "Book a Demo", onClick: () => setOpenDemoModal(true) }}
      secondaryCta={{ label: "Explore Modules", href: "#modules" }}
      capabilities={[
        { title: "Planning & Gantt", desc: "Schedules and milestones at a glance." },
        { title: "Task Tracking", desc: "Ownership and progress for every task." },
        { title: "Resource Allocation", desc: "Assign people and workload clearly." },
        { title: "Budget & Risk", desc: "Monitor project costs and risks." },
      ]}
    >
      <TaskOCockpit />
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
            See a Project Take Shape in Task-O
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Follow a project from its first plan through delivery. See how teams set milestones, assign tasks, review a Gantt chart and check progress against the schedule and budget.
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
                alt="Task-O Project Workspace Interface Showcase"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070c18] via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setOpenDemoModal(true)}
                  className="w-20 h-20 rounded-full bg-[#0891b2] text-white flex items-center justify-center shadow-2xl cursor-pointer mb-4 ring-8 ring-cyan-500/25"
                  aria-label="Watch Task-O Demo"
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
                  Unified Delivery Management
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  Connect high-level executive roadmaps with everyday task execution. Keep milestones, dependencies, team workloads, and budgets synchronized in one single source of truth.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>Real-time Gantt milestone dependencies</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>Resource workload balancing heatmaps</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <span>Integrated expenditure & delivery risk monitoring</span>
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
    <section className="py-24 bg-[#ecfeff]/30 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            See How Schedules, Workloads and Costs Fit Together
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            A comprehensive platform that ensures tasks are delivered on time, within capacity, and aligned with company budgets.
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
            className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeFeatureTab === idx ? "bg-[#0891b2] text-white shadow-lg shadow-cyan-600/25 ring-2 ring-cyan-400" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`}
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
                  <div className="inline-block px-3 py-1 rounded-md bg-cyan-50 text-[#0891b2] text-xs font-bold uppercase tracking-wider mb-3">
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
                    <span className="text-slate-500 font-medium">Operational Metric:</span>
                    <span className="text-[#0891b2]">{feat.metricNumber} {feat.metricLabel}</span>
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
            From Project Plan to Progress Review
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-normal">
            A structured 4-step framework ensuring every deliverable, deadline, and resource is accounted for.
          </p>
        </SectionReveal>

        <ProductWorkflowFlow
          steps={workflowSteps}
          activeStep={activeWorkflowStep}
          onSelectStep={setActiveWorkflowStep}
          accentColor="#0891b2"
        />
      </div>
    </section>

    {
      /* ══════════════════════════════════════════════════════════════════════
         5. INDUSTRIES (CLIENT WORK AND INTERNAL TEAMS)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#070c18] tracking-tight mb-4">
            Project Management for Client Work and Internal Teams
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-normal">
            Tailored workspace structures designed for consulting, marketing handoffs, engineering sprints, and remote teams.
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
         6. ALL MODULES (EXPLORE TASK-O MODULES)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section id="modules" className="py-20 lg:py-24 bg-[#F5F8FC] border-b border-[#DCE3EB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0B2039] tracking-tight mb-4">
            Explore <span className="text-[#0085B5]">Task-O</span> Modules
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal m-0">
            Manage everyday project delivery through connected planning, resource balancing, financial monitoring, and team collaboration.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {allModules.map((mod, i) => {
            const accent = i === 2 ? "#F58220" : "#0085B5";
            return (
              <SectionReveal
                key={mod.title}
                delay={i * 0.05}
                className="h-full"
              >
                <OasysBrandFadeCard
                  image={TASK_MODULE_IMAGES[i % TASK_MODULE_IMAGES.length]}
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
      subtitle="Direct answers regarding Gantt dependencies, cost tracking, team scale, and third-party integrations."
    />

    {
      /* ══════════════════════════════════════════════════════════════════════
         8. FINAL CTA (WALK THROUGH A PROJECT WITH TASK-O)
         ══════════════════════════════════════════════════════════════════════ */
    }
    <section className="py-24 sm:py-32 bg-[#070c18] text-white relative overflow-hidden text-center">
      {
        /* Ambient Radial Cyan Glow */
      }
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Walk Through a Project with Task-O
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto font-normal">
            Bring a project schedule or a typical team workflow. See how Task-O can bring tasks, milestones, resources and budget decisions together.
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
