import { getApiErrorMessage } from "../../../lib/axios";
import type { useDwell } from "../hooks/useDwell";
import type { useFootfall } from "../hooks/useFootfall";
import type { useLiveOccupancy } from "../hooks/useLiveOccupancy";
import type { Trend } from "../types";
import { formatAverageDwellTime } from "./formatAverageDwellTime";

function getTrend(percentageChange: number | null): Trend {
  if (percentageChange === null || percentageChange === 0) {
    return "neutral";
  }

  return percentageChange > 0 ? "up" : "down";
}

function formatPercentageChange(percentageChange: number): string {
  return Math.abs(percentageChange).toFixed(1).replace(/\.0$/, "");
}

export function getDashboardDateLabel(selectedDate?: Date): string {
  if (!selectedDate) {
    return "Select date";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedDay = new Date(selectedDate);
  selectedDay.setHours(0, 0, 0, 0);

  return selectedDay.getTime() === today.getTime()
    ? "Today"
    : selectedDate.toLocaleDateString();
}

export function getFootfallWidgetMetrics(
  footfall: ReturnType<typeof useFootfall>,
) {
  const value =
    footfall.currentFootfall === undefined
      ? "—"
      : new Intl.NumberFormat().format(footfall.currentFootfall);
  const change = !footfall.canFetch
    ? "Select a site and date"
    : footfall.currentFootfallQuery.isLoading
      ? "Loading footfall..."
      : footfall.currentFootfallQuery.isError
        ? getApiErrorMessage(
            footfall.currentFootfallQuery.error,
            "Unable to load footfall.",
          )
        : footfall.previousFootfallQuery.isLoading
          ? "Comparing with yesterday..."
          : footfall.previousFootfallQuery.isError
            ? "Unable to compare with yesterday."
            : footfall.percentageChange === null
              ? "No footfall yesterday to compare."
              : footfall.percentageChange === 0
                ? "0% Same as yesterday"
                : `${formatPercentageChange(footfall.percentageChange)}% ${
                    footfall.percentageChange > 0 ? "More" : "Less"
                  } than yesterday`;

  return { value, change, trend: getTrend(footfall.percentageChange) };
}

export function getDwellWidgetMetrics(dwell: ReturnType<typeof useDwell>) {
  const value =
    dwell.currentAverage === undefined
      ? "—"
      : formatAverageDwellTime(dwell.currentAverage);
  const change = !dwell.canFetch
    ? "Select a site and date"
    : dwell.currentDwell.isLoading
      ? "Loading average dwell time..."
      : dwell.currentDwell.isError
        ? getApiErrorMessage(
            dwell.currentDwell.error,
            "Unable to load average dwell time.",
          )
        : dwell.previousDwell.isLoading
          ? "Comparing with yesterday..."
          : dwell.previousDwell.isError
            ? getApiErrorMessage(
                dwell.previousDwell.error,
                "Unable to compare with yesterday.",
              )
            : dwell.percentageChange === null
              ? "No dwell time yesterday to compare."
              : dwell.percentageChange === 0
                ? "0% Same as yesterday"
                : `${formatPercentageChange(dwell.percentageChange)}% ${
                    dwell.percentageChange > 0 ? "More" : "Less"
                  } than yesterday`;

  return { value, change, trend: getTrend(dwell.percentageChange) };
}

export function getLiveOccupancyWidgetMetrics(
  liveOccupancy: ReturnType<typeof useLiveOccupancy>,
) {
  const change = !liveOccupancy.hasSite
    ? "Select a site to view live occupancy."
    : liveOccupancy.error
      ? liveOccupancy.error
      : liveOccupancy.isStarting
        ? "Starting live occupancy..."
        : liveOccupancy.occupancy === null
          ? "Waiting for live occupancy..."
          : liveOccupancy.comparisonQuery.isLoading
            ? "Comparing with yesterday at this time..."
            : liveOccupancy.comparisonQuery.isError
              ? getApiErrorMessage(
                  liveOccupancy.comparisonQuery.error,
                  "Unable to compare with yesterday at this time.",
                )
              : !liveOccupancy.hasPreviousOccupancy
                ? "No occupancy data yesterday at this time."
                : liveOccupancy.percentageChange === null
                  ? "Unable to compare with zero occupancy yesterday."
                  : liveOccupancy.percentageChange === 0
                    ? "0% Same as yesterday at this time"
                    : `${formatPercentageChange(liveOccupancy.percentageChange)}% ${
                        liveOccupancy.percentageChange > 0 ? "Higher" : "Lower"
                      } than yesterday at this time`;
  const trend =
    liveOccupancy.percentageChange === null
      ? "neutral"
      : liveOccupancy.percentageChange < 0
        ? "down"
        : "up";

  return { change, trend };
}
