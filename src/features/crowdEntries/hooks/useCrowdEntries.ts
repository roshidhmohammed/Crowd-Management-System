import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from '../../../app/store'
import { fetchCrowdEntries } from '../services/fetchCrowdEntries'

export function useCrowdEntries(pageSize: number) {
  const [pagination, setPagination] = useState({ filterKey: '', page: 1 })
  const selectedSite = useAppSelector((state) => state.selectedSite.item)
  const { fromDate, toDate } = useAppSelector((state) => state.dateRange)
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id
  const siteId =
    selectedSiteId === undefined ? null : String(selectedSiteId)
  const from = fromDate ? new Date(fromDate) : null
  const to = toDate ? new Date(toDate) : null

  if (from) {
    from.setHours(0, 0, 0, 0)
  }
  if (to) {
    to.setHours(23, 59, 59, 999)
  }

  const fromUtc = from?.getTime() ?? null
  const toUtc = to?.getTime() ?? null
  const canFetch =
    siteId !== null && siteId.length > 0 && fromUtc !== null && toUtc !== null
  const filterKey = JSON.stringify([siteId, fromUtc, toUtc])
  const currentPage =
    pagination.filterKey === filterKey ? pagination.page : 1
  const setCurrentPage = (page: number) => {
    setPagination({ filterKey, page })
  }

  const query = useQuery({
    queryKey: [
      'crowdEntries',
      siteId,
      fromUtc,
      toUtc,
      pageSize,
      currentPage,
    ],
    queryFn: () => {
      if (siteId === null || fromUtc === null || toUtc === null) {
        throw new Error('Select a site and date range before loading entries.')
      }

      return fetchCrowdEntries({
        siteId,
        fromUtc,
        toUtc,
        pageSize,
        pageNumber: currentPage,
      })
    },
    enabled: canFetch,
  })

  return {
    query,
    entries: query.data?.records ?? [],
    pageCount: query.data?.totalPages ?? 0,
    currentPage,
    setCurrentPage,
    canFetch,
  }
}
