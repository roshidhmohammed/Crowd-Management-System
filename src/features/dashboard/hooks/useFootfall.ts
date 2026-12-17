import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from '../../../app/store'
import { fetchFootfall } from '../services/fetchFootfall'

function getDayRange(date: Date | null) {
  if (!date || Number.isNaN(date.getTime())) {
    return null
  }

  const from = new Date(date)
  from.setHours(0, 0, 0, 0)

  const to = new Date(date)
  to.setHours(23, 59, 59, 999)

  return {
    fromUtc: from.getTime(),
    toUtc: to.getTime(),
  }
}

export function useFootfall() {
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

  const currentFootfallQuery = useQuery({
    queryKey: [
      'footfall',
      siteId,
      currentRange?.fromUtc,
      currentRange?.toUtc,
    ],
    queryFn: () => {
      if (siteId === null || currentRange === null) {
        throw new Error('Select a site and date to load footfall.')
      }

      return fetchFootfall({ siteId, ...currentRange })
    },
    enabled: canFetch,
  })

  const previousFootfallQuery = useQuery({
    queryKey: [
      'footfall',
      siteId,
      previousRange?.fromUtc,
      previousRange?.toUtc,
    ],
    queryFn: () => {
      if (siteId === null || previousRange === null) {
        throw new Error('Select a site and date to compare footfall.')
      }

      return fetchFootfall({ siteId, ...previousRange })
    },
    enabled: canFetch,
  })

  const currentFootfall = currentFootfallQuery.data?.footfall
  const previousFootfall = previousFootfallQuery.data?.footfall
  const percentageChange =
    currentFootfall !== undefined &&
    previousFootfall !== undefined &&
    (previousFootfall > 0 || currentFootfall === 0)
      ? previousFootfall === 0
        ? 0
        : ((currentFootfall - previousFootfall) / previousFootfall) * 100
      : null

  return {
    canFetch,
    currentFootfallQuery,
    previousFootfallQuery,
    currentFootfall,
    previousFootfall,
    percentageChange,
  }
}
