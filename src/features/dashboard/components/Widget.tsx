import { useState } from "react";
import {
  FiCalendar,
  FiMinus,
  FiTrendingDown,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { useDwell } from "../hooks/useDwell";
import { useFootfall } from "../hooks/useFootfall";
import { useLiveOccupancy } from "../hooks/useLiveOccupancy";
import { setSelectedDate } from "../slices/dashboardDateSlice";
import Button from "../../../shared/components/Button";
import type { MetricProps } from "../types";
import {
  getDashboardDateLabel,
  getDwellWidgetMetrics,
  getFootfallWidgetMetrics,
  getLiveOccupancyWidgetMetrics,
} from "../utils/widgetMetrics";

const Widget = () => {
  const dispatch = useAppDispatch();
  const dwell = useDwell();
  const footfall = useFootfall();
  const liveOccupancy = useLiveOccupancy();
  const selectedDateValue = useAppSelector(
    (state) => state.dashboardDate.selectedDate,
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const selectedDate = selectedDateValue
    ? new Date(selectedDateValue)
    : undefined;

  const handleDateSelect = (date: Date | undefined) => {
    dispatch(setSelectedDate(date?.toISOString() ?? null));

    if (date) {
      setIsCalendarOpen(false);
    }
  };

  const dateLabel = getDashboardDateLabel(selectedDate);
  const footfallMetrics = getFootfallWidgetMetrics(footfall);
  const dwellMetrics = getDwellWidgetMetrics(dwell);
  const liveOccupancyMetrics = getLiveOccupancyWidgetMetrics(liveOccupancy);

  return (
    <section className="bg-[#f6f7f9] p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-slate-900">Overview</h1>
        <div className="relative">
          <Button
            type="button"
            aria-label="Choose dashboard date"
            aria-expanded={isCalendarOpen}
            onClick={() => setIsCalendarOpen((open) => !open)}
            className="inline-flex h-9 min-w-32 items-center gap-2 rounded border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <FiCalendar size={15} />
            {dateLabel}
          </Button>
          {isCalendarOpen && (
            <div
              role="dialog"
              aria-label="Select dashboard date"
              className="absolute right-0 top-full z-50 mt-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg"
            >
              <DayPicker
                mode="single"
                className="teal-date-picker"
                selected={selectedDate}
                onSelect={handleDateSelect}
              />
            </div>
          )}
        </div>
      </div>

      <h2 className="mb-3 text-sm font-medium text-slate-800">Occupancy</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        <div className="grid grid-cols-1 divide-y divide-slate-100 rounded-md bg-white px-4 py-4 shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:col-span-2 xl:col-span-2">
          <Metric
            title="Live Occupancy"
            value={
              liveOccupancy.occupancy === null
                ? "—"
                : new Intl.NumberFormat().format(liveOccupancy.occupancy)
            }
            change={liveOccupancyMetrics.change}
            trend={liveOccupancyMetrics.trend}
            className="sm:pl-0"
          />
          <Metric
            title="Today’s Footfall"
            value={footfallMetrics.value}
            change={footfallMetrics.change}
            trend={footfallMetrics.trend}
          />
        </div>
        <Metric
          title="Avg Dwell Time"
          value={dwellMetrics.value}
          change={dwellMetrics.change}
          trend={dwellMetrics.trend}
          className="rounded-md bg-white px-4 py-4 shadow-sm"
        />
      </div>
    </section>
  );
};

const Metric = ({
  title,
  value,
  change,
  trend,
  className = "",
}: MetricProps) => {
  const TrendIcon =
    trend === "up" ? FiTrendingUp : trend === "down" ? FiTrendingDown : FiMinus;
  const trendColor =
    trend === "up"
      ? "text-emerald-500"
      : trend === "down"
        ? "text-red-500"
        : "text-slate-400";

  return (
    <article className={`relative min-w-0 py-1 sm:px-4 ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xs font-medium text-slate-800 sm:text-sm">
          {title}
        </h3>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
          <FiUsers size={14} />
        </span>
      </div>
      <p className="text-xl font-semibold leading-tight text-slate-950 sm:text-2xl">
        {value}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-slate-500 sm:text-xs">
        <TrendIcon size={14} className={trendColor} />
        <span>{change}</span>
      </div>
    </article>
  );
};

export default Widget;
