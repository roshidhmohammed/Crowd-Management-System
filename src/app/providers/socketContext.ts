import { createContext, useContext } from 'react'
import type { Socket } from 'socket.io-client'

export type LiveAlert = {
  eventId: string
  ts: number
  direction: string
  personName: string
  siteId: string
  siteName: string
  zoneId: string
  zoneName: string
  severity: string
}

export const SocketContext = createContext<Socket | null>(null)
export const LiveAlertsContext = createContext<LiveAlert[] | null>(null)

export function useSocket(): Socket {
  const socket = useContext(SocketContext)
  if (!socket) {
    throw new Error('useSocket must be used within a SocketProvider.')
  }

  return socket
}

export function useLiveAlerts(): LiveAlert[] {
  const alerts = useContext(LiveAlertsContext)
  if (!alerts) {
    throw new Error('useLiveAlerts must be used within a SocketProvider.')
  }

  return alerts
}
