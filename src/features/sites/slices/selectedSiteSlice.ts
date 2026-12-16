import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Site } from '../types'

type SelectedSiteState = {
  item: Site | null
}

const initialState: SelectedSiteState = {
  item: null,
}

const selectedSiteSlice = createSlice({
  name: 'selectedSite',
  initialState,
  reducers: {
    setSelectedSite(state, action: PayloadAction<Site | null>) {
      state.item = action.payload
    },
  },
})

export const { setSelectedSite } = selectedSiteSlice.actions

export default selectedSiteSlice.reducer
