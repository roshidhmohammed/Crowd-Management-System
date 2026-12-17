import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type DashboardDateState = {
  selectedDate: string | null;
};

const today = new Date();
today.setHours(0, 0, 0, 0);

const initialState: DashboardDateState = {
  selectedDate: today.toISOString(),
};

const dashboardDateSlice = createSlice({
  name: "dashboardDate",
  initialState,
  reducers: {
    setSelectedDate(state, action: PayloadAction<string | null>) {
      state.selectedDate = action.payload;
    },
  },
});

export const { setSelectedDate } = dashboardDateSlice.actions;

export default dashboardDateSlice.reducer;
