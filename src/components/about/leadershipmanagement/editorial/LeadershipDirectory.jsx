import { useCallback, useRef, useState } from "react";
import LeadershipGroup from "./LeadershipGroup";
import LeaderProfile from "./LeaderProfile";

export default function LeadershipDirectory({ groups }) {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  const open = useCallback((leader, el) => {
    triggerRef.current = el;
    setSelected(leader);
  }, []);
  const close = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus?.();
  }, []);

  return (
    <div id="lp-directory" className="lp-directory">
      {groups.map((g, i) => (
        <LeadershipGroup key={g.id} group={g} number={i + 1} onSelect={open} />
      ))}
      <LeaderProfile leader={selected} onClose={close} />
    </div>
  );
}
