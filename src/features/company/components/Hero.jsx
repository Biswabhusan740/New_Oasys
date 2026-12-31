import { forwardRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

/**
 * Reusable Hero section.
 *
 * Props:
 * - id: string — section id (default "hero")
 * - className: string — extra classes appended to "hero"
 * - videoSrc: string — path to background video (omit to skip video)
 * - poster: string — optional poster image for the video
 * - headline: string | ReactNode — main heading text
 * - accentText: string | ReactNode — highlighted second line of heading
 * - subcopy: string | ReactNode — paragraph under the heading
 * - fetchAction: thunk creator — dispatched on mount if provided
 * - selectData: (state) => any — selector to read fetched data from store
 * - onDataChange: (data) => void — optional callback when selected data changes
 * - children: ReactNode — extra content (e.g. CTA buttons) rendered under subcopy
 */
const Hero = forwardRef(function Hero(
  {
    id = "hero",
    className = "",
    videoSrc = "/assets/video/backvideo.mp4",
    fallbackSrc = "/assets/video/backvideo.mp4",
    poster,
    videoHeight,
    headline,
    accentText,
    subcopy,
    fetchAction,
    selectData,
    onDataChange,
    children,
  },
  ref,
) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchAction) {
      dispatch(fetchAction());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  const apiData = useSelector((state) =>
    selectData ? selectData(state) : undefined,
  );

  useEffect(() => {
    if (onDataChange) onDataChange(apiData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiData]);

  // Prefer the provided API/prop videoSrc directly; fall back to local asset only when empty
  const resolvedVideoSrc =
    typeof videoSrc === "string" && videoSrc.trim() ? videoSrc.trim() : fallbackSrc;

  return (
    <section
      className={["hero", className].filter(Boolean).join(" ")}
      id={id}
      ref={ref}
      style={{ height: videoHeight }}
    >
      {resolvedVideoSrc && (
        <video
          key={resolvedVideoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          className="hero-video"
          onError={(e) => {
            if (fallbackSrc && e.currentTarget.currentSrc !== fallbackSrc) {
              e.currentTarget.src = fallbackSrc;
              e.currentTarget.load();
              e.currentTarget.play().catch(() => {});
            }
          }}
        >
          <source src={resolvedVideoSrc} type="video/mp4" />
          {fallbackSrc && fallbackSrc !== resolvedVideoSrc && (
            <source src={fallbackSrc} type="video/mp4" />
          )}
        </video>
      )}
      <div className="hero-inner">
        <div className="hero-copy">
          {headline && (
            <h1 className="headline">
              <span className="headline-line">{headline}</span>
              {accentText && (
                <span className="accent headline-line">{accentText}</span>
              )}
            </h1>
          )}
          {subcopy && <p className="subcopy">{subcopy}</p>}
          {children}
        </div>
      </div>
    </section>
  );
});

export default Hero;
