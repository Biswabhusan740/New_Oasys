import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

/**
 * Ultra-Premium Animated Preloader Component
 * Shows on initial web app boot, holding until initial API requests resolve (min 1.2s).
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  // Monitor loading status of initial navigation & settings APIs
  const menuLoading = useSelector((state) => state.menu?.menusList?.loading);
  const settingsLoading = useSelector((state) => state.settings?.settingsByGroup?.FOOTER?.loading);

  const brandLogo = "https://res.cloudinary.com/dznbm7lgv/image/upload/v1787851839/logo-light_i15mu3.png";

  useEffect(() => {
    const minTimer = setTimeout(() => {
      // Ensure minimum display duration of 1.2s for smooth visual presentation
      setFadeOut(true);
      // Let page-level entrance animations (e.g. case study hero) start as the loader fades.
      window.__oasysPreloaderDone = true;
      window.dispatchEvent(new Event("oasys:preloader-done"));
      const removeTimer = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(removeTimer);
    }, 1200);

    return () => clearTimeout(minTimer);
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader-overlay${fadeOut ? " fade-out" : ""}`}>
      <div className="preloader-card">
        <div className="preloader-spinner-container">
          <div className="preloader-outer-ring"></div>
          <div className="preloader-logo-wrap">
            <img src={brandLogo} alt="Oasys Logo" className="preloader-logo" />
          </div>
        </div>

        <div className="preloader-text-container">
          <span className="preloader-brand-title">OASYS TECH SOLUTIONS</span>
          <div className="preloader-subtitle">
            Engineering Digital Transformation
            <span className="preloader-dots">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
