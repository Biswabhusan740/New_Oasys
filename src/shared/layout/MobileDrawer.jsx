import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getGlobalSync } from "../../services/content/contentService";
import { getEmail, mailtoHref } from "../../services/content/contactDetails";

export default function MobileDrawer({ open, onClose }) {
  const [openAccordionIds, setOpenAccordionIds] = useState({});
  const navigate = useNavigate();
  // Drawer items and socials come from content/global/mobile-navigation.json
  const { items: drawerItems, socials } = getGlobalSync("mobile-navigation");
  const mobileDrawerSocials = socials.map((social) => ({
    label: social.label,
    href: social.contactRef ? mailtoHref(getEmail(social.contactRef.split(".")[1])) : social.href,
  }));

  const handleNav = (event, href) => {
    if (!href || href === "#") return;
    if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith("//")) return;

    event.preventDefault();
    if (onClose) onClose();
    document.body.classList.remove("menu-open");
    navigate(href);
  };

  // Reset open accordions when drawer closes
  useEffect(() => {
    if (!open) {
      setOpenAccordionIds({});
    }
  }, [open]);

  const toggleAccordion = (id) => {
    setOpenAccordionIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className={`mobile-nav-drawer${open ? " open" : ""}`} id="mobileDrawer">
      <nav className="mnd-nav">
        <ul className="mnd-list">
          {drawerItems.map((item, index) => {
            const itemId = item.id || `item-${index}`;
            const children = item.children || [];
            const hasChildren = children.length > 0;
            const isAccordionOpen = !!openAccordionIds[itemId];

            if (hasChildren) {
              return (
                <li
                  key={itemId}
                  className={`mnd-item mnd-accordion${isAccordionOpen ? " open" : ""}`}
                >
                  <button
                    type="button"
                    className="mnd-link mnd-accordion-toggle"
                    aria-expanded={isAccordionOpen}
                    onClick={() => toggleAccordion(itemId)}
                  >
                    {item.label} <i className="fa-solid fa-chevron-down"></i>
                  </button>
                  <div className="mnd-submenu">
                    <div className="mnd-group open">
                      <ul className="mnd-sublist">
                        {children.map((child) => (
                          <li key={child.id || child.label}>
                            <a
                              href={child.href}
                              onClick={(event) => handleNav(event, child.href)}
                            >
                              {child.label}{" "}
                              {/* <i className="fa-solid fa-arrow-up-right-from-square"></i> */}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li className="mnd-item" key={itemId}>
                <a
                  href={item.href || "#"}
                  className="mnd-link"
                  onClick={(event) => handleNav(event, item.href)}
                >
                  {item.label} <i className="fa-solid fa-chevron-right"></i>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mnd-footer">
        {mobileDrawerSocials.map((social) => (
          <a
            href={social.href}
            key={social.label}
            {...(social.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {social.label}
          </a>
        ))}
      </div>
    </div>
  );
}
