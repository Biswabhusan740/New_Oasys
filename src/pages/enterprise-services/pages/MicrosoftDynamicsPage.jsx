import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import { microsoftData } from "../data/platforms";

export function MicrosoftDynamicsPage() {
  return (
    <ErpPlatformTemplate
      data={microsoftData}
      heroTitleTop="Microsoft Dynamics 365 ERP"
      heroTitleAccent="Implementation, Migration & Support"
      heroPrimaryCta="Discuss Your Dynamics Requirements"
      platformsHeading="Choose the Right Dynamics 365 Setup"
      platformsCaption="Dynamics 365 Finance, Supply Chain Management & Business Central connected with Power Platform."
      challengesHeading="Common Business Problems We Solve"
      aiHeading="Intelligent Dynamics 365 Automation"
      industriesHeading="Industries We Support with Dynamics 365"
      faqSubtitle="Clear answers to common questions about Microsoft Dynamics 365 consulting, licensing, integration, and implementations."
      contactHeading="Discuss Your Dynamics 365 Requirements"
      contactSubtitle="Whether you are evaluating Dynamics 365 Finance & Operations, deploying Business Central, or connecting Power Platform, our specialists are ready to help."
      contactSelectLabel="Select Dynamics 365 Service *"
      contactServices={[
        "Dynamics 365 Finance & Supply Chain Implementation",
        "Dynamics 365 Business Central Deployment",
        "Legacy ERP to Dynamics 365 Migration",
        "Power Platform & Microsoft 365 Integration",
        "Managed Support & Optimization"
      ]}
      submitLabel="Submit Dynamics 365 Enquiry"
    />
  );
}

export default MicrosoftDynamicsPage;
