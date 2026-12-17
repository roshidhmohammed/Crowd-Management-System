export function formatAverageDwellTime(minutes: number): string {
  const totalSeconds = Math.round(minutes * 60);
  const wholeMinutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(wholeMinutes).padStart(2, "0")}min ${String(seconds).padStart(2, "0")}sec`;
}
