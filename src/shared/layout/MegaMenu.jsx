import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MegaMenuCard from "./MegaMenuCard.jsx";
import { getGlobalSync } from "../../services/content/contentService";
import BookStrategyCall from "../components/BookStrategyCall.jsx";

const COLOR_CLASSES = ["c-blue", "c-teal", "c-purple", "c-sky", "c-green", "c-violet", "c-cyan", "c-amber"];

export default function MegaMenu({ open, onClose }) {
  const [isTouch, setIsTouch] = useState(false);
  const [openCardId, setOpenCardId] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [openStrategyForm, setOpenStrategyForm] = useState(false);
  const handleOpenStrategyForm=()=>{
    setOpenStrategyForm(!openStrategyForm)
  }

  const { heading, cta, cards } = getGlobalSync("mega-menu");

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);

  // Reset touch-expanded card when menu closes
  useEffect(() => {
    if (!open) {
      setOpenCardId(null);
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target.id === "megaMenu") onClose();
  };

  // Cards come from content/global/mega-menu.json; the UI lays them out four per row and assigns accent colours by position.
  const formattedCards = cards.map((card, index) => ({
    id: card.id,
    colorClass: COLOR_CLASSES[index % COLOR_CLASSES.length],
    image: card.image,
    title: card.title,
    href: card.href,
    desc: card.description,
    submenu: card.submenu,
  }));
  const activeRows = [];
  for (let i = 0; i < formattedCards.length; i += 4) {
    activeRows.push(formattedCards.slice(i, i + 4));
  }

  return (
    <div
      className={`mega-menu${open ? " open" : ""}`}
      id="megaMenu"
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      onClick={handleBackdropClick}
    >
      {/* Background Architectural Stipple Texture Layer */}
      <div className="mega-texture-grid" aria-hidden="true" />

      {/* Dynamic ambient gradient glow wash that blooms on card hover */}
      <div className={`mega-ambient-aura ${hoveredCardId ? "active" : ""}`} aria-hidden="true" />

      <div className="mega-body">
        {/* CARDS UPWARD (Header & Solutions Grid on Top) */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-5 pb-3 border-b border-slate-200/90">
          <h2 className="mega-title !mb-0">{heading}</h2>
        </div>

        {activeRows.map((row, rowIndex) => (
          <div className={`row g-3 align-items-start${rowIndex === 0 ? " mb-4" : ""}`} key={rowIndex}>
            {row.map((card) => (
              <MegaMenuCard
                key={card.id}
                card={card}
                isTouch={isTouch}
                isOpen={openCardId === card.id}
                onTouchOpen={setOpenCardId}
                onClose={onClose}
                onMouseEnter={() => setHoveredCardId(card.id)}
                onMouseLeave={() => setHoveredCardId(null)}
              />
            ))}
          </div>
        ))}

        {/* MEGA FOOTER */}
        <div className="mega-footer">
          <div className="footer-actions">
            <span onClick={handleOpenStrategyForm}>
            <a className="btn-solid-blue oasys-cta oasys-cta--primary" style={{cursor:"pointer"}}>
              {cta.label}
            </a>
            </span>
          </div>
        </div>
      </div>
       {openStrategyForm && (
        <div className="megamenu-modal">
        <BookStrategyCall 
          open={openStrategyForm}
          onClose={handleOpenStrategyForm}
        />
        </div>
      )}
    </div>
  );
}

