import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  CSR_EVENTS_ARCHIVE,
  groupPublishedCsrEventsByYear,
} from "../../data/csrData";
import useSmoothParallaxScroll from "../../hooks/useSmoothParallaxScroll";
import RichText from "../../components/common/RichText";
import { getSection } from "@/services/content/pageContent";
import page_csr from "@/content/pages/company/csr.json";
import CsrLightbox from "./CsrLightbox";
import CsrShowcase from "./CsrShowcase";
import "./csr.css";

const csrPage = page_csr;
const hero = getSection(csrPage, "csr-hero");
const invite = getSection(csrPage, "csr-invite");
const emptyYearMessage = getSection(csrPage, "csr-stories").emptyYearMessage;

const sortedImages = (event) =>
  [...(event.images || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

/**
 * Corporate Social Responsibility — editorial story page.
 * Same visual language as the press pages: atmospheric blue canvas,
 * hollow outlined display word, rounded photography, navy/blue/orange palette.
 */
export default function CsrPage() {
  useSmoothParallaxScroll();
  const heroRef = useRef(null);
  const inviteRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 80, damping: 24, mass: 0.55 });
  const heroImgY = useTransform(smoothHero, [0, 1], [0, 88]);
  const heroImgScale = useTransform(smoothHero, [0, 1], [1.02, 1.12]);
  const heroWordX = useTransform(smoothHero, [0, 1], [0, -52]);
  const heroWordY = useTransform(smoothHero, [0, 1], [0, -24]);
  const heroCopyY = useTransform(smoothHero, [0, 1], [0, -34]);

  const { scrollYProgress: inviteScroll } = useScroll({
    target: inviteRef,
    offset: ["start end", "end start"],
  });
  const smoothInvite = useSpring(inviteScroll, { stiffness: 80, damping: 24, mass: 0.55 });
  const inviteY = useTransform(smoothInvite, [0, 1], [28, -22]);

  const { years, grouped } = useMemo(
    () => groupPublishedCsrEventsByYear(CSR_EVENTS_ARCHIVE),
    []
  );
  const [activeYear, setActiveYear] = useState(() => years[0] ?? null);
  const [lightbox, setLightbox] = useState(null);
  // Ids of stories whose photo strip the visitor has collapsed (open by default)
  const [collapsed, setCollapsed] = useState(() => new Set());
  const toggleStrip = (id) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const totalEvents = years.reduce((n, y) => n + (grouped[y] || []).length, 0);

  const events = activeYear != null ? grouped[activeYear] || [] : [];

  // Lead photograph for the hero: first image of the newest event that has one
  const heroImage = useMemo(() => {
    for (const y of years) {
      for (const ev of grouped[y] || []) {
        const first = sortedImages(ev)[0];
        if (first) return first;
      }
    }
    return null;
  }, [years, grouped]);

  const openImage = (images, index, title) =>
    setLightbox({ images, activeIndex: index, eventTitle: title });

  return (
    <main className="csr-page">
      {/* ── 1 · Opening: a human headline and one real photograph ── */}
      <header className="csr-hero" ref={heroRef}>
        <div className="csr-hero__stage">
          {heroImage && (
            <motion.img
              src={heroImage.src}
              alt={heroImage.alt}
              className="csr-hero__img"
              style={reduceMotion ? {} : { y: heroImgY, scale: heroImgScale }}
            />
          )}
          <div className="csr-hero__shade" aria-hidden="true" />
          <motion.span
            className="csr-hero__word"
            aria-hidden="true"
            style={reduceMotion ? {} : { x: heroWordX, y: heroWordY }}
          >
            {hero.displayWord}
          </motion.span>
          <motion.div
            className="csr-hero__copy"
            style={reduceMotion ? {} : { y: heroCopyY }}
          >
            <Link to={hero.backLink.href} className="csr-back">
              {hero.backLink.label}
            </Link>
            <h1 className="csr-hero__title">
              <RichText segments={hero.headingSegments} />
            </h1>
            <p className="csr-hero__lead">
              {hero.description}
            </p>
            <div className="csr-hero__actions">
              <a href={hero.cta.href} className="csr-hero__cta">
                {hero.cta.label} <span aria-hidden="true">↓</span>
              </a>
              <ul className="csr-hero__stats">
                <li><strong>{totalEvents}</strong> initiatives</li>
                <li><strong>{years.length}</strong> {years.length === 1 ? "year" : "years"}</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </header>

      {/* ── 2 · Our stories, year by year ── */}
      <section id="csr-stories" className="csr-stories" aria-label="Our CSR activities">
        <div className="csr-container csr-container--wide">
          {years.length > 1 && (
            <div className="csr-years" role="tablist" aria-label="Choose a year">
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={year === activeYear}
                  className={`csr-year${year === activeYear ? " is-active" : ""}`}
                  onClick={() => setActiveYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          )}

          {events.length === 0 && (
            <p className="csr-empty">
              {emptyYearMessage}
            </p>
          )}

          {events.map((event) => {
            const images = sortedImages(event);
            const isOpen = !collapsed.has(event.id);
            return (
              <article key={event.id} className="csr-story">
                <CsrShowcase
                  event={event}
                  images={images}
                  isOpen={isOpen}
                  onToggle={() => toggleStrip(event.id)}
                  onOpen={openImage}
                />
              </article>
            );
          })}
        </div>
      </section>

      {/* ── 3 · Invitation ── */}
      <section className="csr-invite" ref={inviteRef}>
        <motion.div
          className="csr-container csr-invite__inner"
          style={reduceMotion ? {} : { y: inviteY }}
        >
          <h2>{invite.heading}</h2>
          <p>
            {invite.description}
          </p>
          <Link to={invite.action.href} className="csr-invite__btn">
            {invite.action.label} <ArrowRight aria-hidden="true" />
          </Link>
        </motion.div>
      </section>

      {lightbox && (
        <CsrLightbox
          images={lightbox.images}
          activeIndex={lightbox.activeIndex}
          eventTitle={lightbox.eventTitle}
          onChangeIndex={(n) =>
            setLightbox((p) => (p ? { ...p, activeIndex: n } : p))
          }
          onClose={() => setLightbox(null)}
        />
      )}
    </main>
  );
}
