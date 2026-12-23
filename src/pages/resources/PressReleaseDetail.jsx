import { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Play,
} from "lucide-react";
import ResourceLayout from "../../components/ResourceChrome";
import darkSummitThumb from "../../assets/images/egov/governance-summit-thumb.webp";
import GovernanceVideoShowcase from "../egovernance/sections/GovernanceVideoShowcase/GovernanceVideoShowcase";
import summitAudience from "../../assets/images/egov/summit-audience.jpg";
import { MEDIA_CONTACT, PRESS_RELEASES } from "../../data/pressReleases";

function formatPressDate(isoDate) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getEditorialKeyword(slug = "") {
  const s = slug.toLowerCase();
  if (s.includes("governance") || s.includes("odisha")) return "governance";
  if (s.includes("iso") || s.includes("security")) return "security";
  if (s.includes("osrtc") || s.includes("fleet")) return "mobility";
  if (s.includes("cmmi")) return "excellence";
  if (s.includes("ouat") || s.includes("campus")) return "education";
  if (s.includes("cto") || s.includes("leadership")) return "leadership";
  return "milestone";
}

// Pages that show only hero + cinematic showcase (no article body / recent releases)
const SHOWCASE_ONLY_SLUGS = new Set(["oasys-partners-with-osrtc-for-ai-portal"]);

export default function PressReleaseDetail({ release, allReleases }) {
  const showcaseOnly = SHOWCASE_ONLY_SLUGS.has(release.slug);
  const thumbRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const displayKeyword = getEditorialKeyword(release.slug);

  // Subtle editorial parallax inside the thumbnail frame
  const { scrollYProgress: thumbScroll } = useScroll({
    target: thumbRef,
    offset: ["start end", "end start"],
  });
  const smoothThumb = useSpring(thumbScroll, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });
  const thumbY = useTransform(smoothThumb, [0, 1], ["-5%", "5%"]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [release.slug]);

  const releaseMeta = useMemo(
    () => PRESS_RELEASES.find((r) => r.slug === release.slug),
    [release.slug]
  );

  // Pick the 3 most recent other press releases for seamless SPA rerouting
  const recentReleases = useMemo(() => {
    const metaBySlug = new Map(PRESS_RELEASES.map((r) => [r.slug, r]));
    return allReleases
      .filter((item) => item.slug !== release.slug)
      .sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""))
      .slice(0, 3)
      .map((item) => {
        const meta = metaBySlug.get(item.slug);
        return {
          ...item,
          readTime: meta?.readTime ?? "2 min read",
        };
      });
  }, [allReleases, release.slug]);

  const readTime = releaseMeta?.readTime ?? "2 min read";

  const paragraphs = useMemo(
    () =>
      String(release.content || "")
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    [release.content]
  );

  return (
    <ResourceLayout>
      <motion.div
        className="reading-progress"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Atmospheric faded OASYS primary-blue canvas (NOT stark white) */}
      <article
        className="relative w-full overflow-x-clip pt-32 pb-24 sm:pt-36 sm:pb-28"
        style={{
          background:
            "radial-gradient(ellipse 72% 48% at 14% 8%, rgba(0, 133, 184, 0.14) 0%, rgba(234, 245, 250, 0) 68%), radial-gradient(ellipse 56% 42% at 92% 24%, rgba(241, 106, 34, 0.08) 0%, rgba(241, 106, 34, 0) 70%), linear-gradient(180deg, #E8F4FA 0%, #F1F8FC 40%, #EBF5FA 100%)",
        }}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Clean Back Pill */}
          <Link
            to="/press"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm px-5 py-2.5 text-sm font-semibold text-[#0F2A45] no-underline shadow-[0_6px_18px_-8px_rgba(0,133,184,0.28)] ring-1 ring-[#0085B8]/15 transition hover:bg-white hover:text-[#0085B8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to press releases</span>
          </Link>

          {/* Prominent Brand-Guideline Headline (Zero Eyebrows, Uncluttered) */}
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 sm:mt-11 max-w-4xl"
          >
            <h1
              className="m-0 font-semibold text-[#0F2A45] tracking-tight"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "clamp(2.15rem, 4.4vw, 3.85rem)",
                lineHeight: 1.09,
                letterSpacing: "-0.03em",
              }}
            >
              {release.title}
            </h1>
          </motion.header>

          {/* Creative Editorial Thumbnail Stage (Dark Video Thumbnail + Blurry Blue Rect + Orange Faded Circle + Visible Right Word) */}
          <motion.figure
            ref={thumbRef}
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative m-0 mt-12 sm:mt-14 pt-16 pb-12 px-4 sm:pt-24 sm:pb-14 sm:pl-8 sm:pr-28 lg:pr-36"
          >
            {/* Giant Hollow Outlined Content-Related Word Clearly Revealed Above Card */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:block absolute left-10 top-0 z-0 font-semibold leading-none tracking-[-0.03em] lowercase"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "clamp(4.2rem, 8.6vw, 7.2rem)",
                color: "transparent",
                WebkitTextStroke: "1.6px rgba(15, 42, 69, 0.42)",
              }}
            >
              {displayKeyword}
            </span>

            {/* Column-wise Stacked Hollow Outlined "blog" Along Right Edge (Faded & Clearly Visible) */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none hidden sm:flex flex-col items-center justify-center absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 gap-1"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 65%, rgba(0,0,0,0.22) 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 65%, rgba(0,0,0,0.22) 100%)",
              }}
            >
              {["b", "l", "o", "g"].map((letter) => (
                <span
                  key={letter}
                  className="block font-semibold uppercase leading-[0.88] tracking-tight"
                  style={{
                    fontFamily:
                      "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                    fontSize: "clamp(2.8rem, 4.6vw, 4.2rem)",
                    color: "transparent",
                    WebkitTextStroke: "1.5px rgba(0, 133, 184, 0.58)",
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>

            {/* Soft Blurry Translucent Blue Rounded Rectangle — Reduced Height & Opacity */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1 top-12 sm:left-2 sm:top-16 z-[1] h-28 w-44 sm:h-32 sm:w-64 rounded-[28px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0, 133, 184, 0.42) 0%, rgba(85, 169, 195, 0.24) 75%, rgba(0, 133, 184, 0) 100%)",
                filter: "blur(14px)",
              }}
            />

            {/* Soft Faded & Slightly Blurred OASYS Orange Circle — Aligned Far Right Corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-2 sm:right-16 lg:right-20 sm:bottom-3 z-[1] h-28 w-28 sm:h-36 sm:w-36 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 42% 42%, rgba(241, 106, 34, 0.68) 0%, rgba(241, 106, 34, 0.36) 58%, rgba(241, 106, 34, 0) 100%)",
                filter: "blur(5px)",
              }}
            />

            {/* Crisp Dark Editorial Video-Style Thumbnail with Centered Play Button */}
            <div className="group relative z-10 aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-[#0B1E33] shadow-[0_36px_80px_-24px_rgba(15,42,69,0.44)]">
              <motion.img
                src={darkSummitThumb}
                alt={release.image?.alt || release.title}
                style={{ y: thumbY, scale: 1.12 }}
                className="block h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06] will-change-transform"
              />
              {/* Deep cinematic indigo-navy scrim matching moody video thumbnail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10, 24, 44, 0.28) 0%, rgba(10, 24, 44, 0.18) 45%, rgba(10, 24, 44, 0.62) 100%)",
                }}
              />

              {/* Centered Video Thumbnail Play Button */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#0085B8]/30 transition-transform duration-300 group-hover:scale-105"
              >
                <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#0085B8] shadow-[0_12px_28px_rgba(0,95,138,0.45)]">
                  <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                </span>
              </div>
            </div>
          </motion.figure>
        </div>

        {/* ── Second section: cinematic video showcase ── */}
        <GovernanceVideoShowcase
          topWord={displayKeyword}
          rightWord={showcaseOnly ? "odisha" : "oasys"}
          lines={
            showcaseOnly
              ? [
                  ["Modernising", "Mobility."],
                  ["Connecting", "Odisha."],
                ]
              : [
                  ["Engineering", "Momentum."],
                  ["Delivering", "Impact."],
                ]
          }
          posterSrc={showcaseOnly ? summitAudience : undefined}
          posterAlt={release.image?.alt || release.title}
          playLabel="Play OASYS showcase video"
        />

        {!showcaseOnly && (
        <div className="mx-auto max-w-6xl px-6 lg:px-8">

          {/* ── Independent Box-Free Editorial Reading Layout ── */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Minimal Sticky Meta & Press Contact Rail (No Card Box) */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 self-start space-y-8">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085B8]">
                  Published
                </div>
                <div className="mt-1.5 text-[15px] font-medium text-[#0F2A45]">
                  {formatPressDate(release.publishedAt)}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085B8]">
                  Reading Time
                </div>
                <div className="mt-1.5 text-[15px] font-medium text-[#0F2A45]">
                  {readTime}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0085B8]">
                  Press Contact
                </div>
                <div className="mt-2 text-sm font-semibold text-[#0F2A45]">
                  {MEDIA_CONTACT.name}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">
                  {MEDIA_CONTACT.title}
                </div>

                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href={`mailto:${MEDIA_CONTACT.email}`}
                    className="flex items-center gap-2 text-[#0F2A45] no-underline transition hover:text-[#0085B8]"
                  >
                    <Mail className="h-4 w-4 text-[#0085B8] shrink-0" />
                    <span>{MEDIA_CONTACT.email}</span>
                  </a>
                  <a
                    href={`tel:${MEDIA_CONTACT.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 text-[#0F2A45] no-underline transition hover:text-[#0085B8]"
                  >
                    <Phone className="h-4 w-4 text-[#0085B8] shrink-0" />
                    <span>{MEDIA_CONTACT.phone}</span>
                  </a>
                  <div className="flex items-start gap-2 text-xs text-[#475569] leading-relaxed">
                    <MapPin className="h-3.5 w-3.5 text-[#F16a22] shrink-0 mt-0.5" />
                    <span>{MEDIA_CONTACT.address}</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Wide Open Editorial Copy (Zero Card Box) */}
            <div className="lg:col-span-9">
              {release.summary && (
                <p
                  className="m-0 border-l-[3px] border-[#0085B8] pl-6 sm:pl-8 text-xl sm:text-2xl lg:text-[26px] font-medium text-[#0F2A45] leading-[1.48] tracking-tight"
                  style={{
                    fontFamily:
                      "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                  }}
                >
                  {release.summary}
                </p>
              )}

              <div className="mt-10 space-y-6 text-base sm:text-[18px] text-[#283C52] leading-[1.85] max-w-3xl">
                {paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Subtle Boilerplate Copy Sitting Directly on Canvas */}
              <div className="mt-12 max-w-3xl space-y-4 text-sm sm:text-[15px] text-[#475569] leading-[1.78]">
                {MEDIA_CONTACT.boilerplate.map((line, i) => (
                  <p key={i} className="m-0">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ── 3 Recent Press Releases Above Footer (Clean SPA Rerouting) ── */}
        {!showcaseOnly && recentReleases.length > 0 && (
          <section
            aria-labelledby="recent-press-heading"
            className="mx-auto mt-24 sm:mt-28 max-w-7xl px-6 lg:px-8"
          >
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="recent-press-heading"
                className="m-0 text-2xl sm:text-3xl font-semibold text-[#0F2A45] tracking-tight"
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                }}
              >
                Recent Press Releases
              </h2>
              <Link
                to="/press"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0085B8] px-6 py-3 text-sm font-semibold text-white no-underline shadow-[0_10px_24px_-8px_rgba(0,133,184,0.5)] transition hover:-translate-y-0.5 hover:bg-[#006f9a]"
              >
                <span>View all announcements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
              {recentReleases.map((item) => (
                <article
                  key={item.slug}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_12px_32px_-16px_rgba(0,95,138,0.18)] ring-1 ring-[#0085B8]/12 transition-all duration-300 ease-out transform-gpu [backface-visibility:hidden] hover:-translate-y-1.5 hover:ring-[#0085B8]/50 hover:shadow-[0_26px_54px_-14px_rgba(0,133,184,0.34)] isolate"
                >
                  <Link
                    to={`/press/${item.slug}`}
                    className="relative block h-48 sm:h-52 w-full overflow-hidden bg-white shrink-0 [isolation:isolate]"
                  >
                    <img
                      src={item.image?.src}
                      alt={item.image?.alt || item.title}
                      loading="lazy"
                      className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 56%, #ffffff 100%)",
                      }}
                    />
                  </Link>

                  <div className="relative z-10 flex flex-1 flex-col px-6 pt-1 pb-6">
                    <h3
                      className="m-0 text-lg sm:text-xl font-semibold text-[#0F2A45] leading-snug tracking-tight transition-colors duration-200 group-hover:text-[#0085B8] line-clamp-2"
                      style={{
                        fontFamily:
                          "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                      }}
                    >
                      <Link
                        to={`/press/${item.slug}`}
                        className="text-inherit no-underline"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="m-0 mt-2.5 text-sm text-[#475569] leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
                        <Calendar className="h-3.5 w-3.5 text-[#0085B8]" />
                        {formatPressDate(item.publishedAt)}
                      </span>
                      <Link
                        to={`/press/${item.slug}`}
                        aria-label={`Read ${item.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5FA] text-[#0085B8] no-underline transition-all duration-300 group-hover:bg-[#0085B8] group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>
    </ResourceLayout>
  );
}
