import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Linkedin,
  Share2,
  Twitter,
} from "lucide-react";
import { motion, useScroll } from "motion/react";
import ResourceLayout from "../../components/ResourceChrome";
import { blogContent } from "../../data/resourceCenter";

const TOC_ITEMS = [
  { id: "overview", label: "Overview & Operational Context" },
  { id: "architecture", label: "System Architecture & Approach" },
  { id: "safeguards", label: "Key Engineering Safeguards" },
  { id: "outcomes", label: "Measured Impact & Takeaways" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const SAMPLE_FAQS = [
  {
    q: "How long does it typically take to move this architecture into production?",
    a: "Pilot deployments with existing data sources usually go live within 6 to 8 weeks. Full institutional rollouts—including security audits, user acceptance testing, and team training—are delivered in phased milestones over 3 to 6 months.",
  },
  {
    q: "Can this integrate with legacy databases and on-premise infrastructure?",
    a: "Yes. Every OASYS deployment is engineered to connect seamlessly with existing ERP systems, relational databases, document repositories, and state data centers through governed APIs and secure sync pipelines.",
  },
  {
    q: "What security and compliance standards are enforced by default?",
    a: "Solutions follow ISO/IEC 27001:2022 controls, role-based access control (RBAC), full encryption at rest and in transit, and tamper-evident audit logging across all user and automated system actions.",
  },
  {
    q: "How do internal teams manage and scale the platform after launch?",
    a: "Every delivery includes structured operational runbooks, administrator dashboards, automated monitoring alerts, and dedicated SLA-backed engineering support so teams can scale independently.",
  },
];

export default function BlogArticleDetail({ article }) {
  const { scrollYProgress } = useScroll();
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://oasystspl.com/blog/${article.slug}`;

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const recentPosts = [blogContent.featured, ...blogContent.articles]
    .filter((item) => item && item.slug !== article.slug)
    .slice(0, 4);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const authorName = article.author?.name || "OASYS Engineering Team";
  const authorRole = article.author?.role || "Enterprise Systems & AI Practice";
  const authorInitials = authorName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <ResourceLayout>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />

      <div className="bg-white text-[#0B2039] pt-28 sm:pt-32 pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* ── Top Back Link (aligned flush to page margin) & Centered Header ── */}
          <div className="mb-6 flex justify-start">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0085B5] no-underline transition hover:text-[#F58220]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>Back to Blog</span>
            </Link>
          </div>

          <div className="mx-auto w-full text-center">

            <h1
              className="m-0 mx-auto max-w-6xl text-center text-[#0B2039] tracking-tight"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "clamp(2rem, 3.8vw, 3.35rem)",
                fontWeight: 600,
                lineHeight: 1.14,
                textWrap: "balance",
              }}
            >
              {article.title}
            </h1>

            <p className="m-0 mx-auto mt-5 text-center text-lg sm:text-xl leading-relaxed text-[#475569] max-w-3xl">
              {article.excerpt}
            </p>

            {/* Centered Post Meta Info */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-y border-[#E2E8F0] py-4 text-sm text-[#475569]">
              <div className="flex items-center gap-2.5">
                {article.author?.avatar && !avatarError ? (
                  <img
                    src={article.author.avatar}
                    alt=""
                    aria-hidden="true"
                    className="h-8 w-8 rounded-full object-cover"
                    data-no-mask-reveal
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B2039] text-xs font-semibold text-white">
                    {authorInitials}
                  </div>
                )}
                <span className="font-semibold text-[#0B2039]">{authorName}</span>
              </div>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0085B5]" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#F58220]" />
                {article.readingTime}
              </span>
            </div>
          </div>

          {/* ── Featured Image ── */}
          {article.image?.src && (
            <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] aspect-[16/9] max-h-[540px] w-full">
              <img
                src={article.image.src}
                alt={article.image.alt || article.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* ── 2-Column Content + Sticky Sidebar ── */}
          <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-12">
              <section id="overview" className="scroll-mt-28 space-y-4">
                <h2
                  className="m-0 text-2xl sm:text-3xl text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  Overview &amp; Operational Context
                </h2>
                <p className="m-0 text-base sm:text-[17px] leading-[1.75] text-[#334155]">
                  Modern public institutions and large enterprises handle enormous volumes of
                  documents, service requests, and operational records every day. When legacy
                  workflows rely on manual verification or disconnected systems, turnaround times
                  stretch from hours to weeks and errors compound downstream.
                </p>
                <p className="m-0 text-base sm:text-[17px] leading-[1.75] text-[#334155]">
                  This article outlines how OASYS engineering teams approach high-throughput,
                  real-world deployments—balancing accuracy, auditability, and long-term
                  maintainability inside live production environments.
                </p>
              </section>

              <section id="architecture" className="scroll-mt-28 space-y-4">
                <h2
                  className="m-0 text-2xl sm:text-3xl text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  System Architecture &amp; Approach
                </h2>
                <p className="m-0 text-base sm:text-[17px] leading-[1.75] text-[#334155]">
                  Rather than deploying fragile standalone prototypes, the platform separates
                  ingestion, automated validation, human review, and system-of-record updates into
                  resilient, independently observable stages.
                </p>
                <div className="rounded-xl border-l-4 border-[#0085B5] bg-[#F5F8FC] p-5 sm:p-6">
                  <p className="m-0 text-sm sm:text-base leading-relaxed text-[#0B2039]">
                    <strong>Core Principle:</strong> Keep high-confidence records moving
                    automatically while routing ambiguous edge cases directly to specialists with
                    full context and source traceability.
                  </p>
                </div>
              </section>

              <section id="safeguards" className="scroll-mt-28 space-y-4">
                <h2
                  className="m-0 text-2xl sm:text-3xl text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  Key Engineering Safeguards
                </h2>
                <ul className="m-0 space-y-3 pl-5 text-base sm:text-[17px] leading-[1.7] text-[#334155]">
                  <li>Automated quality gates flagging low-resolution, incomplete, or mismatched inputs before downstream processing.</li>
                  <li>Strict role-based access control (RBAC) and encrypted storage aligned with institutional data sovereignty requirements.</li>
                  <li>Immutable audit trails linking every decision back to its exact source record, timestamp, and reviewer.</li>
                  <li>Graceful rollback and human-in-the-loop escalation paths so mission-critical operations never stall.</li>
                </ul>
              </section>

              <section id="outcomes" className="scroll-mt-28 space-y-4">
                <h2
                  className="m-0 text-2xl sm:text-3xl text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  Measured Impact &amp; Takeaways
                </h2>
                <p className="m-0 text-base sm:text-[17px] leading-[1.75] text-[#334155]">
                  By pairing pragmatic architecture with rigorous operational testing, teams
                  dramatically shorten processing cycles while giving leadership clear, auditable
                  visibility into every stage of service delivery.
                </p>
              </section>

              {/* ── FAQ Accordion ── */}
              <section id="faq" className="scroll-mt-28 pt-6 border-t border-[#E2E8F0]">
                <h2
                  className="m-0 mb-6 text-2xl sm:text-3xl text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {SAMPLE_FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={item.q}
                        className={`overflow-hidden rounded-xl border transition-colors ${
                          isOpen
                            ? "border-[#0085B5]/50 bg-[#F5F8FC]"
                            : "border-[#DCE3EB] bg-white"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer bg-transparent border-0"
                        >
                          <span className="text-sm sm:text-base font-semibold text-[#0B2039]">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#0085B5] transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ── Social Share Bar ── */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE3EB] bg-[#F7F9FC] px-6 py-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2039]">
                  <Share2 className="h-4 w-4 text-[#0085B5]" />
                  <span>Share this article</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[38px] items-center justify-center gap-2 rounded-full border border-[#DCE3EB] bg-white px-[18px] text-[13px] font-semibold leading-none text-[#0B2039] no-underline transition hover:border-[#0085B5] hover:text-[#0085B5]"
                    style={{ borderRadius: "999px" }}
                  >
                    <Linkedin className="h-3.5 w-3.5 shrink-0" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[38px] items-center justify-center gap-2 rounded-full border border-[#DCE3EB] bg-white px-[18px] text-[13px] font-semibold leading-none text-[#0B2039] no-underline transition hover:border-[#0085B5] hover:text-[#0085B5]"
                    style={{ borderRadius: "999px" }}
                  >
                    <Twitter className="h-3.5 w-3.5 shrink-0" />
                    <span>X / Twitter</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex h-[38px] items-center justify-center gap-2 rounded-full border border-[#0085B5] bg-[#0085B5] px-[18px] text-[13px] font-semibold leading-none text-white transition hover:border-[#006F98] hover:bg-[#006F98] cursor-pointer"
                    style={{ borderRadius: "999px" }}
                  >
                    {copied ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
                    <span>{copied ? "Copied!" : "Copy Link"}</span>
                  </button>
                </div>
              </div>

              {/* ── Author Bio Block ── */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-2xl border border-[#DCE3EB] bg-white p-6 sm:p-7 shadow-[0_6px_22px_-12px_rgba(11,32,57,0.12)]">
                {article.author?.avatar && !avatarError ? (
                  <img
                    src={article.author.avatar}
                    alt=""
                    aria-hidden="true"
                    className="h-16 w-16 rounded-full object-cover shrink-0 border-2 border-[#0085B5]/20"
                    data-no-mask-reveal
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#0B2039] text-lg font-semibold text-white">
                    {authorInitials}
                  </div>
                )}
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0085B5]">
                    Written by
                  </span>
                  <h3
                    className="m-0 mt-0.5 text-lg font-semibold text-[#0B2039]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {authorName}
                  </h3>
                  <p className="m-0 mt-0.5 text-xs font-medium text-[#64748B]">{authorRole}</p>
                  <p className="m-0 mt-2 text-sm leading-relaxed text-[#475569]">
                    Engineering practical, secure, and scalable digital platforms for public
                    institutions, universities, and enterprise organizations across India.
                  </p>
                </div>
              </div>
            </div>

            {/* ── Sticky Sidebar (Table of Contents + Recent Posts) ── */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              {/* Table of Contents */}
              <div className="rounded-2xl border border-[#DCE3EB] bg-[#F7F9FC] p-6">
                <h3
                  className="m-0 mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Table of Contents
                </h3>
                <nav aria-label="Table of contents" className="space-y-1.5">
                  {TOC_ITEMS.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#475569] no-underline transition hover:bg-white hover:text-[#0085B5]"
                    >
                      <span className="text-[11px] font-semibold text-[#0085B5]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Recent Posts */}
              <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6">
                <h3
                  className="m-0 mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#0B2039]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Recent Posts
                </h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <Link
                      key={post.slug}
                      to={`/blog/${post.slug}`}
                      className="group flex items-start gap-3.5 no-underline"
                    >
                      {post.image?.src && (
                        <img
                          src={post.image.src}
                          alt={post.title}
                          className="h-14 w-16 shrink-0 rounded-lg object-cover bg-[#F1F5F9]"
                          data-no-mask-reveal
                        />
                      )}
                      <div className="min-w-0">
                        <h4
                          className="m-0 font-semibold text-[#0B2039] line-clamp-2 transition-colors group-hover:text-[#0085B5]"
                          style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "13px",
                            lineHeight: 1.38,
                          }}
                        >
                          {post.title}
                        </h4>
                        <span
                          className="mt-1 block text-[#64748B]"
                          style={{ fontSize: "11.5px", lineHeight: 1.3 }}
                        >
                          {post.publishedAt}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </ResourceLayout>
  );
}
