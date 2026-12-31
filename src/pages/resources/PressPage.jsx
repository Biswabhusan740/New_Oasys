import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from "lucide-react";
import { PRESS_RELEASES, MEDIA_CONTACT } from "../../data/pressReleases";
import { pressContent } from "../../data/resourceCenter";
import ResourceLayout from "../../components/ResourceChrome";
import PressMarqueeHero from "../../components/resources/PressMarqueeHero";
import MediaCoverageBanner from "../../components/resources/MediaCoverageBanner";

import { getSection } from "@/services/content/pageContent";
import page_press from "@/content/pages/resources/press-releases.json";

const page = page_press;
const hero = getSection(page, "press-releases-hero");
const coverage = getSection(page, "press-releases-coverage");
const listing = getSection(page, "press-releases-listing");
const mediaKit = getSection(page, "press-releases-media-kit");

const ITEMS_PER_PAGE = 6;

function formatPressDate(isoDate) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function PressPage() {
  const listRef = useRef(null);
  const [category, setCategory] = useState("All");
  const [year, setYear] = useState("All");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const allItems = useMemo(() => {
    const metaBySlug = new Map(PRESS_RELEASES.map((r) => [r.slug, r]));
    return pressContent.items.map((item) => {
      const meta = metaBySlug.get(item.slug);
      return {
        ...item,
        year: meta?.year ?? new Date(item.publishedAt).getFullYear(),
        readTime: meta?.readTime ?? "2 min read",
        featured: Boolean(meta?.featured),
      };
    });
  }, []);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(allItems.map((item) => item.year))).sort(
      (a, b) => b - a
    );
    return ["All", ...years.map(String)];
  }, [allItems]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesYear = year === "All" || String(item.year) === year;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCat && matchesYear && matchesQuery;
    });
  }, [allItems, category, year, query]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, year, query]);

  const showSpotlight =
    category === "All" &&
    year === "All" &&
    !query.trim() &&
    currentPage === 1 &&
    filteredItems.length > 0;

  const spotlightItem = showSpotlight
    ? filteredItems.find((item) => item.featured) || filteredItems[0]
    : null;

  const gridSource = useMemo(() => {
    if (!spotlightItem) return filteredItems;
    return filteredItems.filter((item) => item.slug !== spotlightItem.slug);
  }, [filteredItems, spotlightItem]);

  const totalPages = Math.ceil(gridSource.length / ITEMS_PER_PAGE) || 1;
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return gridSource.slice(start, start + ITEMS_PER_PAGE);
  }, [gridSource, currentPage]);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ResourceLayout>
      {/* ── Full-Bleed 3D Marquee Hero (100% Local OASYS & Gemini News Assets) ── */}
      <PressMarqueeHero
        titlePrimary={hero.headline}
        titleAccent={hero.accent}
      />

      {/* ── Diagonal Broadcast Media Coverage Banner (Real Official OASYS Logo) ── */}
      <MediaCoverageBanner
        title={coverage.title}
        description={coverage.description}
        ctaLabel={coverage.cta.label}
        ctaTarget={coverage.cta.href}
      />

      {/* ── Press Releases Section (Clean Surface · Zero Horizontal Lines) ── */}
      <section
        id={listing.anchor}
        ref={listRef}
        className="w-full bg-[#F6F9FC] pt-10 pb-24 sm:pt-12 sm:pb-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Clean Brand Filter Controls — Proper Pill Radius & Generous Padding */}
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              {["All", ...pressContent.categories].map((item) => {
                const active = category === item;
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer border-0 ${
                      active
                        ? "bg-[#0085B8] text-white shadow-[0_10px_24px_-8px_rgba(0,133,184,0.55)]"
                        : "bg-white text-[#0F2A45] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.12)] hover:bg-[#EAF5FA] hover:text-[#0085B8]"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {listing.categoryLabels[item] ?? item}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Properly Padded Pill Year Selector */}
              <div className="relative">
                <select
                  aria-label={listing.yearFilterAriaLabel}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="min-h-[44px] w-full sm:w-auto appearance-none rounded-full border-0 bg-white pl-5 pr-11 py-2.5 text-sm font-semibold text-[#0F2A45] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.12)] outline-none transition hover:text-[#0085B8] focus:ring-2 focus:ring-[#0085B8]/35 cursor-pointer"
                >
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr === "All" ? listing.allYearsLabel : yr}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0085B8]"
                />
              </div>

              {/* Clean Pill Search Input */}
              <div className="relative w-full sm:w-72">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0085B8]"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={listing.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-full border-0 bg-white pl-11 pr-10 py-2.5 text-sm text-[#0F2A45] placeholder:text-[#64748B] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.12)] outline-none transition focus:ring-2 focus:ring-[#0085B8]/35"
                />
                {query && (
                  <button
                    type="button"
                    aria-label={listing.clearSearchAriaLabel}
                    onClick={() => setQuery("")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F2A45] cursor-pointer border-0 bg-transparent"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── Featured Lead Story (Premium Faded Glow Card · Zero Eyebrows · No Drop Cap) ── */}
          {spotlightItem && (
            <article className="group relative mb-14 overflow-hidden rounded-[26px] bg-white shadow-[0_14px_40px_-16px_rgba(15,42,69,0.14)] ring-1 ring-[#0085B8]/10 transition-all duration-300 ease-out transform-gpu [backface-visibility:hidden] hover:-translate-y-1 hover:ring-[#0085B8]/40 hover:shadow-[0_28px_64px_-16px_rgba(0,133,184,0.3)] isolate">
              {/* Subtle ambient top glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#0085B8]/0 blur-3xl transition-all duration-500 group-hover:bg-[#0085B8]/12"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <Link
                  to={`/press/${spotlightItem.slug}`}
                  className="relative block lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[390px] overflow-hidden bg-white [isolation:isolate]"
                >
                  <img
                    src={spotlightItem.image.src}
                    alt={spotlightItem.image.alt}
                    className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                  />
                  {/* Smooth brand-fade gradient seamlessly into white content panel (desktop right edge + mobile bottom edge) */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute inset-y-0 -right-[2px] w-32"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 60%, #ffffff 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="block lg:hidden pointer-events-none absolute inset-x-0 -bottom-[2px] h-24"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 60%, #ffffff 100%)",
                    }}
                  />
                </Link>

                <div className="relative z-10 lg:col-span-5 flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0085B8]" />
                      {formatPressDate(spotlightItem.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#F16a22]" />
                      {spotlightItem.readTime}
                    </span>
                  </div>

                  <h2
                    className="m-0 mt-4 text-2xl sm:text-3xl lg:text-[32px] font-semibold text-[#0F2A45] leading-[1.2] tracking-tight transition-colors duration-200 group-hover:text-[#0085B8]"
                    style={{
                      fontFamily:
                        "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                    }}
                  >
                    <Link
                      to={`/press/${spotlightItem.slug}`}
                      className="text-inherit no-underline"
                    >
                      {spotlightItem.title}
                    </Link>
                  </h2>

                  <p className="m-0 mt-4 text-[15px] sm:text-base text-[#475569] leading-[1.68]">
                    {spotlightItem.summary}
                  </p>

                  <div className="mt-8">
                    <Link
                      to={`/press/${spotlightItem.slug}`}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#0085B8] px-7 py-3.5 text-sm font-semibold text-white no-underline shadow-[0_12px_26px_-10px_rgba(0,133,184,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#006f9a]"
                    >
                      <span>{spotlightItem.readLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Section Heading (Zero Eyebrows, Zero Horizontal Lines) */}
          {paginatedItems.length > 0 && (
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2
                className="m-0 text-2xl sm:text-3xl font-semibold text-[#0F2A45] tracking-tight"
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                }}
              >
                {listing.heading}
              </h2>
              <span className="text-sm font-medium text-[#64748B]">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? listing.countLabels.one : listing.countLabels.other}
              </span>
            </div>
          )}

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="rounded-[24px] bg-white px-6 py-20 text-center shadow-[0_12px_36px_-16px_rgba(15,42,69,0.1)]">
              <p
                className="m-0 text-xl font-semibold text-[#0F2A45]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {listing.emptyState.title}
              </p>
              <p className="m-0 mt-2 text-sm text-[#64748B]">
                {listing.emptyState.text}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setYear("All");
                  setQuery("");
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0085B8] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#006f9a] cursor-pointer border-0"
              >
                <span>{listing.emptyState.resetLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* ── Premium Faded Glow Cards Grid (Zero Eyebrows · Zero Horizontal Lines) ── */}
          {paginatedItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {paginatedItems.map((item) => (
                <article
                  key={item.slug}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_10px_30px_-14px_rgba(15,42,69,0.14)] ring-1 ring-[#0085B8]/10 transition-all duration-300 ease-out transform-gpu [backface-visibility:hidden] hover:-translate-y-1.5 hover:ring-[#0085B8]/50 hover:shadow-[0_26px_54px_-14px_rgba(0,133,184,0.34)] isolate"
                >
                  {/* Seam-free top image with smooth faded gradient into white surface */}
                  <Link
                    to={`/press/${item.slug}`}
                    className="relative block h-52 sm:h-56 w-full overflow-hidden bg-white shrink-0 [isolation:isolate]"
                  >
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-28"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.72) 56%, #ffffff 100%)",
                      }}
                    />
                  </Link>

                  {/* Content overlapping cleanly into the soft faded edge */}
                  <div className="relative z-10 -mt-5 flex flex-1 flex-col px-6 pb-6 sm:px-7 sm:pb-7">
                    <h3
                      className="m-0 text-xl font-semibold text-[#0F2A45] leading-[1.3] tracking-tight transition-colors duration-200 group-hover:text-[#0085B8] line-clamp-2"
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

                    <p className="m-0 mt-3 text-[14.5px] text-[#475569] leading-[1.65] line-clamp-3">
                      {item.summary}
                    </p>

                    <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 text-xs font-medium text-[#64748B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#0085B8]" />
                          {formatPressDate(item.publishedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#F16a22]" />
                          {item.readTime}
                        </span>
                      </div>

                      <Link
                        to={`/press/${item.slug}`}
                        aria-label={`Read ${item.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5FA] text-[#0085B8] no-underline transition-all duration-300 group-hover:bg-[#0085B8] group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(0,133,184,0.6)]"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination (Proper Pill Buttons · Zero Horizontal Lines) */}
          {totalPages > 1 && (
            <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-sm text-[#64748B]">
                {listing.pagination.pageLabel} <strong className="text-[#0F2A45]">{currentPage}</strong> {listing.pagination.ofLabel}{" "}
                <strong className="text-[#0F2A45]">{totalPages}</strong>
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0F2A45] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.12)] transition hover:text-[#0085B8] disabled:opacity-40 cursor-pointer border-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{listing.pagination.previousLabel}</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => handlePageChange(num)}
                      className={`h-10 w-10 rounded-full text-xs font-bold transition cursor-pointer border-0 ${
                        currentPage === num
                          ? "bg-[#0085B8] text-white shadow-[0_8px_18px_-6px_rgba(0,133,184,0.5)]"
                          : "bg-white text-[#475569] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.1)] hover:text-[#0085B8]"
                      }`}
                    >
                      {num}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0F2A45] shadow-[0_4px_14px_-6px_rgba(15,42,69,0.12)] transition hover:text-[#0085B8] disabled:opacity-40 cursor-pointer border-0"
                >
                  <span>{listing.pagination.nextLabel}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Media Inquiries & Press Kit Band (Zero Eyebrows · Zero Divider Lines) */}
          <div className="relative mt-20 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 overflow-hidden rounded-[28px] bg-[#0F2A45] p-8 sm:p-12 lg:p-14 text-white shadow-[0_24px_60px_-22px_rgba(15,42,69,0.38)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#0085B8]/25 blur-3xl"
            />

            <div className="relative z-10 lg:col-span-5">
              <h3
                className="m-0 text-2xl sm:text-3xl font-semibold text-white leading-snug"
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                }}
              >
                {mediaKit.heading}
              </h3>
              <p className="m-0 mt-3 text-sm text-slate-300 leading-relaxed">
                {MEDIA_CONTACT.name} — {MEDIA_CONTACT.title}
              </p>

              <div className="mt-7 space-y-3.5 text-sm text-slate-200">
                <a
                  href={`mailto:${MEDIA_CONTACT.email}`}
                  className="flex items-center gap-2.5 text-slate-200 no-underline transition hover:text-[#F16a22]"
                >
                  <Mail className="h-4 w-4 text-[#38bdf8] shrink-0" />
                  <span>{MEDIA_CONTACT.email}</span>
                </a>
                <a
                  href={`tel:${MEDIA_CONTACT.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2.5 text-slate-200 no-underline transition hover:text-[#F16a22]"
                >
                  <Phone className="h-4 w-4 text-[#38bdf8] shrink-0" />
                  <span>{MEDIA_CONTACT.phone}</span>
                </a>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="h-4 w-4 text-[#F16a22] shrink-0 mt-0.5" />
                  <span>{MEDIA_CONTACT.address}</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {MEDIA_CONTACT.boilerplate.map((paragraph, i) => (
                  <p key={i} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </ResourceLayout>
  );
}
