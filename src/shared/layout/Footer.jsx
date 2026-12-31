import FooterCoastal from "./FooterCoastal";

/**
 * Site footer. All content is read from content/global (footer.json, company-information.json,
 * contact-details.json) inside FooterCoastal. The legacy CMS footer snapshots (settings-footer.json,
 * menu-location-FOOTER.json) are still fetched into Redux by WebLayOut (the preloader reads the menu loading state) but are
 * no longer rendered from; see docs/CONTENT_CONFLICTS.md.
 */
export default function Footer() {
  // Cinematic Coastal Footer on every page
  return <FooterCoastal />;
}
