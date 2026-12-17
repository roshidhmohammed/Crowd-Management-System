import { api } from "../../../lib/axios";
import type { FootfallRequest, FootfallResponse } from "../types";

export async function fetchFootfall(
  request: FootfallRequest,
): Promise<FootfallResponse> {
  const response = await api.post<FootfallResponse>(
    "/analytics/footfall",
    request,
  );

  return response.data;
}
