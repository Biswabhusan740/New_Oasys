import { useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  Link2,
  Mail,
} from "lucide-react";
import { getWhitePaperBySlug } from "../../data/whitePapers";
import useSmoothParallaxScroll from "../../hooks/useSmoothParallaxScroll";
import WhitePaperBookCover from "../../components/resources/WhitePaperBookCover";
import "./whitepapers.css";

/**
 * White Paper Detail Sub-Page (/white-papers/:slug)
 * Seamless single-canvas editorial view with an independent floating 3D book
 * (no eyebrow labels, no divider partition, no enclosing card wrapper).
 */
export default function WhitePaperDetailPage() {
  useSmoothParallaxScroll();
  const { slug } = useParams();
  const paper = getWhitePaperBySlug(slug);
  const reduceMotion = useReducedMotion();
  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.55,
  });
  const heroTitleY = useTransform(smoothProgress, [0, 0.45], [0, -28]);
  const bookFloatY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const bookTilt = useTransform(smoothProgress, [0, 1], [0, 3.5]);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!paper) {
    return <Navigate to="/white-papers" replace />;
  }

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://oasys.biswa-preview.workers.dev/white-papers/${paper.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const lines = [
      `OASYS TECH SOLUTIONS — WHITE PAPER`,
      `Title: ${paper.title}`,
      `${paper.format} · ${paper.pages} pages · ${paper.fileSize}`,
      "",
      paper.deck,
      "",
      ...paper.leadParagraphs,
      "",
      ...paper.sections.flatMap((sec) => [sec.heading, "", ...sec.paragraphs, ""]),
    ].join("\n");

    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${paper.slug}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <main className="wp-page wpd-seamless" ref={pageRef}>
      {/* ── Seamless Header (no eyebrow, no partition line) ── */}
      <header className="wpd-hero">
        <div className="wp-container">
          <motion.div
            style={reduceMotion ? {} : { y: heroTitleY }}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="wpd-hero__title">{paper.title}</h1>
            <p className="wpd-hero__deck">{paper.deck}</p>
          </motion.div>
        </div>
      </header>

      {/* ── Continuous 2-Column Reading View + Independent Floating Book ── */}
      <section className="wpd-body">
        <div className="wp-container">
          <div className="wpd-layout">
            <motion.article
              className="wpd-article"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2>About this white paper</h2>
              {paper.leadParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              {paper.sections.map((section) => (
                <div key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              ))}

              <div className="wpd-back-wrap">
                <Link to="/white-papers" className="wpd-back-link">
                  <ArrowLeft size={17} strokeWidth={1.85} aria-hidden="true" />
                  <span>Back to all white papers</span>
                </Link>
              </div>
            </motion.article>

            {/* Independent floating book — zero card box, zero eyebrow */}
            <motion.aside
              className="wpd-sidebar wpd-sidebar--bare"
              aria-label="Download white paper"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                style={reduceMotion ? {} : { y: bookFloatY, rotate: bookTilt }}
              >
                <WhitePaperBookCover
                  title={paper.title}
                  topic={paper.topic}
                  coverImage={paper.coverImage}
                  size="detail"
                  bare
                />
              </motion.div>

              <h3 className="wpd-dl-title">{paper.title}</h3>
              <div className="wpd-dl-meta">
                <FileText size={14} strokeWidth={1.65} aria-hidden="true" />
                <span>
                  {paper.format} &middot; {paper.pages} pages &middot;{" "}
                  {paper.fileSize}
                </span>
              </div>

              <button
                type="button"
                className="wpd-dl-btn"
                onClick={handleDownload}
              >
                {downloaded ? (
                  <>
                    <Check size={17} strokeWidth={2} aria-hidden="true" />
                    <span>Summary downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={17} strokeWidth={1.85} aria-hidden="true" />
                    <span>Download white paper</span>
                  </>
                )}
              </button>

              <div className="wpd-share">
                <span>Share this paper</span>
                <button
                  type="button"
                  className="wpd-share-btn"
                  aria-label="Copy link to this white paper"
                  title={copied ? "Link copied" : "Copy link"}
                  onClick={handleCopyLink}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Link2 size={15} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(
                    paper.title
                  )}&body=${encodeURIComponent(shareUrl)}`}
                  className="wpd-share-btn"
                  aria-label="Share this white paper via email"
                >
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </main>
  );
}
