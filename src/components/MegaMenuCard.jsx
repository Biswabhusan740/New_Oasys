import { useNavigate } from "react-router-dom";

export default function MegaMenuCard({
  card,
  isTouch,
  isOpen,
  onTouchOpen,
  onClose,
  onMouseEnter,
  onMouseLeave
}) {
  const navigate = useNavigate();

  const isInternalHref = (href) => href && href.startsWith("/");

  const goTo = (href) => {
    const path = href.split("#")[0] || "/";
    navigate(path);
    if (onClose) onClose();
  };

  const handleCardClick = (e) => {
    if (isTouch && !isOpen) {
      e.preventDefault();
      onTouchOpen(card.id);
      return;
    }
    const target = card.href || card.submenu?.[0]?.href;
    if (target && isInternalHref(target)) {
      goTo(target);
    }
  };

  const handleExploreClick = (e) => {
    e.stopPropagation();
    const target = card.href || card.submenu?.[0]?.href;
    if (target && isInternalHref(target)) {
      e.preventDefault();
      goTo(target);
    }
  };

  const handleSubmenuClick = (e, href) => {
    e.stopPropagation();
    if (href && isInternalHref(href)) {
      e.preventDefault();
      goTo(href);
    }
  };

  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div
        className={`menu-card ${card.colorClass}${isOpen ? " touch-open" : ""} w-100`}
        style={{ backgroundImage: `url('${card.image}')` }}
        onClick={handleCardClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="card-content">
          <div className="card-title">{card.title}</div>
          <div className="card-desc">{card.desc}</div>
          <a
            href={card.href || "#"}
            className="card-explore"
            onClick={handleExploreClick}
          >
            Explore →
          </a>

          <div className="card-submenu-wrapper">
            <div className="card-submenu">
              <div className="card-submenu-inner">
                <ul>
                  {card.submenu.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleSubmenuClick(e, item.href)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
