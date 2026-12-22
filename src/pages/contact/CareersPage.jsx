import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useState, useMemo, useRef, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CandidateService } from "../../services/candidateService";
import {
  CAREER_DOMAINS,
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
import heroTeamBgImg from "../../assets/images/careers/hero-sovereign-team-wide.jpg";
import careersHeroGlossy from "../../assets/images/careers/careers-hero-glossy.jpg";
import teamPhotoImg from "../../assets/images/careers/oasys-team-collaboration.jpg";
import heroGemini from "../../assets/images/careers/hero-gemini-4k.jpg";
import heroCampus from "../../assets/images/contact/hero-campus-4k.jpg";
import leader1 from "../../assets/images/leaders/leader-1.jpg";
import leader2 from "../../assets/images/leaders/leader-2.jpg";
import leader3 from "../../assets/images/leaders/leader-3.jpg";
import leader4 from "../../assets/images/leaders/leader-4.jpg";
import leader5 from "../../assets/images/leaders/leader-5.jpg";
import leader6 from "../../assets/images/leaders/leader-6.jpg";
import officeLab from "../../assets/images/contact/office-innovation-lab.jpg";
import officeCommand from "../../assets/images/contact/office-command-center.jpg";
import "./careers.css";
const JOBS_PER_PAGE = 6;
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

  const portraitPathways = [
    {
      id: "early-career",
      title: "Early Career",
      tagline: "Learn by building real software",
      description: "Write real production code with close mentorship for fresh graduates and engineers with 0-2 years of experience.",
      badge: "0 - 2 Years",
      role: "Graduate Engineer",
      workContext: "Guided mentorship",
      tools: ["React", "Python", "Go", "Docker"],
      stats: { rating: "4.8", duration: "7 days", rate: "Merit" },
      category: "graduates",
      banner: heroGemini,
      avatar: leader6,
      actionText: "Get in touch",
    },
    {
      id: "experienced",
      title: "Experienced",
      tagline: "Lead large-scale software projects",
      description: "Lead teams building secure cloud platforms, SAP S/4HANA upgrades, and high-traffic systems.",
      badge: "2+ Years / Lead",
      role: "Principal Architect",
      workContext: "Direct leadership",
      tools: ["Cloud", "K8s", "Rust", "SAP"],
      stats: { rating: "4.9", duration: "14 days", rate: "Lead" },
      category: "experienced",
      banner: heroCampus,
      avatar: leader1,
      actionText: "Get in touch",
    },
    {
      id: "internship",
      title: "Internship",
      tagline: "Hands-on research internships",
      description: "Work with senior engineers on private AI models, sensor data automation, and security tools.",
      badge: "3 - 6 Months",
      role: "Research Fellow",
      workContext: "Private AI Labs",
      tools: ["PyTorch", "CUDA", "LLMs", "RAG"],
      stats: { rating: "4.7", duration: "3-6 mos", rate: "PPO" },
      category: "internships",
      banner: officeLab,
      avatar: leader3,
      actionText: "Get in touch",
    },
    {
      id: "location",
      title: "Explore by Location",
      tagline: "Engineering hubs across India",
      description: "Find open engineering roles in Chennai, Bengaluru, Hyderabad, and Delhi NCR.",
      badge: "4 Metro Hubs",
      role: "Squad Hubs",
      workContext: "Hybrid work",
      tools: ["Chennai", "BLR", "HYD", "NCR"],
      stats: { rating: "4.9", duration: "Immediate", rate: "35+ Roles" },
      category: "location",
      banner: officeCommand,
      avatar: leader2,
      actionText: "Explore Hubs",
    },
  ];

  const devioBuilders = [
    {
      id: "arjun",
      name: "ARJUN PARTHIBAN",
      role: "Principal Systems Architect",
      quote: "At OASYS, we build platforms that power public services across entire states. Engineers work directly on real systems without layers of red tape.",
      image: leader1,
      themeClass: "devio-card-pink",
      cardHeight: "tall",
      experience: "12+ Yrs",
      focus: "High-Traffic Distributed Systems",
    },
    {
      id: "divya",
      name: "DIVYA MEHRA",
      role: "Associate Director, Cloud & SRE",
      quote: "The scale of our work is huge. Millions of citizens rely every day on the public digital services our team keeps running.",
      image: leader2,
      themeClass: "devio-card-blue",
      cardHeight: "short",
      experience: "10+ Yrs",
      focus: "Always-On Multi-Region Cloud Systems",
    },
    {
      id: "vikram",
      name: "VIKRAMADITYA RAO",
      role: "Lead AI Research Engineer",
      quote: "At OASYS, engineers have real freedom to build. We run private, on-site AI models that keep government data safe while solving tough problems.",
      image: leader3,
      themeClass: "devio-card-cream",
      cardHeight: "tall",
      experience: "8+ Yrs",
      focus: "On-Site LLMs & Private Search (RAG)",
    },
    {
      id: "kavita",
      name: "KAVITA NAMBIAR",
      role: "Senior SAP Practice Lead",
      quote: "Clients trust OASYS because our teams care about quality. On every major system upgrade, solid engineering comes first.",
      image: leader4,
      themeClass: "devio-card-yellow",
      cardHeight: "short",
      experience: "14+ Yrs",
      focus: "Large-Scale Enterprise System Upgrades",
    },
  ];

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
      alert("Please agree to the Terms & Conditions before submitting.");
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
    const jobDomain = CAREER_DOMAINS.find((d) => d.id === selectedJobDetail.domainId) || CAREER_DOMAINS[0];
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
              <span>Back to all opportunities</span>
            </button>
            <span className="job-detail-breadcrumb-sep">/</span>
            <span className="job-detail-breadcrumb-dept">{selectedJobDetail.department}</span>
            <span className="job-detail-breadcrumb-sep">/</span>
            <span className="job-detail-breadcrumb-current truncate">{selectedJobDetail.title}</span>
          </div>

          <Link
            to="/contact/careers/portal"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 transition shrink-0 ml-3"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Candidate Portal</span>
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
                  <span>Skills Required:</span>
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
                  <span>Apply for this position</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <span className="text-xs text-slate-500 font-medium text-center">
                  Takes 2 mins · 48h response
                </span>
              </div>
            </div>

            {
              /* DOMAIN CINEMATIC IMAGE BANNER */
            }
            <div className="domain-hero-banner">
              <img
                src={teamPhotoImg}
                alt="OASYS Engineering Team"
              />
              <div className="domain-banner-scrim">
                <span className="domain-banner-badge">{jobDomain.badge} PRACTICE</span>
                <h3>{selectedJobDetail.title}</h3>
                <p>Work directly with our engineering leads and product teams in {selectedJobDetail.location}</p>
              </div>
            </div>

            {
              /* INDEPENDENT TEXT LAYOUT */
            }
            <div className="job-details-body-independent">
              <div className="independent-section">
                <h2 className="independent-heading">About the Role</h2>
                <p className="independent-paragraph">{selectedJobDetail.summary}</p>
              </div>

              <div className="independent-section">
                <h2 className="independent-heading">What You&apos;ll Do</h2>
                <ul className="independent-checklist">
                  {selectedJobDetail.responsibilities.map((resp, rIdx) => <li key={rIdx}>
                    <span className="oasys-bullet mt-1" aria-hidden="true" />
                    <span className="checklist-text">{resp}</span>
                  </li>)}
                </ul>
              </div>

              <div className="independent-section">
                <h2 className="independent-heading">What We&apos;re Looking For</h2>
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
                <h3>Ready to build software that matters?</h3>
                <p>
                  Send your application straight to our hiring team and engineering leads.
                  Every application is reviewed by a person within 48 business hours.
                </p>
              </div>
              <button
                type="button"
                className="oasys-cta oasys-cta--primary !py-3.5 !px-8 !text-base"
                onClick={() => handleOpenApply(selectedJobDetail)}
              >
                <span>Apply for this position</span>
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
                  Shape Your Career at OASYS
                </span>
                <span className="block bg-gradient-to-r from-[#0085B8] to-[#00bbde] bg-clip-text text-transparent mt-1.5">
                  Engineer India's Digital Future
                </span>
              </h1>

              <p
                className="m-0 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
                style={{
                  fontFamily:
                    "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                }}
              >
                Join small, focused teams building secure, reliable software across e-Governance, AI, cloud, cybersecurity, and business platforms.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact/careers/jobs"
                  className="oasys-cta oasys-cta--primary"
                >
                  <span>Open Roles</span>
                  <span className="circle" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>

                <Link
                  to={currentUser ? "/contact/careers/jobs" : "/contact/careers/auth"}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0F2A45]/20 bg-white px-5 py-3 text-sm font-bold text-[#0F2A45] shadow-sm transition-all hover:border-[#0085B8] hover:text-[#0085B8]"
                >
                  <span>
                    {currentUser ? "Candidate Account" : "Sign In to Candidate Account"}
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
                    src={careersHeroGlossy}
                    alt="OASYS Engineering & Leadership Team Collaborating"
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
              placeholder="Search by skill, practice, or role (e.g. Cloud, AI, SAP)..."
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
              <option value="All Locations">All Hub Locations</option>
              <option value="Chennai">Chennai HQ</option>
              <option value="Bengaluru">Bengaluru AI Hub</option>
              <option value="Hyderabad">Hyderabad Cloud Practice</option>
              <option value="Delhi NCR">Delhi NCR E-Governance</option>
              <option value="Remote">Hybrid / Remote</option>
            </select>
          </div>

          <button type="submit" className="oasys-cta oasys-cta--primary !rounded-full !py-2.5 !px-6 !min-h-0 text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md shadow-blue-600/20">
            <span>Find Roles</span>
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
              Build Software That Serves Millions
            </h2>
            <p className="oasys-pathways-desc">
              Pick your path. Join focused teams building public digital services, private AI systems, and modern business software.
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
                  <div className="oasys-portrait-bookmark-btn" title="Save track">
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
                        <span className="oasys-tools-label">Tools</span>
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
                        <div className="oasys-stat-sub">rating</div>
                      </div>

                      <div className="oasys-stat-sep" />

                      <div className="oasys-stat-item">
                        <div className="oasys-stat-val">{card.stats.duration}</div>
                        <div className="oasys-stat-sub">duration</div>
                      </div>

                      <div className="oasys-stat-sep" />

                      <div className="oasys-stat-item">
                        <div className="oasys-stat-val">{card.stats.rate}</div>
                        <div className="oasys-stat-sub">rate</div>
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
            Life on Our Engineering Teams
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            We support engineers at every stage with hands-on learning, peer mentoring, and real ownership.
          </p>
        </div>

        <div className="oasys-culture-grid">
          {/* Card 1: Restart@OASYS */}
          <div className="oasys-culture-card">
            <div className="oasys-culture-img-wrap">
              <img src={officeCommand} alt="Restart With OASYS" />
            </div>
            <div className="oasys-culture-body">
              <h3 className="oasys-culture-title">Career Re-Entry Program</h3>
              <p className="oasys-culture-text">
                A supportive program for experienced engineers returning after a career break, with dedicated mentors, flexible pacing, and smooth team onboarding.
              </p>
            </div>
          </div>

          {/* Card 2: Learning Experience (O-LEX) */}
          <div className="oasys-culture-card">
            <div className="oasys-culture-img-wrap">
              <img src={officeLab} alt="Learning Experience at OASYS" />
            </div>
            <div className="oasys-culture-body">
              <h3 className="oasys-culture-title">Hands-On Tech Labs</h3>
              <p className="oasys-culture-text">
                Practical labs where you can test on-site LLMs, manage Kubernetes clusters, and build secure cloud setups.
              </p>
            </div>
          </div>

          {/* Card 3: Culture & Squad Autonomy */}
          <div className="oasys-culture-card">
            <div className="oasys-culture-img-wrap">
              <img src={teamPhotoImg} alt="OASYS Squad Culture" />
            </div>
            <div className="oasys-culture-body">
              <h3 className="oasys-culture-title">Fair Growth & Real Ownership</h3>
              <p className="oasys-culture-text">
                A flat structure with no red tape. Teams make technical decisions directly with clients and engineering leads.
              </p>
            </div>
          </div>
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
              <span className="devio-header-title-bold">THE BUILDERS</span>
              <span className="devio-header-title-light">YOU'VE BEEN SEARCHING FOR</span>
            </h2>
          </div>
          <div className="devio-header-right">
            <p className="devio-header-desc">
              Skip the slow corporate layers and build systems that truly matter. Work side by side with top team leads, architects, and AI engineers. No barriers. Full ownership.
            </p>
            <Link
              to="/contact/careers/jobs"
              className="devio-header-cta"
            >
              FIND YOUR TEAM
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
              aria-label={`View story of ${builder.name}`}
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
                Read Story ↗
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
              aria-label="Close"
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
                In Their Own Words
              </div>
              <blockquote className="text-base text-slate-700 italic leading-relaxed border-l-4 border-blue-600 pl-4 py-1">
                "{selectedDevioBuilder.quote}"
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100 text-sm">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Focus Area
                </span>
                <span className="font-bold text-slate-800">
                  {selectedDevioBuilder.focus}
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Experience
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
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDevioBuilder(null);
                  navigate("/contact/careers/jobs");
                }}
                className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-700 shadow-md transition cursor-pointer"
              >
                View Open Roles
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
            <div className="oasys-social-strip-tag">
              <span className="oasys-social-strip-dot" />
              <span>TEAM STORIES & CULTURE</span>
            </div>
            <h3 className="oasys-social-strip-title">
              Follow our journey on <span className="oasys-social-hashtag">#LifeAtOASYS</span>
            </h3>
            <p className="oasys-social-strip-desc">
              Engineer stories, project milestones, tech deep-dives, and office life across India.
            </p>
          </div>

          <div className="oasys-social-strip-actions">
            {/* Real Official LinkedIn Action Card */}
            <a
              href="https://www.linkedin.com/company/oasys"
              target="_blank"
              rel="noopener noreferrer"
              className="oasys-social-brand-card oasys-social-brand--linkedin"
              aria-label="Follow OASYS on LinkedIn"
              title="Follow OASYS on LinkedIn"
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
                <span className="oasys-social-brand-name">LinkedIn</span>
                <span className="oasys-social-brand-action">
                  <span>Follow @OASYS</span>
                  <span className="oasys-social-brand-arrow">↗</span>
                </span>
              </div>
            </a>

            {/* Real Official Instagram Action Card */}
            <a
              href="https://www.instagram.com/lifeatoasys"
              target="_blank"
              rel="noopener noreferrer"
              className="oasys-social-brand-card oasys-social-brand--instagram"
              aria-label="Follow OASYS on Instagram"
              title="Follow #LifeAtOASYS on Instagram"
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
                <span className="oasys-social-brand-name">Instagram</span>
                <span className="oasys-social-brand-action">
                  <span>Follow @lifeatoasys</span>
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
      <h2>Don’t see your exact role listed?</h2>
      <p>
        We&apos;re always looking for great systems architects, AI engineers, and team leads. Send us your profile and start a conversation.
      </p>
      <div className="cta-actions">
        <button
          type="button"
          className="oasys-cta oasys-cta--primary !py-3 !px-7 !text-sm"
          onClick={() => handleOpenApply()}
        >
          <span>Submit General Profile</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
        <a
          href="mailto:careers@oasystspl.com"
          className="oasys-cta oasys-cta--secondary !py-3 !px-6 !text-sm !no-underline"
        >
          <span>Email Talent Team</span>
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
                      {activeApplyJob ? `Apply: ${activeApplyJob.title}` : "Submit General Application"}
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
                        <span>OASYS Careers · All Engineering Teams</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={handleCloseModal}
                    aria-label="Close modal"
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
                      <h3>Application Submitted Successfully!</h3>
                      <p>
                        Thank you, <b>{CandidateService.getCurrentUser()?.fullName || formData.fullName}</b>. We have received your application for{" "}
                        <b>{activeApplyJob ? activeApplyJob.title : "General Engineering Consideration"}</b>.
                        You can track your application status, interviews, and offers anytime in your Candidate Portal.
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
                          <span>Open Candidate Portal →</span>
                        </button>
                        <button
                          type="button"
                          className="px-5 py-2.5 rounded-full border border-slate-700 hover:bg-slate-800 text-sm font-semibold text-slate-300 transition cursor-pointer"
                          onClick={handleCloseModal}
                        >
                          <span>Close</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitApplication} id="career-apply-form">
                      <div className="career-form-grid">
                        {/* Position Selector */}
                        <div className="career-field form-group-full">
                          <label>
                            Position Applying For <span className="required">*</span>
                          </label>
                          <select
                            value={activeApplyJob?.id || "general"}
                            onChange={(e) => {
                              const found = JOB_OPENINGS.find((j) => j.id === e.target.value);
                              setActiveApplyJob(found || null);
                            }}
                          >
                            <option value="general">General Application / Future Opportunities</option>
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
                            Full Name <span className="required">*</span>
                          </label>
                          <input
                            id="field-name"
                            type="text"
                            required
                            placeholder="e.g. Aditi Mohanty"
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData({ ...formData, fullName: e.target.value })
                            }
                          />
                        </div>

                        {/* Email */}
                        <div className="career-field">
                          <label htmlFor="field-email">
                            Email Address <span className="required">*</span>
                          </label>
                          <input
                            id="field-email"
                            type="email"
                            required
                            placeholder="aditi.mohanty@example.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                          />
                        </div>

                        {/* Phone */}
                        <div className="career-field">
                          <label htmlFor="field-phone">
                            Phone Number <span className="required">*</span>
                          </label>
                          <input
                            id="field-phone"
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                          />
                        </div>

                        {/* Location */}
                        <div className="career-field">
                          <label htmlFor="field-location">
                            Current City & State <span className="required">*</span>
                          </label>
                          <input
                            id="field-location"
                            type="text"
                            required
                            placeholder="e.g. Bhubaneswar, Odisha"
                            value={formData.location}
                            onChange={(e) =>
                              setFormData({ ...formData, location: e.target.value })
                            }
                          />
                        </div>

                        {/* Relevant Experience */}
                        <div className="career-field">
                          <label htmlFor="field-exp">
                            Relevant Experience <span className="required">*</span>
                          </label>
                          <select
                            id="field-exp"
                            value={formData.experience}
                            onChange={(e) =>
                              setFormData({ ...formData, experience: e.target.value })
                            }
                          >
                            <option value="1-3 years">1 - 3 Years</option>
                            <option value="3-5 years">3 - 5 Years</option>
                            <option value="5-8 years">5 - 8 Years</option>
                            <option value="8-12 years">8 - 12 Years</option>
                            <option value="12+ years">12+ Years</option>
                          </select>
                        </div>

                        {/* Notice Period */}
                        <div className="career-field">
                          <label htmlFor="field-notice">
                            Notice Period <span className="required">*</span>
                          </label>
                          <select
                            id="field-notice"
                            value={formData.noticePeriod}
                            onChange={(e) =>
                              setFormData({ ...formData, noticePeriod: e.target.value })
                            }
                          >
                            <option value="Immediate">Immediate</option>
                            <option value="15 Days">15 Days</option>
                            <option value="30 Days">30 Days</option>
                            <option value="60 Days">60 Days</option>
                            <option value="90 Days">90 Days</option>
                          </select>
                        </div>

                        {/* Current Company */}
                        <div className="career-field">
                          <label htmlFor="field-company">Current Organization / Employer</label>
                          <input
                            id="field-company"
                            type="text"
                            placeholder="e.g. Tata Consultancy Services"
                            value={formData.currentCompany}
                            onChange={(e) =>
                              setFormData({ ...formData, currentCompany: e.target.value })
                            }
                          />
                        </div>

                        {/* Portfolio / GitHub / LinkedIn */}
                        <div className="career-field">
                          <label htmlFor="field-portfolio">GitHub / LinkedIn / Portfolio URL</label>
                          <input
                            id="field-portfolio"
                            type="url"
                            placeholder="https://github.com/username or linkedin.com/in/..."
                            value={formData.portfolioUrl}
                            onChange={(e) =>
                              setFormData({ ...formData, portfolioUrl: e.target.value })
                            }
                          />
                        </div>

                        {/* Resume File Upload */}
                        <div className="career-field form-group-full">
                          <label>
                            Upload CV / Resume (PDF or DOCX, max 5MB) <span className="required">*</span>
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
                              aria-label="Upload resume"
                            />
                            <div className="upload-icon-box">
                              <Upload className="h-5 w-5" />
                            </div>
                            <div className="upload-text-main">
                              {resumeFile ? resumeFile.name : "Click to select or drag & drop your resume"}
                            </div>
                            <div className="upload-text-sub">
                              {resumeFile
                                ? `${(resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Click to change`
                                : "PDF, DOC, DOCX up to 5MB"}
                            </div>
                          </div>
                        </div>

                        {/* Cover Note */}
                        <div className="career-field form-group-full">
                          <label htmlFor="field-cover">
                            Short Note / Key Highlights
                          </label>
                          <textarea
                            id="field-cover"
                            rows={3}
                            placeholder="Share 2-3 projects you're proud of, systems you've built, or why you'd like to join OASYS..."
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
                            I agree to the{" "}
                            <button
                              type="button"
                              className="terms-inline-link"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setShowTermsDialog(true);
                              }}
                            >
                              Terms & Conditions
                            </button>{" "}
                            and allow OASYS to use my profile, contact details, and resume
                            to review my application and contact me about jobs.
                          </label>
                        </div>
                      </div>

                      {/* Modal Footer */}
                      <div className="career-modal-footer">
                        <div className="modal-privacy-note">
                          <span>🔒 Your data is stored encrypted and never shared with third parties.</span>
                        </div>

                        <div className="modal-action-buttons">
                          <button
                            type="button"
                            className="oasys-cta oasys-cta--secondary !py-2.5 !px-5 !text-sm"
                            onClick={handleCloseModal}
                          >
                            <span>Cancel</span>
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
                            <span>{isSubmitting ? "Submitting Application..." : "Submit Application"}</span>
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
                <h4>Candidate Data Terms & Conditions</h4>
                <p>
                  <b>1. How We Use Your Info:</b> We only use the details you share here to review
                  you for current and future roles at OASYS Tech Solutions.
                </p>
                <p>
                  <b>2. Privacy:</b> Only our hiring team and relevant engineering leads can see
                  your contact details, resume, links, and answers.
                </p>
                <p>
                  <b>3. Data Security:</b> OASYS follows national privacy laws and ISO 27001
                  security standards. We never sell or share candidate data with third parties.
                </p>
                <p>
                  <b>4. Deleting Your Data:</b> You can ask us to update or delete your records
                  anytime by emailing <code>careers@oasystspl.com</code>.
                </p>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    className="oasys-cta oasys-cta--primary !py-2 !px-6 !text-xs"
                    onClick={() => {
                      setAgreedToTerms(true);
                      setShowTermsDialog(false);
                    }}
                  >
                    <span>I Understand & Agree</span>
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
