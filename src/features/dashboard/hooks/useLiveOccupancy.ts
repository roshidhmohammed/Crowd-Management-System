import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from '../../../app/store'
import { useSocket } from '../../../app/providers/socketContext'
import { api, getApiErrorMessage } from '../../../lib/axios'
import { formatHourLabel } from '../../../shared/utils/convertDateIntoTime'
import { fetchOccupancy } from '../services/fetchOccupancy'

const LIVE_OCCUPANCY_EVENT = 'live_occupancy'

type LiveOccupancyState = {
  siteId: string | null
  occupancy: number | null
  error: string | null
  isStarting: boolean
}

function readOccupancy(payload: unknown): number | null {
  const value =
    typeof payload === 'number'
      ? payload
      : typeof payload === 'object' &&
          payload !== null &&
          'siteOccupancy' in payload
        ? payload.siteOccupancy
        : null

  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : null
}

export function useLiveOccupancy() {
  const socket = useSocket()
  const selectedSite = useAppSelector((state) => state.selectedSite.item)
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id
  const siteId =
    selectedSiteId === undefined ? null : String(selectedSiteId)
  const now = new Date()
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  yesterday.setHours(0, 0, 0, 0)
  const yesterdayStart = yesterday.getTime()
  const yesterdayEnd = new Date(yesterday)
  yesterdayEnd.setHours(23, 59, 59, 999)
  const comparisonQuery = useQuery({
    queryKey: ['live-occupancy-comparison', siteId, yesterdayStart],
    queryFn: () => {
      if (siteId === null) {
        throw new Error('Select a site to compare live occupancy.')
      }

      return fetchOccupancy({
        siteId,
        fromUtc: yesterdayStart,
        toUtc: yesterdayEnd.getTime(),
      })
    },
    enabled: siteId !== null && siteId.length > 0,
  })
  const [liveState, setLiveState] = useState<LiveOccupancyState>({
    siteId: null,
    occupancy: null,
    error: null,
    isStarting: false,
  })

  useEffect(() => {
    if (!siteId) {
      return
    }

    let active = true
    let started = false
    const request = { sitesId: [siteId] }
    const updateLiveState = (update: Partial<LiveOccupancyState>) => {
      if (!active) {
        return
      }

      setLiveState((current) => ({
        siteId,
        occupancy: current.siteId === siteId ? current.occupancy : null,
        error: current.siteId === siteId ? current.error : null,
        isStarting: current.siteId === siteId ? current.isStarting : true,
        ...update,
      }))
    }

    const handleOccupancy = (payload: unknown) => {
      const nextOccupancy = readOccupancy(payload)
      if (nextOccupancy === null) {
        updateLiveState({
          error: 'Received an invalid live occupancy update.',
        })
        return
      }

      updateLiveState({ occupancy: nextOccupancy, error: null })
    }

    const emitSubscription = () => {
      if (active && started) {
        updateLiveState({ error: null })
        socket.emit(LIVE_OCCUPANCY_EVENT, request)
      }
    }

    const handleConnectError = (connectionError: Error) => {
      updateLiveState({
        error: connectionError.message || 'Unable to connect to live occupancy.',
      })
    }

    socket.on(LIVE_OCCUPANCY_EVENT, handleOccupancy)
    socket.on('connect', emitSubscription)
    socket.on('connect_error', handleConnectError)

    if (!socket.connected) {
      socket.connect()
    }

    const startRequest = api.post('/sim/start', request)
    void startRequest
      .then(() => {
        if (active) {
          started = true
          updateLiveState({ isStarting: false, error: null })
          emitSubscription()
        }
      })
      .catch((startError: unknown) => {
        updateLiveState({
          isStarting: false,
          error: getApiErrorMessage(
            startError,
            'Unable to start live occupancy.',
          ),
        })
      })

    return () => {
      active = false
      socket.off(LIVE_OCCUPANCY_EVENT, handleOccupancy)
      socket.off('connect', emitSubscription)
      socket.off('connect_error', handleConnectError)

      void startRequest
        .then(
          () => api.post('/sim/stop', request),
          () => api.post('/sim/stop', request),
        )
        .catch((stopError: unknown) => {
          console.error(
            getApiErrorMessage(stopError, 'Unable to stop live occupancy.'),
          )
        })
    }
  }, [siteId, socket])

  const isCurrentSite = liveState.siteId === siteId
  const currentHourLabel = `${now.getHours()}:00`
  const previousOccupancy = comparisonQuery.data?.buckets.find(
    (bucket) => formatHourLabel(bucket.local) === currentHourLabel,
  )?.avg
  const currentOccupancy = isCurrentSite ? liveState.occupancy : null
  const percentageChange =
    currentOccupancy !== null &&
    previousOccupancy !== undefined &&
    (previousOccupancy > 0 || currentOccupancy === 0)
      ? previousOccupancy === 0
        ? 0
        : ((currentOccupancy - previousOccupancy) / previousOccupancy) * 100
      : null

  return {
    occupancy: isCurrentSite ? liveState.occupancy : null,
    error: isCurrentSite ? liveState.error : null,
    isStarting: Boolean(siteId) && (!isCurrentSite || liveState.isStarting),
    hasSite: Boolean(siteId),
    comparisonQuery,
    percentageChange,
    hasPreviousOccupancy: previousOccupancy !== undefined,
  }
}
