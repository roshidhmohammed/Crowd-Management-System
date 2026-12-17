import type { LiveAlert } from "../types";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseAlert(payload: unknown): LiveAlert | null {
  if (!isRecord(payload)) {
    return null;
  }

  const {
    eventId,
    ts,
    direction,
    personName,
    siteId,
    siteName,
    zoneId,
    zoneName,
    severity,
  } = payload;

  if (
    typeof eventId !== "string" ||
    typeof ts !== "number" ||
    !Number.isFinite(ts) ||
    typeof direction !== "string" ||
    typeof personName !== "string" ||
    typeof siteId !== "string" ||
    typeof siteName !== "string" ||
    typeof zoneId !== "string" ||
    typeof zoneName !== "string" ||
    typeof severity !== "string"
  ) {
    return null;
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
  };
}
