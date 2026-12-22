import React, { useRef, useState, useEffect } from "react";
export default function VideoBackground({
  src,
  poster,
  overlay = true,
  overlayOpacity = 0.45,
  minHeight = "100vh",
  objectPosition = "center",
  muted = true,
  loop = true,
  autoPlay = true,
  playsInline = true,
  className = "",
  contentClassName = "",
  children,
}) {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Respect users who prefer reduced motion: pause ambient video.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
    } else if (autoPlay) {
      video.play().catch(() => {
        // Autoplay can be blocked by the browser; that's fine,
        // the poster image will still show.
      });
    }
  }, [autoPlay]);

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ objectPosition }}
        src={src}
        poster={poster}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        autoPlay={autoPlay}
        onLoadedData={() => setIsLoaded(true)}
      />

      {/* Fallback color while video loads */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-900" aria-hidden="true" />
      )}

      {/* Dark overlay for text legibility */}
      {overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
          aria-hidden="true"
        />
      )}

      {/* Foreground content */}
      <div
        className={`relative z-10 flex h-full min-h-inherit w-full flex-col items-center justify-center px-6 text-center ${contentClassName}`}
        style={{ minHeight }}
      >
        {children}
      </div>
    </div>
  );
}


