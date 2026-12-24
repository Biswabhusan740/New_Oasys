import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Accessible full-screen photograph viewer for CSR event galleries.
 * Supports keyboard navigation (ArrowLeft / ArrowRight / Escape),
 * touch swipe gestures, body scroll locking, and focus restoration.
 */
export default function CsrLightbox({
  images,
  activeIndex,
  eventTitle,
  onChangeIndex,
  onClose,
}) {
  const closeBtnRef = useRef(null);
  const touchStartX = useRef(null);
  const total = images.length;
  const current = images[activeIndex];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevScrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && total > 1) {
        onChangeIndex((activeIndex + 1) % total);
      } else if (e.key === "ArrowLeft" && total > 1) {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: prevScrollY, behavior: "instant" });
    };
  }, [activeIndex, onChangeIndex, onClose, total]);

  if (!current) return null;

  const goPrev = (e) => {
    e.stopPropagation();
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const goNext = (e) => {
    e.stopPropagation();
    onChangeIndex((activeIndex + 1) % total);
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current == null || total <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) onChangeIndex((activeIndex + 1) % total);
    else onChangeIndex((activeIndex - 1 + total) % total);
  };

  return (
    <div
      className="csr-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${eventTitle} photograph viewer`}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="csr-lb-topbar" onClick={(e) => e.stopPropagation()}>
        <span className="csr-lb-counter" aria-live="polite">
          {activeIndex + 1} / {total}
        </span>
        {eventTitle && <span className="csr-lb-title">{eventTitle}</span>}
        <button
          ref={closeBtnRef}
          type="button"
          className="csr-lb-icon-btn"
          aria-label="Close photograph viewer"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {total > 1 && (
        <button
          type="button"
          className="csr-lb-icon-btn csr-lb-nav csr-lb-nav--prev"
          aria-label="Previous photograph"
          onClick={goPrev}
        >
          <ChevronLeft size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      <div className="csr-lb-stage" onClick={(e) => e.stopPropagation()}>
        <img
          src={current.src}
          alt={current.alt || `${eventTitle} photograph ${activeIndex + 1}`}
          className="csr-lb-img"
        />
      </div>

      {total > 1 && (
        <button
          type="button"
          className="csr-lb-icon-btn csr-lb-nav csr-lb-nav--next"
          aria-label="Next photograph"
          onClick={goNext}
        >
          <ChevronRight size={22} strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      {current.alt && (
        <p className="csr-lb-caption" onClick={(e) => e.stopPropagation()}>
          {current.alt}
        </p>
      )}
    </div>
  );
}
