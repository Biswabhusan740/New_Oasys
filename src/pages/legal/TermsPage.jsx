import { Fragment } from "react";
import LegalLayout from "./LegalLayout";

function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pp-inline-link">
      {children}
    </a>
  );
}

const Mail = ({ subject }) => (
  <a
    href={`mailto:media@oasystspl.com${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`}
    className="pp-inline-link"
  >
    media@oasystspl.com
  </a>
);

const Phone = () => (
  <a href="tel:+916742300178" className="pp-inline-link">
    +91 674 2300178
  </a>
);

const Offices = () => (
  <div className="pp-address-grid">
    <div>
      <p className="pp-address-subhead">Registered Office</p>
      <p>
        Plot No. M-33, 2nd Floor,
        <br />
        Samanta Vihar, Nalco Square,
        <br />
        Bhubaneswar, Khordha,
        <br />
        Odisha &ndash; 751017, India.
      </p>
    </div>
    <div>
      <p className="pp-address-subhead">Corporate Office</p>
      <p>
        Block-B, Ground Floor, Fortune Tower,
        <br />
        Near XIMB, Bhubaneswar, Khordha,
        <br />
        Odisha &ndash; 751013, India.
      </p>
    </div>
  </div>
);

/* Each section is a list of blocks: ["p", text] · ["ul", [items]] · ["node", JSX] */
const RAW = [
  [
    "scope",
    "Scope and Application",
    [
      ["p", "Our website provides information and online facilities relating to:"],
      [
        "ul",
        [
          "Corporate information and business activities.",
          "Technology consulting and IT services.",
          "Government and enterprise technology solutions.",
          "Software products and applications.",
          "Industry solutions and capabilities.",
          "Case studies, publications and downloadable resources.",
          "Business enquiries and consultation requests.",
          "Career opportunities and recruitment.",
          "Website chatbot and interactive features.",
          "News, events and company updates.",
        ],
      ],
      ["p", "These Terms govern the use of our corporate website."],
      [
        "p",
        "Separately executed contracts, service agreements, tender documents, work orders, licensing agreements, non-disclosure agreements and product-specific terms govern the respective commercial or contractual relationships.",
      ],
      [
        "p",
        "Where a conflict arises between these Terms and a separately executed agreement concerning a particular engagement, the applicable agreement will prevail for that engagement.",
      ],
    ],
  ],
  [
    "eligibility-authority",
    "Eligibility and Authority",
    [
      ["p", "You may access and use our website for lawful purposes, subject to applicable legal requirements."],
      [
        "p",
        "Where you enter into a binding transaction or agreement through any facility made available by Oasys, you must have the legal capacity and authority required to do so.",
      ],
      [
        "p",
        "If you act on behalf of a company, government department, institution or another organisation, you must have the appropriate authority to provide information or make representations on its behalf.",
      ],
      [
        "p",
        "Individuals who are not legally competent to enter into a contract must obtain appropriate parent or lawful guardian involvement where required.",
      ],
    ],
  ],
  [
    "permitted-use",
    "Permitted Use of the Website",
    [
      ["p", "You may use our website to:"],
      [
        "ul",
        [
          "Explore our company, products and services.",
          "Evaluate potential business engagements.",
          "Request information, consultations or demonstrations.",
          "Access and download publicly available resources.",
          "Apply for advertised employment opportunities.",
          "Interact with authorised website features.",
          "Share publicly available information in accordance with these Terms.",
        ],
      ],
      [
        "p",
        "You agree to use the website responsibly, lawfully and in a manner that respects the rights of Oasys and other users.",
      ],
    ],
  ],
  [
    "prohibited-activities",
    "Prohibited Activities",
    [
      [
        "p",
        "You must not engage in activities that compromise the security, integrity, availability or lawful operation of our website.",
      ],
      ["p", "Prohibited activities include:"],
      [
        "ul",
        [
          "Accessing restricted systems, databases, accounts or information without authorisation.",
          "Introducing malware, viruses, malicious scripts or harmful files.",
          "Attempting to disrupt website functionality or interfere with other users.",
          "Circumventing security measures, access controls or authentication mechanisms.",
          "Conducting unauthorised security testing or vulnerability scanning.",
          "Using automated tools to overload the website or bypass access restrictions.",
          "Extracting protected information or restricted content without permission.",
          "Submitting false, fraudulent, misleading, defamatory or unlawful information.",
          "Impersonating another individual, organisation or Oasys representative.",
          "Misrepresenting your relationship with Oasys.",
          "Uploading or transmitting information that infringes intellectual property, confidentiality or privacy rights.",
          "Attempting to manipulate the website chatbot into revealing restricted information or bypassing safeguards.",
          "Using website content, trademarks or branding to imply an unauthorised endorsement.",
          "Using the website for activities prohibited under applicable law.",
        ],
      ],
      ["p", "This section does not restrict activities expressly permitted or protected by applicable law."],
    ],
  ],
  [
    "products-services",
    "Products, Services and Business Information",
    [
      [
        "p",
        "Information published on our website about our products, services, technologies, solutions and capabilities is provided for general informational purposes.",
      ],
      [
        "p",
        "The availability, suitability, specifications, implementation requirements and commercial terms of any product or service may vary depending on:",
      ],
      [
        "ul",
        [
          "Business requirements.",
          "Technical feasibility.",
          "Project scope.",
          "Infrastructure and integration requirements.",
          "Regulatory requirements.",
          "Resource availability.",
          "Commercial and contractual arrangements.",
        ],
      ],
      [
        "p",
        "Submitting an enquiry, requesting a demonstration, downloading a resource or communicating with our chatbot does not independently establish a client relationship or create a binding obligation to provide services.",
      ],
      [
        "p",
        "Any commercial engagement is subject to the relevant proposal, approval, agreement, purchase order, work order or other applicable contractual documentation.",
      ],
    ],
  ],
  [
    "client-agreements",
    "Client Agreements and Government Projects",
    [
      [
        "p",
        "Oasys provides technology services and solutions to government organisations, public sector undertakings, enterprises and other institutions.",
      ],
      ["p", "Information presented on our website does not amend or supersede the terms of any existing client engagement."],
      ["p", "Where applicable, separately executed agreements and procurement documents determine:"],
      [
        "ul",
        [
          "Project scope and deliverables.",
          "Commercial terms and payment obligations.",
          "Implementation and delivery schedules.",
          "Service-level commitments.",
          "Acceptance and performance criteria.",
          "Intellectual property ownership.",
          "Confidentiality obligations.",
          "Data protection requirements.",
          "Maintenance and support.",
          "Warranties and liability.",
          "Dispute resolution procedures.",
        ],
      ],
      [
        "p",
        "For government and public sector engagements, the relevant tender documentation, work orders, procurement conditions and executed agreements will govern the engagement.",
      ],
    ],
  ],
  [
    "intellectual-property",
    "Intellectual Property Rights",
    [
      [
        "p",
        "Unless otherwise indicated, the content available on this website is owned by Oasys or used under permission, licence or another lawful arrangement.",
      ],
      ["p", "Protected materials may include:"],
      [
        "ul",
        [
          "Website text and written content.",
          "Logos and brand identities.",
          "Product names and trademarks.",
          "Graphics, illustrations and icons.",
          "Website designs and layouts.",
          "Photographs, videos and animations.",
          "Software interfaces and demonstrations.",
          "Brochures and corporate presentations.",
          "White papers and research publications.",
          "Case studies and technical documentation.",
          "Proprietary frameworks and methodologies.",
        ],
      ],
      ["p", "These materials are protected by applicable copyright, trademark and other intellectual property laws."],
      [
        "p",
        "Access to this website does not transfer ownership of any intellectual property or grant any licence beyond the permissions expressly described in these Terms.",
      ],
      [
        "p",
        "All third-party trademarks, names, logos and other intellectual property remain the property of their respective rights holders.",
      ],
    ],
  ],
  [
    "downloadable-resources",
    "Downloadable Resources and Content Sharing",
    [
      [
        "p",
        "Oasys may make certain brochures, white papers, case studies, reports, publications and other resources available for download.",
      ],
      ["p", "Unless a resource contains separate restrictions, you may:"],
      [
        "ul",
        [
          "Download publicly available Oasys resources for personal or internal business reference.",
          "Share complete and unchanged copies with colleagues, clients and professional networks.",
          "Share publicly available resources through digital or public channels with appropriate attribution to Oasys.",
          "Link directly to publicly available website pages and resources.",
        ],
      ],
      ["p", "These permissions are subject to the following conditions:"],
      [
        "ul",
        [
          "The original content must remain unchanged.",
          "Copyright notices, branding and attribution must remain intact.",
          "The resource must not be presented as your own work.",
          "Sharing must not imply an unauthorised partnership, certification or endorsement.",
          "The resource must not be sold or commercially repackaged without permission.",
          "Any resource-specific restrictions must be respected.",
        ],
      ],
      ["p", "This permission applies only to materials that Oasys is legally entitled to authorise for redistribution."],
      [
        "p",
        "Unless permitted by applicable law or authorised in writing, you may not modify, reproduce individual creative assets, translate, republish, resell or create derivative commercial materials from protected website content.",
      ],
      [
        "node",
        <p>
          For content reuse or licensing requests, contact <Mail />.
        </p>,
      ],
    ],
  ],
  [
    "client-names-logos",
    "Client Names, Government References and Third-Party Logos",
    [
      [
        "p",
        "Our website may display the names, logos, trademarks and references of clients, government departments, public sector organisations, technology providers and business partners.",
      ],
      ["p", "These materials remain the property of their respective owners."],
      ["p", "Their appearance on the website does not independently establish or imply:"],
      [
        "ul",
        [
          "Government approval or endorsement.",
          "Official authorisation beyond the relevant engagement.",
          "An exclusive business relationship.",
          "An ongoing contractual relationship.",
          "Ownership of third-party intellectual property.",
          "A partnership or certification beyond the scope expressly stated.",
        ],
      ],
      [
        "p",
        "Visitors must not independently reproduce or use third-party logos, government emblems, official symbols or protected marks obtained from our website without the necessary legal authority or permission.",
      ],
    ],
  ],
  [
    "case-studies-outcomes",
    "Case Studies, Testimonials and Project Outcomes",
    [
      [
        "p",
        "Case studies, testimonials, project descriptions, performance figures and implementation examples published on our website relate to specific engagements or circumstances.",
      ],
      ["p", "Actual outcomes may vary depending on factors such as:"],
      [
        "ul",
        [
          "Project scope.",
          "Organisational readiness.",
          "Existing technology infrastructure.",
          "Data quality and availability.",
          "Implementation requirements.",
          "User adoption.",
          "Regulatory and operational conditions.",
        ],
      ],
      ["p", "Previous project performance does not guarantee similar results for future engagements."],
      [
        "p",
        "Any commitments regarding performance, savings, delivery timelines, efficiency improvements or measurable business outcomes must be confirmed through the relevant contractual documentation.",
      ],
    ],
  ],
  [
    "enquiries-submissions",
    "Business Enquiries and User Submissions",
    [
      [
        "p",
        "When submitting information through our website, you are responsible for ensuring that the information is:",
      ],
      [
        "ul",
        [
          "Accurate and relevant.",
          "Lawfully obtained.",
          "Provided with appropriate authority.",
          "Free from unlawful, harmful or infringing content.",
        ],
      ],
      ["p", "You retain ownership of the information and materials you submit."],
      [
        "p",
        "You authorise Oasys to receive, store, review and use submitted materials to the extent reasonably necessary to respond to your request, assess your application or provide the requested website functionality, subject to applicable law and our Privacy Policy.",
      ],
      [
        "p",
        "Please do not submit confidential project documents, restricted government information, proprietary source code, passwords or sensitive information through general enquiry forms or the chatbot.",
      ],
      [
        "p",
        "Where confidential information is necessary, contact us to arrange an appropriate communication channel and confidentiality agreement, where required.",
      ],
      [
        "p",
        "Submitting information through a general website form does not, by itself, establish a non-disclosure agreement.",
      ],
    ],
  ],
  [
    "recruitment-careers",
    "Recruitment and Career Opportunities",
    [
      [
        "p",
        "Our website may provide information about employment opportunities, internships and recruitment activities.",
      ],
      ["p", "By submitting an application, you confirm that:"],
      [
        "ul",
        [
          "The information provided is accurate to the best of your knowledge.",
          "You are authorised to submit the relevant documents.",
          "Your application does not infringe another person's rights.",
          "You understand that application information will be handled in accordance with our Privacy Policy.",
        ],
      ],
      ["p", "Submitting a CV or job application does not guarantee:"],
      ["ul", ["An interview.", "Shortlisting.", "Selection.", "Employment.", "A particular salary or employment condition."]],
      [
        "p",
        "Oasys may update, suspend or withdraw advertised vacancies according to business requirements and applicable law.",
      ],
      [
        "p",
        "Any employment relationship is governed by the applicable offer letter, employment agreement and company policies.",
      ],
      ["p", "The handling of recruitment information is explained in our Privacy Policy."],
    ],
  ],
  [
    "ai-chatbot",
    "Artificial Intelligence and Website Chatbot",
    [
      [
        "p",
        "Our website may include an AI-enabled chatbot designed to assist users with information about Oasys, its products and services.",
      ],
      [
        "p",
        "The chatbot may provide automated responses based on available information and may request contact details for follow-up communication.",
      ],
      ["p", "You acknowledge that automated responses may occasionally contain:"],
      [
        "ul",
        [
          "Inaccurate information.",
          "Incomplete information.",
          "Outdated information.",
          "Misinterpretations of questions or requirements.",
        ],
      ],
      ["p", "Chatbot responses do not constitute:"],
      [
        "ul",
        [
          "Binding commercial quotations.",
          "Contractual commitments.",
          "Official project proposals.",
          "Employment offers.",
          "Professional or regulatory advice.",
          "Guaranteed project outcomes.",
          "Official approvals or certifications.",
        ],
      ],
      [
        "p",
        "You should verify information that is material to your business, technical or procurement decisions with an authorised Oasys representative.",
      ],
      [
        "p",
        "You must not use the chatbot to attempt to obtain restricted information, manipulate its safeguards, disrupt its functionality or submit unlawful content.",
      ],
      ["p", "Information provided through the chatbot is handled in accordance with our Privacy Policy."],
    ],
  ],
  [
    "privacy-personal-information",
    "Privacy and Personal Information",
    [
      [
        "p",
        "The collection, use, storage, protection and disclosure of personal information through our website are explained in our Privacy Policy.",
      ],
      [
        "p",
        "The Privacy Policy covers website enquiries, recruitment applications, marketing subscriptions, chatbot interactions, analytics technologies and associated activities.",
      ],
      [
        "p",
        "Acceptance of these Terms does not independently constitute consent to optional marketing communications or other personal data processing that requires separate consent.",
      ],
      [
        "p",
        "You are responsible for ensuring that any personal information belonging to another individual is shared with appropriate authority.",
      ],
    ],
  ],
  [
    "third-party-websites",
    "Third-Party Websites and Services",
    [
      [
        "p",
        "Our website may contain links to third-party websites, social media platforms, external resources, software providers and other online services.",
      ],
      [
        "p",
        "These external platforms operate independently and are governed by their respective terms, privacy policies and practices.",
      ],
      ["p", "Oasys does not control their independent content, availability, security or operations."],
      [
        "p",
        "The inclusion of a third-party link does not automatically constitute an endorsement, recommendation or guarantee by Oasys.",
      ],
      [
        "p",
        "We encourage you to review the relevant third-party terms and privacy notices before accessing their services or submitting information.",
      ],
      ["p", "Relevant resources include:"],
      [
        "node",
        <ul className="pp-list">
          <li>
            <ExtLink href="https://policies.google.com/terms">Google Terms of Service</ExtLink>
          </li>
          <li>
            <ExtLink href="https://policies.google.com/privacy">Google Privacy Policy</ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.whatsapp.com/legal/terms-of-service">WhatsApp Terms of Service</ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.linkedin.com/legal/user-agreement">LinkedIn User Agreement</ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.youtube.com/t/terms">YouTube Terms of Service</ExtLink>
          </li>
        </ul>,
      ],
      ["p", "These third-party terms apply according to your use of the respective platforms."],
    ],
  ],
  [
    "accuracy-availability",
    "Website Accuracy and Availability",
    [
      ["p", "We take reasonable care when preparing and publishing website information."],
      [
        "p",
        "However, we do not guarantee that all website content will always be complete, accurate, current or free from errors.",
      ],
      [
        "p",
        "Product descriptions, service information, technical specifications, industry insights and other published content may be updated periodically.",
      ],
      ["p", "We may modify, suspend or remove website content and functionality to accommodate:"],
      [
        "ul",
        [
          "Technical improvements.",
          "Website maintenance.",
          "Security requirements.",
          "Business changes.",
          "Regulatory obligations.",
          "Circumstances beyond our reasonable control.",
        ],
      ],
      [
        "p",
        "Temporary interruptions may occur due to maintenance, infrastructure issues, connectivity problems or third-party service disruptions.",
      ],
      [
        "p",
        "Website availability does not constitute a contractual service-level commitment unless expressly stated in a separate agreement.",
      ],
    ],
  ],
  [
    "disclaimer-of-warranties",
    "Disclaimer of Warranties",
    [
      [
        "p",
        "To the extent permitted by applicable law, the website and its publicly available content are provided on an “as is” and “as available” basis.",
      ],
      ["p", "Oasys does not provide an independent website warranty that:"],
      [
        "ul",
        [
          "The website will operate continuously or without interruption.",
          "All website information will be free from errors.",
          "Every technical issue will be corrected immediately.",
          "Website content will meet every user's individual requirements.",
          "Downloadable resources will be compatible with every device or system.",
          "General website information will be suitable for a particular commercial decision.",
        ],
      ],
      [
        "p",
        "Users should independently evaluate information relevant to their business, technical, procurement or investment decisions.",
      ],
      [
        "p",
        "Nothing in this section excludes any warranty, responsibility or protection that cannot lawfully be excluded.",
      ],
      ["p", "Warranties relating to contracted products and services are governed by their applicable agreements."],
    ],
  ],
  [
    "limitation-of-liability",
    "Limitation of Liability",
    [
      [
        "p",
        "To the fullest extent permitted by applicable law, Oasys will not be liable for indirect, incidental, special or consequential losses arising from the use of, or inability to access, the website.",
      ],
      ["p", "Such losses may include:"],
      [
        "ul",
        [
          "Loss of profits.",
          "Loss of anticipated savings.",
          "Loss of business opportunities.",
          "Business interruption.",
          "Indirect losses resulting from reliance on general website information.",
        ],
      ],
      [
        "p",
        "Nothing in these Terms excludes or limits liability for fraud, wilful misconduct or any other liability that cannot lawfully be excluded or limited.",
      ],
      ["p", "These Terms do not remove any mandatory statutory rights or remedies available to users."],
      [
        "p",
        "Liability arising from contracted services, software products, implementation projects and commercial engagements is governed by the relevant executed agreement and applicable law.",
      ],
    ],
  ],
  [
    "security-reporting",
    "Website Security and Reporting Concerns",
    [
      ["p", "We take reasonable measures to maintain the security and integrity of our website."],
      [
        "p",
        "If you identify a suspected security issue, unauthorised use of the Oasys brand, fraudulent communication or another website-related concern, please report it to:",
      ],
      [
        "node",
        <p>
          <strong>Email:</strong> <Mail subject="Website concern" />
        </p>,
      ],
      [
        "p",
        "Please provide a clear description of the concern without including passwords, sensitive personal information or confidential records.",
      ],
      [
        "p",
        "Reporting a security concern does not authorise independent testing, access to restricted information or interference with our systems.",
      ],
      [
        "p",
        "Where appropriate, we may investigate suspected misuse and cooperate with competent authorities in accordance with applicable law.",
      ],
    ],
  ],
  [
    "restriction-suspension",
    "Restriction or Suspension of Access",
    [
      ["p", "We may restrict or suspend access to all or part of the website where reasonably necessary to:"],
      [
        "ul",
        [
          "Address a breach of these Terms.",
          "Protect users or information systems.",
          "Prevent fraudulent or unlawful activity.",
          "Respond to security threats.",
          "Comply with legal or regulatory requirements.",
          "Maintain website functionality.",
        ],
      ],
      [
        "p",
        "Restrictions imposed under these website Terms do not independently amend rights or obligations under separately executed agreements.",
      ],
    ],
  ],
  [
    "events-beyond-control",
    "Events Beyond Our Reasonable Control",
    [
      [
        "p",
        "Website access or functionality may be affected by circumstances beyond our reasonable control, including natural disasters, network failures, power interruptions, government restrictions, infrastructure disruptions and third-party service outages.",
      ],
      [
        "p",
        "To the extent permitted by applicable law, Oasys will not be responsible for website delays or interruptions caused by such circumstances where reasonable precautions and applicable obligations have been observed.",
      ],
      ["p", "Any force majeure provisions applicable to contracted services will be governed by the relevant agreement."],
    ],
  ],
  [
    "governing-law",
    "Governing Law and Jurisdiction",
    [
      ["p", "These Terms are governed by and interpreted in accordance with the laws of India."],
      [
        "p",
        "Subject to applicable law, mandatory statutory rights and the jurisdiction of competent regulatory authorities, courts of competent jurisdiction in Bhubaneswar, Odisha, India, shall have exclusive jurisdiction over disputes arising from these website Terms.",
      ],
      [
        "p",
        "Nothing in these Terms prevents an individual from approaching a competent consumer forum, statutory authority or other forum where such a right is provided under applicable law.",
      ],
      [
        "p",
        "Disputes arising from separately executed commercial or service agreements remain subject to the dispute resolution provisions of those agreements.",
      ],
    ],
  ],
  [
    "severability",
    "Severability",
    [
      [
        "p",
        "If any provision of these Terms is determined to be invalid, unlawful or unenforceable by a competent authority, that provision will be ineffective only to the extent necessary.",
      ],
      ["p", "The remaining provisions will continue to apply to the extent permitted by law."],
    ],
  ],
  [
    "no-waiver",
    "No Waiver",
    [
      [
        "p",
        "A delay or failure by Oasys to exercise any right available under these Terms does not automatically constitute a waiver of that right.",
      ],
      ["p", "Any waiver applies only to the specific circumstances for which it is granted."],
    ],
  ],
  [
    "changes-to-terms",
    "Changes to These Terms",
    [
      ["p", "We may revise these Terms to reflect changes in:"],
      [
        "ul",
        [
          "Website features and functionality.",
          "Products and services.",
          "Business operations.",
          "Technology and security requirements.",
          "Applicable laws and regulations.",
        ],
      ],
      ["p", "Updated Terms will be published on this page with a revised date."],
      ["p", "Changes will apply prospectively and will not retrospectively amend separately executed agreements."],
      ["p", "Where applicable law requires additional notice or acceptance, we will follow those requirements."],
      ["p", "We encourage visitors to review this page periodically."],
    ],
  ],
  [
    "queries-grievances",
    "Queries and Grievances",
    [
      [
        "p",
        "If you have a question, complaint or concern regarding these Terms, website content, intellectual property or website functionality, please contact our designated representative.",
      ],
      [
        "node",
        <address className="pp-address">
          <p>
            <strong>Designated Contact Person:</strong> Subrat Swain
          </p>
          <p>
            <strong>Email:</strong> <Mail />
          </p>
          <p>
            <strong>Telephone:</strong> <Phone />
          </p>
        </address>,
      ],
      [
        "p",
        "For concerns relating to personal information, please refer to the grievance redressal section of our Privacy Policy.",
      ],
    ],
  ],
  [
    "contact-us",
    "Contact Us",
    [
      [
        "node",
        <address className="pp-address">
          <p className="pp-address-org">Oasys Tech Solutions Private Limited</p>
          <p>
            <strong>Corporate Identity Number (CIN):</strong> U72200OR2012PTC015400
          </p>
          <p>
            <strong>Website:</strong> <ExtLink href="https://www.oasystspl.com">www.oasystspl.com</ExtLink>
          </p>
          <p>
            <strong>Email:</strong> <Mail />
          </p>
          <p>
            <strong>Telephone:</strong> <Phone />
          </p>
          <Offices />
        </address>,
      ],
    ],
  ],
];

const renderBlock = ([type, val], i) => {
  if (type === "p") return <p key={i}>{val}</p>;
  if (type === "ul")
    return (
      <ul className="pp-list" key={i}>
        {val.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  return <Fragment key={i}>{val}</Fragment>;
};

const SECTIONS = RAW.map(([id, title, blocks], i) => ({
  id,
  num: String(i + 1).padStart(2, "0"),
  title,
  content: <>{blocks.map(renderBlock)}</>,
}));

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      crumb="Terms and Conditions"
      effective="1 September 2026"
      updated="30 December 2026"
      sections={SECTIONS}
      docTitle="Terms and Conditions | OASYS Tech Solutions"
      description="Terms and Conditions governing the use of the Oasys Tech Solutions Private Limited website, downloadable resources, chatbot and online facilities."
      intro={
        <>
          <p>Welcome to Oasys Tech Solutions Private Limited.</p>
          <p>
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of{" "}
            <ExtLink href="https://www.oasystspl.com">www.oasystspl.com</ExtLink>, its associated
            subdomains, website content, downloadable resources and online facilities operated by
            Oasys Tech Solutions Private Limited (&ldquo;Oasys&rdquo;, &ldquo;Company&rdquo;,
            &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), unless separate terms
            expressly apply.
          </p>
          <p>
            The terms &ldquo;you&rdquo;, &ldquo;your&rdquo;, &ldquo;user&rdquo; and
            &ldquo;visitor&rdquo; refer to any individual or organisation accessing or using our
            website.
          </p>
          <p>
            Please read these Terms carefully before using our website. If you do not agree with
            these Terms, please discontinue your use of the website.
          </p>
        </>
      }
    />
  );
}
