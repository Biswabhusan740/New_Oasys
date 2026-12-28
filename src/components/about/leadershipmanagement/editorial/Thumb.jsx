import { thumbOf } from "./leadership.data";

/** Decorative portrait thumbnail with graceful fallback to the full-size image. */
export default function Thumb({ src, className, loading = "lazy" }) {
  return (
    <img
      className={className}
      src={thumbOf(src)}
      data-fb={src}
      alt=""
      width="360"
      height="450"
      loading={loading}
      decoding="async"
      draggable="false"
      onError={(e) => {
        const fb = e.currentTarget.dataset.fb;
        if (fb && e.currentTarget.src !== fb) e.currentTarget.src = fb;
      }}
    />
  );
}
