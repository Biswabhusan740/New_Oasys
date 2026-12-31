import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, FileText, Search } from "lucide-react";
import {
  WHITE_PAPER_TOPICS,
  WHITE_PAPERS,
} from "../../data/whitePapers";
import useSmoothParallaxScroll from "../../hooks/useSmoothParallaxScroll";
import WhitePaperBookCover from "../../components/resources/WhitePaperBookCover";
import { getSection } from "@/services/content/pageContent";
import { fillText } from "@/services/content/textTemplate";
import page_white_papers from "@/content/pages/resources/white-papers.json";
import "./whitepapers.css";

const page = page_white_papers;
const hero = getSection(page, "white-papers-hero");
const library = getSection(page, "white-papers-library");

/**
 * White Papers Hub (/white-papers)
 * Human-centric, minimal corporate resource library with smooth scroll parallax.
 * Uses the global FooterCoastal from WebLayOut (no custom footer here).
 */
export default function WhitePapersPage() {
  useSmoothParallaxScroll();
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [activeTopic, setActiveTopic] = useState(library.allTopicsLabel);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Smooth spring scroll parallax on the hero photograph
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // Direct mapping: no per-frame spring simulation, so scrolling stays 1:1 and light.
  const smoothScroll = scrollYProgress;
  const heroCopyY = useTransform(smoothScroll, [0, 1], [0, -26]);
  const heroGridY = useTransform(smoothScroll, [0, 1], [0, 38]);
  const heroBookLeftY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const heroBookCenterY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const heroBookRightY = useTransform(smoothScroll, [0, 1], [0, -18]);
  const featuredFan = WHITE_PAPERS.slice(0, 3);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = WHITE_PAPERS.filter((item) => {
      const topicMatch =
        activeTopic === library.allTopicsLabel || item.topic === activeTopic;
      if (!topicMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
      );
    });

    if (sortBy === "az") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "pages") {
      list = [...list].sort((a, b) => b.pages - a.pages);
    } else {
      list = [...list].sort((a, b) =>
        String(b.publishedAt).localeCompare(String(a.publishedAt))
      );
    }
    return list;
  }, [activeTopic, query, sortBy]);

  return (
    <main className="wp-page">
      {/* ── Human-Centric Editorial Hero with Real Fanned White Papers ── */}
      <section className="wp-hero wp-hero--editorial" ref={heroRef}>
        <motion.div
          className="wp-hero__grid-bg"
          aria-hidden="true"
          style={reduceMotion ? {} : { y: heroGridY }}
        />
        <div className="wp-container">
          <div className="wp-hero__layout">
            <motion.div
              className="wp-hero__copy"
              style={reduceMotion ? {} : { y: heroCopyY }}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="wp-hero__accent-bar" aria-hidden="true">
                <i className="wp-hero__accent-blue" />
                <i className="wp-hero__accent-orange" />
              </span>
              <h1 className="wp-hero__title">
                {hero.headline}
                <span className="wp-hero__title-accent">
                  {hero.accent}
                </span>
              </h1>
              <p className="wp-hero__desc">
                {hero.description}
              </p>
              <div className="wp-hero__meta">
                <span>{fillText(hero.countLabel, { count: WHITE_PAPERS.length })}</span>
                <span className="wp-hero__dot" aria-hidden="true" />
                <span>{hero.byline}</span>
              </div>
            </motion.div>

            {/* Tactile fanned stack of real clickable white paper booklets */}
            <div className="wp-hero__fan" aria-label={hero.fanAriaLabel}>
              {featuredFan[1] && (
                <motion.div
                  className="wp-fan-item wp-fan-item--left"
                  style={reduceMotion ? {} : { y: heroBookLeftY }}
                  initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: -14 }}
                  animate={{ opacity: 1, y: 0, rotate: -11 }}
                  transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to={`/white-papers/${featuredFan[1].slug}`} aria-label={featuredFan[1].title}>
                    <WhitePaperBookCover
                      title={featuredFan[1].title}
                      topic={featuredFan[1].topic}
                      coverImage={featuredFan[1].coverImage}
                      size="fan-side"
                      bare
                    />
                  </Link>
                </motion.div>
              )}

              {featuredFan[2] && (
                <motion.div
                  className="wp-fan-item wp-fan-item--right"
                  style={reduceMotion ? {} : { y: heroBookRightY }}
                  initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 14 }}
                  animate={{ opacity: 1, y: 0, rotate: 10 }}
                  transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to={`/white-papers/${featuredFan[2].slug}`} aria-label={featuredFan[2].title}>
                    <WhitePaperBookCover
                      title={featuredFan[2].title}
                      topic={featuredFan[2].topic}
                      coverImage={featuredFan[2].coverImage}
                      size="fan-side"
                      bare
                    />
                  </Link>
                </motion.div>
              )}

              {featuredFan[0] && (
                <motion.div
                  className="wp-fan-item wp-fan-item--center"
                  style={reduceMotion ? {} : { y: heroBookCenterY }}
                  initial={reduceMotion ? false : { opacity: 0, y: 26, rotate: -4 }}
                  animate={{ opacity: 1, y: 0, rotate: -2 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to={`/white-papers/${featuredFan[0].slug}`} aria-label={featuredFan[0].title}>
                    <WhitePaperBookCover
                      title={featuredFan[0].title}
                      topic={featuredFan[0].topic}
                      coverImage={featuredFan[0].coverImage}
                      size="fan-main"
                      bare
                    />
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Filterable White Paper Library ── */}
      <section className="wp-library" aria-label={library.ariaLabel}>
        <div className="wp-container">
          <div className="wp-toolbar">
            <div className="wp-toolbar__heading">
              <h2 className="wp-toolbar__title">{library.title}</h2>
              <span className="wp-toolbar__count">
                {filtered.length} {filtered.length === 1 ? library.resultLabels.one : library.resultLabels.other}
              </span>
            </div>

            <div className="wp-toolbar__controls">
              <label className="wp-search">
                <Search strokeWidth={1.75} aria-hidden="true" />
                <input
                  type="search"
                  className="wp-search__input"
                  placeholder={library.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label={library.searchAriaLabel}
                />
              </label>

              <select
                className="wp-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label={library.sortAriaLabel}
              >
                {library.sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="wp-filters"
            role="tablist"
            aria-label={library.filtersAriaLabel}
          >
            {WHITE_PAPER_TOPICS.map((topic) => {
              const active = topic === activeTopic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`wp-filter-btn${active ? " is-active" : ""}`}
                  onClick={() => setActiveTopic(topic)}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="wp-empty">
              <h3>{library.emptyState.title}</h3>
              <p>
                {library.emptyState.text}
              </p>
              <button
                type="button"
                className="wp-filter-btn is-active"
                onClick={() => {
                  setActiveTopic(library.allTopicsLabel);
                  setQuery("");
                }}
              >
                {library.emptyState.resetLabel}
              </button>
            </div>
          ) : (
            <div className="wp-grid">
              {filtered.map((paper, idx) => (
                <motion.div
                  key={paper.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.52,
                    delay: (idx % 3) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    to={`/white-papers/${paper.slug}`}
                    className="wp-shelf-item"
                    aria-label={fillText(library.cardAriaLabel, { title: paper.title, format: paper.format, pages: paper.pages })}
                  >
                    <WhitePaperBookCover
                      title={paper.title}
                      topic={paper.topic}
                      coverImage={paper.coverImage}
                      size="showcase"
                      bare
                    />
                    <div className="wp-shelf-item__footer">
                      <span className="wp-shelf-item__meta">
                        <FileText strokeWidth={1.65} aria-hidden="true" />
                        <span>
                          {fillText(library.cardMeta, { format: paper.format, pages: paper.pages })}
                        </span>
                      </span>
                      <span className="wp-shelf-item__cta">
                        <span>{library.cardCtaLabel}</span>
                        <ArrowRight strokeWidth={1.9} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
