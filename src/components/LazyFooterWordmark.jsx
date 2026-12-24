import { lazy, Suspense, useEffect, useRef, useState } from "react";

// three.js (~950 KB) is only needed for the footer wordmark, so it is split out
// and fetched when the footer is about to scroll into view — not on every page load.
const FooterRippleWordmark = lazy(() => import("./FooterRippleWordmark"));

export default function LazyFooterWordmark(props) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        zIndex: 3,
        display: "flex",
        justifyContent: "center",
        // reserve the wordmark's footprint to avoid layout shift before it loads
        minHeight: near ? undefined : "min(calc(50vw * 300 / 1344), calc(780px * 300 / 1344))",
      }}
    >
      {near && (
        <Suspense fallback={null}>
          <FooterRippleWordmark {...props} />
        </Suspense>
      )}
    </div>
  );
}
