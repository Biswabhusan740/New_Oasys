import ErpPlatformTemplate from "../components/ErpPlatformTemplate";
import { images } from "../data/site";

const item = (title, body) => ({ title, body });

const odooData = {
  name: "Odoo ERP",
  eyebrow: "Odoo ERP \xB7 Community & Enterprise \xB7 Implementation \xB7 Support",
  title: "Odoo ERP Implementation, Customization & Support Services",
  intro:
    "Oasys sets up, customizes, and integrates Odoo Community and Enterprise apps for accounting, inventory, manufacturing, sales, and HR in one connected workspace.",
  image: images.operations,
  imageAlt: "Odoo ERP operational management",
  accent: "#0085B8",
  advantages: [
    item(
      "Start Small & Grow Anytime",
      "Start with the apps you need today—accounting, CRM, inventory, or manufacturing—and turn on new modules as your team grows."
    ),
    item(
      "Manage Multiple Companies & Warehouses",
      "Run multiple companies, branches, and warehouses in one system with automatic intercompany records."
    ),
    item(
      "Lower Total Cost",
      "Get full ERP features without expensive per-user fees, so your whole team can use the system."
    ),
    item(
      "Automated Stock & Production",
      "Automate reorder rules, bills of materials (BoM), work orders, and inventory costing (FIFO, LIFO, AVCO) with full tracking."
    ),
    item(
      "Easy to Customize & Connect",
      "Adapt workflows with Odoo Studio or custom Python code, and connect easily to websites, marketplaces, and hardware."
    )
  ],
  challenges: [
    item(
      "Disconnected Tools",
      "Spreadsheets, separate billing apps, and standalone stock tools that don't talk to each other, causing manual re-entry and mistakes."
    ),
    item(
      "Inaccurate Stock Counts",
      "Mismatched stock numbers across stores and warehouses leading to delayed deliveries and unhappy customers."
    ),
    item(
      "Slow Manual Accounting",
      "Hours spent matching bank statements, purchase orders, and supplier bills across separate systems."
    ),
    item(
      "High Legacy Licensing Costs",
      "Expensive per-seat fees that force businesses to restrict system access to only a few staff."
    ),
    item(
      "Hard-to-Change Legacy Software",
      "Rigid old systems that struggle to keep up with new tax rules or custom factory workflows."
    )
  ],
  services: [
    item(
      "Odoo Consulting & Fit-Gap Review",
      "We review your workflows and compare them to standard Odoo features to see what works out of the box and what needs tailoring."
    ),
    item(
      "Odoo Setup & Configuration",
      "Full installation, app setup, user permissions, and local tax configuration for Odoo Community or Enterprise."
    ),
    item(
      "Custom Apps & Integrations",
      "Build custom Odoo modules and connect your system to payment gateways, online stores, and third-party software."
    ),
    item(
      "Data Migration & Checking",
      "Clean and move your accounts, customers, products, and open balances from old systems into Odoo safely."
    ),
    item(
      "User Training & Onboarding",
      "Practical, hands-on training for finance, sales, warehouse, and factory teams so everyone feels confident on day one."
    ),
    item(
      "24/7 Odoo Support & Maintenance",
      "Ongoing technical help, speed tuning, security updates, and a dedicated support desk for your team."
    )
  ],
  capabilities: [
    item(
      "Odoo Invoicing & Financial Accounting",
      "Automatic bank feeds, local tax support, double-entry bookkeeping, asset tracking, and live profit-and-loss reports."
    ),
    item(
      "Inventory & Warehouse Operations",
      "Real-time stock tracking, barcode scanning, multi-warehouse transfers, drop-shipping, and batch or serial tracking."
    ),
    item(
      "Manufacturing & Quality Control (MRP)",
      "Schedule production visually, manage multi-level bills of materials, track machine capacity, and run quality checks."
    ),
    item(
      "Sales, CRM & Point of Sale",
      "Track leads, build quick quotes, give customers a self-service portal, collect e-signatures, and run touchscreen POS checkouts."
    ),
    item(
      "HR, Payroll & Employee Lifecycle",
      "Keep all employee records, biometric attendance, leave requests, reviews, and payroll calculations in one place."
    )
  ],
  outcomes: [
    item("99.8% Inventory Accuracy", "Live stock tracking eliminates surprise shortages and recounting."),
    item("60% Faster Month-End Close", "Automatic bank matching and journal entries save days at period close."),
    item("One Shared Source of Truth", "Sales, purchasing, finance, and warehouse teams all see the same live numbers."),
    item("Lower Software Costs", "Save up to 70% on ongoing licence costs compared to traditional ERP suites.")
  ],
  approach: [
    item("Scope & Discover", "Review your current workflows, pain points, data, and project goals."),
    item("Design & Structure", "Set up your chart of accounts, warehouses, product rules, and user access."),
    item("Configure & Customize", "Configure Odoo apps, connect hardware or APIs, and add custom workflows."),
    item("Load Data & Test", "Import your records and run full team testing before going live."),
    item("Launch & Support", "Switch over smoothly, support your team at launch, and provide ongoing SLA help.")
  ],
  industries: [
    item("Manufacturing & Job Shops", "Track bills of materials, shop-floor work orders, quality checks, and raw material stock."),
    item("Retail & Multi-Store POS", "Sync touchscreen store checkouts, barcode inventory, loyalty, and central accounting."),
    item("Distribution & Warehousing", "Manage multi-warehouse transfers, batch/serial tracking, and automated supplier reorders."),
    item("Service Businesses", "Connect CRM quotes, project timesheets, expenses, and recurring client invoicing.")
  ],
  reasons: [
    item("Community & Enterprise Expertise", "We implement and support both Odoo Community and Odoo Enterprise based on your budget and goals."),
    item("Clean Data Migration", "Accurate cleanup and reconciliation of accounts, stock masters, and opening balances."),
    item("Custom Integrations", "Connect Odoo cleanly with payment gateways, e-commerce storefronts, and biometric devices.")
  ],
  faqs: [
    item(
      "What is the difference between Odoo Community and Odoo Enterprise?",
      "Odoo Community is free open-source software with core business apps. Odoo Enterprise adds the mobile barcode app, full mobile layout, automatic bank sync, advanced accounting, and Odoo Studio. Oasys sets up and supports both."
    ),
    item(
      "Can Odoo be hosted on our private cloud servers?",
      "Yes. Odoo can run on Odoo.sh, AWS, Azure, Google Cloud, or your own servers. Oasys handles server setup, backups, and security."
    ),
    item(
      "Can Odoo integrate with our existing website or eCommerce store?",
      "Yes. Odoo has built-in eCommerce and connects easily with Shopify, WooCommerce, Magento, Amazon, and custom websites."
    ),
    item(
      "How long does a typical Odoo implementation take?",
      "Most projects take 4 to 12 weeks, depending on how many modules you need and how much data needs to be moved."
    )
  ],
  contactTitle: "Discuss Your Odoo ERP Requirements",
  contactBody:
    "Whether you are launching Odoo Community or Enterprise, migrating from spreadsheets, or adding custom modules, our team is ready to help."
};

export function OdooErpPage() {
  return (
    <ErpPlatformTemplate
      data={odooData}
      heroTitleTop="Odoo ERP Consulting"
      heroTitleAccent="Implementation, Customization & Support"
      heroPrimaryCta="Discuss Your Odoo Requirements"
      challengesHeading="Common Business Challenges We Solve"
      industriesHeading="Industries We Support with Odoo ERP"
      faqSubtitle="Clear answers to common questions about Odoo Community, Odoo Enterprise, hosting, and timelines."
      contactHeading="Discuss Your Odoo ERP Requirements"
      contactSubtitle="Whether you are launching Odoo Community or Enterprise, migrating from spreadsheets, or building custom modules, our specialists are ready to help."
      contactSelectLabel="Select Odoo Service *"
      contactServices={[
        "Odoo Consulting & Fit-Gap Review",
        "Odoo Setup & Configuration",
        "Custom Apps & API Integrations",
        "Legacy Data Migration to Odoo",
        "24/7 Odoo Support & Maintenance"
      ]}
      submitLabel="Submit Odoo Enquiry"
    />
  );
}

export default OdooErpPage;
