import { Outlet } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MegaMenu from "../components/MegaMenu";
import MobileDrawer from "../components/MobileDrawer";
import Preloader from "../components/Preloader";

import useNavMenu from "../hooks/useNavMenu";
import useScrollEffects from "../hooks/useScrollEffects";
import useCardReveal from "../hooks/useCardReveal";
import { getPublicMenus, getPublicMenuByLocation } from "../store/website/menuThunk";
// import { getPublicSettingsByGroup } from "../store/website/settingsThunk";
import { footerContent, footerList, landingPage } from "../store/website/websiteThunk";

export default function WebLayOut() {
  const heroRef = useRef(null);
  const mainRef = useRef(null);
  useCardReveal(mainRef);
  const dispatch = useDispatch();

  const { open, toggleMenu, closeMenu } = useNavMenu();
  const { scrolled } = useScrollEffects(heroRef);

  useEffect(() => {
    // Fetch all public active menus summary
    dispatch(getPublicMenus());

    // Fetch specific location menus
    dispatch(getPublicMenuByLocation("TOP_NAV"));
    dispatch(getPublicMenuByLocation("MEGA_MENU"));
    // dispatch(getPublicMenuByLocation("FOOTER"));
    dispatch(getPublicMenuByLocation("MOBILE_DRAWER"));
    dispatch(footerList())
    dispatch(footerContent())
    dispatch(landingPage())

    // Fetch system settings for FOOTER group
    // dispatch(getPublicSettingsByGroup("FOOTER"));
  }, [dispatch]);



const [navScrolled, setNavScrolled] = useState(false);

// useEffect(() => {
//   const handleScroll = () => {
//     setNavScrolled(window.scrollY > 50);
//   };

//   window.addEventListener("scroll", handleScroll);
//   return () => window.removeEventListener("scroll", handleScroll);
// }, []);

const [navState, setNavState] = useState("top");
const lastScroll = useRef(0);
useEffect(() => {
  let ticking = false;
  const run = () => {
    ticking = false;
    const current = window.scrollY;

    if (current < 80) {
      setNavState("top");
    } else if (current > lastScroll.current) {
      setNavState("hide");
    } else {
      setNavState("show");
    }

    lastScroll.current = current;
  };
  const handleScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(run);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <>
      <Preloader />
      <div className="page-wrap">

        <Navbar
          open={open}
          onToggle={toggleMenu}
          scrolled={navScrolled}
          navState={navState}
        />

        <main ref={mainRef}>
          <Outlet />
        </main>
        
        <Footer />
      </div>

      <MobileDrawer open={open} onClose={closeMenu} />

      <MegaMenu
        open={open}
        onClose={closeMenu}
      />

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />
    </>
  );
}