function getUtcTimeForLocalMidnight(
  year: number,
  month: number,
  day: number,
  timezone: string,
): number {
  const desiredLocalTime = Date.UTC(year, month, day);
  let timestamp = desiredLocalTime;
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  });

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = formatter.formatToParts(new Date(timestamp));
    const values = Object.fromEntries(
      parts
        .filter((part) => part.type !== "literal")
        .map((part) => [part.type, Number(part.value)]),
    );
    const observedLocalTime = Date.UTC(
      values.year,
      values.month - 1,
      values.day,
      values.hour,
      values.minute,
      values.second,
    );
    const adjustment = desiredLocalTime - observedLocalTime;

    timestamp += adjustment;
    if (adjustment === 0) {
      break;
    }
  }

  return timestamp;
}

export function getDayRangeInTimezone(date: Date, timezone: string) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const fromUtc = getUtcTimeForLocalMidnight(year, month, day, timezone);
  const nextDay = new Date(Date.UTC(year, month, day + 1));
  const nextDayUtc = getUtcTimeForLocalMidnight(
    nextDay.getUTCFullYear(),
    nextDay.getUTCMonth(),
    nextDay.getUTCDate(),
    timezone,
  );

  return { fromUtc, toUtc: nextDayUtc - 1 };
}
