import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CandidateService } from "../../services/candidateService";
import { JOB_OPENINGS } from "../../data/careersData";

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
      if (!formData.personal.fullName.trim()) errs.fullName = "Full legal name is required";
      if (!formData.personal.mobile.trim()) errs.mobile = "Mobile number is required";
      if (!formData.personal.email.trim()) errs.email = "Email address is required";

      const pres = formData.personal.presentAddress;
      if (!pres.street?.trim()) errs.presentStreet = "Street address is required";
      if (!pres.city?.trim()) errs.presentCity = "City is required";
      if (!pres.state?.trim()) errs.presentState = "State is required";
      if (!pres.pincode?.trim()) errs.presentPincode = "Postal / ZIP code is required";

      const perm = formData.personal.permanentAddress;
      if (!perm.sameAsPresent) {
        if (!perm.street?.trim()) errs.permStreet = "Permanent street address is required";
        if (!perm.city?.trim()) errs.permCity = "Permanent city is required";
        if (!perm.state?.trim()) errs.permState = "Permanent state is required";
        if (!perm.pincode?.trim()) errs.permPincode = "Permanent postal code is required";
      }
    }

    if (step === 2) {
      if (!formData.education.highestDegree.trim()) errs.highestDegree = "Degree/Program is required";
      if (!formData.education.specialization.trim()) errs.specialization = "Specialization/Branch is required";
      if (!formData.education.university.trim()) errs.university = "Institution / University is required";
      if (!formData.education.passingYear.trim()) errs.passingYear = "Passing year is required";
      if (!formData.education.gradeScore.trim()) errs.gradeScore = "CGPA or percentage score is required";
    }

    if (step === 3) {
      if (!formData.experience.isFresher) {
        if (!formData.experience.currentCompany.trim()) errs.currentCompany = "Organization name is required";
        if (!formData.experience.designation.trim()) errs.designation = "Job designation is required";
        if (!formData.experience.rolesResponsibilities.trim()) {
          errs.rolesResponsibilities = "Roles & responsibilities description is required";
        }

        const ref = formData.experience.reference;
        if (!ref.name?.trim()) errs.refName = "Reference contact name is required";
        if (!ref.designation?.trim()) errs.refDesignation = "Reference designation is required";
        if (!ref.phone?.trim()) errs.refPhone = "Reference phone is required";
        if (!ref.email?.trim()) errs.refEmail = "Reference email is required";
      }
    }

    if (step === 4) {
      if (!formData.documents.resumeName.trim()) {
        errs.resume = "Please attach or upload your curriculum vitae (PDF/DOCX)";
      }
      if (!isDeclared) {
        errs.declaration = "Please confirm the accuracy declaration before submitting";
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

  const steps = [
    { num: 1, label: "Personal & Contact", desc: "Name, phone, email, and address" },
    { num: 2, label: "Education & Academics", desc: "Degree, college, and graduation year" },
    { num: 3, label: "Experience & Tenure", desc: "Work history or fresher status" },
    { num: 4, label: "Resume & Documents", desc: "Upload your resume and confirm" },
  ];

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
                ← Back to {onComplete || from === "portal" ? "Dashboard" : from === "jobs" ? "Open Roles" : jobId ? "Position" : "Careers"}
              </button>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Complete Your Profile
              </h1>
              <p className="text-sm text-slate-500 font-normal leading-relaxed">
                OASYS Careers • Direct Team Review
              </p>
            </div>

            {/* Candidate Identity Meta (Text Only, No Pill/Circle) */}
            <div className="flex flex-col sm:items-end gap-0.5 text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
              <span className="text-sm font-bold text-[#0F2A45]">
                {currentUser?.fullName || "Candidate"}
              </span>
              {currentUser?.candidateId && (
                <span className="text-xs font-semibold text-[#0085B8]">
                  ID: {currentUser.candidateId}
                </span>
              )}
              {targetJob && (
                <div className="text-xs text-slate-600 font-medium">
                  Applying for <strong className="font-bold text-slate-900">{targetJob.title}</strong> ({targetJob.location})
                </div>
              )}
            </div>
          </div>

          {/* =================================================================
             TOP BREADCRUMB PROGRESS TRACKER (COMPACT, SLEEK, NO BIG CARDS)
             ================================================================= */}
          <nav aria-label="Progress Breadcrumb" className="pt-1">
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
                            Active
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
                      Full Legal Name *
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
                      placeholder="Full Name"
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.fullName && <p className="text-xs text-rose-500 leading-tight">{stepErrors.fullName}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      Email Address *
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
                      placeholder="email@example.com"
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.email && <p className="text-xs text-rose-500 leading-tight">{stepErrors.email}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      Primary Mobile *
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
                      placeholder="+91 98765 43210"
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/10 transition outline-none"
                    />
                    {stepErrors.mobile && <p className="text-xs text-rose-500 leading-tight">{stepErrors.mobile}</p>}
                  </div>
                </div>
              </div>

              {/* Present Address */}
              <div className="pt-8 border-t border-slate-200 space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">Current Address</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Where you currently live.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-12 space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      House / Building / Street Address *
                    </label>
                    <input
                      type="text"
                      placeholder="Flat 402, Outer Ring Road, Bellandur"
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
                      City *
                    </label>
                    <input
                      type="text"
                      placeholder="Bengaluru"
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
                      State *
                    </label>
                    <input
                      type="text"
                      placeholder="Karnataka"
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
                      Postal Pincode *
                    </label>
                    <input
                      type="text"
                      placeholder="560103"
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
                    <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">Permanent Address</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Your permanent home address.</p>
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
                      Same as Present Address
                    </span>
                  </label>
                </div>

                {formData.personal.permanentAddress.sameAsPresent ? (
                  <div className="p-4 bg-slate-50/80 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Permanent address is set to match present residence:{" "}
                      <strong className="text-slate-900 font-semibold">
                        {formData.personal.presentAddress.street ? `${formData.personal.presentAddress.street}, ` : ""}
                        {formData.personal.presentAddress.city || "Present City"}
                        {formData.personal.presentAddress.state ? `, ${formData.personal.presentAddress.state}` : ""}
                        {formData.personal.presentAddress.pincode ? ` - ${formData.personal.presentAddress.pincode}` : ""}
                      </strong>
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSameAddressToggle(false)}
                      className="text-xs font-bold text-[#0085B8] uppercase tracking-wider shrink-0 cursor-pointer"
                    >
                      Specify Different Address
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                    <div className="md:col-span-12 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        Permanent Street Address *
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
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">City *</label>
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
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">State *</label>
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
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">Pincode *</label>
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
                  <h3 className="text-xl font-black text-slate-950 tracking-tight leading-tight">Profile & Portfolio Links</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">LinkedIn, GitHub, or portfolio links (optional).</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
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
                      GitHub / Technical Portfolio
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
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
                    Highest Degree Program *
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
                    <option value="Bachelor of Technology (B.Tech)">Bachelor of Technology (B.Tech)</option>
                    <option value="Master of Technology (M.Tech)">Master of Technology (M.Tech)</option>
                    <option value="Bachelor of Engineering (B.E.)">Bachelor of Engineering (B.E.)</option>
                    <option value="Master of Computer Applications (MCA)">Master of Computer Applications (MCA)</option>
                    <option value="Bachelor of Science (B.Sc)">Bachelor of Science (B.Sc)</option>
                    <option value="Master of Science (M.Sc)">Master of Science (M.Sc)</option>
                    <option value="Doctor of Philosophy (Ph.D)">Doctor of Philosophy (Ph.D)</option>
                    <option value="Other Degree">Other Degree</option>
                  </select>
                  {stepErrors.highestDegree && <p className="text-xs text-rose-500 leading-tight">{stepErrors.highestDegree}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                    Specialization / Branch of Study *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science, AI & Systems"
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
                    Institution / University Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Indian Institute of Technology / NIT / University Name"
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
                    Graduation Year *
                  </label>
                  <input
                    type="number"
                    placeholder="2024"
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
                    Score / Grade *
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="8.8"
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
                      <option value="CGPA">CGPA</option>
                      <option value="Percentage">Percentage %</option>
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
                      Additional Qualifications{" "}
                      <span className="text-xs font-semibold text-slate-400">(Optional)</span>
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                      Add another degree, diploma, or technical certification if you&apos;d like.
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
                    <span>+ Add More Qualification</span>
                  </button>
                </div>

                {(formData.education.additionalQualifications || []).map((qual, qIdx) => (
                  <div
                    key={qIdx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F2A45]">
                        Qualification #{qIdx + 2}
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
                        Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Degree / Diploma / Certification Name"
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
                        placeholder="Specialization / Field"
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
                        placeholder="Institution / University"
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
                          placeholder="Year"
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
                          placeholder="Score / CGPA"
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
                    Fresher Track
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
                    Experienced
                  </button>
                </div>
              </div>

              {formData.experience.isFresher ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-base font-black text-slate-950 leading-snug">Fresher Track Selected</p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    No past work references needed. We will evaluate your skills and core fundamentals.
                  </p>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        Current / Last Organization *
                      </label>
                      <input
                        type="text"
                        placeholder="Organization Name"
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
                        Official Designation *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Senior Software Architect"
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
                        Total Years of Experience
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 5 Years"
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
                        Notice Period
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
                        <option value="">Select Notice Period</option>
                        <option value="Immediate Joiner">Immediate Joiner</option>
                        <option value="15 Days">15 Days</option>
                        <option value="30 Days">30 Days</option>
                        <option value="60 Days">60 Days</option>
                        <option value="90 Days">90 Days</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                        Key Responsibilities *
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Key technologies, systems managed, and engineering leadership..."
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
                      <h4 className="text-base font-black text-slate-950 leading-tight">Work Reference *</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">Contact details for a former manager or team lead.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider leading-none">
                          Contact Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Ramesh Chandra"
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
                          Designation & Organization *
                        </label>
                        <input
                          type="text"
                          placeholder="Engineering Director, TCS"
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
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 00000"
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
                          Official Email *
                        </label>
                        <input
                          type="email"
                          placeholder="reference@company.com"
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
                    Click to choose file or drop PDF / DOCX document here
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-medium leading-normal">
                    Current attachment: <span className="text-[#0085B8] font-bold">{formData.documents.resumeName}</span>
                    {uploadSuccess && <span className="text-emerald-600 font-bold ml-2">✓ Attached</span>}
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
                    I confirm that all education, work history, and address details I provided are accurate and can be verified during onboarding.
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
              ← {currentStep > 1 ? "Previous Stage" : (onComplete ? "Return to Dashboard" : "Return to Careers")}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="oasys-cta oasys-cta--primary !py-3 !px-8 text-xs font-black uppercase tracking-wider"
            >
              <span>{currentStep === 4 ? "Save & Submit →" : `Proceed to ${steps[currentStep].label} →`}</span>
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
              Profile Created Successfully
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Welcome to <span className="font-bold text-[#0F2A45]">OASYS Career</span>! Your candidate profile has been created and saved.
            </p>

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={goToSignIn}
                className="oasys-cta oasys-cta--primary !py-2.5 !px-6 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <span>Sign In Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="m-0 text-xs text-slate-500">
                Redirecting to Sign In page in{" "}
                <span className="font-bold text-[#F16a22]">
                  {redirectCountdown}s
                </span>
                ...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
