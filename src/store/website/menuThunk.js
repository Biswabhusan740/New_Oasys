import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchAllPublicMenus,
  fetchPublicMenuByLocation,
  fetchPublicMenuByName,
  fetchPublicMenuById,
} from "../../api/menuApi";

/**
 * Async Thunk to fetch all public active menus summary
 */
export const getPublicMenus = createAsyncThunk(
  "menu/getPublicMenus",
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchAllPublicMenus();
      return data;
    } catch (err) {
      console.error("[MenuThunk] Failed to fetch all public menus:", err);
      return rejectWithValue(err.response?.data?.message || err.message || "Failed to fetch public menus");
    }
  }
);

/**
 * Async Thunk to fetch a specific public menu by location code (e.g. 'TOP_NAV', 'FOOTER')
 */
export const getPublicMenuByLocation = createAsyncThunk(
  "menu/getPublicMenuByLocation",
  async (location, { rejectWithValue }) => {
    try {
      const data = await fetchPublicMenuByLocation(location);
      return { location, data };
    } catch (err) {
      console.warn(`[MenuThunk] Could not fetch menu for location "${location}" (Falling back to static defaults if unpopulated):`, err.response?.data || err.message);
      return rejectWithValue(err.response?.data?.message || err.message || `Failed to fetch menu for location ${location}`);
    }
  }
);

/**
 * Async Thunk to fetch a specific public menu by menu name key (e.g. 'HEADER_MENU')
 */
export const getPublicMenuByName = createAsyncThunk(
  "menu/getPublicMenuByName",
  async (name, { rejectWithValue }) => {
    try {
      const data = await fetchPublicMenuByName(name);
      return { name, data };
    } catch (err) {
      console.warn(`[MenuThunk] Could not fetch menu by name "${name}":`, err.response?.data || err.message);
      return rejectWithValue(err.response?.data?.message || err.message || `Failed to fetch menu for name ${name}`);
    }
  }
);

/**
 * Async Thunk to fetch menu by ID
 */
export const getPublicMenuById = createAsyncThunk(
  "menu/getPublicMenuById",
  async (id, { rejectWithValue }) => {
    try {
      const data = await fetchPublicMenuById(id);
      return { id, data };
    } catch (err) {
      console.warn(`[MenuThunk] Could not fetch menu by ID ${id}:`, err.response?.data || err.message);
      return rejectWithValue(err.response?.data?.message || err.message || `Failed to fetch menu for ID ${id}`);
    }
  }
);

