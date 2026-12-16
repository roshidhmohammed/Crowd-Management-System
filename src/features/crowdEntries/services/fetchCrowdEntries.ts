import { api } from '../../../lib/axios'
import type {
  CrowdEntriesRequest,
  CrowdEntriesResponse,
} from '../types'

export async function fetchCrowdEntries(
  request: CrowdEntriesRequest,
): Promise<CrowdEntriesResponse> {
  const response = await api.post<CrowdEntriesResponse>(
    '/analytics/entry-exit',
    request,
  )

  return response.data
}
