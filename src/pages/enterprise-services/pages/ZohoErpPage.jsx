import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import { zohoData } from "../data/platforms";

export function ZohoErpPage() {
  return (
    <ErpPlatformTemplate
      data={zohoData}
      heroTitleTop="Zoho ERP Consulting"
      heroTitleAccent="Implementation, Integration & Support"
      heroPrimaryCta="Discuss Your Zoho Requirements"
      platformsHeading="Which Zoho Suite Fits Your Operations?"
      platformsCaption="Zoho Finance Plus, Zoho One & Zoho Creator configured for connected cloud operations."
      challengesHeading="Common Business Challenges We Solve"
      aiHeading="Smart Zoho Workflow Automation"
      industriesHeading="Industries We Support with Zoho ERP"
      faqSubtitle="Clear answers to common questions about Zoho Books, Zoho Inventory, Zoho One, migration, and support."
      contactHeading="Discuss Your Zoho ERP Requirements"
      contactSubtitle="Whether you are migrating from Tally and spreadsheets or scaling across Zoho Finance, Inventory, CRM, and Creator, our specialists are ready to help."
      contactSelectLabel="Select Zoho Service *"
      contactServices={[
        "Zoho Books & Finance Plus Setup",
        "Zoho One Full-Suite Implementation",
        "Zoho Inventory & Order Management",
        "Tally / Legacy ERP to Zoho Migration",
        "Custom Zoho Creator & API Integration",
        "Managed Support & Optimization"
      ]}
      submitLabel="Submit Zoho Enquiry"
    />
  );
}

export default ZohoErpPage;
