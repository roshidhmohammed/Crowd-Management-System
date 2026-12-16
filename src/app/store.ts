import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'
import dashboardReducer from '../features/dashboard/slices/dashboardSlice'
import sitesReducer from '../features/sites/slices/sitesSlice'
import selectedSiteReducer from '../features/sites/slices/selectedSiteSlice'
import dateRangeReducer from '../features/crowdEntries/slices/dateRangeSlice'
import dashboardDateReducer from '../features/dashboard/slices/dashboardDateSlice'

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    sites: sitesReducer,
    selectedSite: selectedSiteReducer,
    dateRange: dateRangeReducer,
    dashboardDate: dashboardDateReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector