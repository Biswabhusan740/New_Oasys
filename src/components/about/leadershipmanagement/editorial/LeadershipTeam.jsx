import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";

/** Seniority from the designation text — lower = more senior. Used only to order people; the CMS order breaks ties. */
const rankOf = (designation = "") => {
  const d = designation.toLowerCase();
  if (/director/.test(d)) return 10;
  if (/\bvp\b|vice president/.test(d) && !/\bavp\b/.test(d)) return 20;
  if (/\bavp\b|assistant vice/.test(d)) return 30;
  if (/general manager|\bgm\b/.test(d)) return 32;
  if (/(^|\s)head\b/.test(d)) return 34;
  if (/senior/.test(d)) return 40;
  if (/assistant manager/.test(d)) return 60;
  if (/manager/.test(d)) return 50;
  if (/lead|architect/.test(d)) return 55;
  return 70;
};

const TIERS = [
  { id: "directors", label: "Directors", note: "Setting direction", max: 10 },
  { id: "heads", label: "VPs, GMs & Heads", note: "Leading functions", max: 39 },
  { id: "managers", label: "Managers & Leads", note: "Delivering with clients", max: 999 },
];

/**
 * One leadership section, ordered by seniority. Portraits are sized by level (largest at the top), so the hierarchy is
 * visible at a glance without a long list of names; a search box finds anyone in one step.
 */
export default function LeadershipTeam({ leaders, onOpen }) {
  const root = useRef(null);

  // Bubble bounce: squash-and-stretch the card, burst a blue/orange bubble behind it, then open the profile.
  const pop = (e, l) => {
    const btn = e.currentTarget;
    const li = btn.closest(".lt-card");
    const img = btn.querySelector("img");
    if (!li || li.dataset.busy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onOpen(l, img, btn); return; }
    li.dataset.busy = "1";
    li.classList.remove("is-pop");
    void li.offsetWidth;
    li.classList.add("is-pop");
    window.setTimeout(() => {
      onOpen(l, img, btn);
      window.setTimeout(() => { li.classList.remove("is-pop"); delete li.dataset.busy; }, 500);
    }, 380);
  };
  const [query, setQuery] = useState("");

  const ordered = useMemo(
    () =>
      [...leaders]
        .map((l) => ({ ...l, rank: rankOf(l.designation) }))
        .sort((a, b) => a.rank - b.rank || (a.order ?? 0) - (b.order ?? 0)),
    [leaders]
  );
  const q = query.trim().toLowerCase();
  const matches = q ? ordered.filter((l) => `${l.name} ${l.designation}`.toLowerCase().includes(q)) : ordered;
  const groups = q
    ? [{ id: "results", label: `${matches.length} ${matches.length === 1 ? "result" : "results"}`, note: "", people: matches, tier: 2 }]
    : TIERS.map((t, i) => ({
        ...t,
        tier: i,
        people: ordered.filter((l) => l.rank <= t.max && (i === 0 || l.rank > TIERS[i - 1].max)),
      })).filter((g) => g.people.length);

  // reveal on scroll (IntersectionObserver + CSS transitions; re-armed whenever the visible set changes)
  useEffect(() => {
    const els = root.current?.querySelectorAll("[data-reveal]");
    if (!els?.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [q, ordered.length]);

  const jump = (id) => root.current?.querySelector(`#lt-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section ref={root} className="lt" aria-label="Leadership Team">
      <div className="lt-in">
        {!q && (
          <nav className="lt-jump" aria-label="Jump to level">
            {groups.map((g) => (
              <button key={g.id} type="button" onClick={() => jump(g.id)}>
                {g.label}
                <span>{g.people.length}</span>
              </button>
            ))}
          </nav>
        )}

        {groups.map((g) => (
          <div className={`lt-tier lt-tier--${g.tier}`} id={`lt-${g.id}`} key={g.id}>
            <div className="lt-tier__head" data-reveal>
              <h3>{g.label}</h3>
              {g.note && <span className="lt-tier__note">{g.note}</span>}
              <i aria-hidden="true" />
            </div>
            <ul className="lt-grid">
              {g.people.map((l, i) => (
                <li key={l.id} className="lt-card" data-reveal style={{ "--d": `${(i % 5) * 70}ms` }}>
                  <button
                    type="button"
                    className="lt-btn"
                    aria-label={`${l.name}, ${l.designation}. Open profile`}
                    onClick={(e) => pop(e, l)}
                  >
                    <span className="lt-photo">
                      <img src={l.image} alt={l.imageAlt} width="1026" height="1333" loading="lazy" decoding="async" />
                    </span>
                    <span className="lt-name">{l.name}</span>
                    <span className="lt-role">{l.designation}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {!matches.length && <p className="lt-empty">No one matches “{query}”. Try a name or a role such as “Sales”.</p>}
      </div>
    </section>
  );
}
