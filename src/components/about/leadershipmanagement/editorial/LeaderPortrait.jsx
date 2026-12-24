const isTouch = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(hover: none)").matches;

export default function LeaderPortrait({ leader, index, onActivate, onDeactivate, onSelect }) {
  return (
    <li className="lp-item" data-id={leader.id}>
      <button
        type="button"
        className="lp-portrait"
        data-portrait
        aria-label={`${leader.name}, ${leader.designation}. Open profile`}
        aria-haspopup="dialog"
        onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(leader.id)}
        onFocus={() => !isTouch() && onActivate(leader.id)}
        onBlur={onDeactivate}
        onClick={(e) => onSelect(leader, e.currentTarget)}
      >
        <img
          src={leader.image}
          alt={leader.imageAlt}
          width="800"
          height="800"
          loading={index < 4 ? "eager" : "lazy"}
          decoding="async"
          draggable="false"
        />
      </button>
    </li>
  );
}
