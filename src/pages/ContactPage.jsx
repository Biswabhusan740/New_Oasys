import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ContactHero from "../components/contact/ContactHero";
import heroImage from '../assets/images/contact/image-16.png';
import ContactSection from "../components/contact/ContactSection";
import { GlobeSection } from "../components/contact/GlobeSection";
import { getContactPage } from "../store/website/websiteThunk";
import { useDispatch, useSelector } from "react-redux";

const defaultContactData = {
  hero: {
    image: heroImage,
    title: "Let's Start a",
    blueTitle: "Conversation",
    subTitle: "Talk with our team about your software projects, product ideas, or system integrations.",
  },
  contactSection: {},
  globeSection: {
    title: "Global Presence & Delivery Centers",
    subTitle: "Building reliable software for businesses and government programs around the world.",
  },
};

const ContactPage = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getContactPage());
  }, [dispatch]);

  const apiData = useSelector((state) => state?.website?.getcontactPageContentState?.data);
  const contactData =
    apiData && typeof apiData === "object" && !Array.isArray(apiData) && Object.keys(apiData).length > 0
      ? apiData
      : defaultContactData;

  return (
    <>
      <ContactHero
        image={contactData?.hero?.image || heroImage}
        title={contactData?.hero?.title || defaultContactData.hero.title}
        blueTitle={contactData?.hero?.blueTitle || defaultContactData.hero.blueTitle}
        subTitle={contactData?.hero?.subTitle || defaultContactData.hero.subTitle}
      />
      <ContactSection contactData={contactData?.contactSection} />

      {/* Dedicated Careers Section within Contact */}
      <section
        className="relative overflow-hidden py-20 border-y border-[#0085B8]/15"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 15% 20%, rgba(0, 187, 222, 0.12) 0%, transparent 60%), linear-gradient(180deg, #f8fafc 0%, #ffffff 55%, #efefef 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2A45] leading-tight"
              style={{ fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)" }}
            >
              Looking to Build India&apos;s Digital Future?
            </h2>
            <p
              className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed"
              style={{ fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)" }}
            >
              Browse our open engineering roles, learn how we hire, or sign in to your candidate portal.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <Link to="/contact/careers" className="oasys-cta oasys-cta--primary">
              <span>Explore Careers</span>
              <span className="circle" aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <GlobeSection
        title={contactData?.globeSection?.title || defaultContactData.globeSection.title}
        subTitle={contactData?.globeSection?.subTitle || defaultContactData.globeSection.subTitle}
        globalData={contactData?.globeSection}
      />
    </>
  );
};

export default ContactPage;