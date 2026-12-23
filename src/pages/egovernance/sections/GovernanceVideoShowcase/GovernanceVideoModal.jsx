import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";

export default function GovernanceVideoModal({
  isOpen,
  onClose,
  videoSrc,
  posterSrc,
  title = "Transforming Governance. Empowering Citizens.",
}) {
  const backdropRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set([backdropRef.current, frameRef.current], {
          opacity: 1,
          scale: 1,
        });
        return;
      }

      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      );
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
      );
    });

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (videoRef.current) {
        videoRef.current.pause();
      }
      ctx.revert();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="gvs-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="gvs-modal-close"
        onClick={onClose}
        aria-label="Close video"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <div ref={frameRef} className="gvs-modal-frame">
        <video
          ref={videoRef}
          className="gvs-modal-video"
          src={videoSrc}
          poster={posterSrc}
          controls
          autoPlay
          playsInline
        />
      </div>
    </div>
  );
}
