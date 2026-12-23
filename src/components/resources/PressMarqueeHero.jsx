import { ArrowRight } from "lucide-react";
import { ThreeDMarquee } from "../ui/3d-marquee";

import news01 from "../../assets/images/press-news/news-01.webp";
import news02 from "../../assets/images/press-news/news-02.webp";
import news03 from "../../assets/images/press-news/news-03.webp";
import news04 from "../../assets/images/press-news/news-04.webp";

import cs01 from "../../assets/images/case-studies/cs-01.webp";
import cs02 from "../../assets/images/case-studies/cs-02.webp";
import cs03 from "../../assets/images/case-studies/cs-03.webp";
import cs04 from "../../assets/images/case-studies/cs-04.webp";
import cs05 from "../../assets/images/case-studies/cs-05.webp";
import cs06 from "../../assets/images/case-studies/cs-06.webp";
import cs07 from "../../assets/images/case-studies/cs-07.webp";
import cs08 from "../../assets/images/case-studies/cs-08.webp";
import cs09 from "../../assets/images/case-studies/cs-09.webp";
import cs10 from "../../assets/images/case-studies/cs-10.webp";
import cs11 from "../../assets/images/case-studies/cs-11.webp";
import cs12 from "../../assets/images/case-studies/cs-12.webp";

import gis01 from "../../assets/images/gis-bento/gis-01.webp";
import gis02 from "../../assets/images/gis-bento/gis-02.webp";
import gis03 from "../../assets/images/gis-bento/gis-03.webp";
import gis04 from "../../assets/images/gis-bento/gis-04.webp";
import gis05 from "../../assets/images/gis-bento/gis-05.webp";
import gis06 from "../../assets/images/gis-bento/gis-06.webp";

import depDiscover from "../../assets/images/deployment/discover.jpg";
import depArchitect from "../../assets/images/deployment/architect.jpg";
import depBuild from "../../assets/images/deployment/build.jpg";
import depDeploy from "../../assets/images/deployment/deploy.jpg";

// 100% local OASYS images led by the 4 Gemini IT News & Press Release editorial photos
const OASYS_PRESS_IMAGES = [
  news01, cs01, news02, gis01, news03, cs05, news04, depDiscover,
  news02, cs09, gis05, news04, cs02, news01, gis02, cs06,
  news03, depArchitect, cs10, news01, gis06, news04, cs03, news02,
  gis03, cs07, depBuild, cs11, news03, depDeploy, cs04, cs08,
];

export default function PressMarqueeHero({
  titlePrimary = "Press & Media",
  titleAccent = "Newsroom.",
  description = "Official OASYS announcements, milestones, and industry coverage.",
  ctaLabel = "Read Today's Edition",
  ctaTarget = "#press-feed",
}) {
  return (
    <section
      className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden bg-[#07111F] pt-32 pb-20 sm:pt-36 sm:pb-24"
      aria-labelledby="press-marquee-heading"
    >
      {/* Full-bleed 3D Marquee — scaled slightly so corners fill cleanly edge-to-edge */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden scale-[1.18]">
        <ThreeDMarquee
          images={OASYS_PRESS_IMAGES}
          className="h-full w-full rounded-none max-sm:h-full"
        />
      </div>

      {/* Subtle cinematic vignette matching all other OASYS heroes (no white card box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 50% 50%, rgba(7, 17, 31, 0.72) 0%, rgba(7, 17, 31, 0.42) 60%, rgba(7, 17, 31, 0.62) 100%)",
        }}
      />

      {/* Open centered hero typography — consistent with AI, Cyber, Cloud & E-Gov heroes */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <h1
          id="press-marquee-heading"
          className="m-0 font-semibold text-white tracking-tight"
          style={{
            fontFamily:
              "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
            fontSize: "clamp(2.5rem, 5vw, 4.25rem)",
            lineHeight: 1.07,
            letterSpacing: "-0.025em",
            textShadow: "0 4px 28px rgba(0, 0, 0, 0.5)",
          }}
        >
          <span className="block">{titlePrimary}</span>
          <span className="mt-1 block text-[#38bdf8]">{titleAccent}</span>
        </h1>

        {description && (
          <p
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200"
            style={{ textShadow: "0 2px 16px rgba(0, 0, 0, 0.55)" }}
          >
            {description}
          </p>
        )}

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href={ctaTarget} className="oasys-cta oasys-cta--primary">
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
