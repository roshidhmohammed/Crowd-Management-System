import { api } from "../../../lib/axios";
import type { OccupancyRequest, OccupancyResponse } from "../types";

export async function fetchOccupancy(
  request: OccupancyRequest,
): Promise<OccupancyResponse> {
  const response = await api.post<OccupancyResponse>(
    "/analytics/occupancy",
    request,
  );

  return response.data;
}
