import { createSlice } from "@reduxjs/toolkit";
import { aboutPage, contactPage, footerContent, footerList, getContactPage, landingPage, leadershipManagement, productList } from "./websiteThunk";

const websiteSlice = createSlice({
  name: "website",
  initialState: {
    productList: {
      loading: false,
      data: [],
      error: null,
    },
    footerState: {
      loading: false,
      data: [],
      error: null,
    },
    footerContentState: {
      loading: false,
      data: [],
      error: null,
    },
    landingContentState: {
      loading: false,
      data: [],
      error: null,
    },
    aboutContentState: {
      loading: false,
      data: [],
      error: null,
    },
    leadershipContentState: {
      loading: false,
      data: [],
      error: null,
    },
    contactPageContentState: {
      loading: false,
      data: [],
      error: null,
    },
    getcontactPageContentState: {
      loading: false,
      data: [],
      error: null,
    }
  },

  extraReducers: (builder) => {
    builder
      // Get Users Cases
      .addCase(productList.pending, (state) => {
        state.productList.loading = true;
        state.productList.error = null;
      })
      .addCase(productList.fulfilled, (state, action) => {
        state.productList.loading = false;
        state.productList.data = action.payload || [];
        state.productList.error = null;
      })
      .addCase(productList.rejected, (state, action) => {
        state.productList.loading = false;
        state.productList.error =
          action.payload?.message || action.payload || "Fetch users failed";
        state.productList.data = [];
      })


      .addCase(footerList.pending, (state) => {
        state.footerState.loading = true;
        state.footerState.error = null;
      })
      .addCase(footerList.fulfilled, (state, action) => {
        state.footerState.loading = false;
        state.footerState.data = action.payload || [];
        state.footerState.error = null;
      })
      .addCase(footerList.rejected, (state, action) => {
        state.footerState.loading = false;
        state.footerState.error =
        action.payload?.message || action.payload || "Footer menus failed";
        state.footerState.data = [];
      })
      
      
      .addCase(footerContent.pending, (state) => {
        state.footerContentState.loading = true;
        state.footerContentState.error = null;
      })
      .addCase(footerContent.fulfilled, (state, action) => {
        state.footerContentState.loading = false;
        state.footerContentState.data = action.payload || [];
        state.footerContentState.error = null;
      })
      .addCase(footerContent.rejected, (state, action) => {
        state.footerContentState.loading = false;
        state.footerContentState.error =
        action.payload?.message || action.payload || "Footer content failed";
        state.footerContentState.data = [];
      })
      

      .addCase(landingPage.pending, (state) => {
        state.landingContentState.loading = true;
        state.landingContentState.error = null;
      })
      .addCase(landingPage.fulfilled, (state, action) => {
        state.landingContentState.loading = false;
        state.landingContentState.data = action.payload || [];
        state.landingContentState.error = null;
      })
      .addCase(landingPage.rejected, (state, action) => {
        state.landingContentState.loading = false;
        state.landingContentState.error =
        action.payload?.message || action.payload || "Page loading failed";
        state.landingContentState.data = [];
      })


      .addCase(aboutPage.pending, (state) => {
        state.aboutContentState.loading = true;
        state.aboutContentState.error = null;
      })
      .addCase(aboutPage.fulfilled, (state, action) => {
        state.aboutContentState.loading = false;
        state.aboutContentState.data = action.payload || [];
        state.aboutContentState.error = null;
      })
      .addCase(aboutPage.rejected, (state, action) => {
        state.aboutContentState.loading = false;
        state.aboutContentState.error =
        action.payload?.message || action.payload || "Page loading failed";
        state.aboutContentState.data = [];
      })
      
      .addCase(leadershipManagement.pending, (state) => {
        state.leadershipContentState.loading = true;
        state.leadershipContentState.error = null;
      })
      .addCase(leadershipManagement.fulfilled, (state, action) => {
        state.leadershipContentState.loading = false;
        state.leadershipContentState.data = action.payload || [];
        state.leadershipContentState.error = null;
      })
      .addCase(leadershipManagement.rejected, (state, action) => {
        state.leadershipContentState.loading = false;
        state.leadershipContentState.error =
        action.payload?.message || action.payload || "Page loading failed";
        state.leadershipContentState.data = [];
      })

      .addCase(getContactPage.pending, (state) => {
        state.getcontactPageContentState.loading = true;
        state.getcontactPageContentState.error = null;
      })
      .addCase(getContactPage.fulfilled, (state, action) => {
        state.getcontactPageContentState.loading = false;
        state.getcontactPageContentState.data = action.payload || [];
        state.getcontactPageContentState.error = null;
      })
      .addCase(getContactPage.rejected, (state, action) => {
        state.getcontactPageContentState.loading = false;
        state.getcontactPageContentState.error =
        action.payload?.message || action.payload || "Page loading failed";
        state.getcontactPageContentState.data = [];
      })

      .addCase(contactPage.pending, (state) => {
        state.contactPageContentState.loading = true;
        state.contactPageContentState.error = null;
      })
      .addCase(contactPage.fulfilled, (state, action) => {
        state.contactPageContentState.loading = false;
        state.contactPageContentState.data = action.payload || [];
        state.contactPageContentState.error = null;
      })
      .addCase(contactPage.rejected, (state, action) => {
        state.contactPageContentState.loading = false;
        state.contactPageContentState.error =
        action.payload?.message || action.payload || "Page loading failed";
        state.contactPageContentState.data = [];
      });
  },
});

export default websiteSlice.reducer;
