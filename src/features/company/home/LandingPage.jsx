import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Services from "./components/Sevices";
import CareersHero from "./components/CareerSec";
import BlogSec from "./components/BlogSec";
import StickyCustomerSuccess from "./components/customerSuccess/StickyCustomerSuccess";
import { NewOfferingSection } from "./components/NewOfferingSection";
import { AuroraBackground } from "./components/aurora-background";
import HomeTrustShowcase from "./components/HomeTrustShowcase";
import { DeploymentJourney } from "./components/DeploymentJourney";
import { useSelector } from "react-redux";
import { getSection } from "@/services/content/pageContent";
import page_home from "@/content/pages/company/home.json";

const heroAction = getSection(page_home, "home-hero-actions").actions[0];

const defaultHero = {
  headlineMain: "Institutional Technology Architecture.",
  headlineAccent: "Sovereign Engineering.",
  subcopyMain: "OASYS architects and deploys mission-critical enterprise systems, sovereign AI infrastructure, and public-sector platforms engineered for national scale and decades of reliable operation.",
  subcopySub: "",
  videoUrl: "/assets/video/backvideo.mp4",
};

const LandingPage = () => {
  const LandingData = useSelector((state) => state?.website?.landingContentState?.data);

  const heroData = (LandingData && typeof LandingData === "object" && !Array.isArray(LandingData) && LandingData.hero)
    ? LandingData.hero
    : defaultHero;

  const videoSrc = heroData?.videoUrl || "/assets/video/backvideo.mp4";

  return (
    <>
      <Hero
        videoSrc={videoSrc}
        fallbackSrc="/assets/video/backvideo.mp4"
        headline={heroData?.headlineMain || defaultHero.headlineMain}
        accentText={heroData?.headlineAccent || defaultHero.headlineAccent}
        subcopy={(heroData?.subcopyMain || defaultHero.subcopyMain) + (heroData?.subcopySub || "")}
        selectData={(state) =>
          state?.websiteReducer?.productList?.data?.products
        }
       
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={heroAction.href} className="oasys-cta oasys-cta--primary">
            <span>{heroAction.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M7 17L17 7M17 7H8M17 7V16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </Hero>
      {LandingData?.deploymentJourney && (
        <DeploymentJourney data={LandingData?.deploymentJourney} />
      )}
      {LandingData?.services ? (
        <Services data={LandingData?.services} />
      ) : (
        <Services />
      )}
      {LandingData?.offerings && (
        <AuroraBackground>
          <NewOfferingSection data={LandingData?.offerings} />
        </AuroraBackground>
      )}
      <HomeTrustShowcase />
      {LandingData?.customerSuccess && (
        <StickyCustomerSuccess data={LandingData?.customerSuccess} />
      )}
      {LandingData?.blogs && (
        <BlogSec data={LandingData?.blogs} />
      )}
      {LandingData?.careersHero && (
        <CareersHero data={LandingData?.careersHero} />
      )}
    </>
  );
};
export default LandingPage;
