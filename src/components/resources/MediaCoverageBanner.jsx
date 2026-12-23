import { ArrowRight } from "lucide-react";
import mediaCameraImg from "../../assets/images/press-news/media-camera.webp";
import oasysLogo from "../../assets/images/brand_logo.png";

export default function MediaCoverageBanner({
  title = "Media Coverage",
  description = "Explore how Oasys is featured across leading publications and industry platforms.",
  ctaLabel = "View Coverage",
  ctaTarget = "#press-feed",
}) {
  return (
    <section
      aria-labelledby="media-coverage-banner-heading"
      className="w-full bg-[#F6F9FC] pt-12 pb-6 sm:pt-14 sm:pb-8"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[26px] bg-[#0F2A45] shadow-[0_24px_60px_-22px_rgba(15,42,69,0.42)]">
          {/* ── Left: Clean Broadcast Camera Photography (no distorted pasted logo) ── */}
          <div className="relative lg:col-span-6 aspect-[16/9] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#0B1E33]">
            <img
              src={mediaCameraImg}
              alt="Broadcast cinema camera and boom microphone covering OASYS press briefings"
              loading="lazy"
              className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu group-hover:scale-105"
            />

            {/* Soft edge vignette blending naturally into the diagonal slash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(15,42,69,0.12) 0%, rgba(15,42,69,0) 62%, rgba(15,42,69,0.45) 100%)",
              }}
            />
          </div>

          {/* ── Diagonal OASYS Orange Accent Slash (Desktop) ── */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-[46%] w-[12%] z-10 overflow-hidden"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(108deg, transparent 36%, #F16a22 36.2%, #F16a22 44.5%, #0F2A45 44.7%, #0F2A45 100%)",
              }}
            />
          </div>

          {/* ── Mobile Orange Accent Divider ── */}
          <div
            aria-hidden="true"
            className="block lg:hidden h-1.5 w-full bg-[#F16a22]"
          />

          {/* ── Right: Deep OASYS Navy Panel with Real Full-Color Official Logo ── */}
          <div className="relative lg:col-span-6 z-20 flex flex-col justify-center bg-[#0F2A45] px-8 py-10 sm:px-12 sm:py-12 lg:pl-14 lg:pr-12 overflow-hidden">
            {/* Subtle ambient brand glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0085B8]/25 blur-3xl"
            />

            {/* Real Official OASYS Logo on a clean broadcast press plate */}
            <div className="relative z-10 mb-6 inline-flex w-fit items-center rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.35)]">
              <img
                src={oasysLogo}
                alt="OASYS Tech Solutions"
                className="block h-7 sm:h-8 w-auto object-contain"
              />
            </div>

            <h2
              id="media-coverage-banner-heading"
              className="relative z-10 m-0 text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-[1.1] tracking-tight"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
              }}
            >
              {title}
            </h2>

            <p className="relative z-10 m-0 mt-4 max-w-md text-sm sm:text-base leading-relaxed text-slate-200">
              {description}
            </p>

            <div className="relative z-10 mt-8">
              <a
                href={ctaTarget}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F16a22] px-7 py-3.5 text-sm font-semibold text-white no-underline shadow-[0_12px_28px_-10px_rgba(241,106,34,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d95b19] hover:shadow-[0_16px_34px_-10px_rgba(241,106,34,0.72)]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
