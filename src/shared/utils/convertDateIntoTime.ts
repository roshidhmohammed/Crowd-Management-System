export function formatTime(value: string | number | null | undefined): string {
  if (value === null || value === undefined) {
    return "--";
  }

  let date: Date;

  if (typeof value === "number") {
    date = new Date(value);
  } else {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "--";
    }

    date = /^\d+$/.test(trimmedValue)
      ? new Date(Number(trimmedValue))
      : new Date(trimmedValue);
  }

  if (Number.isNaN(date.getTime())) {
    return "--";
  }

  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function formatHourLabel(localDateTime: string): string {
  const time = localDateTime.trim().split(/\s+/).pop();

  if (!time) {
    return localDateTime;
  }

  const [hour, minute] = time.split(":");
  const numericHour = Number(hour);

  return Number.isInteger(numericHour)
    ? `${numericHour}:${minute?.slice(0, 2) ?? "00"}`
    : localDateTime;
}

export function formatDwellTime(
  value: number | string | null | undefined,
): string {
  if (value === null || value === undefined) {
    return "--";
  }

  const rawValue = String(value).trim();
  if (!rawValue) {
    return "--";
  }

  const formattedDuration = rawValue.match(/^(\d+):([0-5]\d)$/);
  if (formattedDuration) {
    return `${formattedDuration[1].padStart(2, "0")}:${formattedDuration[2]}`;
  }

  const totalMinutes = Number(rawValue);
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return "--";
  }

  const wholeMinutes = Math.floor(totalMinutes);
  const hours = Math.floor(wholeMinutes / 60);
  const minutes = wholeMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
