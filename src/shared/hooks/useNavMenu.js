import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Shared state for the burger button + desktop mega-menu + mobile/tablet drawer.
 * Mirrors the original vanilla-JS openMenu/closeMenu/toggleMenu behaviour:
 *  - toggles a `menu-open` class on <body> and locks background scroll
 *  - closes automatically on route changes
 *  - closes on Escape
 *  - exposes open/close/toggle for any component that needs them
 */
export default function useNavMenu() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const openMenu = useCallback(() => setOpen(true), []);
  const closeMenu = useCallback(() => setOpen(false), []);
  const toggleMenu = useCallback(() => setOpen((prev) => !prev), []);

  // Automatically close mega-menu / drawer on any navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const prevOverflow = document.body.style.overflow;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeMenu]);

  return { open, openMenu, closeMenu, toggleMenu };
}
