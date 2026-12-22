import api from "./apiServices";
import { SETTINGS_ENDPOINTS } from "./apiConstant";

/**
 * Fetches key-value map of public settings by group (e.g. 'FOOTER')
 */
export const fetchPublicSettingsMapByGroup = async (group) => {
  const response = await api.get(SETTINGS_ENDPOINTS.PUBLIC_SETTINGS_MAP_BY_GROUP(group));
  return response.data;
};

/**
 * Fetches list of public settings DTOs by group
 */
export const fetchPublicSettingsListByGroup = async (group) => {
  const response = await api.get(SETTINGS_ENDPOINTS.PUBLIC_SETTINGS_LIST_BY_GROUP(group));
  return response.data;
};
