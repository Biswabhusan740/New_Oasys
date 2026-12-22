import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { mobileDrawerSocials, topNavLinks } from "../data/navLinks";
import { egovSubmenu } from "../data/megaMenuCards";
import { getMenuItemsByLocation, PEOPLE_O_SUBMENU, CONTACT_SUBMENU } from "../utils/menuUtils";

export default function MobileDrawer({ open, onClose }) {
  const [openAccordionIds, setOpenAccordionIds] = useState({});
  const navigate = useNavigate();
  const menusByLocationState = useSelector((state) => state.menu?.menusByLocation || {});

  const handleNav = (event, href) => {
    if (!href || href === "#") return;
    if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith("//")) return;

    event.preventDefault();
    if (onClose) onClose();
    document.body.classList.remove("menu-open");
    navigate(href);
  };

  const dynamicMobileItems = getMenuItemsByLocation(menusByLocationState, [
    "MOBILE_DRAWER",
    "mobile_drawer",
    "TOP_NAV"
  ]);

  const isUsingDynamicApi = dynamicMobileItems.length > 0;
  let drawerItems = isUsingDynamicApi ? dynamicMobileItems : topNavLinks;

  if (isUsingDynamicApi) {
    drawerItems = drawerItems.filter((item) => (item.label || item.title)?.toLowerCase() !== "products");
    const aboutIndex = drawerItems.findIndex((item) => (item.label || item.title)?.toLowerCase() === "about");
    const productsItem = { label: "Products", href: "/products" };
    if (aboutIndex !== -1) {
      drawerItems = [
        ...drawerItems.slice(0, aboutIndex + 1),
        productsItem,
        ...drawerItems.slice(aboutIndex + 1),
      ];
    } else {
      drawerItems = [productsItem, ...drawerItems];
    }
  }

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
            const isEgovItem = [item.label, item.href, item.pageSlug].some(
              (value) => typeof value === "string" && /e[-\s]?governance/i.test(value)
            );
            const isProductItem = [item.label, item.href, item.pageSlug].some(
              (value) => typeof value === "string" && /product|people-o|hrms/i.test(value)
            );
            const isResourceItem = [item.label, item.href, item.pageSlug].some(
              (value) => typeof value === "string" && /resource/i.test(value)
            );
            const isContactItem = [item.label, item.href, item.pageSlug].some(
              (value) => typeof value === "string" && /contact/i.test(value)
            );
            let children =
              item.children?.length > 0
                ? item.children
                : isEgovItem
                  ? egovSubmenu
                  : isProductItem
                    ? PEOPLE_O_SUBMENU
                    : isContactItem
                      ? CONTACT_SUBMENU
                      : [];
            if (isResourceItem && children.length > 0) {
              children = children.filter(
                (child) =>
                  !/career|job/i.test(child.label || "") &&
                  !/career/i.test(child.href || "")
              );
            }
            if (isContactItem && children.length > 0) {
              children = children.filter(
                (child) =>
                  !/open\s*(?:position|role)/i.test(child.label || "") &&
                  !/\/careers\/jobs/i.test(child.href || "")
              );
            }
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
