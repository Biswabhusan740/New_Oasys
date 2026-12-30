import React, { useEffect } from "react";
import Hero from "../components/Hero";
import WhoWeAreSection from "../components/about/Ourstory";
import MissionVision from "../components/about/MissionVision";
import CoreValuesOrbit from "../components/about/CoreValuesOrbit";
import { useDispatch, useSelector } from "react-redux";
import { aboutPage } from "../store/website/websiteThunk";
import { JourneyTimeline } from "../components/about/JourneyTimeline/JourneyTimeline";

const defaultOverviewData = {
  hero: {
    headline: "Engineering Scalable Enterprise Architecture",
    accent: "Built for Institutional Scale",
    subcopy: "OASYS partners with governments and global institutions to architect mission-critical systems with speed, security, and sovereign technology.",
    videoUrl: "/assets/video/about-hero.mp4",
    aboutVideoHeight: "75vh",
  },
  ourStory: {
    heading: "Our",
    accent: "Story",
    subcopy: "OASYS partners with governments and enterprises to design and build the systems that hold up under real operational weight.",
  },
  coreValues: {
    heading: "Our Core",
    subheading: "Values",
    subcopy: "The engineering principles that guide our institutional systems and client commitments.",
  },
  journey: {
    title: "14+ Years of Engineering Growth",
  },
};

const Overview = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(aboutPage());
  }, [dispatch]);

  const apiData = useSelector((state) => state?.website?.aboutContentState?.data);
  const loading = useSelector((state) => state?.website?.aboutContentState?.loading);

  const overviewData =
    apiData && typeof apiData === "object" && !Array.isArray(apiData) && Object.keys(apiData).length > 0
      ? apiData
      : defaultOverviewData;

  return (
    <>
      <div style={{ "--font-hero-line-height": "1.18" }}>
        <Hero
          videoSrc={overviewData?.hero?.videoUrl || "/assets/video/about-hero.mp4"}
          fallbackSrc="/assets/video/about-hero.mp4"
          videoHeight={overviewData?.hero?.aboutVideoHeight || "70vh"}
          headline={overviewData?.hero?.headline || defaultOverviewData.hero.headline}
          accentText={overviewData?.hero?.accent || defaultOverviewData.hero.accent}
        />
      </div>
      <WhoWeAreSection overviewData={overviewData} />
      <MissionVision overviewData={overviewData} />
      <CoreValuesOrbit overviewData={overviewData} />
      <JourneyTimeline overviewData={overviewData} />
    </>
  );
};

export default Overview;
 