import React, { useEffect } from "react";
import Hero from "../components/Hero";
import { leadershipManagement } from "../store/website/websiteThunk";
import { useDispatch, useSelector } from "react-redux";
import HowWeThink from "../components/about/leadershipmanagement/HowWeThink";
import DecisionFramework from "../components/about/leadershipmanagement/DecisionFramework";
import FinalCTA from "../components/about/leadershipmanagement/FinalCTA";
import { LeadershipGallery } from "../components/about/leadershipmanagement/newLeaderShipGallery/LeadershipGallery";

const defaultLeadershipData = {
  hero: {
    headline: "Leadership Guided by Engineering Rigor",
    accent: "Vision Built on Delivery",
    subcopy: "Meet the executive team and architects steering OASYS enterprise deployments, sovereign platforms, and frontier engineering.",
    videoUrl: "/assets/video/about-hero.mp4",
    videoHeight: "75vh",
  },
  leadershipGallery: {},
  howWeThink: {
    title: "How We",
    blueTitle: "Think",
    subTitle: "Our core principles of architectural sovereignty, performance guarantees, and zero-compromise engineering.",
  },
  decisionFramework: {
    title: "Our Decision",
    blueTitle: "Framework",
    subTitle: "How we balance velocity, enterprise compliance, and technological depth.",
  },
  finalCta: {
    title: "Build the Future with",
    blueTitle: "OASYS",
    subTitle: "Connect with our executive leadership team to explore strategic technology partnerships.",
    buttonText: "Schedule Executive Briefing",
    secondaryButtonText: "Explore Platforms",
    buttonLink: "/contact",
    secondaryButtonLink: "/platforms",
  },
};

const LeaderShipManagement = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(leadershipManagement());
  }, [dispatch]);

  const apiData = useSelector((state) => state?.website?.leadershipContentState?.data);
  const overviewData =
    apiData && typeof apiData === "object" && !Array.isArray(apiData) && Object.keys(apiData).length > 0
      ? apiData
      : defaultLeadershipData;

  return (
    <>
      <Hero
        videoSrc={overviewData?.hero?.videoUrl || "/assets/video/about-hero.mp4"}
        fallbackSrc="/assets/video/about-hero.mp4"
        videoHeight={overviewData?.hero?.videoHeight || "75vh"}
        headline={overviewData?.hero?.headline || defaultLeadershipData.hero.headline}
        accentText={overviewData?.hero?.accent || defaultLeadershipData.hero.accent}
        subcopy={overviewData?.hero?.subcopy || defaultLeadershipData.hero.subcopy}
      />
      <main className="bg-background">
        <LeadershipGallery data={overviewData?.leadershipGallery} />
      </main>
      <HowWeThink
        title={`${overviewData?.howWeThink?.title || defaultLeadershipData.howWeThink.title} ${overviewData?.howWeThink?.blueTitle || ""}`}
        blueTitle=""
        subTitle={overviewData?.howWeThink?.subTitle || defaultLeadershipData.howWeThink.subTitle}
        data={overviewData?.howWeThink}
      />
      <DecisionFramework
        title={overviewData?.decisionFramework?.title || defaultLeadershipData.decisionFramework.title}
        blueTitle={overviewData?.decisionFramework?.blueTitle || defaultLeadershipData.decisionFramework.blueTitle}
        subTitle={overviewData?.decisionFramework?.subTitle || defaultLeadershipData.decisionFramework.subTitle}
        data={overviewData?.decisionFramework}
      />
      <FinalCTA
        title={overviewData?.finalCta?.title || defaultLeadershipData.finalCta.title}
        blueTitle={overviewData?.finalCta?.blueTitle || defaultLeadershipData.finalCta.blueTitle}
        subTitle={overviewData?.finalCta?.subTitle || defaultLeadershipData.finalCta.subTitle}
        ctaButton1={overviewData?.finalCta?.buttonText || defaultLeadershipData.finalCta.buttonText}
        ctaButton2={overviewData?.finalCta?.secondaryButtonText || defaultLeadershipData.finalCta.secondaryButtonText}
        ctaButton1link={overviewData?.finalCta?.buttonLink || defaultLeadershipData.finalCta.buttonLink}
        ctaButton2link={overviewData?.finalCta?.secondaryButtonLink || defaultLeadershipData.finalCta.secondaryButtonLink}
      />
    </>
  );
};

export default LeaderShipManagement;