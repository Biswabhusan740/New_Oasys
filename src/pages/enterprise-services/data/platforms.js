import { images } from "./site";
const item = (title, body, meta) => ({ title, body, meta });
export const oracleData = {
  name: "Oracle ERP",
  eyebrow: "Oracle ERP \xB7 Consulting \xB7 Implementation \xB7 Migration \xB7 Support",
  title: "Oracle ERP Consulting, Implementation, Migration & Support Services",
  intro: "At Oasys, we shape Oracle ERP around how your business actually works. From planning and setup to daily support, we help you manage finance, purchasing, and projects with clear data and less manual work.",
  image: images.finance,
  imageAlt: "Business finance and operational analytics",
  accent: "#c74634",
  advantages: [
    item("Accounting Across Companies & Countries", "Manage multiple companies, currencies, and local accounting rules in one place while keeping group reporting consistent."),
    item("Intercompany Accounting", "Record, balance, and settle transactions between group companies automatically, cutting down manual reconciliation work."),
    item("Financial Controls & Risk Monitoring", "Set role-based access and approvals. With Oracle Risk Management and Compliance, spot conflicting permissions and keep clear audit trails."),
    item("Connected Project Financial Management", "Link project budgets, costs, billing, and revenue so managers and finance teams can track spending and catch overruns early."),
    item("Strategic Procurement & Supplier Management", "Manage sourcing, contracts, and purchasing in Oracle Fusion Cloud Procurement to guide spending toward approved suppliers and agreed rates.")
  ],
  platforms: [
    item("Oracle Fusion Cloud ERP", "Run accounting, purchasing, and project finances in Oracle\u2019s cloud ERP. Best for organizations that need consistent financial reporting across multiple entities. We help you pick and configure the right modules.", "Coverage: Financial management \xB7 Procurement \xB7 Project financial management \xB7 Risk and control requirements \xB7 Application selection"),
    item("Oracle NetSuite ERP", "Bring accounting, inventory, purchasing, and orders into one cloud system. Ideal for growing businesses that want tighter coordination across teams. We review your workflows and reporting needs before setup.", "Coverage: Accounting and reporting \xB7 Inventory management \xB7 Purchasing \xB7 Order management \xB7 Module selection"),
    item("Oracle E-Business Suite", "Connect finance, procurement, manufacturing, and supply chain operations. If you already run E-Business Suite, we help improve your setup, connect other apps, and plan upgrades or a cloud move.", "Coverage: Existing system assessment \xB7 Application configuration \xB7 Integrations \xB7 Upgrade planning \xB7 Migration readiness"),
    item("Deployment Planning", "Fusion Cloud ERP and NetSuite run in the cloud. E-Business Suite can run on your own servers or on Oracle Cloud Infrastructure. We help you compare setup, integration, and ongoing costs.", "Coverage: Deployment assessment \xB7 Infrastructure requirements \xB7 Access and backup planning \xB7 Maintenance responsibilities \xB7 Operating costs")
  ],
  challenges: [
    item("Disconnected Systems & Data Silos", "Finance, purchasing, and operations keep separate records. Connect their workflows so teams spend less time comparing spreadsheets and entering the same information twice."),
    item("Manual Processes & Delayed Approvals", "Invoices, purchase requests, and expenses wait in inboxes. Set clear approval routes so people know what needs their attention."),
    item("Slow Financial Closing & Reporting", "Month-end takes longer when balances, journals, and reports need repeated checks. Bring accounting tasks and outstanding items into clearer view."),
    item("Limited Cost & Cash Flow Visibility", "Unpaid invoices, upcoming payments, and project costs are difficult to track together. Give finance teams a clearer picture of cash commitments."),
    item("Complex Compliance Requirements", "Unclear access rights and missing approval records make reviews harder. Build controls and traceable records into everyday transactions.")
  ],
  services: [
    item("ERP Consulting & Readiness Assessment", "We review your processes, reporting needs, and current systems to agree on the right modules, priorities, and project scope.", "Coverage: Business Process Review \xB7 Fit-Gap Analysis \xB7 ERP Roadmap & Implementation Planning"),
    item("Oracle Fusion Cloud ERP Implementation", "We configure the application around your accounting structure, approval rules, and operating needs, with a rollout plan for each business unit.", "Coverage: Solution Design \xB7 Application Configuration \xB7 Multi-Entity & Multi-Country Rollouts"),
    item("Oracle ERP Migration & Modernization", "We plan the move from E-Business Suite or another ERP, reassess existing customizations, and check migrated records against agreed source totals.", "Coverage: Oracle E-Business Suite to Fusion Cloud \xB7 Legacy ERP Migration \xB7 Data Cleansing, Mapping & Validation"),
    item("Oracle ERP Integration", "We connect ERP with the applications and banking services your business relies on, with checks for failed transfers and missing records.", "Coverage: Oracle Application Integration \xB7 Third-Party Systems \xB7 Banking & Payment Integration"),
    item("ERP Extensions & Workflow Automation", "We use standard settings first, then add supported extensions, approval workflows, or reports where your business needs something more specific.", "Coverage: Approval Workflows \xB7 Business-Specific Extensions \xB7 Custom Reports & Dashboards"),
    item("Oracle ERP Managed Services & Support", "We help resolve application issues, investigate recurring problems, and test critical processes and integrations ahead of Oracle\u2019s quarterly updates.", "Coverage: Functional & Technical Support \xB7 Issue Resolution \xB7 Quarterly Update Readiness & Regression Testing"),
    item("ERP Health Checks & Optimization", "We examine unused features, recurring errors, and process bottlenecks to identify practical improvements in the system you already have.", "Coverage: Application Health Assessment \xB7 Process Optimization \xB7 Feature Adoption"),
    item("User Training & Change Management", "We train people using tasks they actually perform, from raising a purchase request to closing a period and prepare your internal support team.", "Coverage: Role-Based Training \xB7 User Adoption \xB7 Knowledge Transfer")
  ],
  capabilities: [
    item("Financial Management", "Manage daily accounting, supplier payments, customer collections, and period-end work in one financial system. Set up ledgers, currencies, and reporting structures to suit your business entities.", "Capabilities: General Ledger & Accounting \xB7 Payables & Receivables \xB7 Cash Management \xB7 Fixed Assets \xB7 Expenses \xB7 Revenue Management"),
    item("Procurement", "Manage the process from supplier selection to purchase orders, with clear buying rules and approval limits. Give employees an easier way to request purchases from approved suppliers.", "Capabilities: Supplier Management \xB7 Strategic Sourcing \xB7 Procurement Contracts \xB7 Purchasing \xB7 Self-Service Procurement"),
    item("Project Management", "Keep project plans, people, costs, and billing connected. Track committed and actual spend against budgets so project managers can address overruns earlier.", "Capabilities: Project Planning & Budgeting \xB7 Resource Management \xB7 Project Costing \xB7 Billing & Revenue \xB7 Project Assets"),
    item("Risk Management & Compliance", "Control access to financial information and identify conflicting responsibilities. Monitor selected transactions and retain evidence for internal reviews and audits.", "Capabilities: Access Controls \xB7 Segregation of Duties \xB7 Transaction Monitoring \xB7 Audit & Compliance Management")
  ],
  analytics: item("ERP Reporting & Analytics", "Give teams reports that answer everyday questions: What is overdue? Where is spending increasing? Which projects need attention? Configure reporting around agreed measures and access permissions.", "Capabilities: Financial Reporting \xB7 Operational Dashboards \xB7 KPI Monitoring"),
  ai: {
    intro: "Reduce routine checking and give teams more time for exceptions that need judgment. We help assess and configure relevant Oracle features while retaining the access controls and review steps your business needs.",
    items: [
      item("Invoice Processing & Matching", "Capture invoice details and match them against purchasing records, with exceptions directed to the right person for review."),
      item("Expense Automation", "Reduce receipt entry and check expense claims against configured policies before reimbursement."),
      item("Cash Forecasting", "Use financial data and available predictive features to assess expected cash movements and possible shortfalls."),
      item("Exception Detection", "Flag unusual transactions or control issues so teams can investigate the items that need attention."),
      item("AI-Assisted Insights", "Use supported summaries and explanations to investigate financial results, project changes, and outstanding work."),
      item("Embedded AI Agents", "Help users find answers and complete supported finance tasks within their assigned roles and configured workflows.")
    ]
  },
  outcomes: [
    item("Better Cash Flow Visibility", "Review receivables, payment obligations, and cash positions with less manual consolidation."),
    item("Stronger Spend Control", "Keep purchases within agreed approval limits and make off-contract spending easier to spot."),
    item("Fewer Manual Tasks", "Reduce duplicate entry across connected systems and automate routine transaction steps."),
    item("Improved Audit Readiness", "Keep approvals, access reviews, and transaction records easier to retrieve and explain."),
    item("Scalable Business Operations", "Add business units and extend processes using agreed accounting structures and operating standards.")
  ],
  approach: [
    item("Discover & Assess", "Review current processes, data quality, reporting needs, and the problems the project must solve."),
    item("Design & Plan", "Agree on scope, responsibilities, solution design, milestones, and rollout priorities with your business owners."),
    item("Configure & Integrate", "Set up the application, user roles, approval rules, and connections to other systems."),
    item("Migrate & Validate Data", "Clean and map agreed records, run trial loads, and reconcile results with the source systems."),
    item("Test & Train", "Test complete business scenarios, confirm user acceptance, and train teams on their daily tasks."),
    item("Go Live & Stabilize", "Follow an agreed cutover plan and provide focused support as teams complete their first transactions and reporting cycles."),
    item("Support & Improve", "Resolve issues, review adoption, and plan improvements and quarterly update testing after launch.")
  ],
  industries: [
    item("Manufacturing", "Connect material purchases, inventory, and production costs with finance through the relevant SCM integrations."),
    item("Retail & Distribution", "Bring purchasing, sales, inventory, and accounting information together to review costs, margins, and payment obligations."),
    item("Logistics & Transportation", "Connect operational billing data with supplier expenses and financial reporting to examine costs and revenue by service or business unit."),
    item("Professional Services", "Track project budgets, staff time, expenses, and billing to understand project profitability and outstanding revenue."),
    item("Financial Services", "Support entity-level accounting, expense control, reconciliations, and access reviews, with reporting configured to agreed requirements."),
    item("Public Sector & Education", "Manage budgets, procurement approvals, project expenditure, and reporting across departments and funding sources.")
  ],
  reasons: [
    item("Business-Focused Consulting", "We start with how your teams buy, pay, report, and manage projects, then define what the system needs to support."),
    item("Solutions Aligned with Your Processes", "We make full use of standard Oracle capabilities and assess specific gaps before recommending additional development."),
    item("Structured Project Delivery", "We agree on responsibilities, review points, and acceptance criteria so progress and pending decisions remain visible."),
    item("Connected Business Systems", "We plan how information moves between applications, who owns it, and how teams handle missing or incorrect records."),
    item("Dedicated Project Support", "We define support responsibilities, escalation routes, and handover requirements so your team knows where to turn for help.")
  ],
  faqs: [
    item("What Oracle ERP services does Oasys provide?", "Our services cover consulting, implementation, migration, integration, reporting, training, and ongoing application support. We agree on the modules, deliverables, and support responsibilities after reviewing your requirements."),
    item("How does Oracle Fusion Cloud ERP differ from Oracle E-Business Suite?", "Fusion Cloud ERP is delivered as a cloud subscription service with Oracle-managed updates. E-Business Suite is a separate application suite that can run on your infrastructure or a hosted environment. Moving from EBS to Fusion requires process design, configuration, and data migration; it is not simply a version upgrade."),
    item("Can we migrate our existing ERP to Oracle Fusion Cloud?", "Yes. The approach depends on your current application, data quality, integrations, and business scope. We identify which records to migrate, which history to retain separately, and which processes need to change before planning the move."),
    item("Can Oracle ERP integrate with our existing applications?", "Yes. Oracle ERP supports integration with Oracle and third-party applications using available APIs, integration services, and data exchange tools. We assess each connection for compatibility, security, data frequency, and error handling."),
    item("What training and support are available after go-live?", "Support can include initial stabilization, role-based guidance, issue resolution, and quarterly update testing. The service scope, support hours, response targets, and escalation process are agreed as part of the engagement.")
  ],
  contactTitle: "Let\u2019s Plan Your Oracle ERP Project",
  contactBody: "Tell us what you use today and what needs to work better. Whether you are considering Oracle ERP, planning a migration, or fixing an existing setup, we can help define the next steps."
};
export const microsoftData = {
  name: "Microsoft Dynamics 365 ERP",
  eyebrow: "Microsoft Dynamics 365 \xB7 ERP",
  title: "Microsoft Dynamics 365 ERP Consulting, Implementation, Migration & Support Services",
  intro: "Bring finance, purchasing, inventory, and operations together with Microsoft Dynamics 365 ERP. We help you pick the right apps, set up clear workflows, migrate your data, and train your team so everyone can work with confidence.",
  image: images.operations,
  imageAlt: "Operations professionals working in a warehouse",
  accent: "#3b75c3",
  advantages: [
    item("Familiar Microsoft 365 Tools", "Connect ERP workflows directly with Excel, Outlook, and Teams so people can work in tools they already know."),
    item("Connected Finance & Operations", "Link purchasing, stock movements, orders, and accounting in one system so teams can trace every transaction."),
    item("Application Selection That Fits Your Business", "Pick Business Central or full enterprise apps based on your needs. We confirm exact apps and licences before starting."),
    item("Extensions Through Microsoft Power Platform", "Use Power Apps, Power Automate, and Power BI to build simple custom apps, automate approvals, and create clear reports."),
    item("Copilot Assistance Within Business Processes", "Use Copilot to search records, summarize data, and speed up routine work, with human review built in.")
  ],
  platforms: [
    item("Dynamics 365 Business Central", "Connects accounting, sales, purchasing, inventory, and projects in one ERP. Ideal for small and midsize businesses. We help pick the right features and licence.", "Coverage: Financial management \xB7 Purchasing and inventory \xB7 Sales orders \xB7 Project accounting \xB7 Essentials and Premium licence selection"),
    item("Dynamics 365 Finance", "Manages accounting, budgets, cash flow, and reporting across multiple companies. Built for organizations with complex financial workflows.", "Coverage: General ledger \xB7 Receivables and payables \xB7 Cash management \xB7 Budgeting \xB7 Fixed assets \xB7 Financial reporting and consolidation"),
    item("Dynamics 365 Supply Chain Management", "Connects purchasing, inventory, warehouses, and production so teams can plan materials, track stock, and manage factory output.", "Coverage: Procurement \xB7 Demand and supply planning \xB7 Inventory and warehouses \xB7 Manufacturing \xB7 Asset maintenance"),
    item("Deployment & Licensing Selection", "We help choose the right apps, user licences, and hosting setup—whether Business Central online/on-premises or cloud-based Finance and Supply Chain Management.", "Coverage: Cloud and on-premises assessment \xB7 Application and user licensing \xB7 Feature availability \xB7 Infrastructure responsibilities \xB7 Ongoing cost planning")
  ],
  challenges: [
    item("Disconnected Systems & Data Silos", "Finance, sales and warehouse teams maintain separate records. Connect their processes so people can find the information they need without repeatedly comparing spreadsheets."),
    item("Manual Processes & Delayed Approvals", "Purchase requests and invoices wait in inboxes. Set clear approval routes, assign responsibilities and make pending work easier to track."),
    item("Slow Financial Closing & Reporting", "Month-end takes longer when balances and transactions need repeated checks. Organize accounting tasks and reports so teams can identify outstanding items earlier."),
    item("Limited Inventory & Cost Visibility", "Stock availability, purchase commitments and operating costs are difficult to review together. Give teams a clearer view of what is available, ordered and spent."),
    item("Growing Operational Complexity", "New locations, companies and product lines add more work. Establish consistent processes while allowing for the requirements of each business unit.")
  ],
  services: [
    item("ERP Consulting & Readiness Assessment", "Start with a clear view of what your business needs. We review current processes, identify gaps and help you choose between Business Central, Finance and Supply Chain Management.", "Coverage: Process review \xB7 Requirements workshops \xB7 Product comparison \xB7 Fit-gap assessment \xB7 Implementation roadmap"),
    item("Microsoft Dynamics 365 ERP Implementation", "Configure the selected applications around agreed workflows and controls. We define the scope, project responsibilities and acceptance criteria so your team can review progress at each stage.", "Coverage: Solution design \xB7 Application configuration \xB7 Approval workflows \xB7 Access roles \xB7 Company and location setup \xB7 Rollout planning"),
    item("ERP Migration & Modernization", "Plan a move from Dynamics NAV, Dynamics AX or another ERP system. We assess your current version, data and customizations before defining the migration path and go-live approach.", "Coverage: NAV to Business Central \xB7 AX modernization to Finance and Supply Chain Management \xB7 Legacy data migration \xB7 Data cleansing, mapping and validation"),
    item("ERP Integration Services", "Connect Microsoft ERP with the systems that support your business. We define which system owns each record, how information moves and how errors are handled.", "Coverage: Microsoft 365 \xB7 Power Platform \xB7 CRM applications \xB7 E-commerce \xB7 Banking and payment interfaces \xB7 Third-party business systems"),
    item("Extensions & Workflow Automation", "Address requirements that standard configuration does not cover. We assess supported extensions and focused development, with attention to maintenance and future updates.", "Coverage: Application extensions \xB7 Approval automation \xB7 Business rules \xB7 Document layouts \xB7 Operational reports"),
    item("Managed Services & ERP Support", "Keep users supported after launch with a defined support scope. We help investigate issues, review changes and prepare for Microsoft updates through agreed testing and release activities.", "Coverage: Functional and technical support \xB7 Issue resolution \xB7 Change requests \xB7 Release readiness \xB7 Regression testing \xB7 User guidance"),
    item("ERP Health Checks & Optimization", "Review an existing Dynamics 365 setup to understand where work is slowing down. We assess recurring issues and unused capabilities, then recommend practical improvements.", "Coverage: Configuration review \xB7 Process bottlenecks \xB7 Integration issues \xB7 Reporting improvements \xB7 Feature adoption"),
    item("Training & Change Management", "Help employees understand how their daily tasks will work in the new system. Training uses relevant business scenarios, with guidance for users, process owners and internal support teams.", "Coverage: Role-based training \xB7 User guides \xB7 Process walkthroughs \xB7 Adoption support \xB7 Knowledge transfer")
  ],
  capabilities: [
    item("Financial Management", "Bring accounting records, payment obligations and cash information into a structured process. Help finance teams review balances, investigate differences and prepare management reports.", "Capabilities: General ledger \xB7 Accounts payable and receivable \xB7 Cash and bank management \xB7 Fixed assets \xB7 Budgets \xB7 Consolidation"),
    item("Procurement & Supplier Management", "Track purchasing from the initial requirement through receipt and invoice processing. Set approval responsibilities and make supplier records and purchase commitments easier to review.", "Capabilities: Supplier records \xB7 Purchase orders \xB7 Approvals \xB7 Goods receipts \xB7 Invoice matching \xB7 Purchasing reports"),
    item("Inventory & Warehouse Management", "Understand where stock is held and how it moves. Configure inventory and warehouse processes around your locations, product characteristics and fulfilment requirements.", "Capabilities: Stock tracking \xB7 Batch or serial traceability \xB7 Replenishment \xB7 Transfers \xB7 Picking and put-away \xB7 Order fulfilment"),
    item("Manufacturing & Production Planning", "Connect material requirements, production orders and costs. We assess production complexity to determine whether Business Central Premium or Supply Chain Management is the better fit.", "Capabilities: Bills of materials \xB7 Material planning \xB7 Production orders \xB7 Capacity planning \xB7 Production costing"),
    item("Sales & Order Management", "Keep order details, stock availability and invoicing connected. Give sales and operations teams a consistent process for handling customer orders through delivery and billing.", "Capabilities: Quotations \xB7 Pricing \xB7 Sales orders \xB7 Shipment processing \xB7 Invoicing \xB7 Returns"),
    item("Project Management & Accounting", "Track project budgets, recorded work and costs to understand financial progress. Review billing and margins using the capabilities of your selected application.", "Capabilities: Project budgets \xB7 Resource planning \xB7 Time and expenses \xB7 Project costs \xB7 Billing"),
    item("Financial Controls & Localization", "Set permissions, approval limits and traceable transaction records around your responsibilities. We assess local accounting and tax configuration needs during solution design.", "Capabilities: Role-based access \xB7 Approval controls \xB7 Audit records \xB7 Local reporting \xB7 India localization"),
    item("Reporting & Business Intelligence", "Give each team reports that support its decisions. Combine application reporting with Power BI where needed, with clear definitions for figures and refresh schedules.", "Capabilities: Financial statements \xB7 Operational reports \xB7 Management dashboards \xB7 KPIs \xB7 Power BI integration")
  ],
  ai: {
    intro: "We help you select useful automation and AI features based on the work your teams actually do. Availability varies by application, region, language, release and licence; some features may be in preview.",
    items: [
      item("Invoice Processing Assistance", "Use supported Business Central AI features to assist with invoice details and matching. Route exceptions to the right person for review."),
      item("Bank Reconciliation Assistance", "Use Business Central Copilot to suggest matches between bank transactions and ledger entries. Finance users review the suggestions before completing reconciliation."),
      item("Demand & Inventory Forecasting", "Use available forecasting capabilities to support replenishment and planning. Review predictions alongside current demand, supplier constraints and business knowledge."),
      item("Workflow & Approval Automation", "Route requests, send reminders and trigger routine actions with configured workflows or Power Automate."),
      item("Copilot Search & Analysis", "Use supported Copilot tools to find records and assist with analysis. Check the underlying data before making decisions."),
      item("Agents for Selected Business Tasks", "Assess available agents for suitable tasks. Define permissions, review points and exception handling before use.")
    ]
  },
  outcomes: [
    item("Clearer Financial Visibility", "Bring balances, receivables, payables and cash commitments into reports that help managers understand the business position."),
    item("Better Control Over Stock & Spending", "Review stock levels and purchase commitments together to support buying decisions and identify avoidable spending."),
    item("Less Repeated Manual Work", "Reduce duplicate entry through connected processes and direct routine approvals to the responsible people."),
    item("Better Prepared for Reviews & Audits", "Keep transaction histories, supporting records and approvals easier to find when finance teams or auditors need them."),
    item("Processes That Support Growth", "Use agreed templates and controls when adding locations, entities or users, while reviewing the needs of each rollout.")
  ],
  approach: oracleData.approach,
  industries: [
    item("Manufacturing", "Connect material purchasing, stock, production planning and cost tracking. Assess shop-floor and specialist manufacturing requirements during solution design."),
    item("Retail & Distribution", "Support purchasing, replenishment, warehouse operations and order fulfilment. Connect e-commerce or point-of-sale systems where required."),
    item("Logistics & Transportation", "Bring financial management, procurement and asset-related costs into view. Assess connections to transport and logistics applications."),
    item("Professional Services", "Track project budgets, time, expenses and billing. Select the right project capabilities for how your organization delivers and charges for work."),
    item("Financial Services", "Support internal accounting, purchasing, expenses and management reporting. Define integrations with specialist financial platforms."),
    item("Public Sector & Education", "Assess budgeting, purchasing, asset tracking and reporting requirements. Identify specialist administrative systems and additional functionality.")
  ],
  reasons: [
    item("Business Processes Come First", "We start with how your teams work, the problems they face and the results they need. These findings guide the solution scope."),
    item("Standard Capabilities Before Custom Development", "We assess what the selected application already supports. Where a gap remains, we explain the extension options and maintenance implications."),
    item("Clear Responsibilities & Project Reviews", "We define deliverables, owners and review points so your team can understand progress, resolve questions and make informed decisions."),
    item("Attention to Data & Integrations", "We treat data quality and system connections as core project work. Migration checks and integration testing help establish reliable business records."),
    item("A Defined Plan for Ongoing Support", "We agree how users will raise issues, how priorities will be handled and when additional changes need assessment.")
  ],
  faqs: [
    item("Which is right for us: Business Central or Finance and Supply Chain Management?", "Business Central is often a fit when you need connected accounting and operations in one application. Finance and Supply Chain Management suit more complex requirements. The choice depends on your processes, company structure, reporting and integrations, as well as size and budget."),
    item("What is the difference between Microsoft ERP and CRM?", "ERP manages activities such as accounting, purchasing, inventory and production. CRM manages customer relationships, sales opportunities and service. A sales team can win an opportunity in CRM, then pass the order to ERP for stock fulfilment and invoicing through an integration."),
    item("Can we migrate from Dynamics NAV, Dynamics AX or another ERP?", "Yes. A migration can be planned after assessing your existing version, customizations and data. NAV migrations generally lead to Business Central, while AX modernization typically involves Finance and Supply Chain Management."),
    item("Does Microsoft ERP support Indian accounting and tax requirements?", "Business Central offers India localization with functionality including GST, TDS, TCS and e-invoicing. The applicable configuration, reporting and integrations must be checked against your business requirements."),
    item("What support is available after go-live?", "Support can cover user questions, functional and technical issues, approved changes and update preparation. We agree service scope, support hours, escalation routes and responsibilities before the transition to ongoing support.")
  ],
  contactTitle: "Let\u2019s Plan Your Microsoft ERP Project",
  contactBody: "Whether you are selecting your first ERP, modernizing Dynamics NAV or AX, or improving an existing Dynamics 365 system, start with a clear assessment of your requirements. Tell us about your current software, the processes you want to improve and your planned timeline."
};

export const zohoData = {
  name: "Zoho ERP",
  eyebrow: "Zoho ERP \xB7 Zoho One \xB7 Implementation \xB7 Integration \xB7 Support",
  title: "Zoho ERP Consulting, Implementation, Integration & Support Services",
  intro: "Oasys configures and connects Zoho Finance, Inventory, CRM, People, and Analytics into a unified cloud ERP tailored to how your teams work.",
  image: images.office,
  imageAlt: "Modern enterprise operations powered by Zoho ERP",
  accent: "#0085B8",
  advantages: [
    item("Unified Cloud Business Suite", "Connect accounting, inventory, purchasing, sales, and HR in one connected Zoho workspace without juggling separate tools."),
    item("Fast Rollout & Adoption", "Clean cloud interfaces and role-based dashboards help finance, sales, and operations teams adopt new workflows quickly."),
    item("GST & Indian Compliance Ready", "Built-in support for GST invoicing, e-way bills, TDS, and audit-ready financial reporting tailored for Indian businesses."),
    item("Custom Workflows with Zoho Creator", "Extend standard Zoho apps with custom approval flows, portals, and automated triggers without complex infrastructure."),
    item("Live Cross-Department Reporting", "Bring sales, inventory, and cash flow metrics into Zoho Analytics for clear management visibility.")
  ],
  platforms: [
    item("Zoho Finance Plus", "Unifies Zoho Books, Inventory, Expense, Billing, and Checkout so finance, stock, and order fulfillment stay synchronized."),
    item("Zoho One", "An all-in-one operating system connecting CRM, Finance, HR, Projects, and Support across departments under one license."),
    item("Zoho Creator & Custom Apps", "Low-code custom applications, vendor portals, and industry-specific modules integrated directly with your Zoho data."),
    item("Zoho Analytics & BI", "Cross-app dashboards combining finance, sales pipeline, warehouse stock, and team productivity in real time.")
  ],
  challenges: [
    item("Disconnected Spreadsheets & Apps", "Teams tracking invoices, stock, and customer orders in separate files create delays and reconciliation errors."),
    item("Manual Approval Bottlenecks", "Purchase orders, expense claims, and discounts stall when approvals happen over email or chat."),
    item("Limited Multi-Warehouse Visibility", "Growing distributors and manufacturers struggle to track stock levels across locations in real time."),
    item("Slow Month-End Closing", "Manual GST matching and bank reconciliation slow down financial reporting and compliance."),
    item("Gaps Between Sales & Finance", "Orders closed in CRM are re-entered manually into accounting and warehouse systems.")
  ],
  services: [
    item("Zoho ERP Consulting & Roadmap", "We review your workflows across finance, inventory, sales, and HR to map the right Zoho apps and rollout plan."),
    item("Zoho Books & Finance Setup", "Complete chart of accounts, GST configuration, bank feeds, automated invoicing, and multi-branch accounting setup."),
    item("Zoho Inventory & Order Management", "Multi-warehouse stock tracking, barcode/serial workflows, purchase orders, and automated fulfillment rules."),
    item("Zoho CRM & ERP Integration", "Connect Zoho CRM, Zoho Books, Zoho Inventory, payment gateways, shipping carriers, and third-party portals via APIs."),
    item("Custom Zoho Creator Extensions", "Build custom approval portals, field-service apps, and specialized reports tailored to your business rules."),
    item("Data Migration & Managed Support", "Clean migration from Tally, Excel, or legacy ERPs, followed by user training and ongoing functional support.")
  ],
  capabilities: [
    item("Finance & Accounting", "General ledger, GST filing, accounts payable/receivable, bank reconciliation, and multi-currency billing."),
    item("Inventory & Warehousing", "Real-time stock levels, batch/serial tracking, reorder alerts, and multi-warehouse transfers."),
    item("Procurement & Vendors", "Vendor portals, purchase requests, three-way matching, and automated bill approvals."),
    item("Sales & CRM Pipeline", "Lead-to-order tracking, automated quotes, recurring subscriptions, and customer self-service portals."),
    item("HR & Payroll", "Employee onboarding, attendance, leave management, expense claims, and compliant payroll."),
    item("Project & Time Tracking", "Project budgets, timesheets, task milestones, and client billing in one connected workspace."),
    item("Workflow Automation", "Automated email alerts, webhook triggers, Deluge scripts, and multi-level approval rules."),
    item("Business Intelligence", "Scheduled management reports, cash flow forecasts, and live executive dashboards.")
  ],
  ai: {
    intro: "Practical automation and AI-assisted insights across your Zoho workspace to reduce manual data entry and surface issues early.",
    items: [
      item("Automated Bill & Receipt Scanning", "Extract vendor invoice details automatically and route bills for approval with minimal manual typing."),
      item("Smart Anomaly & Cash Alerts", "Flag unusual expenses, overdue receivables, and low-stock risks before they disrupt operations."),
      item("Guided Workflow Automation", "Trigger automatic stock reservations, dispatch notices, and payment reminders as orders progress.")
    ]
  },
  outcomes: [
    item("Faster Order-to-Cash Cycles", "Sync quotes, sales orders, stock dispatch, and invoicing automatically without duplicate entry."),
    item("Accurate Multi-Location Inventory", "Know exact stock availability across warehouses and branches before promising delivery dates."),
    item("Audit-Ready Financial Control", "Maintain clear approval trails, GST records, and role-based permissions across finance teams.")
  ],
  approach: [
    item("Discovery & Process Mapping", "Review existing Tally/Excel workflows, reporting needs, and team roles to define clear scope."),
    item("Configuration & Customization", "Set up Zoho apps, GST rules, approval flows, and Zoho Creator extensions around your operations."),
    item("Data Migration & Integration", "Import clean masters and opening balances, then connect CRM, banking, and shipping tools."),
    item("Training, Launch & Support", "Train department users on real tasks and provide ongoing post-launch support and enhancements.")
  ],
  industries: [
    item("Manufacturing & Distribution", "Connect raw material purchasing, production tracking, multi-warehouse stock, and GST billing."),
    item("Retail & E-Commerce", "Sync online orders, POS billing, warehouse inventory, and automated shipping updates."),
    item("Professional & IT Services", "Unify client CRM, project milestones, timesheets, expense tracking, and recurring invoicing."),
    item("Healthcare & Pharma", "Manage batch/expiry inventory, supplier compliance, and multi-clinic financial reporting."),
    item("Logistics & Warehousing", "Track consignments, warehouse capacity, vendor bills, and client billing in one place.")
  ],
  reasons: [
    item("End-to-End ERP Expertise", "Oasys brings 14+ years of enterprise ERP and integration experience to every Zoho rollout."),
    item("Clean Tally & Legacy Migration", "Structured data cleanup and reconciliation so opening balances and masters are accurate from day one."),
    item("Custom API & Portal Integrations", "Connect Zoho smoothly with your existing websites, payment gateways, and third-party software."),
    item("Dedicated Ongoing Support", "Structured post-go-live SLA, user training, and continuous workflow improvements as you grow.")
  ],
  faqs: [
    item("Is Zoho ERP suitable for growing mid-sized businesses?", "Yes. Zoho Finance Plus and Zoho One scale cleanly from growing teams to multi-branch enterprises, covering accounting, inventory, CRM, HR, and custom apps."),
    item("Can Oasys migrate our data from Tally or Excel to Zoho Books & Inventory?", "Yes. We clean, map, and migrate your chart of accounts, customer/vendor masters, item catalogs, and opening balances with full reconciliation checks."),
    item("Does Zoho ERP support Indian GST, e-invoicing, and TDS?", "Yes. Zoho Books includes built-in support for GST returns, e-invoicing, e-way bills, and TDS compliance."),
    item("Can Zoho be customized for our specific approval and industry workflows?", "Yes. Using Zoho Deluge workflows and Zoho Creator, we build custom approvals, vendor portals, and industry reports tailored to your processes."),
    item("What post-implementation support does Oasys provide?", "We provide user training, troubleshooting, API monitoring, report updates, and ongoing functional support after launch.")
  ],
  contactTitle: "Discuss Your Zoho ERP Requirements",
  contactBody: "Whether you are moving from Tally and spreadsheets or connecting Zoho Books, Inventory, CRM, and Creator, our team can help plan and deliver your rollout."
};
