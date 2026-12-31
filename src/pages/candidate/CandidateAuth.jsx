import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CandidateService } from "../../services/candidateService";
import { JOB_OPENINGS } from "../../data/careersData";
import { ArrowLeft, Briefcase, CheckCircle2 } from "lucide-react";
import loginBgImg from "../../assets/images/careers/oasys-career-login-bg.jpg";
import "./candidateAuth.css";
import page from "@/content/pages/careers/candidate-auth.json";
import { getSection } from "@/services/content/pageContent";

const nav = getSection(page, "candidate-auth-navigation");
const signUp = getSection(page, "candidate-auth-sign-up");
const signIn = getSection(page, "candidate-auth-sign-in");
const overlay = getSection(page, "candidate-auth-overlay");

export default function CandidateAuth({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("jobId");
  const mode = searchParams.get("mode");
  const redirect = searchParams.get("redirect");

  // isSignUp controls the sliding panel animation
  const [isSignUp, setIsSignUp] = useState(mode === "signup");

  // Sign In state
  const [signInData, setSignInData] = useState({
    email: "",
    password: "",
  });

  // Sign Up state
  const [signUpData, setSignUpData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const targetJob = jobId ? JOB_OPENINGS.find((j) => j.id === jobId) : null;

  useEffect(() => {
    if (mode === "signup") {
      setIsSignUp(true);
    }
  }, [mode]);

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!signInData.email || !/^\S+@\S+\.\S+$/.test(signInData.email)) {
      errs.signInEmail = signIn.messages.emailInvalid;
    }
    if (!signInData.password || signInData.password.length < 4) {
      errs.signInPassword = signIn.messages.passwordRequired;
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const user = CandidateService.login(
      signInData.email,
      signInData.password,
      signInData.email.split("@")[0].toUpperCase()
    );

    handlePostAuth(user);
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!signUpData.fullName.trim()) {
      errs.signUpName = signUp.messages.nameRequired;
    }
    if (!signUpData.email || !/^\S+@\S+\.\S+$/.test(signUpData.email)) {
      errs.signUpEmail = signUp.messages.emailInvalid;
    }
    if (!signUpData.password || signUpData.password.length < 6) {
      errs.signUpPassword = signUp.messages.passwordTooShort;
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const user = CandidateService.login(
      signUpData.email,
      signUpData.password,
      signUpData.fullName
    );

    handlePostAuth(user);
  };

  const handlePostAuth = (user) => {
    if (onLoginSuccess) {
      onLoginSuccess(user);
      return;
    }

    const profile = CandidateService.getProfile();
    const isProfileComplete = Boolean(
      profile && profile.education?.highestDegree && profile.personal?.presentAddress?.city
    );

    if (redirect) {
      navigate(redirect);
    } else if (jobId) {
      if (isProfileComplete) {
        if (targetJob) CandidateService.applyForJob(targetJob);
        navigate("/contact/careers/portal?applied=true");
      } else {
        navigate(`/contact/careers/onboarding?jobId=${jobId}`);
      }
    } else {
      if (isProfileComplete) {
        navigate("/contact/careers/portal");
      } else {
        navigate("/contact/careers/onboarding");
      }
    }
  };

  return (
    <div className="sliding-auth-wrapper">
      {/* Twilight Architectural Campus Canvas & Ambient Scrim */}
      <div className="sliding-auth-bg-layer" aria-hidden="true">
        <img
          src={loginBgImg}
          alt=""
          className="sliding-auth-bg-img"
        />
        <div className="sliding-auth-bg-scrim" />
      </div>

      {/* Top Nav: Return to Careers & Brand Indicator */}
      <div className="sliding-auth-top-nav">
        <Link
          to={jobId ? `/contact/careers/${jobId}` : "/contact/careers"}
          className="sliding-auth-back-btn"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{nav.backLabelPrefix}{jobId ? nav.backLabelJob : nav.backLabelCareers}</span>
        </Link>

        <div className="sliding-auth-brand-badge">
          <span className="sliding-auth-badge-dot" />
          <span>{nav.brandBadge}</span>
        </div>
      </div>

      {/* Main Double-Sliding Container */}
      <div
        className={`sliding-auth-card ${isSignUp ? "right-panel-active" : ""}`}
        id="sliding-auth-card"
      >
        {/* =================================================================
           1. SIGN UP FORM CONTAINER (SLIDES FROM RIGHT ON ACTIVATION)
           ================================================================= */}
        <div className="auth-form-container sign-up-form-container">
          <form onSubmit={handleSignUpSubmit} className="auth-form-content">
            <h1 className="auth-form-title">{signUp.title}</h1>

            {/* Social Buttons: G, f, GitHub, in */}
            <div className="auth-social-row">
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signUp.socialAriaLabels.google}
                onClick={() => setSignUpData((p) => ({ ...p, email: "candidate@gmail.com", fullName: "Google Candidate" }))}
              >
                G
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signUp.socialAriaLabels.facebook}
                onClick={() => setSignUpData((p) => ({ ...p, email: "candidate@facebook.com", fullName: "Facebook Candidate" }))}
              >
                f
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signUp.socialAriaLabels.github}
                onClick={() => setSignUpData((p) => ({ ...p, email: "dev@github.com", fullName: "GitHub Engineer" }))}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signUp.socialAriaLabels.linkedin}
                onClick={() => setSignUpData((p) => ({ ...p, email: "candidate@linkedin.com", fullName: "LinkedIn Candidate" }))}
              >
                in
              </button>
            </div>

            <span className="auth-subtitle">{signUp.subtitle}</span>

            <div className="auth-input-group">
              <input
                type="text"
                placeholder={signUp.fields.fullName.placeholder}
                value={signUpData.fullName}
                onChange={(e) => {
                  setSignUpData({ ...signUpData, fullName: e.target.value });
                  setErrors((prev) => ({ ...prev, signUpName: null }));
                }}
                className="auth-input-field"
              />
              {errors.signUpName && (
                <div className="auth-input-error">{errors.signUpName}</div>
              )}

              <input
                type="email"
                placeholder={signUp.fields.email.placeholder}
                value={signUpData.email}
                onChange={(e) => {
                  setSignUpData({ ...signUpData, email: e.target.value });
                  setErrors((prev) => ({ ...prev, signUpEmail: null }));
                }}
                className="auth-input-field"
              />
              {errors.signUpEmail && (
                <div className="auth-input-error">{errors.signUpEmail}</div>
              )}

              <input
                type="password"
                placeholder={signUp.fields.password.placeholder}
                value={signUpData.password}
                onChange={(e) => {
                  setSignUpData({ ...signUpData, password: e.target.value });
                  setErrors((prev) => ({ ...prev, signUpPassword: null }));
                }}
                className="auth-input-field"
              />
              {errors.signUpPassword && (
                <div className="auth-input-error">{errors.signUpPassword}</div>
              )}
            </div>

            <button type="submit" className="auth-btn-solid">
              {signUp.submitLabel}
            </button>

            {/* Mobile Switch Link */}
            <div className="auth-mobile-switch-row md:hidden">
              <span>{signUp.mobileSwitchPrompt}</span>
              <button
                type="button"
                onClick={() => setIsSignUp(false)}
                className="auth-mobile-switch-btn"
              >
                {signUp.mobileSwitchLabel}
              </button>
            </div>
          </form>
        </div>

        {/* =================================================================
           2. SIGN IN FORM CONTAINER (DEFAULT VISIBLE ON LEFT)
           ================================================================= */}
        <div className="auth-form-container sign-in-form-container">
          <form onSubmit={handleSignInSubmit} className="auth-form-content">
            <h1 className="auth-form-title">{signIn.title}</h1>

            {/* Social Buttons: G, f, GitHub, in */}
            <div className="auth-social-row">
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signIn.socialAriaLabels.google}
                onClick={() => setSignInData({ email: "candidate@oasys.gov", password: "Password123" })}
              >
                G
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signIn.socialAriaLabels.facebook}
                onClick={() => setSignInData({ email: "candidate@oasys.gov", password: "Password123" })}
              >
                f
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signIn.socialAriaLabels.github}
                onClick={() => setSignInData({ email: "engineer@oasys.gov", password: "Password123" })}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </button>
              <button
                type="button"
                className="auth-social-btn"
                aria-label={signIn.socialAriaLabels.linkedin}
                onClick={() => setSignInData({ email: "specialist@oasys.gov", password: "Password123" })}
              >
                in
              </button>
            </div>

            <span className="auth-subtitle">{signIn.subtitle}</span>

            <div className="auth-input-group">
              <input
                type="email"
                placeholder={signIn.fields.email.placeholder}
                value={signInData.email}
                onChange={(e) => {
                  setSignInData({ ...signInData, email: e.target.value });
                  setErrors((prev) => ({ ...prev, signInEmail: null }));
                }}
                className="auth-input-field"
              />
              {errors.signInEmail && (
                <div className="auth-input-error">{errors.signInEmail}</div>
              )}

              <input
                type="password"
                placeholder={signIn.fields.password.placeholder}
                value={signInData.password}
                onChange={(e) => {
                  setSignInData({ ...signInData, password: e.target.value });
                  setErrors((prev) => ({ ...prev, signInPassword: null }));
                }}
                className="auth-input-field"
              />
              {errors.signInPassword && (
                <div className="auth-input-error">{errors.signInPassword}</div>
              )}
            </div>

            <a
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                alert(signIn.forgotPasswordAlert);
              }}
              className="auth-forgot-link"
            >
              {signIn.forgotPasswordLabel}
            </a>

            <button type="submit" className="auth-btn-solid">
              {signIn.submitLabel}
            </button>

            {/* Mobile Switch Link */}
            <div className="auth-mobile-switch-row md:hidden">
              <span>{signIn.mobileSwitchPrompt}</span>
              <button
                type="button"
                onClick={() => setIsSignUp(true)}
                className="auth-mobile-switch-btn"
              >
                {signIn.mobileSwitchLabel}
              </button>
            </div>
          </form>
        </div>

        {/* =================================================================
           3. OVERLAY CONTAINER (SLIDING RED PANEL MATCHING VIDEO EXACTLY)
           ================================================================= */}
        <div className="auth-overlay-container">
          <div className="auth-overlay">
            {/* Left Subpanel: visible when overlay is on the left (Sign Up mode) */}
            <div className="auth-overlay-panel auth-overlay-left">
              <h1 className="auth-overlay-title">{overlay.signInPanel.title}</h1>
              <p className="auth-overlay-desc">
                {overlay.signInPanel.description}
              </p>
              <button
                type="button"
                className="auth-btn-ghost"
                onClick={() => {
                  setIsSignUp(false);
                  setErrors({});
                }}
              >
                {overlay.signInPanel.buttonLabel}
              </button>
            </div>

            {/* Right Subpanel: visible when overlay is on the right (Sign In mode) */}
            <div className="auth-overlay-panel auth-overlay-right">
              <h1 className="auth-overlay-title">{overlay.signUpPanel.title}</h1>
              <p className="auth-overlay-desc">
                {overlay.signUpPanel.description}
              </p>
              <button
                type="button"
                className="auth-btn-ghost"
                onClick={() => {
                  setIsSignUp(true);
                  setErrors({});
                }}
              >
                {overlay.signUpPanel.buttonLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
