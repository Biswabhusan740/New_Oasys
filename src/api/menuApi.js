import api from "./apiServices";
import { MENU_ENDPOINTS } from "./apiConstant";

/**
 * Fetches all public active navigation menus summary
 */
export const fetchAllPublicMenus = async () => {
  const response = await api.get(MENU_ENDPOINTS.PUBLIC_ALL_MENUS);
  return response.data;
};

/**
 * Fetches an active public menu and its item tree by location code (e.g., 'header', 'footer')
 */
export const fetchPublicMenuByLocation = async (location) => {
  const response = await api.get(MENU_ENDPOINTS.PUBLIC_MENU_BY_LOCATION(location));
  return response.data;
};

/**
 * Fetches an active public menu and its item tree by menu name (e.g., 'HEADER_MENU')
 */
export const fetchPublicMenuByName = async (name) => {
  const response = await api.get(MENU_ENDPOINTS.PUBLIC_MENU_BY_NAME(name));
  return response.data;
};

/**
 * Fetches an active public menu details by ID
 */
export const fetchPublicMenuById = async (id) => {
  const response = await api.get(MENU_ENDPOINTS.PUBLIC_MENU_BY_ID(id));
  return response.data;
};
