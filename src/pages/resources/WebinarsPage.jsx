import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { webinarsContent } from "../../data/resourceCenter";
import { SectionIntro } from "../../components/Editorial";
import ResourceLayout from "../../components/ResourceChrome";
import WebinarParticleHero from "../../components/WebinarParticleHero";
import useSiena from "../../common/customHooks/useSiena";

import { getSection } from "@/services/content/pageContent";
import { fillText } from "@/services/content/textTemplate";
import { getEmail } from "@/services/content/contactDetails";
import page_webinars from "@/content/pages/resources/webinars.json";

const page = page_webinars;
const hero = getSection(page, "webinars-hero");
const upcoming = getSection(page, "webinars-upcoming");
const past = getSection(page, "webinars-past");

const TOPICS = hero.topics;

export default function WebinarsPage() {
  const archiveRef = useRef(null);
  const upcomingRef = useRef(null);
  const { layer } = useSiena();
  const [showArchive, setShowArchive] = useState(false);
  const [topic, setTopic] = useState("All");
  const [upcomingSlide, setUpcomingSlide] = useState(0);

  const { scrollYProgress: upcomingScroll } = useScroll({
    target: upcomingRef,
    offset: ["start end", "end start"]
  });
  const smoothUpcoming = useSpring(upcomingScroll, {
    stiffness: 90,
    damping: 24,
    mass: 0.5
  });
  const upcomingImgY = useTransform(smoothUpcoming, [0, 1], ["-6%", "6%"]);

  const filteredUpcoming = useMemo(
    () =>
      topic === "All"
        ? webinarsContent.upcoming
        : webinarsContent.upcoming.filter((event) => event.topic === topic),
    [topic]
  );

  const filteredPast = useMemo(
    () =>
      topic === "All"
        ? webinarsContent.past
        : webinarsContent.past.filter((event) => event.topic === topic),
    [topic]
  );

  useEffect(() => {
    setUpcomingSlide(0);
  }, [topic, filteredUpcoming.length]);

  const hasMultipleUpcoming = filteredUpcoming.length > 1;
  const activeUpcomingIndex =
    filteredUpcoming.length > 0 ? upcomingSlide % filteredUpcoming.length : 0;
  const activeUpcoming = filteredUpcoming[activeUpcomingIndex] || null;

  const handlePrevUpcoming = () => {
    if (!hasMultipleUpcoming) return;
    setUpcomingSlide((prev) =>
      prev === 0 ? filteredUpcoming.length - 1 : prev - 1
    );
  };

  const handleNextUpcoming = () => {
    if (!hasMultipleUpcoming) return;
    setUpcomingSlide((prev) => (prev + 1) % filteredUpcoming.length);
  };

  return (
    <ResourceLayout>
      {/* ── Hero Section (Untouched) ── */}
      <WebinarParticleHero
        activeTopic={topic}
        title={hero.headline}
        topics={TOPICS}
        onTopicChange={(selectedTopic) => setTopic(selectedTopic)}
      />

      {/* ── 1. Upcoming Events (Single card or Slider for N events) ── */}
      <section
        ref={upcomingRef}
        className="resource-block publication-width upcoming-events-section"
        id={upcoming.anchor}
      >
        <SectionIntro
          title={upcoming.title}
          subtitle={upcoming.subtitle}
        />

        {activeUpcoming ? (
          <div className="stories-carousel-wrapper !mb-0">
            <div className="stories-carousel-container !mb-0">
              <div
                className="stories-carousel-track flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${activeUpcomingIndex * 100}%)`
                }}
              >
                {filteredUpcoming.map((event) => {
                  const date = new Date(event.startsAt);
                  const formattedDate = date.toLocaleDateString("en", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "Asia/Kolkata"
                  });
                  const formattedTime = date.toLocaleTimeString("en", {
                    hour: "numeric",
                    minute: "2-digit",
                    timeZone: "Asia/Kolkata"
                  });

                  return (
                    <div
                      key={event.id || event.title}
                      className="stories-slide relative shrink-0 w-full min-h-[420px] sm:min-h-[460px] overflow-hidden"
                    >
                      <motion.img
                        src={event.image.src}
                        alt={event.image.alt}
                        style={{ y: upcomingImgY, scale: 1.14 }}
                        className="absolute inset-0 h-full w-full object-cover will-change-transform"
                      />
                      <div className="stories-slide-overlay">
                        <div className="stories-slide-content" style={layer(6)}>
                          <h3 className="stories-slide-title">{event.title}</h3>
                          <p className="max-w-2xl text-sm sm:text-base text-white/85 mb-4 leading-relaxed">
                            {event.description}
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="stories-slide-date">
                              {fillText(upcoming.slideSummary, {
                                date: formattedDate,
                                time: formattedTime,
                                duration: event.duration,
                                speaker: event.speaker.name
                              })}
                            </div>
                            <a
                              className="oasys-cta oasys-cta--primary !min-h-0 !py-2.5 !px-5 !text-sm"
                              href={`mailto:${getEmail("general").address}?subject=${encodeURIComponent(
                                fillText(upcoming.registerSubject, { title: event.title })
                              )}`}
                            >
                              <span>{upcoming.registerLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {hasMultipleUpcoming && (
                <div className="carousel-indicators" aria-label={upcoming.indicatorsAriaLabel}>
                  {filteredUpcoming.map((event, idx) => (
                    <button
                      key={event.id || event.title}
                      type="button"
                      className={
                        idx === activeUpcomingIndex
                          ? "carousel-dot active"
                          : "carousel-dot"
                      }
                      aria-label={fillText(upcoming.dotAriaLabel, { n: idx + 1, title: event.title })}
                      onClick={() => setUpcomingSlide(idx)}
                    />
                  ))}
                </div>
              )}
            </div>

            {hasMultipleUpcoming && (
              <>
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-prev"
                  aria-label={upcoming.previousAriaLabel}
                  onClick={handlePrevUpcoming}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn carousel-nav-next"
                  aria-label={upcoming.nextAriaLabel}
                  onClick={handleNextUpcoming}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-8 text-center">
            <p className="text-base text-slate-600 mb-4">
              {fillText(upcoming.emptyState.message, { topic })}
            </p>
            <button
              type="button"
              onClick={() => setTopic("All")}
              className="oasys-cta oasys-cta--primary !min-h-0 !py-2.5 !px-5 !text-sm"
            >
              <span>{upcoming.emptyState.resetLabel}</span>
            </button>
          </div>
        )}
      </section>

      {/* ── 2. Past Events (Supports N recorded webinars) ── */}
      <section className="webinar-archive" id={past.anchor}>
        <div className="publication-width">
          <div className="archive-heading">
            <SectionIntro
              title={past.title}
              subtitle={past.subtitle}
            />
            {!showArchive && filteredPast.length > 1 && (
              <div className="archive-controls">
                <button
                  type="button"
                  onClick={() =>
                    archiveRef.current?.scrollBy({ left: -520, behavior: "smooth" })
                  }
                >
                  {past.previousLabel}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    archiveRef.current?.scrollBy({ left: 520, behavior: "smooth" })
                  }
                >
                  {past.nextLabel}
                </button>
              </div>
            )}
          </div>

          {filteredPast.length > 0 ? (
            <>
              <div
                ref={archiveRef}
                className={
                  showArchive
                    ? "past-event-theater-grid show-all"
                    : "past-event-theater-grid"
                }
              >
                {filteredPast.map((event, index) => {
                  const pastIndex = webinarsContent.past.indexOf(event);
                  const detailIndex = pastIndex >= 0 ? pastIndex + 1 : index + 1;
                  return (
                    <article
                      key={event.id || event.title}
                      className="past-event-video-card"
                    >
                      <div className="past-video-stage">
                        <img src={event.image.src} alt={event.image.alt} />
                      </div>

                      <div className="past-video-body">
                        <div className="past-video-meta">
                          <span className="past-video-date">
                            {new Date(event.startsAt).toLocaleDateString("en", {
                              month: "short",
                              year: "numeric",
                              timeZone: "Asia/Kolkata"
                            })}
                          </span>
                        </div>

                        <h3>{event.title}</h3>
                        <p>{event.description}</p>

                        <div className="past-video-speaker">
                          <span>{past.speakerPrefix}</span>
                          <b>
                            {fillText(past.speakerSummary, { name: event.speaker.name, role: event.speaker.role })}
                          </b>
                        </div>

                        <div className="past-video-actions">
                          <a
                            href={fillText(past.watchHref, { index: detailIndex })}
                            className="oasys-cta oasys-cta--primary !min-h-0 !py-2.5 !px-5 !text-sm flex-1 !justify-center"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>{past.watchLabel}</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredPast.length > 2 && (
                <button
                  type="button"
                  className="view-archive-button"
                  onClick={() => setShowArchive(!showArchive)}
                >
                  {showArchive ? past.collapseLabel : past.showAllLabel}
                  <span>{showArchive ? past.collapseIcon : past.showAllIcon}</span>
                </button>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-8 text-center">
              <p className="text-base text-slate-600 mb-4">
                {fillText(past.emptyState.message, { topic })}
              </p>
              <button
                type="button"
                onClick={() => setTopic("All")}
                className="oasys-cta oasys-cta--primary !min-h-0 !py-2.5 !px-5 !text-sm"
              >
                <span>{past.emptyState.resetLabel}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </ResourceLayout>
  );
}
