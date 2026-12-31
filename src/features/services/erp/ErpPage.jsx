import "../enterprise.css";
import "../components/OasysConsultationSection";
import "./components/ErpImplementationExperience";
import { Hero } from "./sections/ErpHero";
import { StatBar } from "./sections/ErpStatBar";
import { NarrativeSection } from "./sections/ErpNarrativeSection";
import { ServicesSection } from "./sections/ErpServicesSection";
import { PlatformsSection } from "./sections/ErpPlatformsSection";
import { ModulesSection } from "./sections/ErpModulesSection";
import { IntegrationSection } from "./sections/ErpIntegrationSection";
import { ProcessSection } from "./sections/ErpProcessSection";
import { IndustriesSection } from "./sections/ErpIndustriesSection";
import { CasesSection } from "./sections/ErpCasesSection";
import { WhySection } from "./sections/ErpWhySection";
import { DataControlSection } from "./sections/ErpDataControlSection";
import { FaqSection } from "./sections/ErpFaqSection";
import { ContactSection } from "./sections/ErpContactSection";

export function ErpPage() {
  return (
    <>
      <Hero />
      <StatBar />
      <NarrativeSection />
      <ServicesSection />
      <PlatformsSection />
      <ModulesSection />
      <IntegrationSection />
      <ProcessSection />
      <IndustriesSection />
      <CasesSection />
      <WhySection />
      <DataControlSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
export default ErpPage;
