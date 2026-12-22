import { createSlice } from "@reduxjs/toolkit";
import { getPublicSettingsByGroup } from "./settingsThunk";

const settingsSlice = createSlice({
  name: "settings",
  initialState: {
    settingsByGroup: {
      // Map of group -> { loading, data (key-value map), error }
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPublicSettingsByGroup.pending, (state, action) => {
        const group = action.meta.arg;
        state.settingsByGroup[group] = {
          loading: true,
          data: state.settingsByGroup[group]?.data || null,
          error: null,
        };
      })
      .addCase(getPublicSettingsByGroup.fulfilled, (state, action) => {
        const { group, data } = action.payload;
        state.settingsByGroup[group] = {
          loading: false,
          data: data,
          error: null,
        };
      })
      .addCase(getPublicSettingsByGroup.rejected, (state, action) => {
        const group = action.meta.arg;
        state.settingsByGroup[group] = {
          loading: false,
          data: null,
          error: action.payload || `Failed to fetch settings for ${group}`,
        };
      });
  },
});

export default settingsSlice.reducer;
