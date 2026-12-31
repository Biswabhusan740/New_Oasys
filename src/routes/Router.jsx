import { lazy } from "react";
import { Navigate, useLocation, useParams } from "react-router-dom";
import WebLayOut from "../shared/layouts/WebLayOut";
import NotFoundPage from "../features/system/not-found/NotFoundPage";

const LandingPage = lazy(() => import("../features/company/home/LandingPage"));
const Overview = lazy(() => import("../features/company/about/Overview"));
const LeaderShipManagement = lazy(() => import("../features/company/leadership/LeaderShipManagement"));
const ContactPage = lazy(() => import("../features/company/contact/ContactPage"));
const EGovernancePage = lazy(() => import("../features/services/e-governance/EGovernancePage"));
const CyberSecurityPage = lazy(() => import("../features/services/cybersecurity/CyberSecurityPage"));
const DigitalTransformationPage = lazy(() => import("../features/services/digital-transformation/DigitalTransformationPage"));
const CloudPage = lazy(() => import("../features/services/cloud/CloudPage"));
const ProductEngineeringPage = lazy(() => import("../features/services/product-engineering/ProductEngineeringPage"));
const SoftwareDevelopmentPage = lazy(() => import("../features/services/software-development/SoftwareDevelopmentPage"));

// Enterprise Service Pages
const ServicesIndex = lazy(() => import("../features/services/overview/ServicesIndex"));
const ErpPage = lazy(() => import("../features/services/erp/ErpPage"));
const ErpHubPage = lazy(() => import("../features/services/erp/ErpHubPage"));
const OracleErpPage = lazy(() => import("../features/services/erp/OracleErpPage"));
const MicrosoftDynamicsPage = lazy(() => import("../features/services/erp/MicrosoftDynamicsPage"));
const OdooErpPage = lazy(() => import("../features/services/erp/OdooErpPage"));
const ZohoErpPage = lazy(() => import("../features/services/erp/ZohoErpPage"));
const SapPage = lazy(() => import("../features/services/sap/SapPage"));
const SapS4HanaPage = lazy(() => import("../features/services/sap/SapS4HanaPage"));
const GisPage = lazy(() => import("../features/services/gis/GisPage"));
const AiPage = lazy(() => import("../features/services/artificial-intelligence/AiPage"));
const ItInfraPage = lazy(() => import("../features/services/it-infrastructure/ItInfraPage"));
const IotPage = lazy(() => import("../features/services/iot/IotPage"));
const ProductsLandingPage = lazy(() => import("../features/products/pages/ProductsLandingPage"));
const SourcePendingPage = lazy(() => import("../features/system/source-pending/SourcePendingPage"));
const PeopleOPage = lazy(() => import("../features/products/pages/PeopleOPage"));
const DravyaOPage = lazy(() => import("../features/products/pages/DravyaOPage"));
const SalesOPage = lazy(() => import("../features/products/pages/SalesOPage"));
const InoOPage = lazy(() => import("../features/products/pages/InoOPage"));
const TaskOPage = lazy(() => import("../features/products/pages/TaskOPage"));
const MeetaTimePage = lazy(() => import("../features/products/pages/MeetaTimePage"));
const VimsOPage = lazy(() => import("../features/products/pages/VimsOPage"));
const TechnologyPage = lazy(() => import("../features/company/technology/TechnologyPage"));
const AwardsPage = lazy(() => import("../features/company/awards/AwardsPage"));
const ResourcesPage = lazy(() => import("../features/resources/pages/ResourcesPage"));
const BlogPage = lazy(() => import("../features/resources/pages/BlogPage"));
const WebinarPage = lazy(() => import("../features/resources/pages/WebinarsPage"));
const CareersPage = lazy(() => import("../features/careers/pages/CareersPage"));
const CandidatePortal = lazy(() => import("../features/careers/pages/CandidatePortal"));
const CareersJobsPage = lazy(() => import("../features/careers/pages/CareersJobsPage"));
const CandidateAuth = lazy(() => import("../features/careers/pages/CandidateAuth"));
const CandidateProfileWizard = lazy(() => import("../features/careers/pages/CandidateProfileWizard"));
const CaseStudiesPage = lazy(() => import("../features/resources/pages/CaseStudiesPage"));
const PressPage = lazy(() => import("../features/resources/pages/PressPage"));
const WhitePapersPage = lazy(() => import("../features/resources/pages/WhitePapersPage"));
const WhitePaperDetailPage = lazy(() => import("../features/resources/pages/WhitePaperDetailPage"));
const ResourceDetailPage = lazy(() => import("../features/resources/pages/ResourceDetailPage"));
const CsrPage = lazy(() => import("../features/company/csr/CsrPage"));
const PrivacyPolicyPage = lazy(() => import("../features/legal/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("../features/legal/TermsPage"));

function RedirectToContactCareers({ subpath = "" }) {
  const { search } = useLocation();
  const { slug } = useParams();
  const resolvedSubpath = slug ? `/${slug}` : subpath;
  return <Navigate to={`/contact/careers${resolvedSubpath}${search || ""}`} replace />;
}

const AppRouter = [
  {
    path: "/",
    element: <WebLayOut />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "about",
        element: <Overview />,
      },
      {
        path: "csr",
        element: <CsrPage />,
      },
      {
        path: "corporate-social-responsibility",
        element: <CsrPage />,
      },
      /* ── Contact & Careers Section ────────────────────────────────── */
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "contact/careers",
        element: <CareersPage />,
      },
      {
        path: "contact/careers/jobs",
        element: <CareersJobsPage />,
      },
      {
        path: "contact/careers/portal",
        element: <CareersJobsPage />,
      },
      {
        path: "contact/careers/auth",
        element: <CandidateAuth />,
      },
      {
        path: "contact/careers/onboarding",
        element: <CandidateProfileWizard />,
      },
      {
        path: "contact/careers/:slug",
        element: <CareersPage />,
      },
      {
        path: "leadership-management",
        element: <LeaderShipManagement />,
      },
      {
        path: "e-governance",
        element: <EGovernancePage />,
      },
      {
        path: "cyber-security",
        element: <CyberSecurityPage />,
      },
      {
        path: "cybersecurity",
        element: <CyberSecurityPage />,
      },
      {
        path: "digital-transformation",
        element: <DigitalTransformationPage />,
      },
      {
        path: "cloud-computing",
        element: <CloudPage />,
      },
      {
        path: "product-engineering",
        element: <ProductEngineeringPage />,
      },
      {
        path: "software-development",
        element: <SoftwareDevelopmentPage />,
      },
      {
        path: "services/software-development",
        element: <SoftwareDevelopmentPage />,
      },
      {
        path: "technology",
        element: <TechnologyPage />,
      },
      {
        path: "capabilities",
        element: <TechnologyPage />,
      },
      {
        path: "awards-recognition",
        element: <AwardsPage />,
      },
      {
        path: "awards",
        element: <AwardsPage />,
      },

      /* ── Enterprise Service Pages ────────────────────────────────── */
      {
        path: "services",
        element: <ServicesIndex />,
      },
      {
        path: "services/erp-solutions",
        element: <ErpPage />,
      },
      {
        path: "services/erp-hub",
        element: <ErpHubPage />,
      },
      {
        path: "erp-hub",
        element: <ErpHubPage />,
      },
      {
        path: "services/erp-solutions/oracle-erp",
        element: <OracleErpPage />,
      },
      {
        path: "services/oracle-erp",
        element: <OracleErpPage />,
      },
      {
        path: "oracle-erp",
        element: <OracleErpPage />,
      },
      {
        path: "services/erp-solutions/microsoft-dynamics",
        element: <MicrosoftDynamicsPage />,
      },
      {
        path: "services/microsoft-dynamics",
        element: <MicrosoftDynamicsPage />,
      },
      {
        path: "microsoft-dynamics",
        element: <MicrosoftDynamicsPage />,
      },
      {
        path: "services/erp-solutions/odoo-erp",
        element: <OdooErpPage />,
      },
      {
        path: "services/odoo-erp",
        element: <OdooErpPage />,
      },
      {
        path: "odoo-erp",
        element: <OdooErpPage />,
      },
      {
        path: "services/erp-solutions/zoho-erp",
        element: <ZohoErpPage />,
      },
      {
        path: "services/zoho-erp",
        element: <ZohoErpPage />,
      },
      {
        path: "zoho-erp",
        element: <ZohoErpPage />,
      },
      {
        path: "services/erp-solutions/salesforce",
        element: <SourcePendingPage title="Salesforce & CRM Integration" imageKey="office" />,
      },
      {
        path: "services/salesforce",
        element: <SourcePendingPage title="Salesforce & CRM Integration" imageKey="office" />,
      },
      {
        path: "salesforce",
        element: <SourcePendingPage title="Salesforce & CRM Integration" imageKey="office" />,
      },
      {
        path: "erp-solutions",
        element: <ErpPage />,
      },
      {
        path: "erp",
        element: <ErpPage />,
      },
      {
        path: "services/erp",
        element: <ErpPage />,
      },
      {
        path: "services/sap-solutions",
        element: <SapPage />,
      },
      {
        path: "services/sap-solutions/s4hana",
        element: <SapS4HanaPage />,
      },
      {
        path: "services/s4hana",
        element: <SapS4HanaPage />,
      },
      {
        path: "s4hana",
        element: <SapS4HanaPage />,
      },
      {
        path: "sap-solutions",
        element: <SapPage />,
      },
      {
        path: "sap",
        element: <SapPage />,
      },
      {
        path: "services/sap",
        element: <SapPage />,
      },
      {
        path: "services/crm-solutions",
        element: <SourcePendingPage title="CRM Solutions" imageKey="office" />,
      },
      {
        path: "crm-solutions",
        element: <SourcePendingPage title="CRM Solutions" imageKey="office" />,
      },
      {
        path: "services/artificial-intelligence",
        element: <AiPage />,
      },
      {
        path: "artificial-intelligence",
        element: <AiPage />,
      },
      {
        path: "enterprise-ai",
        element: <AiPage />,
      },
      {
        path: "ai-solutions",
        element: <AiPage />,
      },
      {
        path: "ai",
        element: <AiPage />,
      },
      {
        path: "services/ai",
        element: <AiPage />,
      },
      {
        path: "services/iot-solutions",
        element: <IotPage />,
      },
      {
        path: "iot-solutions",
        element: <IotPage />,
      },
      {
        path: "iot",
        element: <IotPage />,
      },
      {
        path: "services/iot",
        element: <IotPage />,
      },
      {
        path: "services/it-infrastructure",
        element: <ItInfraPage />,
      },
      {
        path: "it-infrastructure",
        element: <ItInfraPage />,
      },
      {
        path: "infrastructure",
        element: <ItInfraPage />,
      },
      {
        path: "services/geospatial-solutions",
        element: <GisPage />,
      },
      {
        path: "geospatial-solutions",
        element: <GisPage />,
      },
      {
        path: "gis",
        element: <GisPage />,
      },
      {
        path: "services/e-governance",
        element: <EGovernancePage />,
      },
      {
        path: "egovernance",
        element: <EGovernancePage />,
      },
      {
        path: "industries",
        element: <ProductEngineeringPage />,
      },

      /* ── Product Landing Page & Platform Overview ───────────────── */
      {
        path: "products",
        element: <ProductsLandingPage />,
      },
      {
        path: "platforms",
        element: <ProductsLandingPage />,
      },
      {
        path: "all-products",
        element: <ProductsLandingPage />,
      },

      /* ── Product Routes (7 Dedicated Products) ───────────────────── */
      /* 1. People O */
      {
        path: "products/people-o",
        element: <PeopleOPage />,
      },
      {
        path: "people-o",
        element: <PeopleOPage />,
      },
      {
        path: "products/hrms-people-o",
        element: <PeopleOPage />,
      },
      {
        path: "hrms-people-o",
        element: <PeopleOPage />,
      },

      /* 2. Dravya O */
      {
        path: "products/dravya-o",
        element: <DravyaOPage />,
      },
      {
        path: "dravya-o",
        element: <DravyaOPage />,
      },
      {
        path: "dravya",
        element: <DravyaOPage />,
      },

      /* 3. Sales O */
      {
        path: "products/sales-o",
        element: <SalesOPage />,
      },
      {
        path: "sales-o",
        element: <SalesOPage />,
      },
      {
        path: "sales",
        element: <SalesOPage />,
      },

      /* 4. INO-O */
      {
        path: "products/ino-o",
        element: <InoOPage />,
      },
      {
        path: "ino-o",
        element: <InoOPage />,
      },
      {
        path: "ino",
        element: <InoOPage />,
      },

      /* 5. Task-O */
      {
        path: "products/task-o",
        element: <TaskOPage />,
      },
      {
        path: "task-o",
        element: <TaskOPage />,
      },
      {
        path: "pms-task-o",
        element: <Navigate to="/products/task-o" replace />,
      },

      /* 6. MeetaTime */
      {
        path: "products/meetatime",
        element: <MeetaTimePage />,
      },
      {
        path: "meetatime",
        element: <MeetaTimePage />,
      },
      {
        path: "meet-o",
        element: <Navigate to="/products/meetatime" replace />,
      },
      {
        path: "meet-o-board-management-system",
        element: <Navigate to="/products/meetatime" replace />,
      },

      /* 7. VIMS-O */
      {
        path: "products/vims-o",
        element: <VimsOPage />,
      },
      {
        path: "vims-o",
        element: <VimsOPage />,
      },
      {
        path: "vims",
        element: <VimsOPage />,
      },
      {
        path: "vehicle-tracking-system",
        element: <Navigate to="/products/vims-o" replace />,
      },
      {
        path: "attendance-tracking-system",
        element: <Navigate to="/products/people-o" replace />,
      },

      /* Resources section & dedicated pages */
      {
        path: "resources",
        element: <ResourcesPage />,
      },
      {
        path: "data",
        element: <Navigate to="/resources" replace />,
      },
      {
        path: "blog",
        element: <BlogPage />,
      },
      {
        path: "blog/:slug",
        element: <ResourceDetailPage kind="blog" />,
      },
      {
        path: "blogs",
        element: <Navigate to="/blog" replace />,
      },
      {
        path: "webinar",
        element: <WebinarPage />,
      },
      {
        path: "webinar/:slug",
        element: <ResourceDetailPage kind="webinar" />,
      },
      {
        path: "webinars",
        element: <Navigate to="/webinar" replace />,
      },
      {
        path: "webinars/:slug",
        element: <ResourceDetailPage kind="webinar" />,
      },
      /* Legacy Career paths redirected under Contact section */
      {
        path: "careers",
        element: <RedirectToContactCareers />,
      },
      {
        path: "careers/jobs",
        element: <RedirectToContactCareers subpath="/jobs" />,
      },
      {
        path: "careers/portal",
        element: <RedirectToContactCareers subpath="/portal" />,
      },
      {
        path: "careers/auth",
        element: <RedirectToContactCareers subpath="/auth" />,
      },
      {
        path: "careers/onboarding",
        element: <RedirectToContactCareers subpath="/onboarding" />,
      },
      {
        path: "careers/:slug",
        element: <RedirectToContactCareers />,
      },
      {
        path: "case-studies",
        element: <CaseStudiesPage />,
      },
      {
        path: "case-studies/:slug",
        element: <ResourceDetailPage kind="case-study" />,
      },
      {
        path: "case-study",
        element: <Navigate to="/case-studies" replace />,
      },
      {
        path: "press",
        element: <PressPage />,
      },
      {
        path: "white-papers",
        element: <WhitePapersPage />,
      },
      {
        path: "white-papers/:slug",
        element: <WhitePaperDetailPage />,
      },
      {
        path: "whitepapers",
        element: <Navigate to="/white-papers" replace />,
      },
      {
        path: "whitepapers/:slug",
        element: <WhitePaperDetailPage />,
      },
      {
        path: "press/:slug",
        element: <ResourceDetailPage kind="press" />,
      },
      {
        path: "press-release",
        element: <Navigate to="/press" replace />,
      },
      {
        path: "press-releases",
        element: <Navigate to="/press" replace />,
      },
      {
        path: "press-releases/:slug",
        element: <ResourceDetailPage kind="press" />,
      },

      {
        path: "privacy-policy",
        element: <PrivacyPolicyPage />,
      },

      {
        path: "terms-of-service",
        element: <TermsPage />,
      },
      {
        path: "terms-and-conditions",
        element: <TermsPage />,
      },

      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
];

export default AppRouter;
