import { configureStore } from "@reduxjs/toolkit";
import websiteReducer from "./website/websiteSlice";
import menuReducer from "./website/menuSlice";
import settingsReducer from "./website/settingsSlice";

export const store = configureStore({
  reducer: {
    website: websiteReducer,
    menu: menuReducer,
    settings: settingsReducer,
  },
});

export default store;