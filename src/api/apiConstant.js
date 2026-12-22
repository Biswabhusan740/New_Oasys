/**
 * Centralized API Endpoint Constants for Enterprise CMS Backend
 * Matches exact Spring Boot @RequestMapping definitions
 */

// Encryption Public Key Endpoint
export const CRYPTO_ENDPOINTS = {
  PUBLIC_KEY: "/api/v1/crypto/public-key",
};

// Navigation Menu Endpoints (Public & Admin)
export const MENU_ENDPOINTS = {
  PUBLIC_ALL_MENUS: "/api/v1/menus/public",
  PUBLIC_MENU_BY_ID: (id) => `/api/v1/menus/public/${id}`,
  PUBLIC_MENU_BY_LOCATION: (location) => `/api/v1/menus/public/location/${location}`,
  PUBLIC_MENU_BY_NAME: (name) => `/api/v1/menus/public/name/${name}`,
  PUBLIC_MENU_ITEMS: (id) => `/api/v1/menus/public/${id}/items`,
  ADMIN_ALL_MENUS: "/api/v1/menus",
  ADMIN_MENU_BY_ID: (id) => `/api/v1/menus/${id}`,
  ADMIN_MENU_ITEMS: (id) => `/api/v1/menus/${id}/items`,
};

// CMS Page Endpoints
export const PAGE_ENDPOINTS = {
  PUBLIC_ALL_PAGES: "/api/v1/pages/public",
  PUBLIC_PAGE_BY_ID: (id) => `/api/v1/pages/public/${id}`,
  PUBLIC_PAGE_BY_SLUG: (slug) => `/api/v1/pages/public/slug/${slug}`,
  PUBLIC_TEMPLATES: "/api/v1/pages/public/templates",
};

// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: "/api/v1/auth/login",
  ADMIN_LOGIN: "/api/v1/auth/admin/login",
  REFRESH: "/api/v1/auth/refresh",
  ME: "/api/v1/auth/me",
};

// System Settings Endpoints
export const SETTINGS_ENDPOINTS = {
  PUBLIC_SETTINGS_MAP_BY_GROUP: (group) => `/api/v1/settings/public/group/${group}`,
  PUBLIC_SETTINGS_LIST_BY_GROUP: (group) => `/api/v1/settings/public/group/${group}/list`,
};

// System Health
export const HEALTH_ENDPOINT = "/api/v1/health";


//--------------------- Api ----------------------------//


export const FOOTER_CONTENT ="/api/v1/settings/public/footer"
export const FOOTER_MENUES="/api/v1/menus/public/location/FOOTER"
export const LANDING_SECTIONS="/api/v1/pages/public/landing"

export const ABOUT_SECTIONS = "/api/v1/pages/public/about"
export const LEADERSHIP_MANAGEMENT_SECTIONS = "api/v1/pages/public/leadership-management"
export const CONTACT_SECTIONS = "api/v1/pages/public/contact"
export const CONTACT_FORM = "/api/v7/contact-messages/submit"
