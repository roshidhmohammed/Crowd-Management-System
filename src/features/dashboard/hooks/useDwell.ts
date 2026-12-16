import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from '../../../app/store'
import { fetchDwell } from '../services/fetchDwell'
import { getDayRange } from '../utils/getDayRange'



export function useDwell() {
  const selectedSite = useAppSelector((state) => state.selectedSite.item)
  const selectedDateValue = useAppSelector(
    (state) => state.dashboardDate.selectedDate,
  )
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id
  const siteId =
    selectedSiteId === undefined ? null : String(selectedSiteId)
  const selectedDate = selectedDateValue ? new Date(selectedDateValue) : null
  const currentRange = getDayRange(selectedDate)
  const previousDate = selectedDate ? new Date(selectedDate) : null
  previousDate?.setDate(previousDate.getDate() - 1)
  const previousRange = getDayRange(previousDate)
  const canFetch =
    siteId !== null &&
    siteId.length > 0 &&
    currentRange !== null &&
    previousRange !== null

  const currentQuery = useQuery({
    queryKey: ['dwell', siteId, currentRange?.fromUtc, currentRange?.toUtc],
    queryFn: () => {
      if (siteId === null || currentRange === null) {
        throw new Error('Select a site and date to load average dwell time.')
      }

      return fetchDwell({ siteId, ...currentRange })
    },
    enabled: canFetch,
  })

  const previousQuery = useQuery({
    queryKey: ['dwell', siteId, previousRange?.fromUtc, previousRange?.toUtc],
    queryFn: () => {
      if (siteId === null || previousRange === null) {
        throw new Error('Select a site and date to compare dwell time.')
      }

      return fetchDwell({ siteId, ...previousRange })
    },
    enabled: canFetch,
  })

  const currentAverage = currentQuery.data?.avgDwellMinutes
  const previousAverage = previousQuery.data?.avgDwellMinutes
  const percentageChange =
    currentAverage !== undefined &&
    previousAverage !== undefined &&
    (previousAverage > 0 || currentAverage === 0)
      ? previousAverage === 0
        ? 0
        : ((currentAverage - previousAverage) / previousAverage) * 100
      : null

  return {
    canFetch,
    currentQuery,
    previousQuery,
    currentAverage,
    previousAverage,
    percentageChange,
  }
}
