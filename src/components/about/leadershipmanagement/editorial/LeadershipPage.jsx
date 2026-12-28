import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "./motion";
import FounderChapter from "./FounderChapter";
import MentorExhibition from "./MentorExhibition";
import ExecutiveIndex from "./ExecutiveIndex";
import ManagementMosaic from "./ManagementMosaic";
import LeaderProfile from "./LeaderProfile";
import VisionChapter from "./VisionChapter";
import CoreValues from "./CoreValues";
import PrinciplesChapter from "./PrinciplesChapter";
import DecisionJourney from "./DecisionJourney";
import ClosingChapter from "./ClosingChapter";
import { founderPlaceholderBio, placeholderLeaders } from "./leadership.data";
import "./leadership.css";
import "./founders.css";
import "./chapters.css";
import "./directory.css";

const byOrder = (a, b) => a.order - b.order;

/**
 * OASYS Leadership Storytelling Experience:
 * Hero ("Leadership") → Founders → Mentors → Executive Leadership → Management Team.
 */
export default function LeadershipPage({ leaders, loaded = true, content = {} }) {
  const [gaveUp, setGaveUp] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGaveUp(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const all = leaders?.length ? leaders : placeholderLeaders;
  const of = (cat) => all.filter((l) => l.category === cat).sort(byOrder);
  const founders = of("founder");
  const mentors = of("mentor");
  const executives = of("executive");
  const management = of("management");

  const pageRef = useRef(null);
  const [profile, setProfile] = useState(null);
  const trigger = useRef(null);
  const open = useCallback((leader, origin, btn) => {
    trigger.current = btn || origin;
    setProfile({ leader, origin });
  }, []);
  const close = useCallback(() => {
    setProfile(null);
    requestAnimationFrame(() => trigger.current?.isConnected && trigger.current.focus({ preventScroll: true }));
  }, []);

  // Ultra-smooth damped scroll parallax across major chapter headers & depth layers
  useGSAP(
    () => {
      if (!pageRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const layers = [
          { sel: ".vi-in", yFrom: 28, yTo: -18 },
          { sel: ".ex-head", yFrom: 24, yTo: -14 },
          { sel: ".ex-stage", yFrom: 24, yTo: -14 },
          { sel: ".mm .ch-title", yFrom: 26, yTo: -14 },
          { sel: ".tk__title", yFrom: 26, yTo: -14 },
          { sel: ".dj-stage", yFrom: 28, yTo: -18 },
        ];
        layers.forEach(({ sel, yFrom, yTo }) => {
          pageRef.current.querySelectorAll(sel).forEach((node) => {
            gsap.fromTo(
              node,
              { y: yFrom },
              {
                y: yTo,
                ease: "none",
                scrollTrigger: {
                  trigger: node,
                  start: "top 95%",
                  end: "bottom top",
                  scrub: 1.25,
                },
              }
            );
          });
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef, dependencies: [loaded, gaveUp, leaders?.length] }
  );

  if (!loaded && !gaveUp && !leaders?.length) {
    return (
      <main className="leadership-page">
        <div className="lp-loading" aria-busy="true" />
      </main>
    );
  }

  return (
    <main ref={pageRef} className="leadership-page">
      {founders.length > 0 && (
        <FounderChapter
          founders={founders}
          bioFallback={import.meta.env.DEV ? founderPlaceholderBio : ""}
          hero={content.hero}
          vision={content.vision}
        />
      )}
      <VisionChapter vision={content.vision} mission={content.mission} />
      {mentors.length > 0 && <MentorExhibition mentors={mentors} />}
      {executives.length > 0 && <ExecutiveIndex leaders={executives} onOpen={open} />}
      {management.length > 0 && <ManagementMosaic leaders={management} onOpen={open} />}
      <CoreValues values={content.values} />
      <PrinciplesChapter think={content.think} />
      <DecisionJourney flow={content.flow} />
      <ClosingChapter closing={content.closing} />
      <LeaderProfile profile={profile} onClose={close} />
    </main>
  );
}
