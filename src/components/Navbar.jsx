import { useSelector } from "react-redux";
import { NavLink, Link } from "react-router-dom";
import brandLogo from "../assets/images/brand_logo.png";
import { topNavLinks } from "../data/navLinks";
import { getMenuItemsByLocation } from "../utils/menuUtils";

export default function Navbar({ open, onToggle, scrolled, navState }) {
  const navItems = topNavLinks;

  return (
   <div className={`navbar-shell ${navState}`}>
    {/* <div className="navbar-shell"> */}
      {/* <nav className={`navbar-pill${scrolled ? " scrolled" : ""}`}> */}
      <nav className="navbar-pill">
        <button
          className="burger-btn"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={onToggle}
        >
          <span className="burger-icon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        <Link to="/" className="brand" aria-label="Oasys Home">
          <img src={brandLogo} alt="Oasys" className="img-fluid" />
        </Link>

        <ul className="nav-links">
          {navItems.map((link) => {
            const isExternal = link.href && (link.href.startsWith("http://") || link.href.startsWith("https://"));
            const hasChildren = Array.isArray(link.children) && link.children.length > 0;
            return (
              <li className="nav-item" key={link.label || link.id}>
                {isExternal ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="top-link">
                    {link.label}
                  </a>
                ) : (
                  <NavLink
                    to={link.href || "#"}
                    end={link.href === "/"}
                    className={({ isActive }) =>
                      `top-link ${isActive ? "active" : ""}`
                    }
                  >
                    <span>{link.label}</span>
                    {hasChildren && <span className="caret" aria-hidden="true">▾</span>}
                  </NavLink>
                )}
                {hasChildren && (
                  <div className="submenu">
                    {link.children.map((child) => (
                      <Link key={child.href} to={child.href}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
