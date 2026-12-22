import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./erp-experience.css";

gsap.registerPlugin(ScrollTrigger);

function getHighlightForProject(project) {
  const org = (project.org || "").toLowerCase();
  if (org.includes("civil supplies")) {
    return {
      metric: "30",
      label: "District Offices",
      scope: "SAP FICO, MM, SD & PP",
    };
  }
  if (org.includes("biju patnaik")) {
    return {
      metric: "137",
      label: "Affiliated Colleges",
      scope: "FICO, Student, LMS & Placement Portals",
    };
  }
  if (org.includes("utkal")) {
    return {
      metric: "75",
      label: "Affiliated Colleges",
      scope: "Finance, Student Lifecycle & Exams",
    };
  }
  if (org.includes("cuttack")) {
    return {
      metric: "Integrated",
      label: "ERP Implementation",
      scope: "FICO, MM, FLM, HCM & Real Estate System",
    };
  }
  if (org.includes("nalco")) {
    return {
      metric: "OMS & SAP",
      label: "Enterprise Integration",
      scope: "Budget Control & CapEx Monitoring",
    };
  }
  return {
    metric: "Enterprise",
    label: "SAP ERP Rollout",
    scope: project.org,
  };
}

export default function ErpImplementationExperience({ projects = [] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [mobileExpandedIdx, setMobileExpandedIdx] = useState(0);
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const bgPlaneTopRef = useRef(null);
  const bgPlaneBottomRef = useRef(null);
  const imageRef = useRef(null);
  const panelRef = useRef(null);

  const safeProjects = projects.length > 0 ? projects : [];
  const activeProject = safeProjects[selectedIdx] || safeProjects[0];
  const highlight = activeProject ? getHighlightForProject(activeProject) : null;

  // Section entrance & subtle decorative background parallax
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }

      if (bgPlaneTopRef.current) {
        gsap.to(bgPlaneTopRef.current, {
          y: 26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      if (bgPlaneBottomRef.current) {
        gsap.to(bgPlaneBottomRef.current, {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Image crossfade (0.4s) & highlight panel transition (0.3s, <=6px)
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { opacity: 0.25 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    }

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.4, y: 6 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [selectedIdx]);

  if (safeProjects.length === 0) return null;

  const desktopProjects = safeProjects.slice(0, 4);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="erp-experience-heading"
      className="erp-exp-section relative overflow-hidden py-20 lg:py-24"
    >
      {/* Decorative backdrop */}
      <div ref={bgPlaneTopRef} aria-hidden="true" className="erp-exp-bg-top" />
      <div ref={bgPlaneBottomRef} aria-hidden="true" className="erp-exp-corner-blue" />
      <div aria-hidden="true" className="erp-exp-corner-orange" />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-[min(1320px,calc(100%-3rem))]"
      >
        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between lg:mb-6">
          <div>
            <span className="erp-exp-accent-bar" aria-hidden="true" />
            <h2 id="erp-experience-heading" className="erp-exp-title">
              ERP Implementation
              <span className="block erp-exp-title-blue">Experience</span>
            </h2>
            <p className="erp-exp-sub">
              Delivering large-scale SAP ERP solutions for government,
              academia and public institutions across Odisha.
            </p>
          </div>

          <Link
            to="/case-studies"
            className="oasys-cta oasys-cta--primary self-start"
          >
            <span>View All ERP &amp; SAP Projects</span>
            <span className="circle" aria-hidden="true">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Desktop & Tablet */}
        <div className="hidden md:flex md:flex-col lg:flex-row lg:items-start gap-8 lg:gap-10">
          {/* Left: shaped image + navy stats bar */}
          <div className="w-full lg:w-[43%] shrink-0">
            <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
              <defs>
                <clipPath id="erp-exp-shape" clipPathUnits="objectBoundingBox">
                  <path d="M0.15,0.215 C0.155,0.19 0.17,0.18 0.2,0.172 L0.925,0.02 C0.975,0.01 1,0.03 1,0.075 L1,0.79 C1,0.84 0.99,0.87 0.96,0.9 L0.88,0.965 C0.85,0.99 0.82,1 0.78,1 L0.04,1 C0.005,1 -0.005,0.975 0.005,0.935 L0.125,0.3 C0.135,0.25 0.145,0.235 0.15,0.215 Z" />
                </clipPath>
                <clipPath id="erp-exp-swoosh-shape" clipPathUnits="objectBoundingBox">
                  <path d="M0,1 C0.3,0.8 0.65,0.35 0.93,0.06 C0.97,0.02 1,0.04 1,0.15 L1,1 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="erp-exp-showcase">
              <div className="erp-exp-swoosh" aria-hidden="true" />
              <div className="erp-exp-image-mask">
                <img
                  ref={imageRef}
                  key={activeProject.org}
                  src={activeProject.image}
                  alt={`${activeProject.org} SAP ERP implementation`}
                  loading="eager"
                />
              </div>
              <div ref={panelRef} className="erp-exp-stats">
                <Layers className="erp-exp-stats-icon" aria-hidden="true" />
                <div className="erp-exp-stats-label">
                  Large-scale
                  <br />
                  Implementations
                </div>
                <span className="erp-exp-stats-divider" aria-hidden="true" />
                <div>
                  <div className="erp-exp-stats-num">200+</div>
                  <div className="erp-exp-stats-sub">Modules Deployed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: project cards */}
          <div
            className="w-full lg:flex-1 flex flex-col gap-4"
            role="list"
            aria-label="ERP Implementation Projects"
          >
            {desktopProjects.map((project, idx) => {
              const isActive = selectedIdx === idx;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={project.org}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={isActive}
                  className={`erp-exp-card ${isActive ? "is-active" : ""}`}
                >
                  <span className="erp-exp-card-num">{num}</span>
                  <span className="erp-exp-card-sep" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="erp-exp-card-title">{project.org}</h3>
                    <p className="erp-exp-card-body">{project.body}</p>
                  </div>
                  <span className="erp-exp-arrow" aria-hidden="true">
                    <ArrowRight className="h-[18px] w-[18px]" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile (< 768px): Accessible Accordion with Expanded Image & Highlight */}
        <div className="flex flex-col gap-3 md:hidden">
          {safeProjects.map((project, idx) => {
            const isOpen = mobileExpandedIdx === idx;
            const num = String(idx + 1).padStart(2, "0");
            const itemHighlight = getHighlightForProject(project);

            return (
              <div
                key={project.org}
                className={`overflow-hidden rounded-[12px] border transition-colors duration-200 ${
                  isOpen
                    ? "bg-[#FFF3E8] border-[#F58220]"
                    : "bg-white border-[#E1E8EF]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setMobileExpandedIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[44px] w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0085B5]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-2xl font-semibold tabular-nums shrink-0"
                      style={{ color: isOpen ? "#F58220" : "#0085B5" }}
                    >
                      {num}
                    </span>
                    <span className="h-6 w-px bg-[#E1E8EF] shrink-0" aria-hidden="true" />
                    <span className="text-[17px] font-semibold text-[#0B2039] leading-snug">
                      {project.org}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-90 text-[#F58220]" : "text-[#0085B5]"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 space-y-4">
                    <p className="m-0 text-[14.5px] leading-relaxed text-[#475569]">
                      {project.body}
                    </p>

                    <div className="overflow-hidden rounded-xl border border-[#E1E8EF] bg-[#0B2039]">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.org} SAP ERP implementation`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="px-4 py-3 text-white flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-lg font-bold text-[#F58220]">
                            {itemHighlight.metric}
                          </span>
                          <span className="block text-xs text-white/90">
                            {itemHighlight.label}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-300 text-right">
                          {itemHighlight.scope}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
