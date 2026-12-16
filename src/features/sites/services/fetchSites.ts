import { api } from '../../../lib/axios'
import type { Site } from '../types'

export async function fetchSites(): Promise<Site[]> {
  const response = await api.get<Site[]>('/sites')
  return response.data
}
