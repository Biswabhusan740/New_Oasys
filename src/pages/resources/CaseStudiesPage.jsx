import { useState, useMemo, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid,
  ListFilter,
} from "lucide-react";
import { CASE_STUDIES, SECTORS } from "../../data/caseStudies";
import ResourceLayout from "../../components/ResourceChrome";
import { CubertoHero, GetInTouchCta, ScrollMarquee, SplitLines, useSmoothScroll } from "./CaseStudiesMotion";

import { getSection } from "@/services/content/pageContent";
import { fillText } from "@/services/content/textTemplate";
import page_case_studies from "@/content/pages/resources/case-studies.json";

const page = page_case_studies;
const hero = getSection(page, "case-studies-hero");
const listing = getSection(page, "case-studies-listing");
const cta = getSection(page, "case-studies-cta");

const ITEMS_PER_PAGE = 6;
const SMOOTH_SPRING = { stiffness: 90, damping: 24, mass: 0.5 };

/**
 * Cuberto-style staggered project card with:
 * - Large rounded photographic frame with scroll-linked inner parallax
 * - Spring-tracked floating "Explore" cursor pill on desktop hover
 * - Minimal typography below (zero cluttered card boxes)
 */
function CubertoCaseCard({ study, index }) {
  const frameRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Scroll-linked parallax inside the rounded showcase frame
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, SMOOTH_SPRING);
  const imgY = useTransform(smoothScroll, [0, 1], ["-9%", "9%"]);
  const frameScale = useTransform(smoothScroll, [0, 0.32], [0.86, 1]);
  const frameRadius = useTransform(smoothScroll, [0, 0.32], [56, 28]);

  // Magnetic spring cursor follower inside the image frame
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.5 });
  const cursorY = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  // Cuberto staggered 2-column rhythm: offset every right-column card downward
  const isRightColumn = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col ${isRightColumn ? "md:mt-20 lg:mt-28" : ""}`}
    >
      <Link
        to={`/case-studies/${study.slug}`}
        className="block no-underline focus:outline-none"
      >
        {/* Rounded Showcase Image Frame */}
        <motion.div
          ref={frameRef}
          style={{
            scale: frameScale,
            borderRadius: frameRadius,
            WebkitMaskImage: "-webkit-radial-gradient(white, black)",
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onMouseMove={handleMouseMove}
          className="relative isolate w-full aspect-[4/3] rounded-[28px] overflow-hidden bg-[#E2E8F0] md:cursor-none will-change-transform"
        >
          <motion.div
            style={{ y: imgY, scale: 1.16, borderRadius: "inherit" }}
            className="h-full w-full overflow-hidden will-change-transform"
          >
            <img
              src={study.image}
              alt={study.title}
              loading="lazy"
              style={{ borderRadius: "inherit" }}
              className="h-full w-full object-cover rounded-[28px] transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>

          {/* Subtle dark vignette on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0F2A45]/0 transition-colors duration-300 group-hover:bg-[#0F2A45]/20"
          />

          {/* Spring-Tracked Magnetic Cursor Pill ("Explore") */}
          <motion.div
            aria-hidden="true"
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{
              scale: hovered ? 1 : 0,
              opacity: hovered ? 1 : 0,
            }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none hidden md:flex absolute left-0 top-0 h-24 w-24 items-center justify-center rounded-full bg-white text-[#0F2A45] text-sm font-bold tracking-wide shadow-2xl"
          >
            <span>{listing.cardCursorLabel}</span>
          </motion.div>
        </motion.div>

        {/* Minimal Editorial Caption Below Frame (No Card Box) */}
        <div className="mt-5 sm:mt-6 px-1">
          <div className="flex items-center justify-end gap-4">
            <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-all duration-300 group-hover:text-[#F16a22] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
          </div>

          <h3
            className="m-0 mt-2 text-xl sm:text-2xl lg:text-[26px] font-semibold text-[#0F2A45] leading-snug tracking-tight transition-colors duration-200"
            style={{
              color: "#0F2A45",
              fontFamily:
                "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            }}
          >
            {study.title}
          </h3>

          <p className="m-0 mt-2 max-w-lg text-sm sm:text-[15px] text-[#475569] leading-relaxed line-clamp-2">
            {study.summary}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

export default function CaseStudiesPage() {
  useSmoothScroll();
  const archiveRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("paginated");

  const filteredStudies = useMemo(() => {
    return CASE_STUDIES.filter((study) => {
      const matchesCategory =
        activeCategory === "All" ||
        study.category === activeCategory ||
        study.sector === activeCategory;

      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        study.title.toLowerCase().includes(q) ||
        study.client.toLowerCase().includes(q) ||
        study.summary.toLowerCase().includes(q) ||
        study.sector.toLowerCase().includes(q) ||
        study.category.toLowerCase().includes(q) ||
        study.techStack.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, query]);

  const totalPages = Math.ceil(filteredStudies.length / ITEMS_PER_PAGE) || 1;
  const displayedStudies = useMemo(() => {
    if (viewMode === "scroll") return filteredStudies;
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredStudies.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredStudies, currentPage, viewMode]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      archiveRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <ResourceLayout>
      <div className="bg-white text-[#0F2A45] min-h-screen">
        {/* ── 1. REALISTIC EDITORIAL HERO ── */}
        <CubertoHero lines={hero.headlineLines} description={hero.description} scrollAriaLabel={hero.scrollAriaLabel} />
        <ScrollMarquee text={hero.marqueeText} />

        {/* ── 2. CUBERTO-STYLE STAGGERED DARK GALLERY ── */}
        <section
          id={listing.anchor}
          ref={archiveRef}
          className="relative bg-white py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {/* Minimal Editorial Heading + View Toggle */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <SplitLines
                  lines={[listing.heading]}
                  className="m-0 font-bold text-[#0F2A45] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)", lineHeight: 1.05 }}
                />
              </div>

              <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-[#F3F6F9] p-1 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode("paginated")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "paginated"
                      ? "bg-[#0085B8] text-white"
                      : "text-[#475569] hover:text-[#0F2A45]"
                  }`}
                >
                  <ListFilter className="h-3.5 w-3.5" />
                  <span>{listing.viewToggle.paginatedLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("scroll")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "scroll"
                      ? "bg-[#0085B8] text-white"
                      : "text-[#475569] hover:text-[#0F2A45]"
                  }`}
                >
                  <Grid className="h-3.5 w-3.5" />
                  <span>{listing.viewToggle.showAllLabel}</span>
                </button>
              </div>
            </div>

            {/* Minimal Pill Filter Bar + Underline Search */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-10 mb-12 border-b border-slate-200">
              <div className="flex flex-wrap gap-2" role="tablist">
                {SECTORS.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                        active
                          ? "bg-[#0085B8] text-white border-[#0085B8]"
                          : "bg-transparent text-[#475569] border-slate-300 hover:border-[#0085B8] hover:text-[#0F2A45]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 text-[#475569]" />
                <input
                  type="text"
                  placeholder={listing.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full border-0 border-b border-slate-300 bg-transparent pl-7 pr-7 py-2 text-sm text-[#0F2A45] placeholder:text-[#64748B] outline-none focus:border-[#0085B8] transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={listing.clearSearchAriaLabel}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F2A45] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Empty State */}
            {filteredStudies.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-xl font-semibold text-[#475569]">
                  {listing.emptyState.message}
                </p>
                <button
                  type="button"
                  className="mt-5 oasys-cta oasys-cta--primary"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("All");
                  }}
                >
                  <span>{listing.emptyState.resetLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Staggered 2-Column Cuberto Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-14 sm:gap-y-16 md:gap-y-8">
              {displayedStudies.map((study, index) => (
                <CubertoCaseCard key={study.id} study={study} index={index} />
              ))}
            </div>

            {/* Minimal Dark Pagination */}
            {viewMode === "paginated" && totalPages > 1 && (
              <div className="mt-20 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs sm:text-sm text-[#475569]">
                  {fillText(listing.pagination.summary, {
                    from: (currentPage - 1) * ITEMS_PER_PAGE + 1,
                    to: Math.min(currentPage * ITEMS_PER_PAGE, filteredStudies.length),
                    total: filteredStudies.length,
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-[#0F2A45] transition hover:bg-[#F3F6F9] disabled:opacity-35 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>{listing.pagination.previousLabel}</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`h-8 w-8 rounded-full text-xs font-bold transition cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-[#0085B8] text-white"
                            : "text-[#475569] hover:bg-[#F3F6F9]"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-4 py-1.5 text-xs font-semibold text-[#0F2A45] transition hover:bg-[#F3F6F9] disabled:opacity-35 cursor-pointer"
                  >
                    <span>{listing.pagination.nextLabel}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ── 3. GET IN TOUCH ── */}
        <GetInTouchCta
          title={cta.titleLines}
          text={cta.text}
          label={cta.cta.label}
          to={cta.cta.href}
          LinkComponent={Link}
        />
      </div>
    </ResourceLayout>
  );
}
