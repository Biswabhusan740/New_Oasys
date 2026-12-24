import LeadershipHero from "./LeadershipHero";
import FounderFeature from "./FounderFeature";
import LeadershipDirectory from "./LeadershipDirectory";
import { leadershipGroups, leadershipHero } from "./leadership.data";
import "./leadership.css";

export default function LeadershipPage({ groups, hero = leadershipHero, founders = [] }) {
  const data = groups?.length ? groups : leadershipGroups;
  const heroPortraits = data.flatMap((g) => g.members).slice(0, 6);
  return (
    <main className="leadership-page">
      <LeadershipHero heading={hero.heading} intro={hero.intro} portraits={heroPortraits} />
      {founders.length > 0 && <FounderFeature founders={founders} />}
      <LeadershipDirectory groups={data} />
    </main>
  );
}
