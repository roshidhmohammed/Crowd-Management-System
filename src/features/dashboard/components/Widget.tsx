import { useState } from 'react'
import {
  FiCalendar,
  FiMinus,
  FiTrendingDown,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { useAppDispatch, useAppSelector } from '../../../app/store'
import { getApiErrorMessage } from '../../../lib/axios'
import { useDwell } from '../hooks/useDwell'
import { useFootfall } from '../hooks/useFootfall'
import { useLiveOccupancy } from '../hooks/useLiveOccupancy'
import { setSelectedDate } from '../slices/dashboardDateSlice'

function formatAverageDwellTime(minutes: number): string {
  const totalSeconds = Math.round(minutes * 60)
  const wholeMinutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${String(wholeMinutes).padStart(2, '0')}min ${String(seconds).padStart(2, '0')}sec`
}

const Widget = () => {
  const dispatch = useAppDispatch()
  const dwell = useDwell()
  const footfall = useFootfall()
  const liveOccupancy = useLiveOccupancy()
  const selectedDateValue = useAppSelector(
    (state) => state.dashboardDate.selectedDate,
  )
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const selectedDate = selectedDateValue
    ? new Date(selectedDateValue)
    : undefined

  const handleDateSelect = (date: Date | undefined) => {
    dispatch(setSelectedDate(date?.toISOString() ?? null))

    if (date) {
      setIsCalendarOpen(false)
    }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isToday = selectedDate?.toDateString() === today.toDateString()
  const dateLabel = selectedDate
    ? isToday
      ? 'Today'
      : selectedDate.toLocaleDateString()
    : 'Select date'
  const footfallValue =
    footfall.currentFootfall === undefined
      ? '—'
      : new Intl.NumberFormat().format(footfall.currentFootfall)
  const footfallChange = !footfall.canFetch
    ? 'Select a site and date'
    : footfall.currentQuery.isLoading
      ? 'Loading footfall...'
      : footfall.currentQuery.isError
        ? getApiErrorMessage(footfall.currentQuery.error, 'Unable to load footfall.')
        : footfall.previousQuery.isLoading
          ? 'Comparing with yesterday...'
          : footfall.previousQuery.isError
            ? 'Unable to compare with yesterday.'
            : footfall.percentageChange === null
              ? 'No footfall yesterday to compare.'
              : footfall.percentageChange === 0
                ? '0% Same as yesterday'
                : `${Math.abs(footfall.percentageChange).toFixed(1).replace(/\.0$/, '')}% ${
                    footfall.percentageChange > 0 ? 'More' : 'Less'
                  } than yesterday`
  const footfallTrend =
    footfall.percentageChange === null || footfall.percentageChange === 0
      ? 'neutral'
      : footfall.percentageChange > 0
        ? 'up'
        : 'down'
  const dwellValue =
    dwell.currentAverage === undefined
      ? '—'
      : formatAverageDwellTime(dwell.currentAverage)
  const dwellChange = !dwell.canFetch
    ? 'Select a site and date'
    : dwell.currentQuery.isLoading
      ? 'Loading average dwell time...'
      : dwell.currentQuery.isError
        ? getApiErrorMessage(
            dwell.currentQuery.error,
            'Unable to load average dwell time.',
          )
        : dwell.previousQuery.isLoading
          ? 'Comparing with yesterday...'
          : dwell.previousQuery.isError
            ? getApiErrorMessage(
                dwell.previousQuery.error,
                'Unable to compare with yesterday.',
              )
            : dwell.percentageChange === null
              ? 'No dwell time yesterday to compare.'
              : dwell.percentageChange === 0
                ? '0% Same as yesterday'
                : `${Math.abs(dwell.percentageChange).toFixed(1).replace(/\.0$/, '')}% ${
                    dwell.percentageChange > 0 ? 'More' : 'Less'
                  } than yesterday`
  const dwellTrend =
    dwell.percentageChange === null || dwell.percentageChange === 0
      ? 'neutral'
      : dwell.percentageChange > 0
        ? 'up'
        : 'down'
  const liveOccupancyChange = !liveOccupancy.hasSite
    ? 'Select a site to view live occupancy.'
    : liveOccupancy.error
      ? liveOccupancy.error
      : liveOccupancy.isStarting
        ? 'Starting live occupancy...'
        : liveOccupancy.occupancy === null
          ? 'Waiting for live occupancy...'
          : liveOccupancy.comparisonQuery.isLoading
            ? 'Comparing with yesterday at this time...'
            : liveOccupancy.comparisonQuery.isError
              ? getApiErrorMessage(
                  liveOccupancy.comparisonQuery.error,
                  'Unable to compare with yesterday at this time.',
                )
              : !liveOccupancy.hasPreviousOccupancy
                ? 'No occupancy data yesterday at this time.'
                : liveOccupancy.percentageChange === null
                  ? 'Unable to compare with zero occupancy yesterday.'
                  : liveOccupancy.percentageChange === 0
                    ? '0% Same as yesterday at this time'
                    : `${Math.abs(liveOccupancy.percentageChange).toFixed(1).replace(/\.0$/, '')}% ${
                        liveOccupancy.percentageChange > 0 ? 'Higher' : 'Lower'
                      } than yesterday at this time`
  const liveOccupancyTrend =
    liveOccupancy.percentageChange === null
      ? 'neutral'
      : liveOccupancy.percentageChange < 0
        ? 'down'
        : 'up'

  return (
    <section className="bg-[#f6f7f9] p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-slate-900">Overview</h1>
        <div className="relative">
          <button
            type="button"
            aria-label="Choose dashboard date"
            aria-expanded={isCalendarOpen}
            onClick={() => setIsCalendarOpen((open) => !open)}
            className="inline-flex h-9 min-w-32 items-center gap-2 rounded border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <FiCalendar size={15} />
            {dateLabel}
          </button>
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
                ? '—'
                : new Intl.NumberFormat().format(liveOccupancy.occupancy)
            }
            change={liveOccupancyChange}
            trend={liveOccupancyTrend}
            className="sm:pl-0"
          />
          <Metric
            title="Today’s Footfall"
            value={footfallValue}
            change={footfallChange}
            trend={footfallTrend}
          />
        </div>
        <Metric
          title="Avg Dwell Time"
          value={dwellValue}
          change={dwellChange}
          trend={dwellTrend}
          className="rounded-md bg-white px-4 py-4 shadow-sm"
        />
      </div>
    </section>
  )
}

type MetricProps = {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  className?: string
}

const Metric = ({ title, value, change, trend, className = '' }: MetricProps) => {
  const TrendIcon =
    trend === 'up' ? FiTrendingUp : trend === 'down' ? FiTrendingDown : FiMinus
  const trendColor =
    trend === 'up'
      ? 'text-emerald-500'
      : trend === 'down'
        ? 'text-red-500'
        : 'text-slate-400'

  return (
    <article className={`relative min-w-0 py-1 sm:px-4 ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xs font-medium text-slate-800 sm:text-sm">{title}</h3>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
          <FiUsers size={14} />
        </span>
      </div>
      <p className="text-xl font-semibold leading-tight text-slate-950 sm:text-2xl">{value}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-slate-500 sm:text-xs">
        <TrendIcon
          size={14}
          className={trendColor}
        />
        <span>{change}</span>
      </div>
    </article>
  )
}

export default Widget
