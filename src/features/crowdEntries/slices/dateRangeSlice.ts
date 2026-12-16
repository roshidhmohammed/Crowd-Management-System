import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type DateRangeState = {
  fromDate: string | null
  toDate: string | null
}

const today = new Date()
today.setHours(0, 0, 0, 0)

const initialState: DateRangeState = {
  fromDate: today.toISOString(),
  toDate: today.toISOString(),
}

const dateRangeSlice = createSlice({
  name: 'dateRange',
  initialState,
  reducers: {
    setDateRange(state, action: PayloadAction<DateRangeState>) {
      state.fromDate = action.payload.fromDate
      state.toDate = action.payload.toDate
    },
  },
})

export const { setDateRange } = dateRangeSlice.actions

export default dateRangeSlice.reducer
