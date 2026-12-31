import { getSection } from "@/services/content/pageContent";
import page_about from "@/content/pages/company/about.json";
import { useRef } from "react";
import { gsap, maskLines, parallax, useGSAP } from "./leadershipmanagement/editorial/motion";
import missionImg from "../../assets/images/careers/oasys-team-collaboration.jpg";
import visionImg from "../../assets/images/careers/hero-sovereign-team-wide.webp";
import "./missionVision.css";

/* Draft wording, no officially approved statements exist yet: content/pages/company/about.json (section "about-mission-vision", approvalStatus "draft-pending-approval"). */
const DEFAULT = getSection(page_about, "about-mission-vision");

const ROW_STYLE = {
  mission: { img: missionImg, pos: "72% 40%" },
  vision: { img: visionImg, pos: "100% 50%", flip: true },
};
const ROWS = DEFAULT.rows.map((r) => ({ ...r, ...ROW_STYLE[r.key] }));

export default function MissionVision({ overviewData }) {
  const root = useRef(null);
  const copy = { ...DEFAULT, ...(overviewData?.missionVision || {}) };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        maskLines(root.current.querySelector(".mv-title"), { start: "top 88%", stagger: 0.08 });
        root.current.querySelectorAll(".mv-row").forEach((row) => {
          const img = row.querySelector(".mv-img");
          parallax(img, 6, row);
          gsap.from(row.querySelector(".mv-frame"), {
            opacity: 0, y: 36, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 82%", once: true },
          });
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 74%", once: true } });
          tl.from(row.querySelector(".mv-rule"), { scaleX: 0, transformOrigin: "left center", duration: 0.9, ease: "power3.out" })
            .from(row.querySelectorAll(".mv-reveal"), { opacity: 0, y: 28, duration: 0.9, stagger: 0.14, ease: "power3.out" }, 0.1);
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mv" aria-labelledby="mv-title">
      <div className="mv-dots" aria-hidden="true" />
      <div className="mv-arc" aria-hidden="true" />
      <div className="mv-wrap">
        <h2 id="mv-title" className="mv-title">
          {copy.heading} <span>{copy.accent}</span>
        </h2>
        {ROWS.map((r) => (
          <article key={r.key} className={`mv-row ${r.flip ? "mv-row--flip" : ""}`}>
            <div className="mv-media">
              <div className="mv-frame">
                <img className="mv-img" src={r.img} alt={r.alt} style={{ objectPosition: r.pos }} loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="mv-body">
              <span className="mv-rule" aria-hidden="true" />
              <h3 className="mv-h mv-reveal">{r.title}</h3>
              <p className="mv-p mv-reveal">{copy[r.key]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
