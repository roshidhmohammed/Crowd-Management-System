import { useState } from "react";
import { FiCalendar } from "react-icons/fi";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { setDateRange } from "../slices/dateRangeSlice";
import CrowdTable from "./CrowdTable";
import Button from "../../../shared/components/Button";

const CrowdEntries = () => {
  const dispatch = useAppDispatch();
  const { fromDate, toDate } = useAppSelector((state) => state.dateRange);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const from = fromDate ? new Date(fromDate) : undefined;
  const to = toDate ? new Date(toDate) : undefined;
  const selectedRange: DateRange | undefined =
    from || to ? { from, to } : undefined;

  const handleRangeSelect = (range: DateRange | undefined) => {
    dispatch(
      setDateRange({
        fromDate: range?.from?.toISOString() ?? null,
        toDate: range?.to?.toISOString() ?? null,
      }),
    );

    if (range?.from && range.to) {
      setIsCalendarOpen(false);
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isToday =
    from?.toDateString() === today.toDateString() &&
    to?.toDateString() === today.toDateString();
  const dateLabel = isToday
    ? "Today"
    : from && to
      ? `${from.toLocaleDateString()} - ${to.toLocaleDateString()}`
      : from
        ? `${from.toLocaleDateString()} - Select end date`
        : "Select date range";

  return (
    <section className="min-h-[calc(100vh-3.5rem)] bg-[#f6f7f9] p-4 sm:p-6 lg:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-slate-900">Overview</h1>
        <div className="relative">
          <Button
            type="button"
            aria-label="Choose date range"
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
              aria-label="Select date range"
              className="absolute right-0 top-full z-50 mt-2 rounded-md border border-slate-200 bg-white p-3 shadow-lg"
            >
              <DayPicker
                mode="range"
                className="teal-date-picker"
                selected={selectedRange}
                onSelect={handleRangeSelect}
              />
            </div>
          )}
        </div>
      </div>
      <CrowdTable />
    </section>
  );
};

export default CrowdEntries;
