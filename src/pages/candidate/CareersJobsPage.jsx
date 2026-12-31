import React, { useState, useMemo, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Minus,
  Plus,
  RotateCcw,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  User,
  CheckCircle2,
  Clock,
  ChevronDown,
  X,
  LogOut,
  ExternalLink,
  FileText,
  Shield,
  MapPin,
  Calendar,
  AlertCircle
} from "lucide-react";
import { JOB_OPENINGS } from "../../data/careersData";
import { CandidateService } from "../../services/candidateService";
import "../contact/careers.css";
import { getSection } from "@/services/content/pageContent";
import page_jobs from "@/content/pages/careers/jobs.json";

const page = page_jobs;
const headerSec = getSection(page, "jobs-header");
const filtersSec = getSection(page, "jobs-filters");
const resultsSec = getSection(page, "jobs-results");
const statusModal = getSection(page, "jobs-status-modal");
const specModal = getSection(page, "jobs-spec-modal");

const JOBS_PER_PAGE = 6;

// Pipeline Status Definitions
const PIPELINE_STAGES = [
  { key: "APPLIED", label: "Applied" },
  { key: "APPLICATION_RECEIVED", label: "Received" },
  { key: "UNDER_REVIEW", label: "Under Review" },
  { key: "INTERVIEW_SCHEDULED", label: "Interview" },
  { key: "OFFER_RELEASED", label: "Offer / Decision" }
];

export default function CareersJobsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Authentication & Candidate Data
  const [currentUser, setCurrentUser] = useState(CandidateService.getCurrentUser());
  const [candidateProfile, setCandidateProfile] = useState(CandidateService.getProfile());
  const [applications, setApplications] = useState(CandidateService.getApplications());
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedJobForModal, setSelectedJobForModal] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applySuccessMessage, setApplySuccessMessage] = useState("");
  const accountMenuRef = useRef(null);

  // Persistent Candidate ID
  const candidateId = useMemo(() => {
    if (currentUser?.candidateId) return currentUser.candidateId;
    if (currentUser?.id) {
      const clean = currentUser.id.replace(/^cand_/, "").toUpperCase();
      return `OASYS-CAND-${clean}`;
    }
    let stored = localStorage.getItem("oasys_guest_cand_id");
    if (!stored) {
      stored = `OASYS-CAND-${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem("oasys_guest_cand_id", stored);
    }
    return stored;
  }, [currentUser]);

  // Click outside to close account menu
  useEffect(() => {
    function handleClickOutside(e) {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setIsAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter States
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedLocations, setSelectedLocations] = useState(
    searchParams.get("location") ? [searchParams.get("location")] : []
  );
  const [selectedAreas, setSelectedAreas] = useState(
    searchParams.get("area") ? [searchParams.get("area")] : []
  );
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedJobId, setExpandedJobId] = useState(null);

  // Accordion Toggles
  const [isLocationOpen, setIsLocationOpen] = useState(true);
  const [isAreaOpen, setIsAreaOpen] = useState(true);
  const [isExpOpen, setIsExpOpen] = useState(true);
  const [isJobTypeOpen, setIsJobTypeOpen] = useState(true);

  // Update query params when search or area changes
  useEffect(() => {
    const paramSearch = searchParams.get("search");
    const paramArea = searchParams.get("area");
    const paramLoc = searchParams.get("location");
    if (paramSearch && paramSearch !== searchQuery) setSearchQuery(paramSearch);
    if (paramArea && !selectedAreas.includes(paramArea)) setSelectedAreas([paramArea]);
    if (paramLoc && !selectedLocations.includes(paramLoc)) setSelectedLocations([paramLoc]);
  }, [searchParams]);

  // Dynamic filter aggregations from actual dataset
  const filterOptions = useMemo(() => {
    const locations = {};
    const areas = {};
    const experiences = {
      "0 - 2 Years": 0,
      "2 - 5 Years": 0,
      "5 - 8 Years": 0,
      "8+ Years": 0
    };
    const jobTypes = {};

    JOB_OPENINGS.forEach((job) => {
      // Locations
      const loc = job.location ? job.location.split("/")[0].trim() : "Bhubaneswar HQ";
      locations[loc] = (locations[loc] || 0) + 1;

      // Area / Domain
      const area = job.domain || job.practice || "Technology";
      areas[area] = (areas[area] || 0) + 1;

      // Experience
      const expStr = (job.experience || "").toLowerCase();
      if (expStr.includes("0-2") || expStr.includes("0 - 2") || expStr.includes("graduate") || expStr.includes("fresher")) {
        experiences["0 - 2 Years"]++;
      } else if (expStr.includes("2-5") || expStr.includes("2 - 5") || expStr.includes("3-5") || expStr.includes("4-7")) {
        experiences["2 - 5 Years"]++;
      } else if (expStr.includes("5-8") || expStr.includes("5 - 8") || expStr.includes("5-9") || expStr.includes("6-10")) {
        experiences["5 - 8 Years"]++;
      } else {
        experiences["8+ Years"]++;
      }

      // Job Type
      const jt = job.employmentType || "Full-time";
      jobTypes[jt] = (jobTypes[jt] || 0) + 1;
    });

    return {
      locations: Object.entries(locations).map(([name, count]) => ({ name, count })),
      areas: Object.entries(areas).map(([name, count]) => ({ name, count })),
      experiences: Object.entries(experiences)
        .filter(([_, count]) => count > 0)
        .map(([name, count]) => ({ name, count })),
      jobTypes: Object.entries(jobTypes).map(([name, count]) => ({ name, count }))
    };
  }, []);

  const toggleFilter = (list, setList, item) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedLocations([]);
    setSelectedAreas([]);
    setSelectedExperiences([]);
    setSelectedJobTypes([]);
    setSearchQuery("");
    setLocationSearch("");
    setCurrentPage(1);
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedLocations.length > 0 ||
    selectedAreas.length > 0 ||
    selectedExperiences.length > 0 ||
    selectedJobTypes.length > 0 ||
    searchQuery.trim().length > 0;

  // Filtered and Sorted Jobs
  const filteredJobs = useMemo(() => {
    let result = JOB_OPENINGS.filter((job) => {
      // Keyword search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesSkill = job.skills.some((s) => s.toLowerCase().includes(q));
        const matchesSummary = job.summary ? job.summary.toLowerCase().includes(q) : false;
        const matchesLocation = job.location ? job.location.toLowerCase().includes(q) : false;
        if (!matchesTitle && !matchesSkill && !matchesSummary && !matchesLocation) {
          return false;
        }
      }

      // Location filter
      if (selectedLocations.length > 0) {
        const matchesLoc = selectedLocations.some((loc) =>
          job.location && job.location.toLowerCase().includes(loc.toLowerCase().split(" ")[0])
        );
        if (!matchesLoc) return false;
      }

      // Area / Domain filter
      if (selectedAreas.length > 0) {
        const matchesArea = selectedAreas.some(
          (area) =>
            (job.domain && job.domain.toLowerCase() === area.toLowerCase()) ||
            (job.practice && job.practice.toLowerCase() === area.toLowerCase())
        );
        if (!matchesArea) return false;
      }

      // Experience filter
      if (selectedExperiences.length > 0) {
        const expStr = (job.experience || "").toLowerCase();
        const matchesExp = selectedExperiences.some((exp) => {
          if (exp === "0 - 2 Years") return expStr.includes("0-2") || expStr.includes("graduate") || expStr.includes("fresher");
          if (exp === "2 - 5 Years") return expStr.includes("2-5") || expStr.includes("3-5") || expStr.includes("4-7");
          if (exp === "5 - 8 Years") return expStr.includes("5-8") || expStr.includes("5-9") || expStr.includes("6-10");
          if (exp === "8+ Years") return expStr.includes("8+") || expStr.includes("10+") || expStr.includes("lead");
          return false;
        });
        if (!matchesExp) return false;
      }

      // Job Type filter
      if (selectedJobTypes.length > 0) {
        const matchesType = selectedJobTypes.includes(job.employmentType || "Full-time");
        if (!matchesType) return false;
      }

      return true;
    });

    // Sort
    result.sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "exp-low") return (a.experience || "").localeCompare(b.experience || "");
      if (sortBy === "exp-high") return (b.experience || "").localeCompare(a.experience || "");
      // Default: newest
      return (b.id || "").localeCompare(a.id || "");
    });

    return result;
  }, [
    searchQuery,
    selectedLocations,
    selectedAreas,
    selectedExperiences,
    selectedJobTypes,
    sortBy
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE) || 1;
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * JOBS_PER_PAGE;
    return filteredJobs.slice(start, start + JOBS_PER_PAGE);
  }, [filteredJobs, currentPage]);

  const handleLogout = () => {
    CandidateService.logout();
    setCurrentUser(null);
    setIsAccountMenuOpen(false);
  };

  const handleQuickApply = (job) => {
    if (!currentUser) {
      navigate(`/contact/careers/auth?jobId=${job.id}`);
      return;
    }
    const res = CandidateService.applyForJob(job);
    setApplications(CandidateService.getApplications());
    setApplySuccessMessage(`${headerSec.notification.successPrefix}${job.title}${headerSec.notification.successMid}${candidateId}${headerSec.notification.successSuffix}`);
    setTimeout(() => {
      setApplySuccessMessage("");
    }, 6000);
  };

  const handleWithdrawConfirm = (appId) => {
    const updated = CandidateService.withdrawApplication(appId);
    setApplications(updated);
  };

  const getStepProgressIndex = (status) => {
    switch (status) {
      case "APPLIED": return 0;
      case "APPLICATION_RECEIVED": return 1;
      case "UNDER_REVIEW": return 2;
      case "INTERVIEW_SCHEDULED": return 3;
      case "OFFER_RELEASED": return 4;
      default: return 1;
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-slate-900 pt-24 sm:pt-28"
      style={{
        fontFamily:
          "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
      }}
    >
      {/* =====================================================================
         1. TOP HEADER STRIP (CLEARS FIXED SITE NAVBAR)
         ===================================================================== */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between gap-4">
          {/* Left: Brand & Return to Careers */}
          <div className="flex items-center gap-6">
            <Link
              to={headerSec.backLink.href}
              className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-[#0085B8] transition inline-flex items-center gap-1.5 py-1"
            >
              {headerSec.backLink.label}
            </Link>
            <div className="hidden md:flex items-center gap-2 pl-4 border-l border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-600">
                {headerSec.openRolesNote}
              </span>
            </div>
          </div>

          {/* Right: Search Filter Input & Account Credentials Icon */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Quick search input */}
            <div className="relative hidden sm:block w-48 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={headerSec.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0085B8]/20 focus:border-[#0085B8] transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* ACCOUNT CREDENTIALS DROPDOWN (AS REQUESTED) */}
            <div className="relative" ref={accountMenuRef}>
              <button
                type="button"
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
                  isAccountMenuOpen
                    ? "border-[#0085B8] ring-2 ring-[#0085B8]/25"
                    : "border-slate-200 hover:border-[#0085B8] shadow-sm"
                } bg-gradient-to-tr from-[#0085B8] to-[#00bbde] text-white font-bold text-xs`}
                aria-label={headerSec.account.ariaLabel}
                aria-expanded={isAccountMenuOpen}
              >
                {currentUser?.fullName ? (
                  currentUser.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()
                ) : (
                  headerSec.account.fallbackInitials
                )}
              </button>

              {/* DROPDOWN MENU */}
              <AnimatePresence>
                {isAccountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 mt-2.5 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200/80 py-2 z-50 overflow-hidden"
                  >
                    {/* Simple Candidate Header (Small ID, No Card) */}
                    <div className="px-4 py-3 border-b border-slate-100">
                      <h4 className="text-sm font-bold text-[#0F2A45] truncate">
                        {currentUser?.fullName || headerSec.account.guestName}
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {currentUser?.email || headerSec.account.guestTagline}
                      </p>
                      <p className="text-sm font-bold text-[#0085B8] mt-1.5">
                        {headerSec.account.idPrefix}{candidateId}
                      </p>
                    </div>

                    {/* Clean Text-Only Navigation Options (No Icons) */}
                    <div className="py-1.5 px-2 space-y-0.5">
                      <Link
                        to={headerSec.account.profileEdit.href}
                        onClick={() => setIsAccountMenuOpen(false)}
                        className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#0F2A45] hover:text-[#0085B8] hover:bg-slate-50 transition text-left w-full"
                      >
                        {headerSec.account.profileEdit.label}
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          setIsStatusModalOpen(true);
                        }}
                        className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-[#0F2A45] hover:text-[#0085B8] hover:bg-slate-50 transition text-left w-full cursor-pointer"
                      >
                        <span>{headerSec.account.applicationsLabel}</span>
                        <span className="text-xs font-bold text-[#0085B8]">
                          {applications.length}
                        </span>
                      </button>

                      {applications.some((a) => a.status !== "WITHDRAWN") && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsAccountMenuOpen(false);
                            setIsStatusModalOpen(true);
                          }}
                          className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#F16a22] hover:bg-orange-50 transition text-left w-full cursor-pointer"
                        >
                          {headerSec.account.withdrawLabel}
                        </button>
                      )}
                    </div>

                    {/* Bottom Action: Sign In or Sign Out */}
                    <div className="pt-1.5 px-2 border-t border-slate-100">
                      {currentUser ? (
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="block w-full px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                        >
                          {headerSec.account.signOutLabel}
                        </button>
                      ) : (
                        <Link
                          to={headerSec.account.signIn.href}
                          onClick={() => setIsAccountMenuOpen(false)}
                          className="flex items-center justify-center gap-2 w-full py-2 bg-[#0085B8] hover:bg-[#006890] text-white text-xs font-bold rounded-xl transition shadow-md shadow-blue-500/20"
                        >
                          <span>{headerSec.account.signIn.label}</span>
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Instant Notification Banner */}
      {applySuccessMessage && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-3 text-emerald-950 flex items-center justify-between max-w-[1440px] mx-auto animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-xs font-bold">{applySuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setApplySuccessMessage("")}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
          >
            {headerSec.notification.dismissLabel}
          </button>
        </div>
      )}

      {/* =====================================================================
         2. MAIN ACCENTURE-STYLE OPPORTUNITY EXPLORER (FULL PAGE ALL JOBS)
         ===================================================================== */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-12">
        <div className="accenture-explorer-grid">
          {/* --- LEFT SIDEBAR: FILTERS --- */}
          <aside className="accenture-filters-sidebar">
            <div className="filters-header">
              <h3>{filtersSec.heading}</h3>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="clear-filters-btn"
                  onClick={handleClearFilters}
                >
                  <span>{filtersSec.clearLabel}</span>
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* 1. Location Filter */}
            <div className="filter-accordion-block">
              <button
                type="button"
                className="filter-accordion-header"
                onClick={() => setIsLocationOpen(!isLocationOpen)}
              >
                <span className="filter-title">{filtersSec.locationTitle}</span>
                {isLocationOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>

              {isLocationOpen && (
                <div className="filter-accordion-body">
                  <div className="location-inner-search">
                    <Search className="h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder={filtersSec.locationSearchPlaceholder}
                      value={locationSearch}
                      onChange={(e) => setLocationSearch(e.target.value)}
                    />
                  </div>

                  <div className="filter-checkbox-list">
                    {filterOptions.locations
                      .filter((loc) =>
                        loc.name.toLowerCase().includes(locationSearch.toLowerCase())
                      )
                      .map((loc) => (
                        <label key={loc.name} className="filter-checkbox-item">
                          <input
                            type="checkbox"
                            checked={selectedLocations.includes(loc.name)}
                            onChange={() =>
                              toggleFilter(selectedLocations, setSelectedLocations, loc.name)
                            }
                          />
                          <span className="checkbox-label">{loc.name}</span>
                          <span className="checkbox-count">{loc.count}</span>
                        </label>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Area of Interest Filter */}
            <div className="filter-accordion-block">
              <button
                type="button"
                className="filter-accordion-header"
                onClick={() => setIsAreaOpen(!isAreaOpen)}
              >
                <span className="filter-title">{filtersSec.areaTitle}</span>
                {isAreaOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>

              {isAreaOpen && (
                <div className="filter-accordion-body">
                  <div className="filter-checkbox-list">
                    {filterOptions.areas.map((area) => (
                      <label key={area.name} className="filter-checkbox-item">
                        <input
                          type="checkbox"
                          checked={selectedAreas.includes(area.name)}
                          onChange={() =>
                            toggleFilter(selectedAreas, setSelectedAreas, area.name)
                          }
                        />
                        <span className="checkbox-label">{area.name}</span>
                        <span className="checkbox-count">{area.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Experience Level Filter */}
            <div className="filter-accordion-block">
              <button
                type="button"
                className="filter-accordion-header"
                onClick={() => setIsExpOpen(!isExpOpen)}
              >
                <span className="filter-title">{filtersSec.experienceTitle}</span>
                {isExpOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>

              {isExpOpen && (
                <div className="filter-accordion-body">
                  <div className="filter-checkbox-list">
                    {filterOptions.experiences.map((exp) => (
                      <label key={exp.name} className="filter-checkbox-item">
                        <input
                          type="checkbox"
                          checked={selectedExperiences.includes(exp.name)}
                          onChange={() =>
                            toggleFilter(selectedExperiences, setSelectedExperiences, exp.name)
                          }
                        />
                        <span className="checkbox-label">{exp.name}</span>
                        <span className="checkbox-count">{exp.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Job Type Filter */}
            <div className="filter-accordion-block">
              <button
                type="button"
                className="filter-accordion-header"
                onClick={() => setIsJobTypeOpen(!isJobTypeOpen)}
              >
                <span className="filter-title">{filtersSec.jobTypeTitle}</span>
                {isJobTypeOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>

              {isJobTypeOpen && (
                <div className="filter-accordion-body">
                  <div className="filter-checkbox-list">
                    {filterOptions.jobTypes.map((type) => (
                      <label key={type.name} className="filter-checkbox-item">
                        <input
                          type="checkbox"
                          checked={selectedJobTypes.includes(type.name)}
                          onChange={() =>
                            toggleFilter(selectedJobTypes, setSelectedJobTypes, type.name)
                          }
                        />
                        <span className="checkbox-label">{type.name}</span>
                        <span className="checkbox-count">{type.count}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* --- RIGHT COLUMN: RESULTS LIST --- */}
          <main className="accenture-results-main">
            {/* Header: Results Count & Sort Dropdown */}
            <div className="results-top-bar">
              <div className="results-count-text">
                <span className="count-number">{filteredJobs.length}</span>{resultsSec.resultsSuffix}
              </div>

              <div className="results-sort-wrapper">
                <label htmlFor="sort-select">{resultsSec.sortLabel}</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {resultsSec.sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Job Cards List */}
            <div className="accenture-job-cards-list">
              {paginatedJobs.length === 0 ? (
                <div className="no-results-state">
                  <Briefcase className="h-12 w-12 text-slate-400 mb-3" />
                  <h4>{resultsSec.emptyState.heading}</h4>
                  <p>{resultsSec.emptyState.description}</p>
                  <button
                    type="button"
                    className="oasys-cta oasys-cta--secondary !py-2.5 !px-6 !text-sm mt-4"
                    onClick={handleClearFilters}
                  >
                    <span>{resultsSec.emptyState.resetLabel}</span>
                  </button>
                </div>
              ) : (
                paginatedJobs.map((job) => {
                  const isExpanded = expandedJobId === job.id;
                  return (
                    <div
                      key={job.id}
                      className={`accenture-job-card ${isExpanded ? "expanded" : ""}`}
                    >
                      {/* Main Summary Row */}
                      <div
                        className="accenture-job-card-row"
                        onClick={() => setSelectedJobForModal(job)}
                      >
                        <div className="job-card-info-col">
                          <h3 className="job-card-title">{job.title}</h3>

                          <div className="job-card-submeta">
                            <span>{job.location}</span>
                            <span className="meta-dot">|</span>
                            <span>{job.employmentType || "Full-time"}</span>
                            <span className="meta-dot">|</span>
                            <span>{resultsSec.card.experiencePrefix}{job.experience}</span>
                          </div>

                          <div className="job-card-required-skill">
                            <span className="required-skill-label">{resultsSec.card.requiredSkillLabel}</span>
                            <span className="required-skill-value">
                              {job.skills.slice(0, 3).join(", ")}
                            </span>
                          </div>
                        </div>

                        {/* Distinctive Plus Button */}
                        <div
                          className="job-card-action-col"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedJobId(isExpanded ? null : job.id);
                          }}
                        >
                          <button
                            type="button"
                            className={`accenture-plus-btn ${isExpanded ? "active" : ""}`}
                            aria-label={isExpanded ? resultsSec.card.collapseAriaLabel : resultsSec.card.expandAriaLabel}
                          >
                            {isExpanded ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                          </button>
                        </div>
                      </div>

                      {/* Collapsible Details Drawer */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            className="accenture-card-drawer"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                          >
                            <div className="drawer-inner-content">
                              <p className="drawer-summary">{job.summary}</p>

                              <div className="drawer-skills-row">
                                <span className="drawer-skills-title">{resultsSec.card.allSkillsLabel}</span>
                                <div className="drawer-skills-tags">
                                  {job.skills.map((s) => (
                                    <span key={s} className="drawer-skill-tag">
                                      {s}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="drawer-actions-row">
                                <button
                                  type="button"
                                  className="oasys-cta oasys-cta--secondary !py-2.5 !px-5 !text-xs cursor-pointer"
                                  onClick={() => setSelectedJobForModal(job)}
                                >
                                  <span>{resultsSec.card.viewSpecLabel}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  className="oasys-cta oasys-cta--primary !py-2.5 !px-6 !text-xs cursor-pointer"
                                  onClick={() => handleQuickApply(job)}
                                >
                                  <span>{resultsSec.card.quickApplyLabel}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="accenture-pagination-bar">
                <button
                  type="button"
                  className="pagination-arrow-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label={resultsSec.pagination.previousAriaLabel}
                >
                  ←
                </button>

                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        className={`pagination-num-btn ${currentPage === pageNum ? "active" : ""}`}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="pagination-arrow-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label={resultsSec.pagination.nextAriaLabel}
                >
                  →
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* =====================================================================
         3. APPLICATION STATUS MODAL / DRAWER (INTERACTIVE STATUS TRACKING)
         ===================================================================== */}
      <AnimatePresence>
        {isStatusModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F2A45]">
                    {statusModal.heading}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {statusModal.candidateIdPrefix}<span className="font-semibold text-[#0085B8]">{candidateId}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStatusModalOpen(false)}
                  aria-label={statusModal.closeAriaLabel}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-4 overflow-y-auto divide-y divide-slate-200">
                {applications.length === 0 ? (
                  <div className="py-12 text-center space-y-2">
                    <Briefcase className="w-9 h-9 text-slate-300 mx-auto" />
                    <h4 className="text-sm font-bold text-[#0F2A45]">
                      {statusModal.emptyHeading}
                    </h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                      {statusModal.emptyDescription}
                    </p>
                  </div>
                ) : (
                  applications.map((app) => {
                    const isWithdrawn = app.status === "WITHDRAWN";

                    return (
                      <div key={app.id} className="py-4 first:pt-2 last:pb-2 space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-base font-bold text-[#0F2A45] truncate">
                              {app.jobTitle}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {app.location}{statusModal.appliedPrefix}{app.appliedDate}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span
                              className={`text-xs font-bold px-3 py-1 rounded-full ${
                                isWithdrawn
                                  ? "bg-slate-100 text-slate-500"
                                  : app.status === "INTERVIEW_SCHEDULED"
                                  ? "bg-orange-50 text-[#F16a22]"
                                  : "bg-[#0085B8]/10 text-[#0085B8]"
                              }`}
                            >
                              {app.status ? app.status.replace(/_/g, " ") : statusModal.statusFallback}
                            </span>

                            {!isWithdrawn && (
                              <button
                                type="button"
                                onClick={() => handleWithdrawConfirm(app.id)}
                                className="text-xs font-semibold text-slate-500 hover:text-rose-600 transition cursor-pointer"
                              >
                                {statusModal.withdrawLabel}
                              </button>
                            )}
                          </div>
                        </div>

                        {app.interview && (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                            <span>
                              {statusModal.interviewPrefix}<strong className="text-[#0F2A45]">{app.interview.date}</strong>{statusModal.interviewAt}{" "}
                              <strong className="text-[#0F2A45]">{app.interview.time}</strong>
                            </span>
                            {app.interview.meetingLink && (
                              <a
                                href={app.interview.meetingLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-bold text-[#0085B8] hover:underline"
                              >
                                <span>{statusModal.joinInterviewLabel}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/60 flex items-center justify-between">
                <Link
                  to={statusModal.editProfile.href}
                  className="text-xs font-bold text-[#0085B8] hover:underline"
                >
                  {statusModal.editProfile.label}
                </Link>
                <button
                  type="button"
                  onClick={() => setIsStatusModalOpen(false)}
                  className="oasys-cta oasys-cta--primary !py-2 !px-5 !text-xs"
                >
                  <span>{statusModal.doneLabel}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
         4. FULL JOB SPECIFICATION MODAL
         ===================================================================== */}
      <AnimatePresence>
        {selectedJobForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-950">
                    {selectedJobForModal.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {specModal.locationPrefix}{selectedJobForModal.location}{specModal.experienceMid}{selectedJobForModal.experience}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJobForModal(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    {specModal.summaryHeading}
                  </h4>
                  <p>{selectedJobForModal.summary}</p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    {specModal.skillsHeading}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJobForModal.skills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 bg-orange-50 text-[#F16a22] font-semibold text-xs rounded-full border border-orange-200/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    {specModal.workHeading}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {specModal.workText}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-6 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedJobForModal(null)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  {specModal.closeLabel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const j = selectedJobForModal;
                    setSelectedJobForModal(null);
                    handleQuickApply(j);
                  }}
                  className="oasys-cta oasys-cta--primary !py-2.5 !px-6 !text-xs"
                >
                  <span>{specModal.applyLabel}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
