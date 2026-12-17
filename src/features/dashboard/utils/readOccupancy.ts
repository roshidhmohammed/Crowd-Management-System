export function readOccupancy(payload: unknown): number | null {
  const value =
    typeof payload === "number"
      ? payload
      : typeof payload === "object" &&
          payload !== null &&
          "siteOccupancy" in payload
        ? payload.siteOccupancy
        : null;

  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : null;
}
