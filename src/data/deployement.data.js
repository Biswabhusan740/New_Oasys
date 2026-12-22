import discoverImg from "../assets/images/deployment/discover.jpg";
import assessImg from "../assets/images/deployment/assess.jpg";
import architectImg from "../assets/images/deployment/architect.jpg";
import buildImg from "../assets/images/deployment/build.jpg";
import integrateImg from "../assets/images/deployment/integrate.jpg";
import validateImg from "../assets/images/deployment/validate.jpg";
import deployImg from "../assets/images/deployment/deploy.jpg";
import optimizeImg from "../assets/images/deployment/optimize.jpg";
/* =========================================================
   OASYS — DEPLOYMENT JOURNEY DATA
   ========================================================= */


/* =========================================================
   8-STAGE OASYS DELIVERY JOURNEY
   ========================================================= */

export const DEPLOYMENT_STAGES = [
  /* =======================================================
     01 — DISCOVER
     ======================================================= */

  {
    id: "discover",

    number: "01",

    title: "Discover",

    eyebrow: "Understand the opportunity",

    description:
      "We uncover business objectives, user needs, operational realities and the opportunities that matter most.",

    narrative:
      "Every transformation begins with understanding. We align business priorities, user expectations and operational realities before defining the path forward.",

    capabilities: [
      "Business Discovery",
      "User Research",
      "Requirement Mapping",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: discoverImg,
  },


  /* =======================================================
     02 — ASSESS
     ======================================================= */

  {
    id: "assess",

    number: "02",

    title: "Assess",

    eyebrow: "Map the current ecosystem",

    description:
      "We evaluate existing systems, processes, infrastructure and data to establish the right transformation path.",

    narrative:
      "The existing technology ecosystem is mapped to expose dependencies, constraints, risks and modernization opportunities.",

    capabilities: [
      "System Assessment",
      "Process Mapping",
      "Gap Analysis",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: assessImg,
  },


  /* =======================================================
     03 — ARCHITECT
     ======================================================= */

  {
    id: "architect",

    number: "03",

    title: "Architect",

    eyebrow: "Design the foundation",

    description:
      "We translate requirements into scalable architecture, integration models and implementation plans.",

    narrative:
      "Business requirements become a structured technical foundation designed for scalability, security, interoperability and future evolution.",

    capabilities: [
      "Solution Architecture",
      "Integration Design",
      "Technical Planning",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: architectImg,
  },
  

  /* =======================================================
     04 — BUILD
     ======================================================= */

  {
    id: "build",

    number: "04",

    title: "Build",

    eyebrow: "Engineer the solution",

    description:
      "Our teams turn the architecture into secure, scalable and production-ready digital systems.",

    narrative:
      "Architecture moves into engineering through structured development, reusable components and production-focused implementation.",

    capabilities: [
      "Product Engineering",
      "Platform Development",
      "Quality Engineering",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: buildImg,
  },


  /* =======================================================
     05 — INTEGRATE
     ======================================================= */

  {
    id: "integrate",

    number: "05",

    title: "Integrate",

    eyebrow: "Connect the ecosystem",

    description:
      "Platforms, services, data and enterprise systems are connected into one coherent operating environment.",

    narrative:
      "Independent systems become a connected digital ecosystem through APIs, data pipelines and enterprise integrations.",

    capabilities: [
      "API Integration",
      "Data Integration",
      "Enterprise Connectivity",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: integrateImg,
  },


  /* =======================================================
     06 — VALIDATE
     ======================================================= */

  {
    id: "validate",

    number: "06",

    title: "Validate",

    eyebrow: "Prove performance",

    description:
      "We test functionality, security, interoperability and performance before production deployment.",

    narrative:
      "The complete solution is validated against functional, technical, security and operational expectations before release.",

    capabilities: [
      "Functional Testing",
      "Security Validation",
      "Performance Testing",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: validateImg,
  },


  /* =======================================================
     07 — DEPLOY
     ======================================================= */

  {
    id: "deploy",

    number: "07",

    title: "Deploy",

    eyebrow: "Move into production",

    description:
      "The solution transitions into production through controlled rollout, operational readiness and continuity planning.",

    narrative:
      "Validated systems move confidently into production through coordinated release management, environment readiness and operational transition.",

    capabilities: [
      "Production Rollout",
      "Release Management",
      "Operational Readiness",
    ],

    /*
     * Deploy receives a warm accent.
     * It creates a deliberate visual milestone before
     * the journey moves into continuous optimization.
     */

    color: "#F97316",

    glow: "rgba(249, 115, 22, 0.28)",

    image: deployImg,
  },


  /* =======================================================
     08 — OPTIMIZE
     ======================================================= */

  {
    id: "optimize",

    number: "08",

    title: "Optimize",

    eyebrow: "Evolve continuously",

    description:
      "Performance, adoption and operational intelligence drive continuous improvement after deployment.",

    narrative:
      "Deployment creates new insight. Operational intelligence continuously informs optimization, scaling and the next cycle of transformation.",

    capabilities: [
      "Performance Monitoring",
      "Operational Intelligence",
      "Continuous Improvement",
    ],

    color: "#0088C8",

    glow: "rgba(0, 136, 200, 0.30)",

    image: optimizeImg,
  },
];


/* =========================================================
   SECTION COPY
   ========================================================= */

export const DEPLOYMENT_SECTION_CONTENT = {
  index: "05",

  eyebrow: "HOW WE DELIVER",

    title: "From complexity to",
    subtitle:"measurable impact.",

  description:
    "A connected delivery journey that transforms enterprise challenges into scalable digital outcomes — from discovery through continuous evolution.",

  scrollHint:
    "Scroll to explore the journey",

  completionEyebrow:
    "CONTINUOUS EVOLUTION",

  completionTitle:
    "Deployment is only the beginning.",

  completionDescription:
    "Every deployment generates insight. Every insight creates an opportunity to improve, optimize and scale.",

  completionCTA:
    "Explore our capabilities",
};


/* =========================================================
   SCROLL STORY

   These ranges describe the larger Deployment Journey
   storytelling progression.

   They are intentionally retained even though the
   DeploymentVisual also has its own stage interaction.
   ========================================================= */

export const DEPLOYMENT_SCROLL_STAGES = [
  {
    id: "intro",

    start: 0,

    end: 0.08,
  },

  {
    id: "discover",

    start: 0.08,

    end: 0.19,
  },

  {
    id: "assess",

    start: 0.19,

    end: 0.29,
  },

  {
    id: "architect",

    start: 0.29,

    end: 0.39,
  },

  {
    id: "build",

    start: 0.39,

    end: 0.52,
  },

  {
    id: "integrate",

    start: 0.52,

    end: 0.63,
  },

  {
    id: "validate",

    start: 0.63,

    end: 0.74,
  },

  {
    id: "deploy",

    start: 0.74,

    end: 0.86,
  },

  {
    id: "optimize",

    start: 0.86,

    end: 1,
  },
];


/* =========================================================
   JOURNEY CONNECTIONS

   Optimize feeds back into Discover, representing the
   continuous OASYS transformation lifecycle.
   ========================================================= */

export const DEPLOYMENT_CONNECTIONS = [
  {
    from: "discover",

    to: "assess",
  },

  {
    from: "assess",

    to: "architect",
  },

  {
    from: "architect",

    to: "build",
  },

  {
    from: "build",

    to: "integrate",
  },

  {
    from: "integrate",

    to: "validate",
  },

  {
    from: "validate",

    to: "deploy",
  },

  {
    from: "deploy",

    to: "optimize",
  },

  {
    from: "optimize",

    to: "discover",

    feedback: true,
  },
];
