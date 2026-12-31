import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { useMemo, useState, useEffect, useRef } from "react";
import { blogContent } from "../../data/resourceCenter";
import ResourceLayout from "../../components/ResourceChrome";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { fillText } from "@/services/content/textTemplate";
import page_blog from "@/content/pages/resources/blog.json";

const page = page_blog;
const hero = getSection(page, "blog-hero");
const stories = getSection(page, "blog-stories");
const archive = getSection(page, "blog-archive");
const archImg = resolveAsset("assets/images/blog/architecture-lens.webp");

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 280, damping: 30 },
      opacity: { duration: 0.45 },
      scale: { duration: 0.45 },
    },
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: "spring", stiffness: 280, damping: 30 },
      opacity: { duration: 0.45 },
      scale: { duration: 0.45 },
    },
  }),
};

function ParallaxImage({ src, alt, className = "", containerClassName = "" }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${containerClassName}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.08 }}
        className={`w-full h-full object-cover will-change-transform ${className}`}
      />
    </div>
  );
}

export default function BlogPage() {
  const [category, setCategory] = useState(archive.allCategoryLabel);
  const PAGE_SIZE = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const headerRef = useRef(null);
  const { scrollYProgress: headerScroll } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"],
  });
  const headerTitleY = useTransform(headerScroll, [0, 1], [0, -24]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const filteredArticles = useMemo(() => {
    if (category === archive.allCategoryLabel) return blogContent.articles;
    return blogContent.articles.filter(
      (a) => a.category.toLowerCase() === category.toLowerCase()
    );
  }, [category]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredArticles.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredArticles, currentPage, PAGE_SIZE]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    document
      .getElementById(archive.anchor)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const lead = blogContent.featured;

  const carouselSlides = useMemo(
    () => {
      const slideImages = [
        archImg,
        lead.image.src,
        blogContent.articles[1]?.image.src || lead.image.src,
        blogContent.articles[0]?.image.src || lead.image.src,
      ];
      return stories.slides.map((slide, i) => ({ ...slide, image: slideImages[i] }));
    },
    [lead.image.src]
  );

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => (prev + 1) % carouselSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isHovered, carouselSlides.length]);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setSlideIndex(
      (prev) => (prev + newDirection + carouselSlides.length) % carouselSlides.length
    );
  };

  return (
    <ResourceLayout>
      <div className="journal-page-wrapper">
        {/* ── 1. CLEAN BLOG HERO SECTION (Title, Description & Suitable Visual) ── */}
        <section
          ref={headerRef}
          className="pt-28 pb-14 sm:pt-32 sm:pb-20 bg-gradient-to-br from-white via-[#F4F9FF] to-[#E8F3FE] border-b border-slate-200/80"
        >
          <div className="publication-width">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                className="lg:col-span-7"
                style={{ y: headerTitleY }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1
                  className="text-[#0F2A45] mb-5"
                  style={{
                    fontFamily:
                      "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                    fontSize: "var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))",
                    fontWeight: "var(--font-hero-weight, 800)",
                    lineHeight: "var(--font-hero-line-height, 1.05)",
                    letterSpacing: "var(--font-hero-letter-spacing, -0.035em)",
                  }}
                >
                  <span className="block">{hero.headline}</span>
                  <span className="block text-[#0085B8] bg-gradient-to-r from-[#0085B8] via-[#00bbde] to-[#F16a22] bg-clip-text text-transparent mt-1">
                    {hero.accent}
                  </span>
                </h1>

                <p
                  className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-2xl"
                  style={{
                    fontFamily:
                      "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                  }}
                >
                  {hero.description}
                </p>
              </motion.div>

              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-white">
                  <ParallaxImage
                    src={lead.image.src}
                    alt={lead.image.alt || hero.imageAltFallback}
                    containerClassName="h-[280px] sm:h-[340px]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── 2. LATEST & ONGOING LIVE POSTS CAROUSEL + TRIO ── */}
        <section className="journal-stories-section">
          <div className="publication-width">
            <motion.div
              className="journal-stories-header"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="stories-brand-title">
                <span className="stories-logo-mark">{stories.titleMark}</span>
                <span>{stories.title}</span>
              </div>
              <p>{stories.subtitle}</p>
            </motion.div>

            {/* Carousel Wrapper with Non-Overlapping Side Chevrons */}
            <motion.div
              className="stories-carousel-wrapper"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="stories-carousel-container !mb-0">
                <div className="stories-carousel-track">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.a
                      key={slideIndex}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      href={`/blog/${carouselSlides[slideIndex].slug}`}
                      className="stories-slide-item"
                    >
                      <img
                        src={carouselSlides[slideIndex].image}
                        alt={carouselSlides[slideIndex].title}
                        className="stories-slide-bg"
                      />
                      <div className="stories-slide-overlay">
                        <h3 className="stories-slide-title">
                          {carouselSlides[slideIndex].title}
                        </h3>
                        <span className="stories-slide-date">
                          {carouselSlides[slideIndex].date}
                        </span>
                      </div>
                    </motion.a>
                  </AnimatePresence>
                </div>

                <div className="carousel-indicators">
                  {carouselSlides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`carousel-dot ${i === slideIndex ? "active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setDirection(i > slideIndex ? 1 : -1);
                        setSlideIndex(i);
                      }}
                      aria-label={fillText(stories.slideDotAriaLabel, { n: i + 1 })}
                    />
                  ))}
                </div>
              </div>

              {/* Prev / Next Chevrons cleanly outside card frame on desktop */}
              <button
                type="button"
                className="carousel-nav-btn carousel-nav-prev"
                onClick={(e) => {
                  e.preventDefault();
                  paginate(-1);
                }}
                aria-label={stories.previousAriaLabel}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className="carousel-nav-btn carousel-nav-next"
                onClick={(e) => {
                  e.preventDefault();
                  paginate(1);
                }}
                aria-label={stories.nextAriaLabel}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </motion.div>

            {/* Three Highlight Cards Below Carousel */}
            <div className="stories-trio-grid">
              <motion.a
                href={stories.highlights[0].href}
                className="stories-trio-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
              >
                <ParallaxImage
                  src={blogContent.articles[2]?.image.src}
                  alt={blogContent.articles[2]?.title}
                  containerClassName="absolute inset-0 w-full h-full"
                />
                <div className="stories-trio-overlay">
                  <h4 className="stories-trio-title">
                    {stories.highlights[0].title}
                  </h4>
                  <span className="stories-trio-date">{stories.highlights[0].date}</span>
                </div>
              </motion.a>

              <motion.a
                href={stories.highlights[1].href}
                className="stories-trio-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2 }}
              >
                <ParallaxImage
                  src={blogContent.articles[6]?.image.src || blogContent.articles[0]?.image.src}
                  alt={stories.highlights[1].imageAlt}
                  containerClassName="absolute inset-0 w-full h-full"
                />
                <div className="stories-trio-overlay">
                  <h4 className="stories-trio-title">
                    {stories.highlights[1].title}
                  </h4>
                  <span className="stories-trio-date">{stories.highlights[1].date}</span>
                </div>
              </motion.a>

              <motion.a
                href={stories.highlights[2].href}
                className="stories-trio-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.3 }}
              >
                <ParallaxImage
                  src={blogContent.articles[3]?.image.src}
                  alt={stories.highlights[2].imageAlt}
                  containerClassName="absolute inset-0 w-full h-full"
                />
                <div className="stories-trio-overlay">
                  <h4 className="stories-trio-title">
                    {stories.highlights[2].title}
                  </h4>
                  <span className="stories-trio-date">{stories.highlights[2].date}</span>
                </div>
              </motion.a>
            </div>
          </div>
        </section>

        {/* ── 3. CATEGORY FILTER, BLOG ARCHIVE & NUMBERED PAGINATION ── */}
        <section className="journal-archive-feed" id={archive.anchor}>
          <div className="publication-width">
            <div className="mb-8">
              <div className="journal-categories-bar !pt-0 !justify-start">
                {[archive.allCategoryLabel, ...blogContent.categories].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`journal-cat-btn ${category === cat ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="archive-feed-head">
              <h2>{archive.title}</h2>
              <span>
                {fillText(archive.summary, { page: currentPage, total: totalPages, count: filteredArticles.length })}
              </span>
            </div>

            <div className="archive-feed-grid">
              {paginatedArticles.map((article, idx) => (
                <motion.a
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="archive-feed-item"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 2) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="archive-thumb">
                    <img src={article.image.src} alt={article.image.alt} />
                  </div>
                  <div className="archive-content">
                    <h4>{article.title}</h4>
                    <span className="archive-meta">
                      {fillText(archive.articleMeta, { date: formatDate(article.publishedAt), readingTime: article.readingTime })}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="archive-pagination">
                <button
                  type="button"
                  className="pagination-btn pagination-nav-btn inline-flex items-center gap-1.5"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  aria-label={archive.pagination.previousAriaLabel}
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>{archive.pagination.previousLabel}</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`pagination-btn ${pageNum === currentPage ? "active" : ""}`}
                    onClick={() => handlePageChange(pageNum)}
                    aria-label={fillText(archive.pagination.pageAriaLabel, { n: pageNum })}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  className="pagination-btn pagination-nav-btn inline-flex items-center gap-1.5"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  aria-label={archive.pagination.nextAriaLabel}
                >
                  <span>{archive.pagination.nextLabel}</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </ResourceLayout>
  );
}
