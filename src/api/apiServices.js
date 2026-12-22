import axios from "axios";

/**
 * The site is fully static: all CMS content lives in src/data/cms/*.json and all
 * media in public/api/v1/storage/**. GET requests to the former backend endpoints
 * are answered from those bundled snapshots, so no backend is needed to host it.
 * (Only the contact-form POST still goes over the network.)
 */
import cryptoPublicKey from "../data/cms/crypto-public-key.json";
import menusPublic from "../data/cms/menus-public.json";
import menuTopNav from "../data/cms/menu-location-TOP_NAV.json";
import menuMega from "../data/cms/menu-location-MEGA_MENU.json";
import menuMobile from "../data/cms/menu-location-MOBILE_DRAWER.json";
import menuFooter from "../data/cms/menu-location-FOOTER.json";
import pageLanding from "../data/cms/page-landing.json";
import pageAbout from "../data/cms/page-about.json";
import pageContact from "../data/cms/page-contact.json";
import pageLeadership from "../data/cms/page-leadership-management.json";
import settingsFooter from "../data/cms/settings-footer.json";

const STATIC_GET = {
  "/api/v1/crypto/public-key": cryptoPublicKey,
  "/api/v1/menus/public": menusPublic,
  "/api/v1/menus/public/location/TOP_NAV": menuTopNav,
  "/api/v1/menus/public/location/MEGA_MENU": menuMega,
  "/api/v1/menus/public/location/MOBILE_DRAWER": menuMobile,
  "/api/v1/menus/public/location/FOOTER": menuFooter,
  "/api/v1/pages/public/landing": pageLanding,
  "/api/v1/pages/public/about": pageAbout,
  "/api/v1/pages/public/contact": pageContact,
  "/api/v1/pages/public/leadership-management": pageLeadership,
  "/api/v1/settings/public/footer": settingsFooter,
};

const normalisePath = (url = "") => {
  const path = String(url).split("?")[0];
  return (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "");
};

const staticAdapter = (config) => {
  const method = (config.method || "get").toLowerCase();
  if (method === "get") {
    const key = normalisePath(config.url);
    if (Object.prototype.hasOwnProperty.call(STATIC_GET, key)) {
      return Promise.resolve({
        data: JSON.parse(JSON.stringify(STATIC_GET[key])),
        status: 200,
        statusText: "OK",
        headers: {},
        config,
        request: {},
      });
    }
    const err = new Error(`Not found: ${key}`);
    err.config = config;
    err.response = { status: 404, statusText: "Not Found", data: null, headers: {}, config };
    return Promise.reject(err);
  }
  // Non-GET (contact form) uses the normal network adapter.
  return axios.getAdapter(["xhr", "fetch"])(config);
};

const api = axios.create({
  baseURL: "/",
  timeout: 6000,
  headers: {
    "Content-Type": "application/json",
  },
  adapter: staticAdapter,
});

export default api;
