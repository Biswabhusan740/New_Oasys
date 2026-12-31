import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CandidateService } from "../../services/candidateService";
import { JOB_OPENINGS } from "../../data/careersData";
import page from "@/content/pages/careers/candidate-profile.json";
import { getSection } from "@/services/content/pageContent";

const header = getSection(page, "candidate-profile-header");
const stepsContent = getSection(page, "candidate-profile-steps");
const personal = getSection(page, "candidate-profile-step-personal");
const education = getSection(page, "candidate-profile-step-education");
const experience = getSection(page, "candidate-profile-step-experience");
const documents = getSection(page, "candidate-profile-step-documents");
const nav = getSection(page, "candidate-profile-navigation");
const createdPopup = getSection(page, "candidate-profile-created-popup");

export default function CandidateProfileWizard({ onComplete }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("jobId");
  const from = searchParams.get("from");
  const [currentStep, setCurrentStep] = useState(1);
  const [stepErrors, setStepErrors] = useState({});
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isDeclared, setIsDeclared] = useState(true);
  const [showCreatedPopup, setShowCreatedPopup] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(10);

  const currentUser = CandidateService.getCurrentUser();
  const existingProfile = CandidateService.getProfile();
  const targetJob = jobId ? JOB_OPENINGS.find((j) => j.id === jobId) : null;

  useEffect(() => {
    if (!currentUser) {
      navigate(jobId ? `/contact/careers/auth?jobId=${jobId}` : "/contact/careers/auth");
    }
  }, [currentUser, navigate, jobId]);

  const [formData, setFormData] = useState({
    personal: {
      fullName: existingProfile?.personal?.fullName || currentUser?.fullName || "",
      email: existingProfile?.personal?.email || currentUser?.email || "",
      mobile: existingProfile?.personal?.mobile || currentUser?.mobile || "",
      presentAddress: existingProfile?.personal?.presentAddress || {
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
      },
      permanentAddress: existingProfile?.personal?.permanentAddress || {
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        sameAsPresent: false,
      },
      linkedIn: existingProfile?.personal?.linkedIn || "",
      portfolio: existingProfile?.personal?.portfolio || "",
    },
    education: {
      highestDegree: existingProfile?.education?.highestDegree || "Bachelor of Technology (B.Tech)",
      specialization: existingProfile?.education?.specialization || "",
      university: existingProfile?.education?.university || "",
      passingYear: existingProfile?.education?.passingYear || "",
      gradeScore: existingProfile?.education?.gradeScore || "",
      gradeType: existingProfile?.education?.gradeType || "CGPA",
      additionalQualifications: Array.isArray(existingProfile?.education?.additionalQualifications)
        ? existingProfile.education.additionalQualifications
        : [],
    },
    experience: {
      isFresher: existingProfile?.experience?.isFresher ?? false,
      currentCompany: existingProfile?.experience?.currentCompany || "",
      designation: existingProfile?.experience?.designation || "",
      yearsOfExperience: existingProfile?.experience?.yearsOfExperience || "",
      noticePeriod: existingProfile?.experience?.noticePeriod || "",
      rolesResponsibilities: existingProfile?.experience?.rolesResponsibilities || "",
      reference: existingProfile?.experience?.reference || {
        name: "",
        designation: "",
        company: "",
        email: "",
        phone: "",
      },
    },
    documents: {
      resumeName: existingProfile?.documents?.resumeName || "My_Resume_2026.pdf",
    },
  });

  const handleSameAddressToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        permanentAddress: {
          ...(checked ? { ...prev.personal.presentAddress } : prev.personal.permanentAddress),
          sameAsPresent: checked,
        },
      },
    }));
  };

  const validateStep = (step) => {
    const errs = {};

    if (step === 1) {
      if (!formData.personal.fullName.trim()) errs.fullName = personal.messages.fullName;
      if (!formData.personal.mobile.trim()) errs.mobile = personal.messages.mobile;
      if (!formData.personal.email.trim()) errs.email = personal.messages.email;

      const pres = formData.personal.presentAddress;
      if (!pres.street?.trim()) errs.presentStreet = personal.messages.presentStreet;
      if (!pres.city?.trim()) errs.presentCity = personal.messages.presentCity;
      if (!pres.state?.trim()) errs.presentState = personal.messages.presentState;
      if (!pres.pincode?.trim()) errs.presentPincode = personal.messages.presentPincode;

      const perm = formData.personal.permanentAddress;
      if (!perm.sameAsPresent) {
        if (!perm.street?.trim()) errs.permStreet = personal.messages.permStreet;
        if (!perm.city?.trim()) errs.permCity = personal.messages.permCity;
        if (!perm.state?.trim()) errs.permState = personal.messages.permState;
        if (!perm.pincode?.trim()) errs.permPincode = personal.messages.permPincode;
      }
    }

    if (step === 2) {
      if (!formData.education.highestDegree.trim()) errs.highestDegree = education.messages.highestDegree;
      if (!formData.education.specialization.trim()) errs.specialization = education.messages.specialization;
      if (!formData.education.university.trim()) errs.university = education.messages.university;
      if (!formData.education.passingYear.trim()) errs.passingYear = education.messages.passingYear;
      if (!formData.education.gradeScore.trim()) errs.gradeScore = education.messages.gradeScore;
    }

    if (step === 3) {
      if (!formData.experience.isFresher) {
        if (!formData.experience.currentCompany.trim()) errs.currentCompany = experience.messages.currentCompany;
        if (!formData.experience.designation.trim()) errs.designation = experience.messages.designation;
        if (!formData.experience.rolesResponsibilities.trim()) {
          errs.rolesResponsibilities = experience.messages.rolesResponsibilities;
        }

        const ref = formData.experience.reference;
        if (!ref.name?.trim()) errs.refName = experience.messages.refName;
        if (!ref.designation?.trim()) errs.refDesignation = experience.messages.refDesignation;
        if (!ref.phone?.trim()) errs.refPhone = experience.messages.refPhone;
        if (!ref.email?.trim()) errs.refEmail = experience.messages.refEmail;
      }
    }

    if (step === 4) {
      if (!formData.documents.resumeName.trim()) {
        errs.resume = documents.messages.resume;
      }
      if (!isDeclared) {
        errs.declaration = documents.messages.declaration;
      }
    }

    setStepErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goToSignIn = useCallback(() => {
    CandidateService.logout();
    navigate(jobId ? `/contact/careers/auth?jobId=${jobId}` : "/contact/careers/auth");
  }, [navigate, jobId]);

  useEffect(() => {
    if (!showCreatedPopup) return;
    setRedirectCountdown(10);
    const timer = setInterval(() => {
      setRedirectCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          goToSignIn();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [showCreatedPopup, goToSignIn]);

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setStepErrors({});
      if (currentStep < 4) {
        setCurrentStep((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        CandidateService.saveProfile(formData);
        if (jobId && targetJob) {
          CandidateService.applyForJob(targetJob);
        }
        if (onComplete) {
          onComplete(formData);
        } else {
          setShowCreatedPopup(true);
        }
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      if (onComplete) {
        onComplete();
      } else if (from === "jobs") {
        navigate("/contact/careers/jobs");
      } else if (from === "portal") {
        navigate("/contact/careers/portal");
      } else if (jobId) {
        navigate(`/contact/careers/${jobId}`);
      } else {
        navigate("/contact/careers");
      }
    }
  };

  const handleStepJump = (stepNum) => {
    if (stepNum < currentStep) {
      setCurrentStep(stepNum);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (stepNum === currentStep + 1 && validateStep(currentStep)) {
      setCurrentStep(stepNum);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        documents: { ...prev.documents, resumeName: file.name },
      }));
      setUploadSuccess(true);
      if (stepErrors.resume) {
        setStepErrors((prev) => ({ ...prev, resume: null }));
      }
    }
  };

  const steps = stepsContent.steps;

  return (
    <div className="min-h-screen bg-white text-slate-900 pt-24 sm:pt-28 pb-12 sm:pb-16 px-6 sm:px-10 lg:px-16 xl:px-20">
      <div className="w-full max-w-[1440px] mx-auto space-y-10">
        {/* Top Header Strip (Container-free) */}
        <header className="pb-8 border-b border-slate-200/80 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-bold text-slate-500 hover:text-[#0085B8] uppercase tracking-widest transition inline-flex items-center gap-1 leading-none cursor-pointer mb-1"
              >
                {header.backPrefix}{onComplete || from === "portal" ? header.backTargets.dashboard : from === "jobs" ? header.backTargets.openRoles : jobId ? header.backTargets.position : header.backTargets.careers}
              </button>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                {header.title}
              </h1>
              <p className="text-sm text-slate-500 font-normal leading-relaxed">
                {header.subtitle}
              </p>
            </div>

            {/* Candidate Identity Meta (Text Only, No Pill/Circle) */}
            <div className="flex flex-col sm:items-end gap-0.5 text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <span className="text-sm font-bold text-[#0F2A45]">
                {currentUser?.fullName || header.defaultCandidateName}
              </span>
              {currentUser?.candidateId && (
                <span className="text-xs font-semibold text-[#0085B8]">
                  {header.idPrefix}{currentUser.candidateId}
                </span>
              )}
              {targetJob && (
                <div className="text-xs text-slate-600 font-medium">
                  {header.applyingForPrefix}<strong className="font-bold text-slate-900">{targetJob.title}</strong> ({targetJob.location})
                </div>
              )}
            </div>
          </div>

          {/* =================================================================
             TOP BREADCRUMB PROGRESS TRACKER (COMPACT, SLEEK, NO BIG CARDS)
             ================================================================= */}
          <nav aria-label={header.breadcrumbAriaLabel} className="pt-1">
            <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              {steps.map((st, idx) => {
                const isActive = currentStep === st.num;
                const isPast = currentStep > st.num;
                return (
                  <React.Fragment key={st.num}>
                    <li className="inline-flex items-center">
                      <button
                        type="button"
                        onClick={() => handleStepJump(st.num)}
                        className={`inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full transition-all cursor-pointer ${isActive
                            ? "bg-[#0085B8]/10 text-[#0085B8] font-bold ring-1 ring-[#0085B8]/30"
                            : isPast
                              ? "text-slate-700 hover:text-slate-950 hover:bg-slate-100 font-semibold"
                              : "text-slate-400 hover:text-slate-600 font-medium"
                          }`}
                      >
                        <span>{st.label}</span>
                        {isActive && (
                          <span className="text-[9px] font-mono uppercase tracking-wider bg-[#0085B8] text-white px-1.5 py-0.5 rounded-full leading-none">
                            {header.activeBadge}
                          </span>
                        )}
                      </button>
                    </li>
                    {idx < steps.length - 1 && (
                      <li aria-hidden="true" className="text-slate-300 select-none text-xs px-0.5">
                        /
                      </li>
                    )}
                  </React.Fragment>
                );
              })}
            </ol>
          </nav>
        </header>

        {/* Main Full-Width Canvas (Container-free, Independent Fields) */}
        <main className="w-full space-y-10">
          {/* STEP 1: Personal & Dual Addresses */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-fadeIn">
              {/* Identification */}
              <div className="space-y-5">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.fullName.label}
                    </label>
                    <input
                      type="text"
                      value={formData.personal.fullName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, fullName: e.target.value },
                        })
                      }
                      placeholder={personal.fields.fullName.placeholder}
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.fullName && <p className="text-xs text-rose-500 leading-tight">{stepErrors.fullName}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.email.label}
                    </label>
                    <input
                      type="email"
                      value={formData.personal.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, email: e.target.value },
                        })
                      }
                      placeholder={personal.fields.email.placeholder}
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.email && <p className="text-xs text-rose-500 leading-tight">{stepErrors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.mobile.label}
                    </label>
                    <input
                      type="tel"
                      value={formData.personal.mobile}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, mobile: e.target.value },
                        })
                      }
                      placeholder={personal.fields.mobile.placeholder}
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.mobile && <p className="text-xs text-rose-500 leading-tight">{stepErrors.mobile}</p>}
                  </div>
                </div>
              </div>

              {/* Present Address */}
              <div className="pt-8 border-t border-slate-200 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">{personal.currentAddressHeading.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{personal.currentAddressHeading.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-12 space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.presentStreet.label}
                    </label>
                    <input
                      type="text"
                      placeholder={personal.fields.presentStreet.placeholder}
                      value={formData.personal.presentAddress.street}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: {
                            ...formData.personal,
                            presentAddress: { ...formData.personal.presentAddress, street: e.target.value },
                          },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.presentStreet && <p className="text-xs text-rose-500 leading-tight">{stepErrors.presentStreet}</p>}
                  </div>

                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.presentCity.label}
                    </label>
                    <input
                      type="text"
                      placeholder={personal.fields.presentCity.placeholder}
                      value={formData.personal.presentAddress.city}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: {
                            ...formData.personal,
                            presentAddress: { ...formData.personal.presentAddress, city: e.target.value },
                          },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.presentCity && <p className="text-xs text-rose-500 leading-tight">{stepErrors.presentCity}</p>}
                  </div>

                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.presentState.label}
                    </label>
                    <input
                      type="text"
                      placeholder={personal.fields.presentState.placeholder}
                      value={formData.personal.presentAddress.state}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: {
                            ...formData.personal,
                            presentAddress: { ...formData.personal.presentAddress, state: e.target.value },
                          },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.presentState && <p className="text-xs text-rose-500 leading-tight">{stepErrors.presentState}</p>}
                  </div>

                  <div className="md:col-span-4 space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.presentPincode.label}
                    </label>
                    <input
                      type="text"
                      placeholder={personal.fields.presentPincode.placeholder}
                      value={formData.personal.presentAddress.pincode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: {
                            ...formData.personal,
                            presentAddress: { ...formData.personal.presentAddress, pincode: e.target.value },
                          },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.presentPincode && <p className="text-xs text-rose-500 leading-tight">{stepErrors.presentPincode}</p>}
                  </div>
                </div>
              </div>

              {/* Permanent Address with Checkbox */}
              <div className="pt-8 border-t border-slate-200 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">{personal.permanentAddressHeading.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{personal.permanentAddressHeading.description}</p>
                  </div>

                  {/* Perfectly Aligned Pill Checkbox */}
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none px-4 py-2 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100 hover:border-blue-400 transition shrink-0">
                    <input
                      type="checkbox"
                      checked={formData.personal.permanentAddress.sameAsPresent}
                      onChange={(e) => handleSameAddressToggle(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-[#0085B8] accent-[#0085B8] cursor-pointer"
                    />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 leading-none">
                      {personal.sameAsPresentLabel}
                    </span>
                  </label>
                </div>

                {formData.personal.permanentAddress.sameAsPresent ? (
                  <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {personal.sameAsPresentNotice.prefix}{" "}
                      <strong className="text-slate-900 font-semibold">
                        {formData.personal.presentAddress.street ? `${formData.personal.presentAddress.street}, ` : ""}
                        {formData.personal.presentAddress.city || personal.sameAsPresentNotice.cityFallback}
                        {formData.personal.presentAddress.state ? `, ${formData.personal.presentAddress.state}` : ""}
                        {formData.personal.presentAddress.pincode ? ` - ${formData.personal.presentAddress.pincode}` : ""}
                      </strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSameAddressToggle(false)}
                      className="text-xs font-bold text-[#0085B8] uppercase tracking-wider shrink-0 cursor-pointer"
                    >
                      {personal.sameAsPresentNotice.changeLabel}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                    <div className="md:col-span-12 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {personal.fields.permStreet.label}
                      </label>
                      <input
                        type="text"
                        value={formData.personal.permanentAddress.street}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            personal: {
                              ...formData.personal,
                              permanentAddress: { ...formData.personal.permanentAddress, street: e.target.value },
                            },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.permStreet && <p className="text-xs text-rose-500 leading-tight">{stepErrors.permStreet}</p>}
                    </div>
                    <div className="md:col-span-4 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">{personal.fields.permCity.label}</label>
                      <input
                        type="text"
                        value={formData.personal.permanentAddress.city}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            personal: {
                              ...formData.personal,
                              permanentAddress: { ...formData.personal.permanentAddress, city: e.target.value },
                            },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.permCity && <p className="text-xs text-rose-500 leading-tight">{stepErrors.permCity}</p>}
                    </div>
                    <div className="md:col-span-4 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">{personal.fields.permState.label}</label>
                      <input
                        type="text"
                        value={formData.personal.permanentAddress.state}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            personal: {
                              ...formData.personal,
                              permanentAddress: { ...formData.personal.permanentAddress, state: e.target.value },
                            },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.permState && <p className="text-xs text-rose-500 leading-tight">{stepErrors.permState}</p>}
                    </div>
                    <div className="md:col-span-4 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">{personal.fields.permPincode.label}</label>
                      <input
                        type="text"
                        value={formData.personal.permanentAddress.pincode}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            personal: {
                              ...formData.personal,
                              permanentAddress: { ...formData.personal.permanentAddress, pincode: e.target.value },
                            },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.permPincode && <p className="text-xs text-rose-500 leading-tight">{stepErrors.permPincode}</p>}
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Links */}
              <div className="pt-8 border-t border-slate-200 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">{personal.linksHeading.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{personal.linksHeading.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.linkedIn.label}
                    </label>
                    <input
                      type="url"
                      placeholder={personal.fields.linkedIn.placeholder}
                      value={formData.personal.linkedIn}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, linkedIn: e.target.value },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      {personal.fields.portfolio.label}
                    </label>
                    <input
                      type="url"
                      placeholder={personal.fields.portfolio.placeholder}
                      value={formData.personal.portfolio}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, portfolio: e.target.value },
                        })
                      }
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Education (Optional Add More) */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    {education.fields.highestDegree.label}
                  </label>
                  <select
                    value={formData.education.highestDegree}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        education: { ...formData.education, highestDegree: e.target.value },
                      })
                    }
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition appearance-none"
                  >
                    {education.fields.highestDegree.options.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  {stepErrors.highestDegree && <p className="text-xs text-rose-500 leading-tight">{stepErrors.highestDegree}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    {education.fields.specialization.label}
                  </label>
                  <input
                    type="text"
                    placeholder={education.fields.specialization.placeholder}
                    value={formData.education.specialization}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        education: { ...formData.education, specialization: e.target.value },
                      })
                    }
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                  />
                  {stepErrors.specialization && <p className="text-xs text-rose-500 leading-tight">{stepErrors.specialization}</p>}
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    {education.fields.university.label}
                  </label>
                  <input
                    type="text"
                    placeholder={education.fields.university.placeholder}
                    value={formData.education.university}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        education: { ...formData.education, university: e.target.value },
                      })
                    }
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                  />
                  {stepErrors.university && <p className="text-xs text-rose-500 leading-tight">{stepErrors.university}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    {education.fields.passingYear.label}
                  </label>
                  <input
                    type="number"
                    placeholder={education.fields.passingYear.placeholder}
                    value={formData.education.passingYear}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        education: { ...formData.education, passingYear: e.target.value },
                      })
                    }
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                  />
                  {stepErrors.passingYear && <p className="text-xs text-rose-500 leading-tight">{stepErrors.passingYear}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    {education.fields.gradeScore.label}
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder={education.fields.gradeScore.placeholder}
                      value={formData.education.gradeScore}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          education: { ...formData.education, gradeScore: e.target.value },
                        })
                      }
                      className="flex-1 h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                    />
                    <select
                      value={formData.education.gradeType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          education: { ...formData.education, gradeType: e.target.value },
                        })
                      }
                      className="w-32 h-12 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition appearance-none"
                    >
                      {education.fields.gradeScore.gradeTypeOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                  {stepErrors.gradeScore && <p className="text-xs text-rose-500 leading-tight">{stepErrors.gradeScore}</p>}
                </div>
              </div>

              {/* Additional Qualifications (Optional, Non-Mandatory) */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0F2A45]">
                      {education.additionalQualifications.title}{" "}
                      <span className="text-xs font-semibold text-slate-400">{education.additionalQualifications.optionalLabel}</span>
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                      {education.additionalQualifications.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        education: {
                          ...formData.education,
                          additionalQualifications: [
                            ...(formData.education.additionalQualifications || []),
                            {
                              degree: "",
                              specialization: "",
                              university: "",
                              passingYear: "",
                              gradeScore: "",
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0085B8] bg-[#0085B8]/5 px-4 py-2 text-xs font-bold text-[#0085B8] hover:bg-[#0085B8] hover:text-white transition cursor-pointer"
                  >
                    <span>{education.additionalQualifications.addLabel}</span>
                  </button>
                </div>

                {(formData.education.additionalQualifications || []).map((qual, qIdx) => (
                  <div
                    key={qIdx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F2A45]">
                        {education.additionalQualifications.itemPrefix}{qIdx + 2}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            education: {
                              ...formData.education,
                              additionalQualifications:
                                formData.education.additionalQualifications.filter(
                                  (_, idx) => idx !== qIdx
                                ),
                            },
                          })
                        }
                        className="text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        {education.additionalQualifications.removeLabel}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder={education.additionalQualifications.placeholders.degree}
                        value={qual.degree}
                        onChange={(e) => {
                          const next = [...formData.education.additionalQualifications];
                          next[qIdx] = { ...next[qIdx], degree: e.target.value };
                          setFormData({
                            ...formData,
                            education: { ...formData.education, additionalQualifications: next },
                          });
                        }}
                        className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-[#0085B8] outline-none transition"
                      />
                      <input
                        type="text"
                        placeholder={education.additionalQualifications.placeholders.specialization}
                        value={qual.specialization}
                        onChange={(e) => {
                          const next = [...formData.education.additionalQualifications];
                          next[qIdx] = { ...next[qIdx], specialization: e.target.value };
                          setFormData({
                            ...formData,
                            education: { ...formData.education, additionalQualifications: next },
                          });
                        }}
                        className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-[#0085B8] outline-none transition"
                      />
                      <input
                        type="text"
                        placeholder={education.additionalQualifications.placeholders.university}
                        value={qual.university}
                        onChange={(e) => {
                          const next = [...formData.education.additionalQualifications];
                          next[qIdx] = { ...next[qIdx], university: e.target.value };
                          setFormData({
                            ...formData,
                            education: { ...formData.education, additionalQualifications: next },
                          });
                        }}
                        className="w-full h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-[#0085B8] outline-none transition"
                      />
                      <div className="flex gap-3">
                        <input
                          type="text"
                          placeholder={education.additionalQualifications.placeholders.passingYear}
                          value={qual.passingYear}
                          onChange={(e) => {
                            const next = [...formData.education.additionalQualifications];
                            next[qIdx] = { ...next[qIdx], passingYear: e.target.value };
                            setFormData({
                              ...formData,
                              education: { ...formData.education, additionalQualifications: next },
                            });
                          }}
                          className="w-1/2 h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-[#0085B8] outline-none transition"
                        />
                        <input
                          type="text"
                          placeholder={education.additionalQualifications.placeholders.gradeScore}
                          value={qual.gradeScore}
                          onChange={(e) => {
                            const next = [...formData.education.additionalQualifications];
                            next[qIdx] = { ...next[qIdx], gradeScore: e.target.value };
                            setFormData({
                              ...formData,
                              education: { ...formData.education, additionalQualifications: next },
                            });
                          }}
                          className="w-1/2 h-12 px-4 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-[#0085B8] outline-none transition"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Experience & Reference */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-end gap-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        experience: { ...formData.experience, isFresher: true },
                      })
                    }
                    className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition cursor-pointer ${formData.experience.isFresher
                        ? "bg-emerald-600 text-white"
                        : "text-slate-500 hover:text-slate-900"
                      }`}
                  >
                    {experience.trackLabels.fresher}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        experience: { ...formData.experience, isFresher: false },
                      })
                    }
                    className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition cursor-pointer ${!formData.experience.isFresher
                        ? "bg-[#0085B8] text-white"
                        : "text-slate-500 hover:text-slate-900"
                      }`}
                  >
                    {experience.trackLabels.experienced}
                  </button>
                </div>
              </div>

              {formData.experience.isFresher ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-base font-black text-slate-950 leading-snug">{experience.fresherNotice.title}</p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    {experience.fresherNotice.description}
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {experience.fields.currentCompany.label}
                      </label>
                      <input
                        type="text"
                        placeholder={experience.fields.currentCompany.placeholder}
                        value={formData.experience.currentCompany}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: { ...formData.experience, currentCompany: e.target.value },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.currentCompany && <p className="text-xs text-rose-500 leading-tight">{stepErrors.currentCompany}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {experience.fields.designation.label}
                      </label>
                      <input
                        type="text"
                        placeholder={experience.fields.designation.placeholder}
                        value={formData.experience.designation}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: { ...formData.experience, designation: e.target.value },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.designation && <p className="text-xs text-rose-500 leading-tight">{stepErrors.designation}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {experience.fields.yearsOfExperience.label}
                      </label>
                      <input
                        type="text"
                        placeholder={experience.fields.yearsOfExperience.placeholder}
                        value={formData.experience.yearsOfExperience}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: { ...formData.experience, yearsOfExperience: e.target.value },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {experience.fields.noticePeriod.label}
                      </label>
                      <select
                        value={formData.experience.noticePeriod}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: { ...formData.experience, noticePeriod: e.target.value },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      >
                        <option value="">{experience.fields.noticePeriod.placeholderOption}</option>
                        {experience.fields.noticePeriod.options.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        {experience.fields.rolesResponsibilities.label}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={experience.fields.rolesResponsibilities.placeholder}
                        value={formData.experience.rolesResponsibilities}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience: { ...formData.experience, rolesResponsibilities: e.target.value },
                          })
                        }
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                      />
                      {stepErrors.rolesResponsibilities && (
                        <p className="text-xs text-rose-500 leading-tight">{stepErrors.rolesResponsibilities}</p>
                      )}
                    </div>
                  </div>

                  {/* Reference Details */}
                  <div className="pt-6 border-t border-slate-200 space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-base font-black text-slate-950 leading-tight">{experience.referenceHeading.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{experience.referenceHeading.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                          {experience.fields.refName.label}
                        </label>
                        <input
                          type="text"
                          placeholder={experience.fields.refName.placeholder}
                          value={formData.experience.reference.name}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              experience: {
                                ...formData.experience,
                                reference: { ...formData.experience.reference, name: e.target.value },
                              },
                            })
                          }
                          className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                        />
                        {stepErrors.refName && <p className="text-xs text-rose-500 leading-tight">{stepErrors.refName}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                          {experience.fields.refDesignation.label}
                        </label>
                        <input
                          type="text"
                          placeholder={experience.fields.refDesignation.placeholder}
                          value={formData.experience.reference.designation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              experience: {
                                ...formData.experience,
                                reference: { ...formData.experience.reference, designation: e.target.value },
                              },
                            })
                          }
                          className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                        />
                        {stepErrors.refDesignation && <p className="text-xs text-rose-500 leading-tight">{stepErrors.refDesignation}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                          {experience.fields.refPhone.label}
                        </label>
                        <input
                          type="tel"
                          placeholder={experience.fields.refPhone.placeholder}
                          value={formData.experience.reference.phone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              experience: {
                                ...formData.experience,
                                reference: { ...formData.experience.reference, phone: e.target.value },
                              },
                            })
                          }
                          className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                        />
                        {stepErrors.refPhone && <p className="text-xs text-rose-500 leading-tight">{stepErrors.refPhone}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                          {experience.fields.refEmail.label}
                        </label>
                        <input
                          type="email"
                          placeholder={experience.fields.refEmail.placeholder}
                          value={formData.experience.reference.email}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              experience: {
                                ...formData.experience,
                                reference: { ...formData.experience.reference, email: e.target.value },
                              },
                            })
                          }
                          className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-[#0085B8] outline-none transition"
                        />
                        {stepErrors.refEmail && <p className="text-xs text-rose-500 leading-tight">{stepErrors.refEmail}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Resume & Documents with Checkbox */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-3">
                <div className="relative border border-slate-300 hover:border-[#0085B8] py-10 px-6 text-center rounded-2xl transition cursor-pointer bg-slate-50/50 hover:bg-slate-50">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <p className="text-sm font-extrabold text-slate-900 leading-snug">
                    {documents.uploadPrompt}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-medium leading-normal">
                    {documents.currentAttachmentLabel}<span className="text-[#0085B8] font-bold">{formData.documents.resumeName}</span>
                    {uploadSuccess && <span className="text-emerald-600 font-bold ml-2">{documents.attachedLabel}</span>}
                  </p>
                </div>
                {stepErrors.resume && <p className="text-xs text-rose-500 leading-tight">{stepErrors.resume}</p>}
              </div>

              {/* Declaration Checkbox with Perfect Alignment and Line Gap */}
              <div className="pt-6 border-t border-slate-200 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isDeclared}
                    onChange={(e) => setIsDeclared(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#0085B8] accent-[#0085B8] cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed font-normal">
                    {documents.declaration}
                  </span>
                </label>
                {stepErrors.declaration && <p className="text-xs text-rose-500 leading-tight">{stepErrors.declaration}</p>}
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              className="text-xs font-bold text-slate-600 hover:text-slate-950 uppercase tracking-wider transition cursor-pointer leading-none py-2 px-1"
            >
              {nav.arrow} {currentStep > 1 ? nav.previousLabel : (onComplete ? nav.returnToDashboardLabel : nav.returnToCareersLabel)}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="oasys-cta oasys-cta--primary !py-3 !px-8 text-xs font-black uppercase tracking-wider"
            >
              <span>{currentStep === 4 ? nav.submitLabel : `${nav.proceedPrefix}${steps[currentStep].label}${nav.proceedSuffix}`}</span>
            </button>
          </div>
        </main>
      </div>

      {/* Profile Created & Welcome to OASYS Career Popup */}
      {showCreatedPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-created-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0085B8]/10 text-[#0085B8]">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h2
              id="profile-created-title"
              className="m-0 text-2xl font-extrabold text-[#0F2A45] tracking-tight"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              }}
            >
              {createdPopup.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {createdPopup.welcomePrefix}<span className="font-bold text-[#0F2A45]">{createdPopup.brandName}</span>{createdPopup.welcomeSuffix}
            </p>

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={goToSignIn}
                className="oasys-cta oasys-cta--primary !py-2.5 !px-6 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <span>{createdPopup.signInCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="m-0 text-xs text-slate-500">
                {createdPopup.redirectPrefix}
                <span className="font-bold text-[#F16a22]">
                  {redirectCountdown}s
                </span>
                {createdPopup.redirectSuffix}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
