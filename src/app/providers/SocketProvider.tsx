import {
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { io } from 'socket.io-client'
import { getAccessToken } from '../../features/auth/services/authToken'
import {
  LiveAlertsContext,
  SocketContext,
  type LiveAlert,
} from './socketContext'

const MAX_LIVE_ALERTS = 30

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function parseAlert(payload: unknown): LiveAlert | null {
  if (!isRecord(payload)) {
    return null
  }

  const { eventId, ts, direction, personName, siteId, siteName, zoneId, zoneName, severity } =
    payload

  if (
    typeof eventId !== 'string' ||
    typeof ts !== 'number' ||
    !Number.isFinite(ts) ||
    typeof direction !== 'string' ||
    typeof personName !== 'string' ||
    typeof siteId !== 'string' ||
    typeof siteName !== 'string' ||
    typeof zoneId !== 'string' ||
    typeof zoneName !== 'string' ||
    typeof severity !== 'string'
  ) {
    return null
  }

  return {
    eventId,
    ts,
    direction,
    personName,
    siteId,
    siteName,
    zoneId,
    zoneName,
    severity,
  }
}

function getSocketConfig() {
  const configuredApiUrl = import.meta.env.VITE_API_BACKEND_URL?.trim()
  if (!configuredApiUrl) {
    throw new Error('VITE_API_BACKEND_URL is required for Socket.IO.')
  }

  const normalizedApiUrl = configuredApiUrl.replace(/\/+$/, '')
  const apiUrl = /\/api$/i.test(normalizedApiUrl)
    ? new URL(normalizedApiUrl)
    : new URL(`${normalizedApiUrl}/api`)

  return { url: apiUrl.origin }
}

export function SocketProvider({ children }: PropsWithChildren) {
  const [alerts, setAlerts] = useState<LiveAlert[]>([])
  const socket = useMemo(() => {
    const config = getSocketConfig()

    return io(config.url, {
      autoConnect: false,
      path: '/socket.io',
      auth: (callback) => callback({ token: getAccessToken() }),
    })
  }, [])

  useEffect(() => {
    const handleAlert = (payload: unknown) => {
      const alert = parseAlert(payload)
      if (!alert) {
        console.error('Received an invalid alert event payload.')
        return
      }

      setAlerts((current) =>
        [alert, ...current.filter((item) => item.eventId !== alert.eventId)]
          .sort((left, right) => right.ts - left.ts)
          .slice(0, MAX_LIVE_ALERTS),
      )
    }

    socket.on('alert', handleAlert)
    socket.connect()

    return () => {
      socket.off('alert', handleAlert)
      socket.disconnect()
    }
  }, [socket])

  return (
    <SocketContext.Provider value={socket}>
      <LiveAlertsContext.Provider value={alerts}>
        {children}
      </LiveAlertsContext.Provider>
    </SocketContext.Provider>
  )
}
