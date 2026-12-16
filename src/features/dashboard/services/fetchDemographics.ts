import { api } from '../../../lib/axios'
import type {
  DemographicsRequest,
  DemographicsResponse,
} from '../types'

export async function fetchDemographics(
  request: DemographicsRequest,
): Promise<DemographicsResponse> {
  const response = await api.post<DemographicsResponse>(
    '/analytics/demographics',
    request,
  )

  return response.data
}
