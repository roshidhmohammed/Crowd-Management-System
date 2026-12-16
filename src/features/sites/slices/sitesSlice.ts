import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Site } from '../types'

type SitesState = {
  items: Site[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: SitesState = {
  items: [],
  status: 'idle',
  error: null,
}

const sitesSlice = createSlice({
  name: 'sites',
  initialState,
  reducers: {
    setSitesLoading(state) {
      state.status = 'loading'
      state.error = null
    },
    setSites(state, action: PayloadAction<Site[]>) {
      state.items = action.payload
      state.status = 'succeeded'
      state.error = null
    },
    setSitesError(state, action: PayloadAction<string>) {
      state.status = 'failed'
      state.error = action.payload
    },
  },
})

export const { setSites, setSitesError, setSitesLoading } = sitesSlice.actions

export default sitesSlice.reducer
