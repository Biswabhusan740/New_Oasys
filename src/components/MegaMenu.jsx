import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { megaMenuRows as defaultMegaMenuRows } from "../data/megaMenuCards";
import MegaMenuCard from "./MegaMenuCard.jsx";
import { getMenuItemsByLocation, PRODUCT_SUBMENU, CONTACT_SUBMENU } from "../utils/menuUtils";
import BookStrategyCall from "../form/BookStrategyCall.jsx";

const COLOR_CLASSES = ["c-blue", "c-teal", "c-purple", "c-sky", "c-green", "c-violet", "c-cyan", "c-amber"];
const DEFAULT_IMG = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=60";

export default function MegaMenu({ open, onClose }) {
  const [isTouch, setIsTouch] = useState(false);
  const [openCardId, setOpenCardId] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [openStrategyForm, setOpenStrategyForm] = useState(false);
  const handleOpenStrategyForm=()=>{
    setOpenStrategyForm(!openStrategyForm)
  }

  const menusByLocationState = useSelector((state) => state.menu?.menusByLocation || {});
  const dynamicMegaItems = getMenuItemsByLocation(menusByLocationState, ["MEGA_MENU", "mega_menu", "MEGA"]);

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

  // Convert dynamic API menu categories into 4-card rows if available
  let activeRows = defaultMegaMenuRows;
  if (dynamicMegaItems && dynamicMegaItems.length > 0) {
    const formattedCards = dynamicMegaItems.map((item, index) => {
      const titleLower = (item.label || "").toLowerCase();
      let cardImg = DEFAULT_IMG;
      if (titleLower.includes("enterprise") || titleLower.includes("erp") || titleLower.includes("sap")) {
        cardImg = "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=600&auto=format&fit=crop&q=60";
      } else if (titleLower.includes("gov")) {
        cardImg = "/egov/images/governance-parliament.jpg";
      } else if (titleLower.includes("digital") || titleLower.includes("engineering")) {
        cardImg = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60";
      } else if (titleLower.includes("cyber") || titleLower.includes("security") || titleLower.includes("cloud")) {
        cardImg = "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=600&auto=format&fit=crop&q=60";
      } else if (titleLower.includes("product")) {
        cardImg = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60";
      } else if (titleLower.includes("resource")) {
        cardImg = "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=60";
      } else if (titleLower.includes("contact")) {
        cardImg = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=60";
      }

      let cardHref = item.href && item.href !== "#" 
        ? item.href 
        : item.children?.[0]?.href || "/services";
      
      if (titleLower.includes("product") || titleLower.includes("people-o") || titleLower.includes("hrms")) {
        cardHref = "/products/people-o";
      } else if (titleLower.includes("resource")) {
        cardHref = "/resources";
      } else if (titleLower.includes("contact")) {
        cardHref = "/contact";
      }

      let submenu;
      if (titleLower.includes("product")) {
        submenu = PRODUCT_SUBMENU;
      } else if (item.children && item.children.length > 0) {
        submenu = item.children.map((child) => {
          const childTitle = (child.label || "").toLowerCase();
          let childHref = child.href;
          if (childTitle === "people o" || childTitle.includes("people") || childTitle.includes("hrms")) childHref = "/products/people-o";
          else if (childTitle === "dravya o" || childTitle.includes("dravya")) childHref = "/products/dravya-o";
          else if (childTitle === "sales o" || childTitle.includes("sales")) childHref = "/products/sales-o";
          else if (childTitle === "ino-o" || childTitle.includes("ino")) childHref = "/products/ino-o";
          else if (childTitle === "task-o" || childTitle.includes("task") || childTitle.includes("pms")) childHref = "/products/task-o";
          else if (childTitle === "meetatime" || childTitle.includes("meeta") || childTitle.includes("meet")) childHref = "/products/meetatime";
          else if (childTitle === "vims-o" || childTitle.includes("vims") || childTitle.includes("vehicle")) childHref = "/products/vims-o";
          else if (childTitle.includes("erp")) childHref = "/services/erp-solutions";
          else if (childTitle.includes("sap")) childHref = "/services/sap-solutions";
          else if (childTitle.includes("governance") || childTitle.includes("egov")) childHref = "/e-governance";
          else if (childTitle.includes("digital transformation")) childHref = "/digital-transformation";
          else if (childTitle.includes("product engineering")) childHref = "/product-engineering";
          else if (childTitle.includes("software development")) childHref = "/software-development";
          else if (childTitle.includes("cyber security")) childHref = "/cyber-security";
          else if (childTitle.includes("cloud computing")) childHref = "/cloud-computing";
          else if (childTitle.includes("blog")) childHref = "/blog";
          else if (childTitle.includes("webinar")) childHref = "/webinar";
          else if (childTitle.includes("case")) childHref = "/case-studies";
          else if (childTitle.includes("press")) childHref = "/press";
          else if (childTitle.includes("white paper") || childTitle.includes("whitepaper")) childHref = "/white-papers";
          else if (childTitle.includes("open position") || childTitle.includes("career") || childTitle.includes("job")) childHref = "/contact/careers";
          else if (childTitle.includes("resource")) childHref = "/resources";
          else if (childTitle.includes("contact")) childHref = "/contact";

          return { label: child.label, href: childHref };
        });

        // Remove any Career / Jobs entries from Resources submenu and keep Webinars present
        if (titleLower.includes("resource")) {
          submenu = submenu.filter(
            (sub) =>
              !/career|job/i.test(sub.label || "") &&
              !/career/i.test(sub.href || "")
          );
          if (!submenu.some((sub) => /white\s*-?paper/i.test(sub.label || ""))) {
            const caseIdx = submenu.findIndex((sub) =>
              (sub.label || "").toLowerCase().includes("case")
            );
            const wpItem = { label: "White Papers", href: "/white-papers" };
            if (caseIdx !== -1) submenu.splice(caseIdx + 1, 0, wpItem);
            else submenu.push(wpItem);
          }
          const hasWebinar = submenu.some((sub) =>
            (sub.label || "").toLowerCase().includes("webinar")
          );
          if (!hasWebinar) {
            const blogIndex = submenu.findIndex((sub) =>
              (sub.label || "").toLowerCase().includes("blog")
            );
            const webinarItem = { label: "Webinars", href: "/webinar" };
            if (blogIndex !== -1) {
              submenu.splice(blogIndex + 1, 0, webinarItem);
            } else {
              submenu.unshift(webinarItem);
            }
          }
        }

        // Ensure Careers is allocated inside Contact submenu without a separate Open Positions link
        if (titleLower.includes("contact")) {
          submenu = submenu.filter(
            (s) =>
              !/open\s*(?:position|role)/i.test(s.label || "") &&
              !/\/careers\/jobs/i.test(s.href || "")
          );
          const existingHrefs = new Set(submenu.map((s) => s.href));
          CONTACT_SUBMENU.forEach((cItem) => {
            if (!existingHrefs.has(cItem.href)) {
              submenu.push(cItem);
            }
          });
        }
      } else if (titleLower.includes("resource")) {
        submenu = [
          { label: "Blog", href: "/blog" },
          { label: "Webinars", href: "/webinar" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "White Papers", href: "/white-papers" },
          { label: "Press Release", href: "/press" },
          { label: "All Resources", href: "/resources" },
        ];
      } else if (titleLower.includes("contact")) {
        submenu = CONTACT_SUBMENU;
      } else {
        submenu = [{ label: item.label, href: cardHref }];
      }

      const displayDesc = titleLower.includes("product")
        ? "People-O HRMS, automated payroll & human capital platform"
        : titleLower.includes("resource")
        ? "Technical insights, webinars, case studies & company news"
        : titleLower.includes("contact")
        ? "Connect with engineering offices, delivery centers & career opportunities"
        : titleLower.includes("gov")
        ? "Digital governance for public services & citizen delivery"
        : titleLower.includes("sap")
        ? "SAP S/4HANA, B1, consulting & enterprise implementations"
        : titleLower.includes("erp")
        ? "Oracle & custom ERP modernization, finance & operations"
        : titleLower.includes("ai") || titleLower.includes("artificial") || titleLower.includes("intel")
        ? "Decision intelligence, enterprise ML & autonomous workflows"
        : titleLower.includes("iot")
        ? "Connected devices, smart telemetry & industrial automation"
        : titleLower.includes("infra")
        ? "Cloud architecture, datacenter modernization & SRE operations"
        : titleLower.includes("cyber") || titleLower.includes("security")
        ? "Zero-trust posture, threat defense & compliance monitoring"
        : titleLower.includes("digital") || titleLower.includes("transform")
        ? "Enterprise architecture, legacy modernization & cloud platforms"
        : titleLower.includes("cloud")
        ? "Sovereign cloud migration, Kubernetes & hybrid infrastructure"
        : item.pageSlug
        ? `Enterprise technology & engineering solutions for ${item.label}`
        : "Enterprise technology, engineering & scalable digital platforms";

      return {
        id: `api-card-${item.id || index}`,
        colorClass: COLOR_CLASSES[index % COLOR_CLASSES.length],
        image: cardImg,
        title: item.label,
        href: cardHref,
        desc: displayDesc,
        submenu,
      };
    });

    // Split into rows of max 4 cards
    activeRows = [];
    for (let i = 0; i < formattedCards.length; i += 4) {
      activeRows.push(formattedCards.slice(i, i + 4));
    }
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
          <h2 className="mega-title !mb-0">Where would you like to go?</h2>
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
            <Link to="/contact" onClick={onClose} className="btn-outline-dark-oasys">
              <span className="text-base">📞</span>
              <span>Contact Sales</span>
            </Link>
            <Link to="/contact/careers" onClick={onClose} className="btn-outline-dark-oasys">
              <span className="text-base">💼</span>
              <span>Careers</span>
            </Link>
            <Link to="/contact" onClick={onClose} className="btn-outline-dark-oasys">
              <span className="text-base">🖥</span>
              <span>Request Demo</span>
            </Link>
            <span onClick={handleOpenStrategyForm}>
            <a className="btn-solid-blue oasys-cta oasys-cta--primary" style={{cursor:"pointer"}}>
              Book Strategy Call ↗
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

