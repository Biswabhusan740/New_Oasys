import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/apiServices";
import { ABOUT_SECTIONS, CONTACT_FORM, CONTACT_SECTIONS, FOOTER_CONTENT, FOOTER_MENUES, LANDING_SECTIONS, LEADERSHIP_MANAGEMENT_SECTIONS, PAGE_ENDPOINTS } from "../../api/apiConstant";

export const productList = createAsyncThunk(
  "website/productList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(PAGE_ENDPOINTS.PUBLIC_ALL_PAGES);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const footerList = createAsyncThunk(
  "website/footerList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(FOOTER_MENUES);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const footerContent = createAsyncThunk(
  "website/footerContent",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(FOOTER_CONTENT);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const landingPage = createAsyncThunk(
  "website/landingPage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(LANDING_SECTIONS);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const aboutPage = createAsyncThunk(
  "website/aboutPage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(ABOUT_SECTIONS);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const leadershipManagement = createAsyncThunk(
  "website/leadershipManagement",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(LEADERSHIP_MANAGEMENT_SECTIONS);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const getContactPage = createAsyncThunk(
  "website/getContactPage",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(CONTACT_SECTIONS);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const contactPage = createAsyncThunk(
  "website/contactPage",
  async (formdata, { rejectWithValue }) => {
    try {
      const response = await api.post(CONTACT_FORM, formdata);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);