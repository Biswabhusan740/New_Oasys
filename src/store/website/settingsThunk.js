import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPublicSettingsMapByGroup } from "../../api/settingsApi";

/**
 * Async Thunk to fetch public settings map by group code (e.g. 'FOOTER')
 */
export const getPublicSettingsByGroup = createAsyncThunk(
  "settings/getPublicSettingsByGroup",
  async (group, { rejectWithValue }) => {
    try {
      console.log(`[SettingsThunk] Fetching public settings map for group: "${group}"...`);
      const data = await fetchPublicSettingsMapByGroup(group);
      console.log(`[SettingsThunk] Successfully fetched settings for group "${group}":`, data);
      return { group, data };
    } catch (err) {
      console.warn(`[SettingsThunk] Could not fetch settings for group "${group}" (Falling back to static defaults):`, err.response?.data || err.message);
      return rejectWithValue(err.response?.data?.message || err.message || `Failed to fetch settings for group ${group}`);
    }
  }
);
