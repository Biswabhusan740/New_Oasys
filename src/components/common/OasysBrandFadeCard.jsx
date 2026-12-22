export default function OasysBrandFadeCard({
  image,
  alt = "",
  title,
  description,
  eyebrow,
  dark = false,
  imageHeight = "h-44 sm:h-48",
  children,
}) {
  const surfaceBg = dark ? "#0F2A45" : "#ffffff";
  const fadeGradient = dark
    ? "linear-gradient(to bottom, rgba(15, 42, 69, 0) 0%, rgba(15, 42, 69, 0.72) 58%, #0F2A45 100%)"
    : "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.72) 58%, #ffffff 100%)";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        dark
          ? "border-white/15 hover:border-[#00bbde]/70 shadow-lg hover:-translate-y-1 hover:shadow-[0_18px_42px_-12px_rgba(0,187,222,0.38)]"
          : "border-[#DCE3EB] hover:border-[#0085B5]/70 shadow-[0_6px_22px_-10px_rgba(11,32,57,0.12)] hover:-translate-y-1 hover:shadow-[0_20px_44px_-12px_rgba(0,133,181,0.28),0_0_0_1px_rgba(0,133,181,0.12)]"
      }`}
      style={{ backgroundColor: surfaceBg }}
    >
      {/* Top Visual Image with Smooth Fade-Blur into Card Surface */}
      {image && (
        <div className={`relative w-full ${imageHeight} overflow-hidden shrink-0`}>
          <img
            src={image}
            alt={alt || title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 backdrop-blur-[2px]"
            style={{
              background: fadeGradient,
              maskImage: "linear-gradient(to bottom, transparent 0%, black 70%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
            style={{ background: fadeGradient }}
          />
        </div>
      )}

      {/* Content Below */}
      <div
        className={`flex flex-1 flex-col px-6 pb-6 ${
          image ? "-mt-3 relative z-10 pt-0" : "pt-6"
        }`}
      >
        {eyebrow && (
          <span
            className="mb-1.5 inline-block text-[11px] font-bold uppercase tracking-wider"
            style={{ color: dark ? "#00bbde" : "#0085B8" }}
          >
            {eyebrow}
          </span>
        )}

        <h3
          className="m-0 mb-2.5 text-lg sm:text-xl font-bold leading-snug"
          style={{
            fontFamily:
              "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            color: dark ? "#ffffff" : "#0F2A45",
          }}
        >
          {title}
        </h3>

        {description && (
          <p
            className="m-0 text-sm sm:text-[15px] leading-relaxed"
            style={{ color: dark ? "#cbd5e1" : "#475569" }}
          >
            {description}
          </p>
        )}

        {children}
      </div>
    </article>
  );
}
