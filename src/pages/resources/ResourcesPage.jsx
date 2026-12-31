import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { SectionIntro } from "../../components/Editorial";
import ResourceLayout from "../../components/ResourceChrome";
import ParticleOcean3D from "../../components/ParticleOcean3D";
import { BLOG_POSTS } from "../../data/blog";
import { CASE_STUDIES } from "../../data/caseStudies";
import { WEBINARS } from "../../data/webinars";
import { PRESS_RELEASES } from "../../data/pressReleases";
import { getSection } from "@/services/content/pageContent";
import page_resources from "@/content/pages/resources/index.json";

const page = page_resources;
const hero = getSection(page, "resources-hero");
const blogsSec = getSection(page, "resources-blogs");
const webinarsSec = getSection(page, "resources-webinars");
const quoteSec = getSection(page, "resources-quote");
const casesSec = getSection(page, "resources-case-studies");
const pressSec = getSection(page, "resources-press");

const DISCIPLINES = blogsSec.disciplines;
const ALL_DISCIPLINES = DISCIPLINES[0];

function ParallaxImage({
  src,
  alt,
  className = "",
  speed = 0.1
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${speed * 100}%`, `${speed * 100}%`]
  );
  const y = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.45 });

  return <div ref={containerRef} className={`parallax-image-container ${className}`}>
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      style={{ y }}
      className="parallax-image-inner"
    />
  </div>;
}

function ParallaxLayer({
  children,
  distance = 22,
  className = ""
}) {
  const layerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: layerRef,
    offset: ["start end", "end start"]
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const y = useSpring(rawY, { stiffness: 80, damping: 26, mass: 0.5 });

  return <motion.div ref={layerRef} style={{ y }} className={className}>
    {children}
  </motion.div>;
}

export default function ResourcesPage() {
  const [selectedDiscipline, setSelectedDiscipline] = useState(ALL_DISCIPLINES);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  const { scrollYProgress: pageProgress } = useScroll();
  const orbTopY = useSpring(useTransform(pageProgress, [0, 1], [0, -140]), { stiffness: 60, damping: 24 });
  const orbMidY = useSpring(useTransform(pageProgress, [0, 1], [60, -120]), { stiffness: 60, damping: 24 });
  const orbBotY = useSpring(useTransform(pageProgress, [0, 1], [100, -160]), { stiffness: 60, damping: 24 });

  useEffect(() => {
    document.body.classList.add("resources-page-active");
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.8,
      infinite: false
    });
    window.__lenis = lenis;
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
      document.body.classList.remove("resources-page-active");
    };
  }, []);

  const featuredWebinar = WEBINARS.find((w) => w.id === webinarsSec.featuredId) || WEBINARS.find((w) => w.category === "Cybersecurity") || WEBINARS[0];
  const latestPress = PRESS_RELEASES && PRESS_RELEASES.length > 0 ? PRESS_RELEASES[0] : null;
  const activeCase = CASE_STUDIES[activeCaseIndex] || CASE_STUDIES[0];

  const handlePrevCase = () => {
    setSlideDirection(-1);
    setActiveCaseIndex((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  const handleNextCase = () => {
    setSlideDirection(1);
    setActiveCaseIndex((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  const nonAiPosts = BLOG_POSTS.filter((p) => {
    const title = p.title.toLowerCase();
    const cat = p.category.toLowerCase();
    const isAi = cat.includes("artificial intelligence") || title.includes("sovereign ai") || title.includes("ocr") || title.includes("speech model");
    return !isAi;
  });

  const filteredPosts = nonAiPosts.filter((post) => {
    if (selectedDiscipline !== ALL_DISCIPLINES) {
      if (selectedDiscipline === "E-Governance") {
        const matchesGov = post.category === "E-Governance" || post.category === "Digital Transformation" || post.title.toLowerCase().includes("process control") || post.title.toLowerCase().includes("delivery");
        if (!matchesGov) return false;
      } else if (selectedDiscipline === "Cloud & Infrastructure") {
        const matchesCloud = post.category === "Cloud" || post.category === "Cloud & Infrastructure" || post.title.toLowerCase().includes("data center") || post.title.toLowerCase().includes("telemetry");
        if (!matchesCloud) return false;
      } else if (selectedDiscipline === "Geospatial & GIS") {
        const matchesGis = post.category === "Digital Transformation" || post.title.toLowerCase().includes("satellite") || post.title.toLowerCase().includes("encroachment") || post.title.toLowerCase().includes("cadastral");
        if (!matchesGis) return false;
      } else if (!post.category.toLowerCase().includes(selectedDiscipline.toLowerCase())) {
        return false;
      }
    }
    return true;
  }).slice(0, 3);

  return <ResourceLayout>
    <div className="resources-ambient-brand-glow" aria-hidden="true">
      <motion.div className="resources-glow-orb-top" style={{ y: orbTopY }} />
      <motion.div className="resources-glow-orb-mid" style={{ y: orbMidY }} />
      <motion.div className="resources-glow-orb-bottom" style={{ y: orbBotY }} />
    </div>

    {/* HERO SECTION */}
    <ParticleOcean3D
      title={<>
        <span style={{ display: "block" }}>{hero.headline}</span>
        <span style={{ display: "block" }} className="ocean-accent-brand">
          {hero.accent}
        </span>
      </>}
    />

    {/* SECTION 01: BLOGS */}
    <section id={blogsSec.anchor} className="resource-block publication-width">
      <SectionIntro
        title={selectedDiscipline === ALL_DISCIPLINES ? blogsSec.title : `${blogsSec.titleFilteredPrefix}${selectedDiscipline}`}
        subtitle={blogsSec.subtitle}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {DISCIPLINES.map((discipline) => <button
          key={discipline}
          type="button"
          className={`resources-intent-btn ${selectedDiscipline === discipline ? "active" : ""}`}
          onClick={() => setSelectedDiscipline(discipline)}
        >
          {discipline}
        </button>)}
      </div>

      {filteredPosts.length === 0 ? <div className="border border-[#d9dcd6] bg-white p-12 text-center rounded-xl shadow-sm">
        <p className="text-base text-[#5b6472]">
          {blogsSec.emptyState.message}
        </p>
        <button
          type="button"
          className="mt-4 btn-primary-oasys"
          onClick={() => setSelectedDiscipline(ALL_DISCIPLINES)}
        >
          <span>{blogsSec.emptyState.ctaLabel}</span>
          <span className="circle">{blogsSec.emptyState.ctaIcon}</span>
        </button>
      </div> : <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post, idx) => <ParallaxLayer
          key={post.id}
          distance={12 + idx * 8}
          className="flex"
        >
          <article className="flex flex-1 flex-col border border-[#d9dcd6] bg-white rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#1657ff]/40">
            <div className="aspect-[16/10] overflow-hidden bg-[#ebeee8]">
              <ParallaxImage
                src={post.image}
                alt={post.title}
                speed={0.09}
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="mb-3 text-xl font-semibold leading-snug tracking-tight text-[#0b1220]">
                  {post.title}
                </h3>

                <p className="mb-6 text-sm leading-relaxed text-[#555852]">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#f0f2ed] pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-8 w-8 rounded-full object-cover border border-[#d9dcd6]"
                  />
                  <div className="text-sm font-semibold text-[#0b1220]">{post.author.name}</div>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#1657ff]"
                >
                  {blogsSec.readLabel}
                </Link>
              </div>
            </div>
          </article>
        </ParallaxLayer>)}
      </div>}

      <div className="mt-7 flex justify-end pt-2">
        <Link to={blogsSec.viewAll.href} className="btn-ghost-oasys">
          <span>{blogsSec.viewAll.label}</span>
          <span className="circle">{blogsSec.viewAll.icon}</span>
        </Link>
      </div>
    </section>

    {/* SECTION 02: WEBINARS */}
    {featuredWebinar && <section id={webinarsSec.anchor} className="resource-block publication-width">
      <SectionIntro
        title={webinarsSec.title}
        subtitle={webinarsSec.subtitle}
      />

      <ParallaxLayer distance={18}>
        <div className="resources-studio-banner rounded-2xl overflow-hidden border border-[#dce2ee] shadow-[0_20px_50px_-24px_rgba(11,18,32,0.14)]">
          <div className="resources-studio-media">
            <ParallaxImage
              src={featuredWebinar.thumbnail}
              alt={featuredWebinar.title}
              speed={0.11}
            />
          </div>

          <div className="resources-studio-content">
            <div>
              <h3 className="resources-studio-title">
                {featuredWebinar.title}
              </h3>
              <p className="resources-studio-desc">
                {featuredWebinar.description}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#d9dcd6] pt-5 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={featuredWebinar.speaker.avatar}
                  alt={featuredWebinar.speaker.name}
                  className="h-10 w-10 rounded-full object-cover border border-[#d9dcd6]"
                />
                <div>
                  <div className="text-sm font-semibold text-[#0b1220]">{featuredWebinar.speaker.name}</div>
                  <div className="text-sm text-[#5b6472]">{featuredWebinar.speaker.role}</div>
                </div>
              </div>

              <Link
                to={webinarsSec.cta.href}
                className="btn-primary-oasys"
              >
                <span>{webinarsSec.cta.label}</span>
                <span className="circle">{webinarsSec.cta.icon}</span>
              </Link>
            </div>
          </div>
        </div>
      </ParallaxLayer>
    </section>}

    {/* PHILOSOPHY QUOTE DIVIDER */}
    <section className="resources-philosophy-quote">
      <ParallaxLayer distance={20}>
        <div className="resources-quote-inner">
          <blockquote className="resources-quote-text">
            {quoteSec.quote}
          </blockquote>
          <cite className="resources-quote-author">
            {quoteSec.attribution}
          </cite>
        </div>
      </ParallaxLayer>
    </section>

    {/* SECTION 03: CASE STUDIES (PREMIUM BIG CARD + FADED RIGHT IMAGE + BOTH-SIDE CHEVRONS) */}
    {activeCase && <section id={casesSec.anchor} className="resource-block publication-width">
      <SectionIntro
        title={casesSec.title}
        subtitle={casesSec.subtitle}
      />

      <ParallaxLayer distance={18}>
        <div className="flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={handlePrevCase}
            aria-label={casesSec.previousAriaLabel}
            className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[#d6dce8] bg-white/95 backdrop-blur-md text-[#0b1220] shadow-[0_12px_28px_-10px_rgba(11,18,32,0.2)] transition-all duration-200 hover:border-[#1657ff] hover:bg-[#1657ff] hover:text-white hover:scale-105 cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <article className="relative flex-1 min-w-0 overflow-hidden rounded-2xl border border-[#dce2ee] bg-gradient-to-br from-white via-[#fafcff] to-[#f2f6fc] shadow-[0_28px_72px_-22px_rgba(11,18,32,0.16),0_8px_24px_-12px_rgba(22,87,255,0.08)] lg:min-h-[430px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCase.slug}
                initial={{ opacity: 0.25, x: slideDirection * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0.25, x: slideDirection * -24 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col lg:block lg:min-h-[430px]"
              >
                <div className="relative h-[260px] sm:h-[320px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[56%] overflow-hidden resources-case-image-fade">
                  <ParallaxImage
                    src={activeCase.image}
                    alt={activeCase.title}
                    speed={0.11}
                    className="h-full w-full"
                  />
                </div>

                <div className="relative z-10 flex flex-col justify-between gap-7 p-7 sm:p-10 lg:ml-[44%] lg:min-h-[430px] lg:p-12">
                  <div>
                    <div className="mb-5 pb-4 border-b border-[#e5eaf3] flex items-baseline gap-3 flex-wrap">
                      <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-[#0b1220]">
                        {activeCase.heroStat}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#526074]">
                        {activeCase.heroStatLabel}
                      </span>
                    </div>

                    <h3 className="mb-3 text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-[#0b1220]">
                      {activeCase.title}
                    </h3>

                    <p className="mb-5 text-sm sm:text-base leading-relaxed text-[#475569]">
                      {activeCase.summary}
                    </p>

                    <div className="text-sm font-semibold text-[#0b1220]">
                      {activeCase.client}
                    </div>
                  </div>

                  <div className="flex items-center justify-end border-t border-[#e5eaf3] pt-5">
                    <Link to={`/case-studies/${activeCase.slug}`} className="btn-primary-oasys">
                      <span>{casesSec.readLabel}</span>
                      <span className="circle">→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </article>

          <button
            type="button"
            onClick={handleNextCase}
            aria-label={casesSec.nextAriaLabel}
            className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-[#d6dce8] bg-white/95 backdrop-blur-md text-[#0b1220] shadow-[0_12px_28px_-10px_rgba(11,18,32,0.2)] transition-all duration-200 hover:border-[#1657ff] hover:bg-[#1657ff] hover:text-white hover:scale-105 cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </ParallaxLayer>

      <div className="mt-7 flex justify-end pt-2">
        <Link to={casesSec.viewAll.href} className="btn-ghost-oasys">
          <span>{casesSec.viewAll.label}</span>
          <span className="circle">{casesSec.viewAll.icon}</span>
        </Link>
      </div>
    </section>}

    {/* SECTION 04: PRESS RELEASES */}
    {latestPress && <section id={pressSec.anchor} className="resource-block publication-width">
      <SectionIntro
        title={pressSec.title}
        subtitle={pressSec.subtitle}
      />

      <ParallaxLayer distance={16}>
        <article className="resources-cover-story-card rounded-2xl overflow-hidden border border-[#dce2ee] shadow-[0_20px_50px_-24px_rgba(11,18,32,0.14)]">
          <div className="resources-cover-image-wrap">
            <ParallaxImage
              src={latestPress.image}
              alt={latestPress.title}
              speed={0.11}
            />
          </div>

          <div className="resources-cover-content">
            <div>
              <h3 className="resources-cover-title">
                {latestPress.title}
              </h3>
              <p className="resources-cover-excerpt">
                {latestPress.lede}
              </p>
            </div>

            <div className="resources-author-bar">
              <div className="text-sm font-semibold text-[#5b6472]">
                {latestPress.date}
              </div>

              <Link to={`/press/${latestPress.slug}`} className="btn-primary-oasys">
                <span>{pressSec.readLabel}</span>
                <span className="circle">→</span>
              </Link>
            </div>
          </div>
        </article>
      </ParallaxLayer>

      <div className="mt-7 flex justify-end pt-2">
        <Link to={pressSec.viewAll.href} className="btn-ghost-oasys">
          <span>{pressSec.viewAll.label}</span>
          <span className="circle">{pressSec.viewAll.icon}</span>
        </Link>
      </div>
    </section>}
  </ResourceLayout>;
}
