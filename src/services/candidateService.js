/**
 * Candidate Service: Manages candidate session, profile persistence,
 * job applications, and application status lifecycle in local/client storage.
 */

const CANDIDATE_AUTH_KEY = "oasys_candidate_session";
const CANDIDATE_PROFILE_KEY = "oasys_candidate_profile";
const CANDIDATE_APPLICATIONS_KEY = "oasys_candidate_applications";

// Start with an empty applications list so candidates only see real applications they submit
const DEFAULT_SEED_APPLICATIONS = [];

function generateCandidateCode(email = "") {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) >>> 0;
  }
  const code = (hash % 900000 + 100000).toString();
  return `OASYS-CND-${code}`;
}

export const CandidateService = {
  // Get active authenticated candidate
  getCurrentUser() {
    try {
      const data = localStorage.getItem(CANDIDATE_AUTH_KEY);
      if (!data) return null;
      const parsed = JSON.parse(data);
      if (!parsed.candidateId) {
        parsed.candidateId = generateCandidateCode(parsed.email || parsed.id || "");
        localStorage.setItem(CANDIDATE_AUTH_KEY, JSON.stringify(parsed));
      }
      return parsed;
    } catch {
      return null;
    }
  },

  // Signup / Signin simulation
  login(email, password, fullName = "", mobile = "") {
    const existingProfile = this.getProfile();
    const user = {
      id: "cand_" + Math.random().toString(36).substring(2, 9),
      candidateId:
        existingProfile?.personal?.candidateId || generateCandidateCode(email),
      email,
      fullName: fullName || existingProfile?.personal?.fullName || email.split("@")[0].toUpperCase(),
      mobile: mobile || existingProfile?.personal?.mobile || "+91 98765 43210",
      isAuthenticated: true,
      lastLogin: new Date().toISOString()
    };
    localStorage.setItem(CANDIDATE_AUTH_KEY, JSON.stringify(user));

    // Initialize blank profile if not present
    if (!existingProfile) {
      this.saveProfile({
        personal: {
          candidateId: user.candidateId,
          avatarDataUrl: "",
          fullName: user.fullName,
          email: user.email,
          mobile: user.mobile,
          presentAddress: { street: "", city: "", state: "", pincode: "", country: "India" },
          permanentAddress: { street: "", city: "", state: "", pincode: "", country: "India", sameAsPresent: false },
          linkedIn: "",
          portfolio: ""
        },
        education: {
          highestDegree: "",
          specialization: "",
          university: "",
          passingYear: "",
          gradeScore: "",
          gradeType: "CGPA",
          additionalQualifications: []
        },
        experience: {
          isFresher: false,
          currentCompany: "",
          designation: "",
          yearsOfExperience: "",
          noticePeriod: "",
          rolesResponsibilities: "",
          reference: {
            name: "",
            designation: "",
            company: "",
            email: "",
            phone: ""
          }
        },
        documents: {
          resumeName: "resume_sample.pdf",
          portfolioDocName: ""
        }
      });
    }

    return user;
  },

  logout() {
    localStorage.removeItem(CANDIDATE_AUTH_KEY);
  },

  // Profile operations
  getProfile() {
    try {
      const data = localStorage.getItem(CANDIDATE_PROFILE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveProfile(profileData) {
    localStorage.setItem(CANDIDATE_PROFILE_KEY, JSON.stringify(profileData));
    return profileData;
  },

  updateResume(resumeName) {
    const profile = this.getProfile() || {};
    const updated = {
      ...profile,
      documents: {
        ...(profile.documents || {}),
        resumeName,
      },
    };
    return this.saveProfile(updated);
  },

  updateAvatar(avatarDataUrl) {
    const profile = this.getProfile() || {};
    const updated = {
      ...profile,
      personal: {
        ...(profile.personal || {}),
        avatarDataUrl,
      },
    };
    return this.saveProfile(updated);
  },

  // Applications
  getApplications() {
    try {
      const data = localStorage.getItem(CANDIDATE_APPLICATIONS_KEY);
      if (!data) {
        return DEFAULT_SEED_APPLICATIONS;
      }
      const parsed = JSON.parse(data);
      return Array.isArray(parsed)
        ? parsed.filter((a) => a.id !== "app-1001")
        : [];
    } catch {
      return DEFAULT_SEED_APPLICATIONS;
    }
  },

  applyForJob(job, customData = {}) {
    const apps = this.getApplications();
    const existing = apps.find(a => a.jobId === job.id && a.status !== "WITHDRAWN");
    if (existing) {
      return { success: false, message: "You have already applied for this opening." };
    }

    const newApp = {
      id: "app-" + Math.floor(1000 + Math.random() * 9000),
      jobId: job.id,
      jobTitle: job.title || job.role,
      department: job.department || job.domain || "Technology",
      location: job.location || "Bengaluru",
      appliedDate: new Date().toISOString().split("T")[0],
      status: "APPLIED",
      ...customData
    };

    apps.unshift(newApp);
    localStorage.setItem(CANDIDATE_APPLICATIONS_KEY, JSON.stringify(apps));
    return { success: true, application: newApp };
  },

  withdrawApplication(appId) {
    const apps = this.getApplications();
    const updated = apps.map(app => {
      if (app.id === appId) {
        return { ...app, status: "WITHDRAWN", withdrawnDate: new Date().toISOString().split("T")[0] };
      }
      return app;
    });
    localStorage.setItem(CANDIDATE_APPLICATIONS_KEY, JSON.stringify(updated));
    return updated;
  }
};
