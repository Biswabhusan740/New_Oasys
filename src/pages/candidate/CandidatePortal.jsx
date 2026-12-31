import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  ChevronDown,
  UserPen,
  FileUp,
  Briefcase,
  XCircle,
  LogOut,
  Copy,
  Check,
  Camera,
} from "lucide-react";
import { CandidateService } from "../../services/candidateService";
import CandidateAuth from "./CandidateAuth";
import CandidateProfileWizard from "./CandidateProfileWizard";

import page from "@/content/pages/careers/candidate-portal.json";
import { getSection } from "@/services/content/pageContent";

const notices = getSection(page, "candidate-portal-notices");
const header = getSection(page, "candidate-portal-header");
const apps = getSection(page, "candidate-portal-applications");
const interviewsContent = getSection(page, "candidate-portal-interviews");
const profileContent = getSection(page, "candidate-portal-profile");

// Pipeline Status Definitions (keys drive logic; labels come from page content)
const STATUS_STEPS = apps.pipelineSteps.map((st) => ({ key: st.status, label: st.label }));

export default function CandidatePortal() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const justApplied = searchParams.get("applied") === "true";
  const [showAppliedBanner, setShowAppliedBanner] = useState(justApplied);

  const [currentUser, setCurrentUser] = useState(CandidateService.getCurrentUser());
  const [profile, setProfile] = useState(CandidateService.getProfile());
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState("applications"); // 'applications' | 'interviews' | 'profile'
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [withdrawingAppId, setWithdrawingAppId] = useState(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [resumeToast, setResumeToast] = useState("");
  const profileMenuRef = useRef(null);
  const resumeInputRef = useRef(null);
  const avatarInputRef = useRef(null);
  const applicationsSectionRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleCopyCandidateId = () => {
    const cid = currentUser?.candidateId || profile?.personal?.candidateId || "";
    if (!cid) return;
    navigator.clipboard?.writeText(cid).catch(() => {});
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const updatedProfile = CandidateService.updateResume(file.name);
    setProfile(updatedProfile);
    setResumeToast(`${notices.resumeUpdatedPrefix}${file.name}`);
    setTimeout(() => setResumeToast(""), 3000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const updatedProfile = CandidateService.updateAvatar(reader.result);
        setProfile(updatedProfile);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (currentUser) {
      setApplications(CandidateService.getApplications());
      setProfile(CandidateService.getProfile());
    }
  }, [currentUser, isEditingProfile]);

  const handleLogout = () => {
    CandidateService.logout();
    setCurrentUser(null);
  };

  const handleWithdrawConfirm = (appId) => {
    const updated = CandidateService.withdrawApplication(appId);
    setApplications(updated);
    setWithdrawingAppId(null);
  };

  // If candidate is not logged in, render the CandidateAuth screen
  if (!currentUser) {
    return <CandidateAuth onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  // If candidate is editing profile
  if (isEditingProfile) {
    return (
      <CandidateProfileWizard onComplete={() => setIsEditingProfile(false)} />
    );
  }

  const interviews = applications
    .filter((a) => a.interview && a.status === "INTERVIEW_SCHEDULED")
    .map((a) => ({ ...a.interview, jobTitle: a.jobTitle, appId: a.id }));

  const getStatusBadge = (status) => {
    switch (status) {
      case "OFFER_RELEASED":
        return <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">{apps.statusBadges.OFFER_RELEASED}</span>;
      case "REJECTED":
        return <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">{apps.statusBadges.REJECTED}</span>;
      case "WITHDRAWN":
        return <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">{apps.statusBadges.WITHDRAWN}</span>;
      case "INTERVIEW_SCHEDULED":
        return <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">{apps.statusBadges.INTERVIEW_SCHEDULED}</span>;
      case "UNDER_REVIEW":
        return <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">{apps.statusBadges.UNDER_REVIEW}</span>;
      default:
        return <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">{apps.statusBadges.default}</span>;
    }
  };

  const getStepIndex = (status) => {
    switch (status) {
      case "APPLIED": return 0;
      case "APPLICATION_RECEIVED": return 1;
      case "UNDER_REVIEW": return 2;
      case "INTERVIEW_SCHEDULED": return 3;
      case "INTERVIEW_COMPLETED": return 4;
      case "OFFER_RELEASED": return 5;
      case "REJECTED": return 5;
      default: return 0;
    }
  };

  const candidateCode =
    currentUser.candidateId || profile?.personal?.candidateId || "OASYS-CND-104821";
  const avatarUrl = profile?.personal?.avatarDataUrl || "";
  const initials = (currentUser.fullName || "OA")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const activeApplications = applications.filter((a) => a.status !== "WITHDRAWN");

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-24 sm:pt-28 pb-12 sm:pb-16 px-6 sm:px-10 lg:px-16 xl:px-20">
      <div className="w-full max-w-[1440px] mx-auto space-y-10">
        {/* Hidden File Inputs for Avatar & Resume Updates */}
        <input
          ref={resumeInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleResumeChange}
          className="hidden"
        />
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          onChange={handleAvatarChange}
          className="hidden"
        />

        {/* Resume Updated Toast */}
        {resumeToast && (
          <div className="rounded-xl border border-[#0085B8]/30 bg-[#0085B8]/10 px-4 py-3 text-xs font-bold text-[#0F2A45]">
            {resumeToast}
          </div>
        )}

        {/* Success Alert Banner (Container-free subtle strip) */}
        {showAppliedBanner && (
          <div className="pb-6 border-b border-emerald-200 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-extrabold text-emerald-950 uppercase tracking-wider">
                {notices.appliedBanner.title}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {notices.appliedBanner.description}
              </p>
            </div>
            <button
              onClick={() => setShowAppliedBanner(false)}
              className="text-xs text-slate-400 hover:text-slate-800 font-bold uppercase tracking-wider transition cursor-pointer"
            >
              {notices.appliedBanner.dismissLabel}
            </button>
          </div>
        )}

        {/* =================================================================
           1. CANDIDATE IDENTITY & WIDE TOP-RIGHT PROFILE DROPDOWN
           ================================================================= */}
        <header className="pb-8 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F2A45] tracking-tight">
              {header.welcomePrefix}{currentUser.fullName}
            </h1>
            <p className="text-sm text-slate-600 font-normal leading-relaxed">
              {currentUser.email} • {currentUser.mobile} •{" "}
              <span className="text-emerald-600 font-semibold">{header.activeCandidateLabel}</span>
            </p>
          </div>

          {/* Top-Right Wide Candidate Profile Trigger + Dropdown */}
          <div className="flex flex-wrap items-center gap-4 self-start lg:self-auto" ref={profileMenuRef}>
            <Link
              to={header.exploreRolesCta.href}
              className="oasys-cta oasys-cta--primary !py-2.5 !px-6 !text-xs font-black uppercase tracking-wider"
            >
              <span>{header.exploreRolesCta.label}</span>
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                aria-expanded={isProfileMenuOpen}
                aria-label={header.accountMenuAriaLabel}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-gradient-to-br from-[#0085B8] to-[#00bbde] text-xs font-extrabold text-white shadow-sm hover:ring-2 hover:ring-[#0085B8]/30 transition cursor-pointer overflow-hidden"
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={currentUser.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2.5 w-72 rounded-2xl border border-slate-200 bg-white py-2 shadow-2xl z-50">
                  {/* Simple Candidate Header (Small ID, No Card) */}
                  <div className="px-4 py-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => avatarInputRef.current?.click()}
                        title={header.menu.changePhotoTitle}
                        className="h-10 w-10 shrink-0 rounded-full overflow-hidden border border-[#0085B8]/30 bg-gradient-to-br from-[#0085B8] to-[#00bbde] text-xs font-extrabold text-white cursor-pointer"
                      >
                        {avatarUrl ? (
                          <img
                            src={avatarUrl}
                            alt={currentUser.fullName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          initials
                        )}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#0F2A45]">
                          {currentUser.fullName}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {currentUser.email}
                        </p>
                        <button
                          type="button"
                          onClick={handleCopyCandidateId}
                          className="mt-1 text-sm font-bold text-[#0085B8] hover:underline cursor-pointer"
                        >
                          {copiedId ? `${header.menu.copiedPrefix}${candidateCode}` : `${header.menu.idPrefix}${candidateCode}`}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Clean Text-Only Dropdown Actions (No Icons) */}
                  <div className="py-1.5 px-2 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        setIsEditingProfile(true);
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#0F2A45] hover:bg-slate-50 hover:text-[#0085B8] transition cursor-pointer"
                    >
                      {header.menu.profileEdit}
                    </button>

                    <button
                      type="button"
                      onClick={() => resumeInputRef.current?.click()}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#0F2A45] hover:bg-slate-50 hover:text-[#0085B8] transition cursor-pointer"
                    >
                      <span>{header.menu.changeResume}</span>
                      <span className="max-w-[110px] truncate text-[11px] font-normal text-slate-400">
                        {profile?.documents?.resumeName || header.menu.resumeUploadFallback}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        setActiveTab("applications");
                        applicationsSectionRef.current?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#0F2A45] hover:bg-slate-50 hover:text-[#0085B8] transition cursor-pointer"
                    >
                      <span>{header.menu.applicationsApplied}</span>
                      <span className="text-xs font-bold text-[#0085B8]">
                        {activeApplications.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        setActiveTab("applications");
                        if (activeApplications.length > 0) {
                          setWithdrawingAppId(activeApplications[0].id);
                        }
                        applicationsSectionRef.current?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                      className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#F16a22] hover:bg-orange-50 transition cursor-pointer"
                    >
                      {header.menu.withdrawApplication}
                    </button>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    >
                      {header.menu.signOut}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* =================================================================
           2. TYPOGRAPHIC TAB NAVIGATION (CLEAN UNDERLINE, NO BOX PILLS)
           ================================================================= */}
        <nav className="flex items-center gap-8 sm:gap-12 border-b border-slate-200 pb-px">
          <button
            onClick={() => setActiveTab("applications")}
            className={`pb-4 text-xs sm:text-sm font-extrabold uppercase tracking-widest transition cursor-pointer border-b-2 -mb-px ${
              activeTab === "applications"
                ? "border-[#0085B8] text-[#0085B8]"
                : "border-transparent text-slate-400 hover:text-slate-800"
            }`}
          >
            {header.tabs.applications} ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab("interviews")}
            className={`pb-4 text-xs sm:text-sm font-extrabold uppercase tracking-widest transition cursor-pointer border-b-2 -mb-px ${
              activeTab === "interviews"
                ? "border-[#0085B8] text-[#0085B8]"
                : "border-transparent text-slate-400 hover:text-slate-800"
            }`}
          >
            {header.tabs.interviews} ({interviews.length})
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`pb-4 text-xs sm:text-sm font-extrabold uppercase tracking-widest transition cursor-pointer border-b-2 -mb-px ${
              activeTab === "profile"
                ? "border-[#0085B8] text-[#0085B8]"
                : "border-transparent text-slate-400 hover:text-slate-800"
            }`}
          >
            {header.tabs.profile}
          </button>
        </nav>

        {/* =================================================================
           3. TAB 1: APPLICATIONS LIST (CONTAINER-FREE, INDEPENDENT PUBLICATION)
           ================================================================= */}
        {activeTab === "applications" && (
          <div ref={applicationsSectionRef} className="space-y-12">
            {applications.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">{apps.empty.title}</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  {apps.empty.description}
                </p>
                <div className="pt-2">
                  <Link
                    to={apps.empty.cta.href}
                    className="oasys-cta oasys-cta--primary !py-3 !px-8 text-xs font-bold uppercase tracking-wider"
                  >
                    <span>{apps.empty.cta.label}</span>
                  </Link>
                </div>
              </div>
            ) : (
              applications.map((app) => {
                const stepIdx = getStepIndex(app.status);
                const isRejected = app.status === "REJECTED";
                const isWithdrawn = app.status === "WITHDRAWN";

                return (
                  <article
                    key={app.id}
                    className="pb-12 border-b border-slate-200/80 space-y-8"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="space-y-1">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                          {app.jobTitle}
                        </h2>
                        <p className="text-sm text-slate-500 font-medium">
                          {apps.locationLabel}{app.location}{apps.appliedOnLabel}{app.appliedDate}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        {getStatusBadge(app.status)}
                        {!isWithdrawn && !isRejected && (
                          <button
                            onClick={() => setWithdrawingAppId(app.id)}
                            className="text-xs text-slate-400 hover:text-rose-600 font-bold uppercase tracking-wider transition cursor-pointer"
                          >
                            {apps.withdrawLabel}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Minimalist Linear Status Pipeline (NO BOXES) */}
                    {!isWithdrawn ? (
                      <div className="space-y-3 pt-2">
                        <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                          {apps.statusHeading}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 pt-1">
                          {STATUS_STEPS.map((st, i) => {
                            const isCurrent = i === stepIdx;
                            const isDone = i < stepIdx;
                            return (
                              <div key={st.key} className="space-y-2">
                                <div
                                  className={`h-1.5 rounded-full transition-all ${
                                    isCurrent
                                      ? isRejected
                                        ? "bg-rose-500"
                                        : "bg-[#0085B8]"
                                      : isDone
                                      ? "bg-emerald-500"
                                      : "bg-slate-200"
                                  }`}
                                />
                                <div className="space-y-0.5">
                                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                                    {apps.stagePrefix}{i + 1}
                                  </p>
                                  <p
                                    className={`text-xs ${
                                      isCurrent
                                        ? isRejected
                                          ? "font-extrabold text-rose-600"
                                          : "font-extrabold text-[#0085B8]"
                                        : isDone
                                        ? "font-bold text-slate-800"
                                        : "font-normal text-slate-400"
                                    }`}
                                  >
                                    {isCurrent && isRejected ? apps.closedStepLabel : st.label}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 font-medium italic">
                        {apps.withdrawnPrefix}{app.withdrawnDate || apps.withdrawnDateFallback}.
                      </p>
                    )}

                    {/* Interview Highlight (Independent Callout) */}
                    {app.interview && app.status === "INTERVIEW_SCHEDULED" && (
                      <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="space-y-1">
                          <span className="text-[11px] font-bold text-[#0085B8] uppercase tracking-widest">
                            {apps.nextInterview.heading}
                          </span>
                          <p className="text-base font-extrabold text-slate-950">
                            {app.interview.type} • {app.interview.date} at {app.interview.time}
                          </p>
                          <p className="text-xs text-slate-500">
                            {apps.nextInterview.interviewerPrefix}{app.interview.interviewer}
                          </p>
                        </div>
                        <a
                          href={app.interview.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oasys-cta oasys-cta--primary !py-2.5 !px-6 text-xs font-bold uppercase tracking-wider"
                        >
                          <span>{apps.nextInterview.joinCtaLabel}</span>
                        </a>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* =================================================================
           4. TAB 2: INTERVIEWS HUB (CONTAINER-FREE, INDEPENDENT)
           ================================================================= */}
        {activeTab === "interviews" && (
          <div className="space-y-12">
            {interviews.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">{interviewsContent.empty.title}</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                  {interviewsContent.empty.description}
                </p>
              </div>
            ) : (
              interviews.map((iv, idx) => (
                <div key={idx} className="pb-10 border-b border-slate-200/80 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">{iv.jobTitle}</h2>
                      <p className="text-sm text-slate-500 font-medium">
                        {interviewsContent.scheduledForLabel}<strong className="text-slate-900">{iv.date} at {iv.time}</strong>{interviewsContent.interviewerLabel}{iv.interviewer}
                      </p>
                    </div>

                    <a
                      href={iv.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="oasys-cta oasys-cta--primary !py-3 !px-7 text-xs font-bold uppercase tracking-wider"
                    >
                      <span>{interviewsContent.joinCtaLabel}</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{interviewsContent.prepareHeading}</p>
                      <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc">
                        {iv.documentsRequired?.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>

                    {iv.notes && (
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{interviewsContent.notesHeading}</p>
                        <p className="text-xs text-slate-600 leading-relaxed font-normal">{iv.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* =================================================================
           5. TAB 3: CANDIDATE PROFILE RECORD (CONTAINER-FREE, EDITORIAL)
           ================================================================= */}
        {activeTab === "profile" && (
          <div className="space-y-12">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-2xl font-black text-slate-950 tracking-tight">{profileContent.title}</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {profileContent.description}
                </p>
              </div>
              <button
                onClick={() => setIsEditingProfile(true)}
                className="oasys-cta oasys-cta--primary !py-2.5 !px-6 text-xs font-bold uppercase tracking-wider"
              >
                <span>{profileContent.editCtaLabel}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-sm">
              {/* Contact & Residential */}
              <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#0085B8] leading-none">
                  {profileContent.contactHeading}
                </h3>
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.fullName}
                    </span>
                    <p className="text-sm font-bold text-slate-900 leading-normal">{profile?.personal?.fullName}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.email}
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-normal">{profile?.personal?.email}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.phone}
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-normal">{profile?.personal?.mobile}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.currentAddress}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {profile?.personal?.presentAddress?.street}, {profile?.personal?.presentAddress?.city},{" "}
                      {profile?.personal?.presentAddress?.state} - {profile?.personal?.presentAddress?.pincode}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.permanentAddress}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {profile?.personal?.permanentAddress?.sameAsPresent
                        ? profileContent.sameAsPresentAddress
                        : `${profile?.personal?.permanentAddress?.street}, ${profile?.personal?.permanentAddress?.city}, ${profile?.personal?.permanentAddress?.state} - ${profile?.personal?.permanentAddress?.pincode}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Academic & Professional Tenure */}
              <div className="space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#0085B8] leading-none">
                  {profileContent.educationHeading}
                </h3>
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.highestQualification}
                    </span>
                    <p className="text-sm font-bold text-slate-900 leading-normal">{profile?.education?.highestDegree}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.university}
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-normal">{profile?.education?.university}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.graduation}
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-normal">
                      {profileContent.graduationPrefix}{profile?.education?.passingYear} • {profile?.education?.gradeScore} ({profile?.education?.gradeType})
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.experienceLevel}
                    </span>
                    {profile?.experience?.isFresher ? (
                      <p className="text-sm font-bold text-emerald-600 leading-normal">{profileContent.fresherLabel}</p>
                    ) : (
                      <div className="space-y-1.5 pt-0.5">
                        <p className="text-sm font-bold text-slate-900 leading-tight">
                          {profile?.experience?.designation} at {profile?.experience?.currentCompany}
                        </p>
                        <p className="text-xs text-slate-600 font-medium leading-normal">
                          {profileContent.experienceLabel}{profile?.experience?.yearsOfExperience}{profileContent.noticePeriodLabel}{profile?.experience?.noticePeriod}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed italic">
                          "{profile?.experience?.rolesResponsibilities}"
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block leading-tight">
                      {profileContent.labels.resume}
                    </span>
                    <p className="text-sm font-medium text-blue-600 leading-normal">{profile?.documents?.resumeName}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
