import { api } from "../../../lib/axios";
import type { DwellRequest, DwellResponse } from "../types";

export async function fetchDwell(
  request: DwellRequest,
): Promise<DwellResponse> {
  const response = await api.post<DwellResponse>("/analytics/dwell", request);

  return response.data;
}
