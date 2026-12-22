import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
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
import EditorialResourceHero from "../../components/resources/EditorialResourceHero";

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

  // Merge pressContent metadata with readTime & year from PRESS_RELEASES (read-only)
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
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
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
      {/* ── Existing Approved Editorial Hero ── */}
      <EditorialResourceHero
        titlePrimary={pressContent.title}
        titleAccent="News & Announcements."
        description={pressContent.intro}
        imageSrc="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=2000&auto=format&fit=crop&q=85"
        imageAlt="Modern corporate press briefing and team collaboration"
        ctaLabel="View Announcements"
        ctaTarget="#press-feed"
        accentColor="#0085B5"
      />

      {/* ── Redesigned Newsroom Feed (Fixes Left-Edge Clipping) ── */}
      <section
        id="press-feed"
        ref={listRef}
        className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header & Filter Bar */}
          <div className="mb-10 sm:mb-12 rounded-2xl border border-[#DCE3EB] bg-white p-5 sm:p-6 shadow-[0_8px_28px_-14px_rgba(11,32,57,0.12)]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Category + Year Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {["All", ...pressContent.categories].map((item) => {
                  const active = category === item;
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setCategory(item)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                        active
                          ? "bg-[#0085B5] text-white border-[#0085B5]"
                          : "bg-[#F7F9FC] text-[#475569] border-[#DCE3EB] hover:border-[#0085B5] hover:text-[#0B2039]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block mx-1 h-5 w-px bg-[#DCE3EB]"
                />

                {availableYears.map((yr) => {
                  const active = year === yr;
                  return (
                    <button
                      type="button"
                      key={yr}
                      onClick={() => setYear(yr)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? "bg-[#0B2039] text-white border-[#0B2039]"
                          : "bg-white text-[#475569] border-[#DCE3EB] hover:border-[#0B2039] hover:text-[#0B2039]"
                      }`}
                    >
                      {yr === "All" ? "All Years" : yr}
                    </button>
                  );
                })}
              </div>

              {/* Inline Search */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search announcements..."
                  className="w-full rounded-lg border border-[#DCE3EB] bg-[#F7F9FC] pl-10 pr-9 py-2.5 text-sm text-[#0B2039] placeholder:text-[#64748B] outline-none transition focus:border-[#0085B5] focus:bg-white"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B2039] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E8EEF5] pt-3 text-xs text-[#64748B]">
              <span>
                Showing <strong className="text-[#0B2039]">{filteredItems.length}</strong>{" "}
                {filteredItems.length === 1 ? "announcement" : "announcements"}
              </span>
              {(category !== "All" || year !== "All" || query.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setYear("All");
                    setQuery("");
                  }}
                  className="font-semibold text-[#0085B5] hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* Featured Spotlight Announcement */}
          {spotlightItem && (
            <article className="group mb-10 sm:mb-12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-[0_12px_36px_-18px_rgba(11,32,57,0.16)] transition-all duration-300 hover:border-[#0085B5]/60">
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-[#E5EDF8]">
                <img
                  src={spotlightItem.image.src}
                  alt={spotlightItem.image.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-md bg-[#0B2039]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                  Featured
                </span>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#64748B]">
                  <span className="font-bold uppercase tracking-[0.12em] text-[#0085B5]">
                    {spotlightItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#0085B5]" />
                    {formatPressDate(spotlightItem.publishedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#F58220]" />
                    {spotlightItem.readTime}
                  </span>
                </div>

                <h2
                  className="m-0 mt-4 text-2xl sm:text-3xl font-bold text-[#0B2039] leading-tight tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {spotlightItem.title}
                </h2>

                <p className="m-0 mt-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                  {spotlightItem.summary}
                </p>

                <div className="mt-7">
                  <Link
                    to={`/press/${spotlightItem.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0085B5] px-6 py-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#006F98]"
                  >
                    <span>{spotlightItem.readLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="rounded-2xl border border-[#DCE3EB] bg-white px-6 py-16 text-center">
              <p className="m-0 text-lg font-semibold text-[#0B2039]">
                No announcements match your filters.
              </p>
              <p className="m-0 mt-2 text-sm text-[#64748B]">
                Try clearing your search or selecting a different year.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setYear("All");
                  setQuery("");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0085B5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#006F98] cursor-pointer"
              >
                <span>View all announcements</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Press Releases Grid */}
          {paginatedItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {paginatedItems.map((item) => (
                <article
                  key={item.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-[0_6px_22px_-12px_rgba(11,32,57,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0085B5]/65 hover:shadow-[0_20px_42px_-14px_rgba(0,133,181,0.22)]"
                >
                  <Link
                    to={`/press/${item.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#E5EDF8] shrink-0"
                  >
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover object-center transition-transform duration-500 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-16"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 75%, #ffffff 100%)",
                      }}
                    />
                  </Link>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="uppercase tracking-[0.12em] text-[#0085B5]">
                        {item.category}
                      </span>
                      <span className="text-[#64748B]">
                        {formatPressDate(item.publishedAt)}
                      </span>
                    </div>

                    <h3
                      className="m-0 mt-3 text-lg sm:text-[19px] font-bold text-[#0B2039] leading-snug line-clamp-3"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      <Link
                        to={`/press/${item.slug}`}
                        className="text-[#0B2039] no-underline transition-colors group-hover:text-[#0085B5]"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="m-0 mt-2.5 text-sm text-[#475569] leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between border-t border-[#E8EEF5] pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                          <Clock className="h-3.5 w-3.5 text-[#F58220]" />
                          {item.readTime}
                        </span>
                        <Link
                          to={`/press/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0085B5] no-underline transition-colors hover:text-[#F58220]"
                        >
                          <span>{item.readLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#DCE3EB] pt-8">
              <span className="text-xs sm:text-sm text-[#64748B]">
                Page <strong className="text-[#0B2039]">{currentPage}</strong> of{" "}
                <strong className="text-[#0B2039]">{totalPages}</strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE3EB] bg-white px-4 py-2 text-xs font-semibold text-[#0B2039] transition hover:border-[#0085B5] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => handlePageChange(num)}
                      className={`h-9 w-9 rounded-lg text-xs font-bold transition cursor-pointer ${
                        currentPage === num
                          ? "bg-[#0085B5] text-white"
                          : "border border-[#DCE3EB] bg-white text-[#475569] hover:border-[#0085B5]"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE3EB] bg-white px-4 py-2 text-xs font-semibold text-[#0B2039] transition hover:border-[#0085B5] disabled:opacity-40 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Media & Communications Contact Band */}
          <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-[#0B2039] p-8 sm:p-10 lg:p-12 text-white">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00B4D8]">
                {MEDIA_CONTACT.office}
              </span>
              <h3
                className="m-0 mt-2.5 text-2xl font-bold text-white leading-snug"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Media Inquiries &amp; Press Kit
              </h3>
              <p className="m-0 mt-3 text-sm text-slate-300 leading-relaxed">
                {MEDIA_CONTACT.name} — {MEDIA_CONTACT.title}
              </p>

              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <a
                  href={`mailto:${MEDIA_CONTACT.email}`}
                  className="flex items-center gap-2.5 text-slate-200 no-underline transition hover:text-[#F58220]"
                >
                  <Mail className="h-4 w-4 text-[#00B4D8] shrink-0" />
                  <span>{MEDIA_CONTACT.email}</span>
                </a>
                <a
                  href={`tel:${MEDIA_CONTACT.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-2.5 text-slate-200 no-underline transition hover:text-[#F58220]"
                >
                  <Phone className="h-4 w-4 text-[#00B4D8] shrink-0" />
                  <span>{MEDIA_CONTACT.phone}</span>
                </a>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="h-4 w-4 text-[#F58220] shrink-0 mt-0.5" />
                  <span>{MEDIA_CONTACT.address}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-10 flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F58220]">
                About OASYS
              </span>
              <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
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
