import { createSlice } from "@reduxjs/toolkit";

type DashboardState = {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
};

const initialState: DashboardState = {
  sidebarOpen: false,
  sidebarCollapsed: false,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    openSidebar(state) {
      state.sidebarOpen = true;
    },
    closeSidebar(state) {
      state.sidebarOpen = false;
    },
    toggleSidebarCollapsed(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
  },
});

export const { openSidebar, closeSidebar, toggleSidebarCollapsed } =
  dashboardSlice.actions;

export default dashboardSlice.reducer;
