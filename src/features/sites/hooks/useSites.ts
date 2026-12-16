import { useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../../app/store'
import { getApiErrorMessage } from '../../../lib/axios'
import { fetchSites } from '../services/fetchSites'
import {
  setSites,
  setSitesError,
  setSitesLoading,
} from '../slices/sitesSlice'

export function useSites() {
  const dispatch = useAppDispatch()
  const sitesState = useAppSelector((state) => state.sites)
  const hasRequestedSites = useRef(false)

  useEffect(() => {
    if (sitesState.status !== 'idle' || hasRequestedSites.current) {
      return
    }

    hasRequestedSites.current = true
    dispatch(setSitesLoading())

    const loadSites = async () => {
      try {
        const sites = await fetchSites()
        dispatch(setSites(sites))
      } catch (error: unknown) {
        dispatch(
          setSitesError(getApiErrorMessage(error, 'Unable to load sites.')),
        )
      }
    }

    void loadSites()
  }, [dispatch, sitesState.status])

  return sitesState
}
