import { useRef } from "react";
import { gsap, maskLines, scrubWords, useGSAP } from "./motion";

/** The story spine: approved "Our Story" copy; words brighten as you read, real faces drift past. */
export default function StoryChapter({ story }) {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root.current);
      const a = maskLines(q(".st-title")[0], { start: "top 80%" });
      const b = scrubWords(q(".st-text")[0]);
      return () => { a?.revert(); b?.revert(); };
    });
    return () => mm.revert();
  }, { scope: root });

  if (!story?.title) return null;
  return (
    <section ref={root} className="ch2 ch2--navy" aria-labelledby="st-title">
      <div className="ch2__in">
        <h2 id="st-title" className="st-title" style={{ position: "static", textAlign: "center", margin: "0 auto" }}>
          {story.title}
        </h2>
      </div>
    </section>
  );
}
