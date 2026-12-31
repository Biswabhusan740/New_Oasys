import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState, useMemo, useRef, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CandidateService } from "../../services/candidateService";
import {
  JOB_OPENINGS
} from "../../data/careersData";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  Clock,
  X,
  Upload,
  Check,
  Code2,
  Briefcase,
  Sparkles,
  Minus,
  Plus,
  RotateCcw,
  GraduationCap,
  Users,
  BookOpen,
  Compass,
  Play,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  Instagram,
  Award,
  Bookmark,
  Star
} from "lucide-react";
import { getSection } from "@/services/content/pageContent";
import page_careers from "@/content/pages/careers/careers.json";
import { resolveAsset } from "@/assets/assetRegistry";
import "./careers.css";
const JOBS_PER_PAGE = 6;
const page = page_careers;
const heroSec = getSection(page, "careers-hero");
const searchSec = getSection(page, "careers-search");
const pathwaysSec = getSection(page, "careers-pathways");
const cultureSec = getSection(page, "careers-culture");
const buildersSec = getSection(page, "careers-builders");
const socialSec = getSection(page, "careers-social");
const generalCta = getSection(page, "careers-general-cta");
const jobDetail = getSection(page, "careers-job-detail");
const applyModal = getSection(page, "careers-apply-modal");
const termsDialog = getSection(page, "careers-terms-dialog");
const applyFields = applyModal.fields;
export default function CareersPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const currentUser = CandidateService.getCurrentUser();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);
  const selectedJobDetail = useMemo(() => {
    if (!slug) return null;
    return JOB_OPENINGS.find((j) => j.id === slug) || null;
  }, [slug]);
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "28%"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedJobId, setExpandedJobId] = useState(null);
  const [isLocationOpen, setIsLocationOpen] = useState(true);
  const [isAreaOpen, setIsAreaOpen] = useState(true);
  const [isExpOpen, setIsExpOpen] = useState(true);
  const [isJobTypeOpen, setIsJobTypeOpen] = useState(true);
  const [showEeoDialog, setShowEeoDialog] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeApplyJob, setActiveApplyJob] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    experience: "2-5 years",
    currentCompany: "",
    portfolioUrl: "",
    noticePeriod: "30 Days",
    coverNote: ""
  });
  const [resumeFile, setResumeFile] = useState(null);
  const fileInputRef = useRef(null);

  // Infosys-Style Career Experience States
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroSkillInput, setHeroSkillInput] = useState("");
  const [heroLocationSelect, setHeroLocationSelect] = useState("All Locations");
  const [showMoreEmployees, setShowMoreEmployees] = useState(false);
  const [selectedDevioBuilder, setSelectedDevioBuilder] = useState(null);

  const portraitPathways = pathwaysSec.cards.map((card) => ({
    ...card,
    banner: resolveAsset(card.banner),
    avatar: resolveAsset(card.avatar),
  }));

  const devioBuilders = buildersSec.builders.map((builder) => ({
    ...builder,
    image: resolveAsset(builder.image),
  }));

  const heroSlides = [
    {
      titleMain: "Shape Your Career.",
      titleAccent: "Engineer India's Digital Future.",
      subtitle:
        "Join small, focused teams building secure, reliable software across e-Governance, AI, cloud, cybersecurity, and business platforms.",
    },
    {
      titleMain: "Where Great Engineering",
      titleAccent: "Meets Purpose.",
      subtitle:
        "Direct hiring with your future team—talk straight with engineering leads and senior architects.",
    },
    {
      titleMain: "Build Reliable Systems That",
      titleAccent: "Serve Millions Every Day.",
      subtitle:
        "From high-traffic cloud systems to private AI models, build software people use every day.",
    },
  ];

  const handleInfosysSearch = (e) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (heroSkillInput.trim()) params.set("search", heroSkillInput.trim());
    if (heroLocationSelect !== "All Locations") params.set("location", heroLocationSelect);
    navigate(`/contact/careers/jobs?${params.toString()}`);
  };

  const handleCategorySelect = (category) => {
    if (category === "graduates") {
      navigate("/contact/careers/jobs?exp=0-2");
    } else if (category === "experienced") {
      navigate("/contact/careers/jobs?exp=experienced");
    } else {
      navigate("/contact/careers/jobs");
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, locationSearch, selectedLocations, selectedAreas, selectedExperiences, selectedJobTypes, sortBy]);
  const filterOptions = useMemo(() => {
    const locMap = /* @__PURE__ */ new Map();
    JOB_OPENINGS.forEach((j) => {
      const loc = j.location.split("/")[0].trim();
      locMap.set(loc, (locMap.get(loc) || 0) + 1);
    });
    const areaMap = /* @__PURE__ */ new Map();
    JOB_OPENINGS.forEach((j) => {
      areaMap.set(j.department, (areaMap.get(j.department) || 0) + 1);
    });
    const expMap = /* @__PURE__ */ new Map();
    JOB_OPENINGS.forEach((j) => {
      const exp = j.experience;
      let bucket = "5 - 8 Years";
      if (exp.includes("0 - 2") || exp.includes("0-2")) bucket = "0 - 2 Years";
      else if (exp.includes("2 - 5") || exp.includes("2-5")) bucket = "2 - 5 Years";
      else if (exp.includes("8+") || exp.includes("6 - 10")) bucket = "8+ Years";
      expMap.set(bucket, (expMap.get(bucket) || 0) + 1);
    });
    const typeMap = /* @__PURE__ */ new Map();
    JOB_OPENINGS.forEach((j) => {
      typeMap.set(j.employmentType, (typeMap.get(j.employmentType) || 0) + 1);
    });
    return {
      locations: Array.from(locMap.entries()).map(([name, count]) => ({ name, count })),
      areas: Array.from(areaMap.entries()).map(([name, count]) => ({ name, count })),
      experiences: [
        { name: "0 - 2 Years", count: expMap.get("0 - 2 Years") || 0 },
        { name: "2 - 5 Years", count: expMap.get("2 - 5 Years") || 0 },
        { name: "5 - 8 Years", count: expMap.get("5 - 8 Years") || 0 },
        { name: "8+ Years", count: expMap.get("8+ Years") || 0 }
      ],
      jobTypes: Array.from(typeMap.entries()).map(([name, count]) => ({ name, count }))
    };
  }, []);
  const filteredJobs = useMemo(() => {
    return JOB_OPENINGS.filter((job) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesDept = job.department.toLowerCase().includes(q);
        const matchesSkills = job.skills.some((s) => s.toLowerCase().includes(q));
        const matchesLoc = job.location.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDept && !matchesSkills && !matchesLoc) return false;
      }
      if (selectedLocations.length > 0) {
        const loc = job.location.split("/")[0].trim();
        if (!selectedLocations.includes(loc)) return false;
      }
      if (selectedAreas.length > 0) {
        if (!selectedAreas.includes(job.department)) return false;
      }
      if (selectedExperiences.length > 0) {
        let bucket = "5 - 8 Years";
        if (job.experience.includes("0 - 2") || job.experience.includes("0-2")) bucket = "0 - 2 Years";
        else if (job.experience.includes("2 - 5") || job.experience.includes("2-5")) bucket = "2 - 5 Years";
        else if (job.experience.includes("8+") || job.experience.includes("6 - 10")) bucket = "8+ Years";
        if (!selectedExperiences.includes(bucket)) return false;
      }
      if (selectedJobTypes.length > 0) {
        if (!selectedJobTypes.includes(job.employmentType)) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "exp-low") return a.experience.localeCompare(b.experience);
      if (sortBy === "exp-high") return b.experience.localeCompare(a.experience);
      return 0;
    });
  }, [searchQuery, selectedLocations, selectedAreas, selectedExperiences, selectedJobTypes, sortBy]);
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE) || 1;
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * JOBS_PER_PAGE;
    return filteredJobs.slice(start, start + JOBS_PER_PAGE);
  }, [filteredJobs, currentPage]);
  const handleClearFilters = () => {
    setSearchQuery("");
    setLocationSearch("");
    setSelectedLocations([]);
    setSelectedAreas([]);
    setSelectedExperiences([]);
    setSelectedJobTypes([]);
    setSortBy("newest");
  };
  const hasActiveFilters = searchQuery.trim() !== "" || selectedLocations.length > 0 || selectedAreas.length > 0 || selectedExperiences.length > 0 || selectedJobTypes.length > 0;
  const toggleFilter = (list, setList, item) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };
  const handleViewJobDetails = (jobId) => {
    navigate(`/contact/careers/${jobId}`);
  };
  const handleBackToAllRoles = () => {
    navigate("/contact/careers");
  };
  const handleOpenApply = (job) => {
    const targetJob = job || selectedJobDetail || null;
    const currentUser = CandidateService.getCurrentUser();

    if (!currentUser) {
      // User is not logged in: navigate to candidate login / sign up page with target job!
      const targetQuery = targetJob ? `?jobId=${targetJob.id}` : "";
      navigate(`/contact/careers/auth${targetQuery}`);
      return;
    }

    // User is logged in: check profile completeness
    const profile = CandidateService.getProfile();
    const isProfileComplete = Boolean(
      profile && profile.education?.highestDegree && profile.personal?.presentAddress?.city
    );

    if (!isProfileComplete) {
      const targetQuery = targetJob ? `?jobId=${targetJob.id}` : "";
      navigate(`/contact/careers/onboarding${targetQuery}`);
      return;
    }

    // Candidate has full profile: open confirmation or submit
    setActiveApplyJob(targetJob);
    setAgreedToTerms(false);
    setIsSubmitted(false);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsSubmitting(false);
    setIsSubmitted(false);
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };
  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (!agreedToTerms) {
      alert(applyModal.messages.termsRequired);
      return;
    }
    setIsSubmitting(true);
    if (activeApplyJob) {
      CandidateService.applyForJob(activeApplyJob);
    }
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };
  if (selectedJobDetail) {
    return <div className="contact-careers-shell">
      <div className="careers-page-wrapper">
        {
          /* Top Breadcrumb Bar */
        }
        <div className="job-detail-top-nav publication-width flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            <button
              type="button"
              className="job-detail-back-btn"
              onClick={handleBackToAllRoles}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{jobDetail.backLabel}</span>
            </button>
            <span className="job-detail-breadcrumb-sep">/</span>
            <span className="job-detail-breadcrumb-dept">{selectedJobDetail.department}</span>
            <span className="job-detail-breadcrumb-sep">/</span>
            <span className="job-detail-breadcrumb-current truncate">{selectedJobDetail.title}</span>
          </div>

          <Link
            to={jobDetail.portalLink.href}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 transition shrink-0 ml-3"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{jobDetail.portalLink.label}</span>
          </Link>
        </div>

        <div className="publication-width">
          <div className="job-detail-container">
            {
              /* STICKY TOP HEADER: SKILLS REQUIRED ON LEFT + FIXED APPLY BUTTON ON RIGHT */
            }
            <div className="job-details-sticky-header">
              <div className="sticky-header-left">
                <div className="skills-required-label">
                  <Code2 className="h-4 w-4 text-blue-600" />
                  <span>{jobDetail.skillsRequiredLabel}</span>
                </div>

                <div className="skills-badges-wrap">
                  {selectedJobDetail.skills.map((skill) => <span key={skill} className="required-skill-pill">
                    {skill}
                  </span>)}
                </div>

                <h1 className="top-header-role-title">{selectedJobDetail.title}</h1>

                <div className="top-header-meta-row">
                  <span className="meta-code-pill">{selectedJobDetail.jobCode}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                    <Clock className="h-3.5 w-3.5" />
                    {selectedJobDetail.experience}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedJobDetail.location} ({selectedJobDetail.workModel})
                  </span>
                  <span>·</span>
                  <span className="text-emerald-600 font-bold">{selectedJobDetail.employmentType}</span>
                </div>
              </div>

              <div className="sticky-header-right">
                <button
                  type="button"
                  className="oasys-cta oasys-cta--primary !min-h-0 !py-3.5 !px-8 !text-sm !no-underline"
                  onClick={() => handleOpenApply(selectedJobDetail)}
                >
                  <span>{jobDetail.applyLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <span className="text-xs text-slate-500 font-medium text-center">
                  {jobDetail.applyNote}
                </span>
              </div>
            </div>

            {
              /* DOMAIN CINEMATIC IMAGE BANNER */
            }
            <div className="domain-hero-banner">
              <img
                src={resolveAsset(jobDetail.banner.image)}
                alt={jobDetail.banner.alt}
              />
              <div className="domain-banner-scrim">
                <h3>{selectedJobDetail.title}</h3>
                <p>{jobDetail.banner.subtitlePrefix}{selectedJobDetail.location}</p>
              </div>
            </div>

            {
              /* INDEPENDENT TEXT LAYOUT */
            }
            <div className="job-details-body-independent">
              <div className="independent-section">
                <h2 className="independent-heading">{jobDetail.headings.about}</h2>
                <p className="independent-paragraph">{selectedJobDetail.summary}</p>
              </div>

              <div className="independent-section">
                <h2 className="independent-heading">{jobDetail.headings.responsibilities}</h2>
                <ul className="independent-checklist">
                  {selectedJobDetail.responsibilities.map((resp, rIdx) => <li key={rIdx}>
                    <span className="oasys-bullet mt-1" aria-hidden="true" />
                    <span className="checklist-text">{resp}</span>
                  </li>)}
                </ul>
              </div>

              <div className="independent-section">
                <h2 className="independent-heading">{jobDetail.headings.requirements}</h2>
                <ul className="independent-checklist">
                  {selectedJobDetail.requirements.map((req, reqIdx) => <li key={reqIdx}>
                    <span className="oasys-bullet mt-1" aria-hidden="true" />
                    <span className="checklist-text">{req}</span>
                  </li>)}
                </ul>
              </div>
            </div>

            {
              /* Bottom Action Banner */
            }
            <div className="job-details-bottom-banner">
              <div className="job-bottom-banner-text">
                <h3>{jobDetail.bottomBanner.heading}</h3>
                <p>
                  {jobDetail.bottomBanner.description}
                </p>
              </div>
              <button
                type="button"
                className="oasys-cta oasys-cta--primary !py-3.5 !px-8 !text-base"
                onClick={() => handleOpenApply(selectedJobDetail)}
              >
                <span>{jobDetail.applyLabel}</span>
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {renderApplicationModal()}
    </div>;
  }
  return <div className="contact-careers-shell">
    <div className="careers-page-wrapper">
      {
        /* =================================================================
           HERO SECTION: PARALLAX TEAM BACKGROUND + ELEGANT GRADIENT OVERLAYS
           ================================================================= */
      }
      {/* =================================================================
           HERO SECTION: ORGANIZED EXECUTIVE SPLIT + GLOSSY CAREER IMAGE
           ================================================================= */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-slate-200/70 pt-28 pb-20 sm:pt-32 sm:pb-24"
        style={{
          background:
            "linear-gradient(135deg, #f0f9ff 0%, #ffffff 55%, #fff7f2 100%)",
        }}
      >
        {/* Subtle OASYS Brand Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl"
          style={{ background: "rgba(0, 187, 222, 0.14)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-20 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "rgba(241, 106, 34, 0.12)" }}
        />

        <div className="relative z-10 mx-auto w-[min(1260px,calc(100%-2.5rem))]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Clean Aligned Typography & Actions */}
            <div className="lg:col-span-6 text-left space-y-5">
              <h1
                className="m-0 text-[#0F2A45]"
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                <span className="block text-[#0F2A45]">
                  {heroSec.headline}
                </span>
                <span className="block bg-gradient-to-r from-[#0085B8] to-[#00bbde] bg-clip-text text-transparent mt-1.5">
                  {heroSec.accent}
                </span>
              </h1>

              <p
                className="m-0 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
                style={{
                  fontFamily:
                    "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                }}
              >
                {heroSec.subcopy}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={heroSec.primaryCta.href}
                  className="oasys-cta oasys-cta--primary"
                >
                  <span>{heroSec.primaryCta.label}</span>
                  <span className="circle" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <Link
                  to={currentUser ? heroSec.accountCta.signedInHref : heroSec.accountCta.signedOutHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2A45]/20 bg-white px-5 py-3 text-sm font-bold text-[#0F2A45] shadow-sm transition-all hover:border-[#0085B8] hover:text-[#0085B8]"
                >
                  <span>
                    {currentUser ? heroSec.accountCta.signedInLabel : heroSec.accountCta.signedOutLabel}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Glossy Gemini Career Image */}
            <div className="lg:col-span-6">
              <div
                className="relative overflow-hidden border border-white/90 bg-white p-2"
                style={{
                  borderRadius: "20px",
                  boxShadow:
                    "0 24px 60px -16px rgba(15, 42, 69, 0.22), 0 0 0 1px rgba(15, 42, 69, 0.06)",
                }}
              >
                <div className="relative overflow-hidden rounded-[14px]">
                  <img
                    src={resolveAsset(heroSec.image.src)}
                    alt={heroSec.image.alt}
                    className="block w-full h-[280px] sm:h-[360px] lg:h-[420px] object-cover object-center"
                  />
                  {/* Subtle Top Specular Gloss Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 38%, transparent 60%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           1. FLOATING LUMINOUS COMMAND SEARCH CAPSULE
           ================================================================= */}
      <div className="oasys-search-capsule-wrap">
        <form onSubmit={handleInfosysSearch} className="oasys-search-capsule">
          <div className="oasys-search-input-col">
            <Search className="w-5 h-5 text-blue-600" />
            <input
              type="text"
              placeholder={searchSec.placeholder}
              value={heroSkillInput}
              onChange={(e) => setHeroSkillInput(e.target.value)}
            />
          </div>

          <div className="oasys-search-divider" />

          <div className="oasys-search-loc-col">
            <MapPin className="w-5 h-5 text-sky-600" />
            <select
              value={heroLocationSelect}
              onChange={(e) => setHeroLocationSelect(e.target.value)}
            >
              {searchSec.locationOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="oasys-cta oasys-cta--primary !rounded-full !py-2.5 !px-6 !min-h-0 text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md shadow-blue-600/20">
            <span>{searchSec.submitLabel}</span>
            <span className="circle !w-5 !h-5"><ArrowRight className="w-3 h-3" /></span>
          </button>
        </form>
      </div>

      {/* =================================================================
           2. SOVEREIGN CAREER ARCHITECTURE: PORTRAIT CARDS (FADED ORANGE BG)
           ================================================================= */}
      <section className="oasys-pathways-section">
        <div className="oasys-pathways-inner">
          {/* Header: Small heading and floating button removed as requested */}
          <div className="oasys-pathways-header">
            <h2 className="oasys-pathways-title">
              {pathwaysSec.heading}
            </h2>
            <p className="oasys-pathways-desc">
              {pathwaysSec.description}
            </p>
          </div>

          {/* 4 Clean Portrait Cards (Matching Reference Card Layout: Banner, Avatar, Bookmark, Tools, Stats, Black Button) */}
          <div className="oasys-portrait-grid">
            {portraitPathways.map((card) => (
              <div
                key={card.id}
                className="oasys-portrait-card"
                onClick={() => handleCategorySelect(card.category)}
                role="button"
                tabIndex={0}
              >
                {/* Top Scenic Banner with Misty Gradient Fog & Bookmark */}
                <div className="oasys-portrait-banner-wrap">
                  <img
                    src={card.banner}
                    alt={card.title}
                    className="oasys-portrait-banner-img"
                    loading="lazy"
                  />
                  <div className="oasys-portrait-banner-fade" />

                  {/* Top-Right Bookmark Button */}
                  <div className="oasys-portrait-bookmark-btn" title={pathwaysSec.bookmarkTitle}>
                    <Bookmark className="w-4 h-4 text-slate-700" />
                  </div>

                  {/* Overlapping Circular Avatar */}
                  <div className="oasys-portrait-avatar-wrap">
                    <img
                      src={card.avatar}
                      alt={card.title}
                      className="oasys-portrait-avatar"
                    />
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="oasys-portrait-body">
                  <div className="oasys-portrait-info-top">
                    <h3 className="oasys-portrait-title">{card.title}</h3>
                    <p className="oasys-portrait-tagline">{card.tagline}</p>

                    {/* Metadata line with icons + Tools on right */}
                    <div className="oasys-portrait-meta-line">
                      <div className="oasys-portrait-meta-left">
                        <span className="oasys-portrait-meta-pill">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{card.role}</span>
                        </span>
                        <span className="oasys-portrait-meta-pill">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{card.workContext}</span>
                        </span>
                      </div>

                      {/* Right-aligned Tools badges matching Reference */}
                      <div className="oasys-portrait-tools-col">
                        <div className="oasys-portrait-tools-row">
                          {card.tools.map((tool) => (
                            <span key={tool} className="oasys-tool-badge">
                              {tool}
                            </span>
                          ))}
                        </div>
                        <span className="oasys-tools-label">{pathwaysSec.toolsLabel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Divider */}
                  <div className="oasys-portrait-divider" />

                  {/* Bottom Stats Row + Solid Black Pill Button */}
                  <div className="oasys-portrait-bottom-bar">
                    <div className="oasys-portrait-stats-group">
                      <div className="oasys-stat-item">
                        <div className="oasys-stat-val">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline mr-1" />
                          <span>{card.stats.rating}</span>
                        </div>
                        <div className="oasys-stat-sub">{pathwaysSec.statLabels.rating}</div>
                      </div>

                      <div className="oasys-stat-sep" />

                      <div className="oasys-stat-item">
                        <div className="oasys-stat-val">{card.stats.duration}</div>
                        <div className="oasys-stat-sub">{pathwaysSec.statLabels.duration}</div>
                      </div>

                      <div className="oasys-stat-sep" />

                      <div className="oasys-stat-item">
                        <div className="oasys-stat-val">{card.stats.rate}</div>
                        <div className="oasys-stat-sub">{pathwaysSec.statLabels.rate}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="oasys-portrait-touch-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCategorySelect(card.category);
                      }}
                    >
                      <span>{card.actionText}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
         3. LUMINOUS CULTURE & RE-ENTRY PROGRAMS (REFINED & COHESIVE)
         ================================================================= */}
      <section className="oasys-culture-section">
        <div className="oasys-culture-header">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {cultureSec.heading}
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            {cultureSec.description}
          </p>
        </div>

        <div className="oasys-culture-grid">
          {cultureSec.cards.map((card) => (
            <div key={card.title} className="oasys-culture-card">
              <div className="oasys-culture-img-wrap">
                <img src={resolveAsset(card.image)} alt={card.alt} />
              </div>
              <div className="oasys-culture-body">
                <h3 className="oasys-culture-title">{card.title}</h3>
                <p className="oasys-culture-text">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
         4. HEAR FROM OUR BUILDERS (DEV.IO ARCH POP-OUT SECTION)
         ================================================================= */}
      <section className="devio-builders-section">
      <div className="devio-builders-inner">
        {/* Header Layout matching dev.io reference */}
        <div className="devio-builders-header">
          <div className="devio-header-left">
            <h2 className="devio-header-title">
              <span className="devio-header-title-bold">{buildersSec.titleBold}</span>
              <span className="devio-header-title-light">{buildersSec.titleLight}</span>
            </h2>
          </div>
          <div className="devio-header-right">
            <p className="devio-header-desc">
              {buildersSec.description}
            </p>
            <Link
              to={buildersSec.cta.href}
              className="devio-header-cta"
            >
              {buildersSec.cta.label}
            </Link>
          </div>
        </div>

        {/* 4 Staggered Arch Pop-Out Cards */}
        <div className="devio-arch-grid">
          {devioBuilders.map((builder, idx) => (
            <motion.div
              key={builder.id}
              className={`devio-arch-card ${builder.cardHeight} ${builder.themeClass}`}
              initial={{ y: 150, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.9,
                delay: idx * 0.14,
                ease: [0.16, 1, 0.3, 1], // Smooth cubic-bezier deceleration pop-out curve
              }}
              whileHover={{
                y: -12,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              onClick={() => setSelectedDevioBuilder(builder)}
              role="button"
              tabIndex={0}
              aria-label={`${buildersSec.cardAriaLabelPrefix}${builder.name}`}
            >
              <div className="devio-arch-text">
                <h4 className="devio-arch-name">{builder.name}</h4>
                <p className="devio-arch-role">{builder.role}</p>
              </div>

              <div className="devio-arch-img-wrap">
                <img
                  src={builder.image}
                  alt={builder.name}
                  className="devio-arch-img"
                  loading="lazy"
                />
              </div>

              <div className="devio-arch-badge-hint">
                {buildersSec.readStoryHint}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Builder Story Detail Modal */}
    <AnimatePresence>
    { selectedDevioBuilder && (
      <motion.div
        className="devio-builder-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedDevioBuilder(null)}
      >
        <motion.div
          className="devio-builder-modal"
          initial={{ scale: 0.92, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 20, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={`p-8 ${selectedDevioBuilder.themeClass} relative`}>
            <button
              onClick={() => setSelectedDevioBuilder(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-900/10 hover:bg-slate-900/25 text-slate-900 flex items-center justify-center font-bold text-lg transition cursor-pointer"
              aria-label={buildersSec.modal.closeAriaLabel}
            >
              ✕
            </button>
            <div className="flex items-center gap-4">
              <img
                src={selectedDevioBuilder.image}
                alt={selectedDevioBuilder.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/70 shadow-md"
              />
              <div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                  {selectedDevioBuilder.name}
                </h3>
                <p className="text-sm font-semibold text-slate-800">
                  {selectedDevioBuilder.role}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-white">
            <div className="mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                {buildersSec.modal.quoteLabel}
              </div>
              <blockquote className="text-base text-slate-700 italic leading-relaxed border-l-4 border-blue-600 pl-4 py-1">
                "{selectedDevioBuilder.quote}"
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100 text-sm">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {buildersSec.modal.focusLabel}
                </span>
                <span className="font-bold text-slate-800">
                  {selectedDevioBuilder.focus}
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {buildersSec.modal.experienceLabel}
                </span>
                <span className="font-bold text-slate-800">
                  {selectedDevioBuilder.experience}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedDevioBuilder(null)}
                className="px-5 py-2.5 rounded-full text-slate-600 font-semibold text-xs uppercase tracking-wider hover:bg-slate-100 transition cursor-pointer"
              >
                {buildersSec.modal.closeLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDevioBuilder(null);
                  navigate("/contact/careers/jobs");
                }}
                className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-700 shadow-md transition cursor-pointer"
              >
                {buildersSec.modal.rolesLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>

      {/* =================================================================
         6. SOCIAL COMMUNITY STRIP (CONTAINER-FREE, INDEPENDENT & HIGH-AESTHETIC)
         ================================================================= */}
      <section className="oasys-social-strip">
        <div className="oasys-social-strip-inner">
          <div className="oasys-social-strip-info">
            <h3 className="oasys-social-strip-title">
              {socialSec.titlePrefix}<span className="oasys-social-hashtag">{socialSec.hashtag}</span>
            </h3>
            <p className="oasys-social-strip-desc">
              {socialSec.description}
            </p>
          </div>

          <div className="oasys-social-strip-actions">
            {/* Real Official LinkedIn Action Card */}
            <a
              href={socialSec.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="oasys-social-brand-card oasys-social-brand--linkedin"
              aria-label={socialSec.links[0].ariaLabel}
              title={socialSec.links[0].title}
            >
              <div className="oasys-social-brand-logo">
                <svg viewBox="0 0 54 54" className="w-12 h-12 rounded-xl shadow-md">
                  <rect width="54" height="54" rx="12" fill="#0A66C2" />
                  <path
                    fill="#FFFFFF"
                    d="M17.1 40.5V21.8h-6.2v18.7h6.2zm-3.1-21.3c2.1 0 3.5-1.5 3.5-3.3-.1-1.9-1.4-3.3-3.4-3.3-2 0-3.5 1.4-3.5 3.3 0 1.8 1.4 3.3 3.4 3.3zm9.6 21.3h6.2v-10.4c0-.6 0-1.1.2-1.6.4-1.1 1.5-2.4 3.3-2.4 2.3 0 3.3 1.7 3.3 4.3V40.5h6.2v-11.1c0-6-3.2-8.8-7.4-8.8-3.5 0-5.1 1.9-6 3.3V21.8h-6.2c.1 1.7 0 18.7 0 18.7z"
                  />
                </svg>
              </div>
              <div className="oasys-social-brand-meta">
                <span className="oasys-social-brand-name">{socialSec.links[0].name}</span>
                <span className="oasys-social-brand-action">
                  <span>{socialSec.links[0].action}</span>
                  <span className="oasys-social-brand-arrow">↗</span>
                </span>
              </div>
            </a>

            {/* Real Official Instagram Action Card */}
            <a
              href={socialSec.links[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="oasys-social-brand-card oasys-social-brand--instagram"
              aria-label={socialSec.links[1].ariaLabel}
              title={socialSec.links[1].title}
            >
              <div className="oasys-social-brand-logo">
                <svg viewBox="0 0 54 54" className="w-12 h-12 rounded-xl shadow-md">
                  <defs>
                    <linearGradient id="realInstaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f09433" />
                      <stop offset="25%" stopColor="#e6683c" />
                      <stop offset="50%" stopColor="#dc2743" />
                      <stop offset="75%" stopColor="#cc2366" />
                      <stop offset="100%" stopColor="#bc1888" />
                    </linearGradient>
                  </defs>
                  <rect width="54" height="54" rx="12" fill="url(#realInstaGrad)" />
                  <path
                    fill="#FFFFFF"
                    d="M27 18.2c4.7 0 5.3 0 7.2.1 1.7.1 2.7.4 3.3.6.8.3 1.4.7 1.9 1.2.6.6 1 1.1 1.2 1.9.2.6.5 1.6.6 3.3.1 1.9.1 2.5.1 7.2s0 5.3-.1 7.2c-.1 1.7-.4 2.7-.6 3.3-.3.8-.7 1.4-1.2 1.9-.6.6-1.1 1-1.9 1.2-.6.2-1.6.5-3.3.6-1.9.1-2.5.1-7.2.1s-5.3 0-7.2-.1c-1.7-.1-2.7-.4-3.3-.6-.8-.3-1.4-.7-1.9-1.2-.6-.6-1-1.1-1.2-1.9-.2-.6-.5-1.6-.6-3.3-.1-1.9-.1-2.5-.1-7.2s0-5.3.1-7.2c.1-1.7.4-2.7.6-3.3.3-.8.7-1.4 1.2-1.9.6-.6 1.1-1 1.9-1.2.6-.2 1.6-.5 3.3-.6 1.9-.1 2.5-.1 7.2-.1m0-2.5c-4.8 0-5.4 0-7.3.1-1.9.1-3.3.4-4.4.8-1.2.5-2.2 1.1-3.3 2.1-1 1-1.7 2-2.1 3.3-.4 1.1-.7 2.5-.8 4.4-.1 1.9-.1 2.5-.1 7.3s0 5.4.1 7.3c.1 1.9.4 3.3.8 4.4.5 1.2 1.1 2.2 2.1 3.3 1 1 2 1.7 3.3 2.1 1.1.4 2.5.7 4.4.8 1.9.1 2.5.1 7.3.1s5.4 0 7.3-.1c1.9-.1 3.3-.4 4.4-.8 1.2-.5 2.2-1.1 3.3-2.1 1-1 1.7-2 2.1-3.3.4-1.1.7-2.5.8-4.4.1-1.9.1-2.5.1-7.3s0-5.4-.1-7.3c-.1-1.9-.4-3.3-.8-4.4-.5-1.2-1.1-2.2-2.1-3.3-1-1-2-1.7-3.3-2.1-1.1-.4-2.5-.7-4.4-.8-1.9-.1-2.5-.1-7.3-.1z"
                  />
                  <path
                    fill="#FFFFFF"
                    d="M27 21.7c-2.9 0-5.3 2.4-5.3 5.3s2.4 5.3 5.3 5.3 5.3-2.4 5.3-5.3-2.4-5.3-5.3-5.3zm0 8.1c-1.5 0-2.8-1.3-2.8-2.8s1.3-2.8 2.8-2.8 2.8 1.3 2.8 2.8-1.3 2.8-2.8 2.8z"
                  />
                  <circle cx="35.2" cy="18.8" r="1.3" fill="#FFFFFF" />
                </svg>
              </div>
              <div className="oasys-social-brand-meta">
                <span className="oasys-social-brand-name">{socialSec.links[1].name}</span>
                <span className="oasys-social-brand-action">
                  <span>{socialSec.links[1].action}</span>
                  <span className="oasys-social-brand-arrow">↗</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

  {/* =================================================================
     BOTTOM CTA: GENERAL APPLICATION (INDEPENDENT, NO CARD BACKGROUND)
     ================================================================= */}
  <section className="publication-width">
    <div className="careers-general-cta">
      <h2>{generalCta.heading}</h2>
      <p>
        {generalCta.description}
      </p>
      <div className="cta-actions">
        <button
          type="button"
          className="oasys-cta oasys-cta--primary !py-3 !px-7 !text-sm"
          onClick={() => handleOpenApply()}
        >
          <span>{generalCta.primaryLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
        <a
          href={generalCta.secondaryHref}
          className="oasys-cta oasys-cta--secondary !py-3 !px-6 !text-sm !no-underline"
        >
          <span>{generalCta.secondaryLabel}</span>
        </a>
      </div>
    </div>
      </section >
    </div >

{
  /* Application Modal */
}
{ renderApplicationModal() }

      {
    /* Equal Opportunity Dialog */
  }
      <AnimatePresence>
        {showEeoDialog && <div className="terms-dialog-backdrop" onClick={() => setShowEeoDialog(false)}>
            <motion.div
    className="terms-dialog-card"
    onClick={(e) => e.stopPropagation()}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
  >
              <h4>Equal Opportunity & Fair Hiring</h4>
              <p>
                <b>Equal Employment Policy:</b> OASYS Tech Solutions provides equal employment
                opportunities to all employees and applicants regardless of race, color, religion, sex,
                national origin, age, disability, or genetic information.
              </p>
              <p>
                <b>Fair Evaluation:</b> We hire based on your coding skills, problem-solving ability,
                and practical system design—never automated keyword filters or college pedigree.
              </p>
              <p>
                <b>Accessibility Accommodations:</b> If you need any accommodations during
                interviews or pairing sessions, please email <code>careers@oasystspl.com</code>.
              </p>

              <div className="mt-6 flex justify-end">
                <button
    type="button"
    className="oasys-cta oasys-cta--primary !py-2 !px-6 !text-xs"
    onClick={() => setShowEeoDialog(false)}
  >
                  <span>Close Statement</span>
                </button>
              </div>
            </motion.div>
          </div>}
      </AnimatePresence>
    </div>;
  function renderApplicationModal() {
    return (
      <>
        <AnimatePresence>
          {isModalOpen && (
            <div className="career-modal-backdrop" onClick={handleCloseModal}>
              <motion.div
                className="career-modal-container"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Header */}
                <div className="career-modal-header">
                  <div className="modal-header-text">
                    <h3>
                      {activeApplyJob ? `${applyModal.titlePrefix}${activeApplyJob.title}` : applyModal.generalTitle}
                    </h3>
                    <div className="modal-header-meta">
                      {activeApplyJob ? (
                        <>
                          <span className="meta-pill">{activeApplyJob.jobCode}</span>
                          <span>{activeApplyJob.department}</span>
                          <span>·</span>
                          <span>{activeApplyJob.location}</span>
                        </>
                      ) : (
                        <span>{applyModal.generalMeta}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={handleCloseModal}
                    aria-label={applyModal.closeAriaLabel}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Body */}
                <div className="career-modal-body">
                  {isSubmitted ? (
                    <div className="modal-success-state">
                      <div className="success-check-circle">
                        <Check className="h-9 w-9 stroke-[3]" />
                      </div>
                      <h3>{applyModal.success.heading}</h3>
                      <p>
                        {applyModal.success.thankPrefix}<b>{CandidateService.getCurrentUser()?.fullName || formData.fullName}</b>{applyModal.success.receivedPrefix}{" "}
                        <b>{activeApplyJob ? activeApplyJob.title : applyModal.success.generalRole}</b>{applyModal.success.trackNote}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4">
                        <button
                          type="button"
                          className="oasys-cta oasys-cta--primary !py-2.5 !px-6 cursor-pointer"
                          onClick={() => {
                            handleCloseModal();
                            navigate("/contact/careers/portal");
                          }}
                        >
                          <span>{applyModal.success.portalLabel}</span>
                        </button>
                        <button
                          type="button"
                          className="px-5 py-2.5 rounded-full border border-slate-700 hover:bg-slate-800 text-sm font-semibold text-slate-300 transition cursor-pointer"
                          onClick={handleCloseModal}
                        >
                          <span>{applyModal.success.closeLabel}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitApplication} id="career-apply-form">
                      <div className="career-form-grid">
                        {/* Position Selector */}
                        <div className="career-field form-group-full">
                          <label>
                            {applyFields.position.label}<span className="required">*</span>
                          </label>
                          <select
                            value={activeApplyJob?.id || "general"}
                            onChange={(e) => {
                              const found = JOB_OPENINGS.find((j) => j.id === e.target.value);
                              setActiveApplyJob(found || null);
                            }}
                          >
                            <option value="general">{applyFields.position.generalOption}</option>
                            {JOB_OPENINGS.map((j) => (
                              <option key={j.id} value={j.id}>
                                {j.title} ({j.department})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Full Name */}
                        <div className="career-field">
                          <label htmlFor="field-name">
                            {applyFields.fullName.label}<span className="required">*</span>
                          </label>
                          <input
                            id="field-name"
                            type="text"
                            required
                            placeholder={applyFields.fullName.placeholder}
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData({ ...formData, fullName: e.target.value })
                            }
                          />
                        </div>

                        {/* Email */}
                        <div className="career-field">
                          <label htmlFor="field-email">
                            {applyFields.email.label}<span className="required">*</span>
                          </label>
                          <input
                            id="field-email"
                            type="email"
                            required
                            placeholder={applyFields.email.placeholder}
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                          />
                        </div>

                        {/* Phone */}
                        <div className="career-field">
                          <label htmlFor="field-phone">
                            {applyFields.phone.label}<span className="required">*</span>
                          </label>
                          <input
                            id="field-phone"
                            type="tel"
                            required
                            placeholder={applyFields.phone.placeholder}
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                          />
                        </div>

                        {/* Location */}
                        <div className="career-field">
                          <label htmlFor="field-location">
                            {applyFields.location.label}<span className="required">*</span>
                          </label>
                          <input
                            id="field-location"
                            type="text"
                            required
                            placeholder={applyFields.location.placeholder}
                            value={formData.location}
                            onChange={(e) =>
                              setFormData({ ...formData, location: e.target.value })
                            }
                          />
                        </div>

                        {/* Relevant Experience */}
                        <div className="career-field">
                          <label htmlFor="field-exp">
                            {applyFields.experience.label}<span className="required">*</span>
                          </label>
                          <select
                            id="field-exp"
                            value={formData.experience}
                            onChange={(e) =>
                              setFormData({ ...formData, experience: e.target.value })
                            }
                          >
                            {applyFields.experience.options.map((opt) => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                        </div>

                        {/* Notice Period */}
                        <div className="career-field">
                          <label htmlFor="field-notice">
                            {applyFields.noticePeriod.label}<span className="required">*</span>
                          </label>
                          <select
                            id="field-notice"
                            value={formData.noticePeriod}
                            onChange={(e) =>
                              setFormData({ ...formData, noticePeriod: e.target.value })
                            }
                          >
                            {applyFields.noticePeriod.options.map((opt) => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                        </div>

                        {/* Current Company */}
                        <div className="career-field">
                          <label htmlFor="field-company">{applyFields.currentCompany.label}</label>
                          <input
                            id="field-company"
                            type="text"
                            placeholder={applyFields.currentCompany.placeholder}
                            value={formData.currentCompany}
                            onChange={(e) =>
                              setFormData({ ...formData, currentCompany: e.target.value })
                            }
                          />
                        </div>

                        {/* Portfolio / GitHub / LinkedIn */}
                        <div className="career-field">
                          <label htmlFor="field-portfolio">{applyFields.portfolioUrl.label}</label>
                          <input
                            id="field-portfolio"
                            type="url"
                            placeholder={applyFields.portfolioUrl.placeholder}
                            value={formData.portfolioUrl}
                            onChange={(e) =>
                              setFormData({ ...formData, portfolioUrl: e.target.value })
                            }
                          />
                        </div>

                        {/* Resume File Upload */}
                        <div className="career-field form-group-full">
                          <label>
                            {applyFields.resume.label}<span className="required">*</span>
                          </label>
                          <div
                            className="resume-upload-zone"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <input
                              type="file"
                              ref={fileInputRef}
                              accept=".pdf,.doc,.docx"
                              required={!resumeFile}
                              onChange={handleFileChange}
                              aria-label={applyFields.resume.ariaLabel}
                            />
                            <div className="upload-icon-box">
                              <Upload className="h-5 w-5" />
                            </div>
                            <div className="upload-text-main">
                              {resumeFile ? resumeFile.name : applyFields.resume.prompt}
                            </div>
                            <div className="upload-text-sub">
                              {resumeFile
                                ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)}${applyFields.resume.changeSuffix}`
                                : applyFields.resume.hint}
                            </div>
                          </div>
                        </div>

                        {/* Cover Note */}
                        <div className="career-field form-group-full">
                          <label htmlFor="field-cover">
                            {applyFields.coverNote.label}
                          </label>
                          <textarea
                            id="field-cover"
                            rows={3}
                            placeholder={applyFields.coverNote.placeholder}
                            value={formData.coverNote}
                            onChange={(e) =>
                              setFormData({ ...formData, coverNote: e.target.value })
                            }
                          />
                        </div>

                        {/* TERMS AND CONDITIONS CHECKBOX (MANDATORY) */}
                        <div className="terms-checkbox-container">
                          <input
                            type="checkbox"
                            id="terms-checkbox"
                            required
                            checked={agreedToTerms}
                            onChange={(e) => setAgreedToTerms(e.target.checked)}
                          />
                          <label htmlFor="terms-checkbox" className="terms-label-text">
                            {applyModal.terms.agreePrefix}{" "}
                            <button
                              type="button"
                              className="terms-inline-link"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setShowTermsDialog(true);
                              }}
                            >
                              {applyModal.terms.linkLabel}
                            </button>{" "}
                            {applyModal.terms.agreeSuffix}
                          </label>
                        </div>
                      </div>

                      {/* Modal Footer */}
                      <div className="career-modal-footer">
                        <div className="modal-privacy-note">
                          <span>{applyModal.privacyNote}</span>
                        </div>

                        <div className="modal-action-buttons">
                          <button
                            type="button"
                            className="oasys-cta oasys-cta--secondary !py-2.5 !px-5 !text-sm"
                            onClick={handleCloseModal}
                          >
                            <span>{applyModal.cancelLabel}</span>
                          </button>
                          <button
                            type="submit"
                            className="oasys-cta oasys-cta--primary !py-2.5 !px-7 !text-sm"
                            disabled={isSubmitting || !agreedToTerms}
                            style={{
                              opacity: agreedToTerms ? 1 : 0.6,
                              cursor: agreedToTerms ? "pointer" : "not-allowed",
                            }}
                          >
                            <span>{isSubmitting ? applyModal.submittingLabel : applyModal.submitLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Informative Terms & Conditions Dialog */}
        <AnimatePresence>
          {showTermsDialog && (
            <div className="terms-dialog-backdrop" onClick={() => setShowTermsDialog(false)}>
              <motion.div
                className="terms-dialog-card"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <h4>{termsDialog.heading}</h4>
                {termsDialog.clauses.map((clause) => (
                  <p key={clause.label}>
                    <b>{clause.label}</b>{clause.text}{clause.email && <code>{clause.email}</code>}{clause.textSuffix}
                  </p>
                ))}

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    className="oasys-cta oasys-cta--primary !py-2 !px-6 !text-xs"
                    onClick={() => {
                      setAgreedToTerms(true);
                      setShowTermsDialog(false);
                    }}
                  >
                    <span>{termsDialog.agreeLabel}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
    );
  }
}
