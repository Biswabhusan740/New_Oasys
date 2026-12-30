import { Link } from "react-router-dom";
import LegalLayout from "./LegalLayout";
import "./privacyPolicy.css";

function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="pp-inline-link">
      {children}
    </a>
  );
}

const RETENTION_ROWS = [
  ["Business enquiries", "For enquiry handling, relevant follow-ups and associated business requirements."],
  ["Recruitment information", "For application assessment and permitted consideration for future opportunities."],
  ["Marketing information", "Until consent is withdrawn, the information is no longer required or continued retention is otherwise legally permitted."],
  ["Chatbot information", "For responding to requests, managing enquiries and resolving relevant technical issues."],
  ["Website analytics", "According to the applicable analytics configuration and provider retention settings."],
  ["Security and technical logs", "For security, incident investigation and applicable statutory retention requirements."],
  ["Consent and opt-out records", "For demonstrating consent, respecting preferences and meeting applicable legal obligations."],
];

const SECTIONS = [
  {
    id: "scope",
    num: "01",
    title: "Scope of This Privacy Policy",
    content: (
      <>
        <p>This Privacy Policy applies to individuals who:</p>
        <ul className="pp-list">
          <li>Visit or browse our website.</li>
          <li>Submit business enquiries or consultation requests.</li>
          <li>Request information about our products and services.</li>
          <li>Download brochures, white papers, case studies or other resources.</li>
          <li>Subscribe to newsletters or marketing communications.</li>
          <li>Apply for employment, internships or other career opportunities.</li>
          <li>Interact with our website chatbot.</li>
          <li>Contact us through communication channels provided on our website.</li>
        </ul>
        <p>
          This policy governs personal information collected through our corporate website and
          associated activities.
        </p>
        <p>
          Personal information processed by Oasys on behalf of government departments, public sector
          undertakings, enterprises or other clients through contracted projects, software
          applications and technology solutions is governed by the relevant contractual obligations,
          project-specific privacy notices and applicable laws.
        </p>
        <p>
          Where a separate product-specific privacy policy applies, that policy will govern the
          relevant product or service.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    num: "02",
    title: "Information We Collect",
    content: (
      <>
        <p>
          The information we collect depends on how you interact with our website and the services
          you request.
        </p>

        <h3 className="pp-subheading">2.1 Business Enquiries and Contact Information</h3>
        <p>
          When you submit an enquiry, request a consultation or communicate with us, we may collect:
        </p>
        <ul className="pp-list">
          <li>Full name.</li>
          <li>Email address.</li>
          <li>Mobile or telephone number.</li>
          <li>Company or organisation name.</li>
          <li>Product or service of interest.</li>
          <li>Business requirements.</li>
          <li>Messages, enquiries and other information voluntarily provided.</li>
        </ul>
        <p>
          We use this information to understand your requirements, respond to your enquiry and
          facilitate relevant business communication.
        </p>

        <h3 className="pp-subheading">2.2 Recruitment and Career Information</h3>
        <p>
          When you apply for a position or submit your curriculum vitae (CV), we may collect:
        </p>
        <ul className="pp-list">
          <li>Full name.</li>
          <li>Email address.</li>
          <li>Contact number.</li>
          <li>Resume or CV.</li>
          <li>Educational qualifications.</li>
          <li>Professional experience.</li>
          <li>Skills and certifications.</li>
          <li>Employment history.</li>
          <li>Other information voluntarily included in your application.</li>
        </ul>
        <p>We request applicants to provide only information relevant to the recruitment process.</p>
        <p>
          Please avoid including unnecessary government identification numbers, financial
          information, medical records or other sensitive personal information in your initial
          application.
        </p>

        <h3 className="pp-subheading">2.3 Marketing and Subscription Information</h3>
        <p>
          When you subscribe to our communications or provide marketing consent, we may collect:
        </p>
        <ul className="pp-list">
          <li>Name.</li>
          <li>Email address.</li>
          <li>Mobile number.</li>
          <li>Communication preferences.</li>
          <li>Subscription and consent information.</li>
        </ul>
        <p>We use this information to deliver communications through the channels you have selected.</p>

        <h3 className="pp-subheading">2.4 Chatbot Interactions</h3>
        <p>When you interact with our website chatbot, we may process:</p>
        <ul className="pp-list">
          <li>Questions and messages submitted by you.</li>
          <li>Name and contact details voluntarily provided.</li>
          <li>Product or service preferences.</li>
          <li>Business requirements.</li>
          <li>Information required to respond to your request or arrange follow-up communication.</li>
        </ul>
        <p>
          Contact details submitted through the chatbot may be recorded in our website database and
          Customer Relationship Management (CRM) system.
        </p>

        <h3 className="pp-subheading">2.5 Technical and Website Usage Information</h3>
        <p>
          Depending on the technologies and configurations used on our website, we may collect or
          process technical information such as:
        </p>
        <ul className="pp-list">
          <li>Browser type and version.</li>
          <li>Device type and operating system.</li>
          <li>Pages visited.</li>
          <li>Navigation and website interactions.</li>
          <li>Date and time of visits.</li>
          <li>Referring websites and traffic sources.</li>
          <li>Approximate geographical location.</li>
          <li>Cookie and similar online identifiers.</li>
          <li>Network and technical information processed for website operation and security.</li>
        </ul>
        <p>
          This information helps us understand website performance, identify technical issues and
          improve the visitor experience.
        </p>

        <h3 className="pp-subheading">2.6 Sensitive Personal Information</h3>
        <p>
          Our general website forms and chatbot are not intended to collect sensitive personal
          information such as:
        </p>
        <ul className="pp-list">
          <li>Passwords or authentication credentials.</li>
          <li>Bank account, payment card or financial details.</li>
          <li>Medical records or health information.</li>
          <li>Biometric information.</li>
          <li>Other categories of sensitive information protected under applicable law.</li>
        </ul>
        <p>
          Where such information is necessary for a specific lawful purpose, we will provide
          appropriate instructions and obtain any consent required by applicable law before
          collection.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    num: "03",
    title: "How We Use Your Information",
    content: (
      <>
        <p>We may use your personal information for the following purposes:</p>

        <h3 className="pp-subheading">3.1 Business Communication</h3>
        <ul className="pp-list">
          <li>Responding to enquiries and consultation requests.</li>
          <li>Providing information about our products and services.</li>
          <li>Understanding business and technology requirements.</li>
          <li>Arranging meetings, demonstrations and discussions.</li>
          <li>Following up on enquiries initiated by you.</li>
        </ul>

        <h3 className="pp-subheading">3.2 Recruitment</h3>
        <ul className="pp-list">
          <li>Reviewing job applications.</li>
          <li>Assessing qualifications and professional suitability.</li>
          <li>Communicating with candidates.</li>
          <li>Coordinating interviews and recruitment activities.</li>
          <li>Considering candidates for future opportunities where permitted.</li>
        </ul>

        <h3 className="pp-subheading">3.3 Marketing and Communications</h3>
        <ul className="pp-list">
          <li>Sending newsletters and company updates.</li>
          <li>Sharing relevant product and service information.</li>
          <li>Communicating about events, webinars and industry developments.</li>
          <li>Sending promotional emails and WhatsApp communications where you have opted in.</li>
        </ul>

        <h3 className="pp-subheading">3.4 Website Improvement</h3>
        <ul className="pp-list">
          <li>Understanding how visitors interact with our website.</li>
          <li>Evaluating website content and performance.</li>
          <li>Improving navigation, accessibility and functionality.</li>
          <li>Identifying and resolving technical issues.</li>
          <li>Measuring the effectiveness of marketing activities.</li>
        </ul>

        <h3 className="pp-subheading">3.5 Security and Legal Compliance</h3>
        <ul className="pp-list">
          <li>Protecting our website, infrastructure and information systems.</li>
          <li>Detecting and preventing misuse, fraud and unauthorised access.</li>
          <li>Investigating security incidents.</li>
          <li>Complying with applicable legal and regulatory obligations.</li>
          <li>Establishing, exercising or defending legal claims.</li>
        </ul>
        <p>
          We will not use your personal information for an incompatible purpose without providing
          the notice or obtaining the consent required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "grounds-for-processing",
    num: "04",
    title: "Grounds for Processing Personal Information",
    content: (
      <>
        <p>We process personal information on grounds permitted under applicable law.</p>
        <p>Depending on the circumstances, these may include:</p>
        <ul className="pp-list">
          <li>Your consent for a specified purpose.</li>
          <li>
            Information voluntarily provided by you for a particular request or purpose, where
            legally permitted.
          </li>
          <li>Compliance with legal or regulatory obligations.</li>
          <li>Permitted employment-related processing.</li>
          <li>Other grounds expressly authorised under applicable law.</li>
        </ul>
        <p>
          Where consent is required, we will seek it through an appropriate affirmative action after
          providing information about the relevant processing.
        </p>
        <p>
          You may choose not to provide personal information. However, we may be unable to respond
          to your enquiry, process your application or provide the requested functionality where
          that information is necessary.
        </p>
        <p>
          Accessing our website or accepting our Terms and Conditions does not automatically
          constitute consent to optional marketing or unrelated personal data processing.
        </p>
      </>
    ),
  },
  {
    id: "consent-withdrawal",
    num: "05",
    title: "Consent and Withdrawal of Consent",
    content: (
      <>
        <p>
          Where we rely on your consent to process personal information, you may withdraw that
          consent at any time.
        </p>
        <p>You may withdraw consent by:</p>
        <ul className="pp-list">
          <li>Using the unsubscribe option provided in an applicable communication.</li>
          <li>Using an available communication preference or opt-out mechanism.</li>
          <li>
            Emailing us at{" "}
            <a href="mailto:media@oasystspl.com" className="pp-inline-link">
              media@oasystspl.com
            </a>
            .
          </li>
        </ul>
        <p>
          Please identify the email address or mobile number concerned and the processing activity
          or communication you wish to discontinue.
        </p>
        <p>
          Withdrawing consent will not affect the lawfulness of processing carried out before
          withdrawal.
        </p>
        <p>
          Following withdrawal, we will discontinue the relevant consent-based processing within a
          reasonable period, unless continued processing is required or authorised by applicable law.
        </p>
        <p>
          Withdrawal may affect our ability to provide a service that depends on the relevant
          information.
        </p>
      </>
    ),
  },
  {
    id: "marketing-communications",
    num: "06",
    title: "Marketing Communications",
    content: (
      <>
        <p>Participation in our marketing communications is optional.</p>
        <p>
          We may send newsletters, promotional emails, service updates and WhatsApp marketing
          communications where you have provided the relevant consent.
        </p>
        <p>
          Submitting a business enquiry, downloading a publicly available resource, interacting
          with our chatbot or applying for a job does not automatically subscribe you to marketing
          communications.
        </p>
        <p>You may unsubscribe or withdraw your marketing consent at any time by contacting:</p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:media@oasystspl.com" className="pp-inline-link">
            media@oasystspl.com
          </a>
        </p>
        <p>
          We may retain limited information necessary to record your opt-out preference and prevent
          further unintended marketing communications.
        </p>
        <p>
          Withdrawing marketing consent will not prevent us from responding to enquiries initiated
          by you or sending necessary recruitment, contractual, administrative or service-related
          communications.
        </p>
        <p>
          Where communications take place through WhatsApp, the platform&rsquo;s own privacy
          practices may also apply.
        </p>
        <p>
          <ExtLink href="https://www.whatsapp.com/legal/privacy-policy">
            WhatsApp Privacy Policy
          </ExtLink>
        </p>
      </>
    ),
  },
  {
    id: "recruitment-retention",
    num: "07",
    title: "Recruitment and Retention of CVs",
    content: (
      <>
        <p>
          We use recruitment information to evaluate applications and communicate with candidates
          regarding employment opportunities.
        </p>
        <p>
          We may retain your CV for consideration for future vacancies, subject to applicable legal
          requirements and any consent required for that purpose.
        </p>
        <p>You may request that we:</p>
        <ul className="pp-list">
          <li>Update your application information.</li>
          <li>Withdraw your application.</li>
          <li>Remove your CV from future recruitment consideration.</li>
          <li>Delete your recruitment information, subject to applicable retention requirements.</li>
        </ul>
        <p>
          Please send your request to{" "}
          <a href="mailto:media@oasystspl.com?subject=Recruitment%20Data%20Request" className="pp-inline-link">
            media@oasystspl.com
          </a>{" "}
          with the subject line &ldquo;Recruitment Data Request&rdquo;.
        </p>
        <p>
          Submitting an application does not guarantee an interview, selection, employment or future
          consideration.
        </p>
        <p>
          Where an applicant becomes an employee, the handling of their employment information may
          be governed by separate employment policies and notices.
        </p>
      </>
    ),
  },
  {
    id: "ai-chatbot",
    num: "08",
    title: "Artificial Intelligence and Website Chatbot",
    content: (
      <>
        <p>
          Our website includes a chatbot developed and hosted by Oasys to assist visitors with
          information about our company, products and services.
        </p>
        <p>
          The chatbot may process your questions and the information you voluntarily provide to
          generate responses or facilitate follow-up communication.
        </p>
        <p>
          Where you provide your contact details, relevant information may be recorded in our
          website database and CRM system for enquiry management.
        </p>
        <p>Please do not submit:</p>
        <ul className="pp-list">
          <li>Passwords or login credentials.</li>
          <li>Confidential business or government information.</li>
          <li>Classified or restricted documents.</li>
          <li>Financial or banking information.</li>
          <li>Sensitive personal information.</li>
          <li>Personal information belonging to another individual without appropriate authority.</li>
        </ul>
        <p>
          Chatbot responses may contain inaccuracies or incomplete information. Please verify
          important business, technical or contractual information with an authorised Oasys
          representative.
        </p>
        <p>The use of the chatbot is also subject to our website Terms and Conditions.</p>
      </>
    ),
  },
  {
    id: "cookies-tracking",
    num: "09",
    title: "Cookies and Tracking Technologies",
    content: (
      <>
        <p>
          Our website uses cookies and similar technologies to support website functionality,
          understand visitor behaviour and evaluate website performance.
        </p>
        <p>
          Cookies are small data files stored on your browser or device when you visit a website.
        </p>
        <p>
          Depending on their purpose, cookies and similar technologies may include the following
          categories.
        </p>

        <h3 className="pp-subheading">9.1 Essential Cookies</h3>
        <p>
          These technologies support functions such as website operation, security, session
          management and access to website features.
        </p>
        <p>Disabling essential cookies may affect certain website functions.</p>

        <h3 className="pp-subheading">9.2 Analytics Cookies</h3>
        <p>Analytics technologies help us understand:</p>
        <ul className="pp-list">
          <li>How visitors reach our website.</li>
          <li>Which pages and services receive interest.</li>
          <li>How visitors navigate between pages.</li>
          <li>How users interact with website content.</li>
          <li>How website performance and usability can be improved.</li>
        </ul>

        <h3 className="pp-subheading">9.3 Google Analytics 4</h3>
        <p>
          We use Google Analytics 4 (GA4) to analyse website traffic and visitor interactions.
        </p>
        <p>
          Depending on its configuration, Google Analytics may process online identifiers, device
          information, browser information, approximate location, referral sources and website
          interaction data.
        </p>
        <p>For more information, please refer to:</p>
        <ul className="pp-list">
          <li>
            <ExtLink href="https://policies.google.com/privacy">Google Privacy Policy</ExtLink>
          </li>
          <li>
            <ExtLink href="https://policies.google.com/technologies/partner-sites">
              How Google Uses Information from Sites or Apps That Use Its Services
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://support.google.com/analytics/answer/6004245">
              Google Analytics Data Privacy and Security
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://tools.google.com/dlpage/gaoptout">
              Google Analytics Opt-out Browser Add-on
            </ExtLink>
          </li>
        </ul>

        <h3 className="pp-subheading">9.4 Google Tag Manager</h3>
        <p>We use Google Tag Manager to deploy and manage website tags.</p>
        <p>
          The information processed through these tags depends on the individual technologies
          deployed and their configurations.
        </p>
        <p>For further information, please visit:</p>
        <p>
          <ExtLink href="https://marketingplatform.google.com/about/tag-manager/">
            Google Tag Manager
          </ExtLink>
        </p>

        <h3 className="pp-subheading">9.5 Managing Cookies</h3>
        <p>You can manage, restrict or delete cookies through your browser settings.</p>
        <p>Our website currently does not provide a dedicated on-site cookie preference centre.</p>
        <p>Browser-specific instructions are available below:</p>
        <ul className="pp-list">
          <li>
            <ExtLink href="https://support.google.com/chrome/answer/95647">
              Google Chrome Cookie Settings
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox">
              Mozilla Firefox Cookie Settings
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://support.microsoft.com/en-us/microsoft-edge">
              Microsoft Edge Cookie Settings
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac">
              Apple Safari Cookie Settings
            </ExtLink>
          </li>
        </ul>
        <p>
          Restricting cookies may affect website functionality. Browser controls may not prevent
          every form of analytics or technical data processing.
        </p>
      </>
    ),
  },
  {
    id: "sharing-disclosure",
    num: "10",
    title: "Sharing and Disclosure of Personal Information",
    content: (
      <>
        <p>
          We limit the sharing of personal information to circumstances connected with the purposes
          described in this policy or otherwise permitted by law.
        </p>

        <h3 className="pp-subheading">10.1 Internal Access</h3>
        <p>Relevant information may be accessed by authorised personnel within:</p>
        <ul className="pp-list">
          <li>Sales and business development.</li>
          <li>Marketing and communications.</li>
          <li>Human resources and recruitment.</li>
          <li>Information technology and system administration.</li>
          <li>Management and other relevant business functions where necessary.</li>
        </ul>
        <p>
          Access is intended to be limited to personnel who require the information for their
          responsibilities.
        </p>

        <h3 className="pp-subheading">10.2 Service Providers</h3>
        <p>We may use service providers to support activities such as:</p>
        <ul className="pp-list">
          <li>Website hosting and maintenance.</li>
          <li>Database and CRM management.</li>
          <li>Website analytics.</li>
          <li>Email and communication services.</li>
          <li>Technical support and infrastructure management.</li>
        </ul>
        <p>
          These providers may process personal information as necessary to deliver their services,
          subject to applicable privacy, security and contractual requirements.
        </p>

        <h3 className="pp-subheading">10.3 Legal and Regulatory Disclosures</h3>
        <p>
          We may disclose information where required or authorised by applicable law, including in
          response to:
        </p>
        <ul className="pp-list">
          <li>Valid court orders.</li>
          <li>Lawful government or regulatory directions.</li>
          <li>Authorised law enforcement requests.</li>
          <li>Applicable statutory reporting requirements.</li>
          <li>Legal proceedings and the protection of lawful rights.</li>
        </ul>
        <p>
          We do not sell visitor or applicant personal information or provide it to unrelated
          external agencies or business partners for their independent marketing purposes.
        </p>
      </>
    ),
  },
  {
    id: "data-storage-international",
    num: "11",
    title: "Data Storage and International Processing",
    content: (
      <>
        <p>
          Our website database, CRM and Oasys-hosted chatbot data are stored in India.
        </p>
        <p>
          Certain third-party services, including analytics and communication platforms, may process
          information through infrastructure located outside India.
        </p>
        <p>
          Where personal information is transferred or processed outside India, applicable legal
          restrictions, government notifications, contractual safeguards and sector-specific
          requirements will apply.
        </p>
        <p>
          The location of our own infrastructure does not necessarily mean that all information
          processed through third-party technologies remains exclusively within India.
        </p>
      </>
    ),
  },
  {
    id: "data-retention",
    num: "12",
    title: "Data Retention",
    content: (
      <>
        <p>
          We retain personal information for the period reasonably necessary to fulfil the purpose
          for which it was collected, meet applicable legal obligations and address legitimate
          operational or legal requirements permitted by law.
        </p>
        <p>Retention depends on the nature of the information and its purpose.</p>
        <div className="pp-table-wrap">
          <table className="pp-table">
            <thead>
              <tr>
                <th scope="col">Information Category</th>
                <th scope="col">Retention Criteria</th>
              </tr>
            </thead>
            <tbody>
              {RETENTION_ROWS.map(([category, criteria]) => (
                <tr key={category}>
                  <td>{category}</td>
                  <td>{criteria}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          We have not established a single fixed retention period applicable to all categories of
          website information.
        </p>
        <p>
          When information is no longer required and its retention is not otherwise authorised or
          required by law, it should be deleted or anonymised through appropriate processes.
        </p>
        <p>
          You may contact us to request information about retention or deletion of your personal
          information.
        </p>
      </>
    ),
  },
  {
    id: "information-security",
    num: "13",
    title: "Information Security",
    content: (
      <>
        <p>
          We use technical and organisational safeguards designed to protect personal information
          against unauthorised access, misuse, alteration, disclosure, loss and destruction.
        </p>
        <p>Depending on the relevant system, these safeguards include:</p>
        <ul className="pp-list">
          <li>HTTPS and secure communication protocols.</li>
          <li>Encryption measures.</li>
          <li>Access restrictions.</li>
          <li>Data backups.</li>
          <li>Website and infrastructure security measures.</li>
        </ul>
        <p>The scope and configuration of these safeguards may vary across systems.</p>
        <p>
          Although we take reasonable precautions to protect personal information, no method of
          internet transmission, electronic communication or data storage can be guaranteed to be
          completely secure.
        </p>
      </>
    ),
  },
  {
    id: "data-breaches",
    num: "14",
    title: "Personal Data Breaches",
    content: (
      <>
        <p>
          Where we identify a personal data breach or security incident involving personal
          information, we will take appropriate steps to investigate, contain and address the
          incident.
        </p>
        <p>
          Where required by applicable law, we will notify affected individuals, competent
          authorities, regulators or other designated bodies within the prescribed timelines.
        </p>
        <p>
          If you believe that personal information submitted through our website has been
          compromised, please contact us promptly at{" "}
          <a href="mailto:media@oasystspl.com" className="pp-inline-link">
            media@oasystspl.com
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "your-privacy-rights",
    num: "15",
    title: "Your Privacy Rights and Choices",
    content: (
      <>
        <p>
          Depending on applicable law and the circumstances of processing, you may exercise the
          following rights or submit the following requests.
        </p>

        <h3 className="pp-subheading">15.1 Access to Information</h3>
        <p>
          You may request information about the personal data we process about you, the relevant
          processing activities and disclosures, to the extent provided by law.
        </p>

        <h3 className="pp-subheading">15.2 Correction and Updating</h3>
        <p>
          You may request correction, completion or updating of inaccurate or incomplete personal
          information.
        </p>

        <h3 className="pp-subheading">15.3 Erasure</h3>
        <p>
          You may request deletion of personal information that is no longer necessary for its
          original purpose or where another applicable ground for deletion exists.
        </p>
        <p>
          Certain information may need to be retained to comply with legal obligations or other
          lawful requirements.
        </p>

        <h3 className="pp-subheading">15.4 Withdrawal of Consent</h3>
        <p>
          You may withdraw previously provided consent for processing activities that depend on your
          consent.
        </p>

        <h3 className="pp-subheading">15.5 Grievance Redressal</h3>
        <p>
          You may raise a complaint regarding the collection, use, storage, disclosure, security or
          handling of your personal information.
        </p>

        <h3 className="pp-subheading">15.6 Nomination</h3>
        <p>
          Where the applicable legal provisions are in force, you may nominate another individual
          to exercise your data protection rights in the event of your death or incapacity, in
          accordance with the prescribed procedure.
        </p>

        <h3 className="pp-subheading">15.7 Marketing and Recruitment Preferences</h3>
        <p>
          You may request to stop marketing communications or withdraw from future recruitment
          consideration.
        </p>
        <p>
          To exercise a right or submit a request, please email{" "}
          <a href="mailto:media@oasystspl.com?subject=Privacy%20Request" className="pp-inline-link">
            media@oasystspl.com
          </a>{" "}
          with the subject line &ldquo;Privacy Request&rdquo;.
        </p>
        <p>
          We may request information reasonably necessary to verify your identity and locate the
          relevant records.
        </p>
        <p>
          We will assess and respond to requests within the applicable legal timelines. Where a
          request cannot be fulfilled, we will provide an explanation where required by law.
        </p>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    num: "16",
    title: "Children's Privacy",
    content: (
      <>
        <p>
          Our corporate website is primarily intended for business representatives, professionals,
          job applicants and individuals seeking information about our products and services.
        </p>
        <p>Our website is not directed towards children under the age of 18.</p>
        <p>
          Children should not independently submit personal information through our website without
          appropriate parental or lawful guardian involvement.
        </p>
        <p>
          Where we are required to obtain verifiable parental or guardian consent, we will follow
          the applicable legal requirements before processing the relevant information.
        </p>
        <p>
          If you are a parent or lawful guardian and believe that a child has provided personal
          information without the necessary authorisation, please contact us at{" "}
          <a href="mailto:media@oasystspl.com" className="pp-inline-link">
            media@oasystspl.com
          </a>
          .
        </p>
        <p>We will review the matter and take appropriate action.</p>
      </>
    ),
  },
  {
    id: "third-party-websites",
    num: "17",
    title: "Third-Party Websites and External Links",
    content: (
      <>
        <p>
          Our website may contain links to third-party websites, social media platforms, external
          resources and partner websites.
        </p>
        <p>
          These websites operate independently and may have their own privacy policies, cookie
          practices and terms of use.
        </p>
        <p>We encourage you to review their privacy policies before submitting personal information.</p>
        <p>
          Oasys does not control the independent privacy practices of third-party websites. Our
          obligations concerning information we disclose to third parties remain subject to
          applicable law.
        </p>
      </>
    ),
  },
  {
    id: "grievance-redressal",
    num: "18",
    title: "Grievance Redressal",
    content: (
      <>
        <p>
          If you have questions, complaints or concerns regarding this Privacy Policy or the
          handling of your personal information, you may contact our designated Grievance Officer.
        </p>
        <address className="pp-address">
          <p>
            <strong>Grievance Officer:</strong> [Insert authorised officer&rsquo;s full name]
          </p>
          <p>
            <strong>Organisation:</strong> Oasys Tech Solutions Private Limited
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:media@oasystspl.com" className="pp-inline-link">
              media@oasystspl.com
            </a>
          </p>
          <p>
            <strong>Telephone:</strong>{" "}
            <a href="tel:+916742300178" className="pp-inline-link">
              +91 674 2300178
            </a>
          </p>
          <p className="pp-address-subhead">Correspondence Address</p>
          <p>
            Block-B, Ground Floor, Fortune Tower,
            <br />
            Near XIMB, Bhubaneswar, Khordha,
            <br />
            Odisha &ndash; 751013, India.
          </p>
        </address>
        <p>Please include sufficient information to help us understand and investigate your concern.</p>
        <p>
          We will address grievances within the timelines prescribed under applicable law, including
          within one month of receipt where the applicable Information Technology Rules require that
          period.
        </p>
        <p>
          Where the relevant provisions of the Digital Personal Data Protection Act, 2023 are in
          force, you may approach the Data Protection Board of India after exhausting the applicable
          grievance redressal process provided by Oasys.
        </p>
        <p>This does not restrict any other remedy available to you under applicable law.</p>
      </>
    ),
  },
  {
    id: "applicable-laws",
    num: "19",
    title: "Applicable Laws and Regulatory Resources",
    content: (
      <>
        <p>
          This Privacy Policy is intended to operate in accordance with applicable Indian laws and
          regulations, including amendments and provisions as they come into force.
        </p>
        <p>For further information, you may refer to the following official resources:</p>
        <ul className="pp-list">
          <li>
            <ExtLink href="https://www.indiacode.nic.in/indiacode/handle/123456789/22037">
              Digital Personal Data Protection Act, 2023
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">
              Digital Personal Data Protection Rules, 2025
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf">
              Digital Personal Data Protection Act Commencement Notification
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.meity.gov.in/">
              Ministry of Electronics and Information Technology
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.indiacode.nic.in/">
              India Code &ndash; Central Acts and Legislation
            </ExtLink>
          </li>
          <li>
            <ExtLink href="https://www.cert-in.org.in/">
              Indian Computer Emergency Response Team (CERT-In)
            </ExtLink>
          </li>
        </ul>
        <p>
          Where another applicable law provides additional mandatory protections, those protections
          will continue to apply.
        </p>
      </>
    ),
  },
  {
    id: "changes-to-policy",
    num: "20",
    title: "Changes to This Privacy Policy",
    content: (
      <>
        <p>We may update this Privacy Policy to reflect changes in:</p>
        <ul className="pp-list">
          <li>Website features and functionality.</li>
          <li>Products and services.</li>
          <li>Information collection and processing practices.</li>
          <li>Third-party technologies.</li>
          <li>Security requirements.</li>
          <li>Applicable laws and regulatory obligations.</li>
        </ul>
        <p>
          The revised policy will be published on this page with an updated revision date.
        </p>
        <p>
          Where required by law, we will provide additional notice or obtain fresh consent before
          introducing relevant changes to our processing activities.
        </p>
        <p>We encourage you to review this page periodically.</p>
      </>
    ),
  },
  {
    id: "contact-us",
    num: "21",
    title: "Contact Us",
    content: (
      <>
        <p>For privacy-related enquiries, requests or concerns, please contact:</p>
        <address className="pp-address">
          <p className="pp-address-org">Oasys Tech Solutions Private Limited</p>
          <p>
            <strong>Corporate Identity Number (CIN):</strong> U72200OR2012PTC015400
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <ExtLink href="https://www.oasystspl.com">www.oasystspl.com</ExtLink>
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:media@oasystspl.com" className="pp-inline-link">
              media@oasystspl.com
            </a>
          </p>
          <p>
            <strong>Telephone:</strong>{" "}
            <a href="tel:+916742300178" className="pp-inline-link">
              +91 674 2300178
            </a>
          </p>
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
        </address>
        <p>
          You can also reach our team through our{" "}
          <Link to="/contact" className="pp-inline-link">
            Contact Us
          </Link>{" "}
          page.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      crumb="Privacy Policy"
      effective="1 September 2026"
      updated="30 December 2026"
      sections={SECTIONS}
      docTitle="Privacy Policy | OASYS Tech Solutions"
      description="Oasys Tech Solutions Private Limited Privacy Policy — learn what personal information we collect, why we collect it, how we protect and share it, and your privacy rights."
      intro={
        <>
            <p>
              Oasys Tech Solutions Private Limited (&ldquo;Oasys&rdquo;, &ldquo;Company&rdquo;,
              &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) respects your privacy and
              recognises the importance of protecting your personal information.
            </p>
            <p>
              This Privacy Policy explains what personal information we collect, why we collect it,
              how we use, store, protect and share it, and the choices and rights available to you
              when you interact with our website.
            </p>
            <p>
              This policy applies to{" "}
              <ExtLink href="https://www.oasystspl.com">www.oasystspl.com</ExtLink>, its associated
              subdomains and website services operated by Oasys, unless a separate privacy notice
              expressly applies.
            </p>
            <p>
              We process personal information in accordance with applicable Indian data protection
              and information technology laws, including their amendments and implementing rules, as
              they come into force.
            </p>
        </>
      }
    />
  );
}
