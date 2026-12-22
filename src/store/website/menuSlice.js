import { createSlice } from "@reduxjs/toolkit";
import {
  getPublicMenus,
  getPublicMenuByLocation,
  getPublicMenuByName,
  getPublicMenuById,
} from "./menuThunk";

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    menusList: {
      loading: false,
      data: [],
      error: null,
    },
    menusByLocation: {
      // Map of location -> { loading, data, error }
    },
    menusByName: {
      // Map of name -> { loading, data, error }
    },
    menusById: {
      // Map of id -> { loading, data, error }
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // getPublicMenus
      .addCase(getPublicMenus.pending, (state) => {
        state.menusList.loading = true;
        state.menusList.error = null;
      })
      .addCase(getPublicMenus.fulfilled, (state, action) => {
        state.menusList.loading = false;
        state.menusList.data = action.payload || [];
        state.menusList.error = null;
      })
      .addCase(getPublicMenus.rejected, (state, action) => {
        state.menusList.loading = false;
        state.menusList.error = action.payload || "Failed to fetch menus";
      })
      // getPublicMenuByLocation
      .addCase(getPublicMenuByLocation.pending, (state, action) => {
        const location = action.meta.arg;
        state.menusByLocation[location] = {
          loading: true,
          data: state.menusByLocation[location]?.data || null,
          error: null,
        };
      })
      .addCase(getPublicMenuByLocation.fulfilled, (state, action) => {
        const { location, data } = action.payload;
        state.menusByLocation[location] = {
          loading: false,
          data: data,
          error: null,
        };
      })
      .addCase(getPublicMenuByLocation.rejected, (state, action) => {
        const location = action.meta.arg;
        state.menusByLocation[location] = {
          loading: false,
          data: null,
          error: action.payload || `Failed to fetch menu for ${location}`,
        };
      })
      // getPublicMenuByName
      .addCase(getPublicMenuByName.pending, (state, action) => {
        const name = action.meta.arg;
        state.menusByName[name] = {
          loading: true,
          data: state.menusByName[name]?.data || null,
          error: null,
        };
      })
      .addCase(getPublicMenuByName.fulfilled, (state, action) => {
        const { name, data } = action.payload;
        state.menusByName[name] = {
          loading: false,
          data: data,
          error: null,
        };
      })
      .addCase(getPublicMenuByName.rejected, (state, action) => {
        const name = action.meta.arg;
        state.menusByName[name] = {
          loading: false,
          data: null,
          error: action.payload || `Failed to fetch menu for name ${name}`,
        };
      })
      // getPublicMenuById
      .addCase(getPublicMenuById.pending, (state, action) => {
        const id = action.meta.arg;
        state.menusById[id] = {
          loading: true,
          data: state.menusById[id]?.data || null,
          error: null,
        };
      })
      .addCase(getPublicMenuById.fulfilled, (state, action) => {
        const { id, data } = action.payload;
        state.menusById[id] = {
          loading: false,
          data: data,
          error: null,
        };
      })
      .addCase(getPublicMenuById.rejected, (state, action) => {
        const id = action.meta.arg;
        state.menusById[id] = {
          loading: false,
          data: null,
          error: action.payload || `Failed to fetch menu for ID ${id}`,
        };
      });
  },
});

export default menuSlice.reducer;

