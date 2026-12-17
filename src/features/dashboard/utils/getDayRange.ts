export function getDayRange(date: Date | null) {
  if (!date || Number.isNaN(date.getTime())) {
    return null;
  }

  const from = new Date(date);
  from.setHours(0, 0, 0, 0);

  const to = new Date(date);
  to.setHours(23, 59, 59, 999);

  return {
    fromUtc: from.getTime(),
    toUtc: to.getTime(),
  };
}
