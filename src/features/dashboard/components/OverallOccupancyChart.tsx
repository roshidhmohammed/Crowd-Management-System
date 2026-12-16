import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  type ChartOptions,
  type Plugin,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { getApiErrorMessage } from '../../../lib/axios'
import { formatHourLabel } from '../../../shared/utils/convertDateIntoTime'
import { useOccupancy } from '../hooks/useOccupancy'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
)

const labels = Array.from({ length: 11 }, (_, index) => `${index + 8}:00`)

const currentTimeMarker = (isToday: boolean): Plugin<'line'> => ({
  id: 'currentTimeMarker',
  afterDatasetsDraw(chart) {
    if (!isToday) {
      return
    }

    const now = new Date()
    const hourPosition = now.getHours() + now.getMinutes() / 60 - 8
    if (hourPosition < 0 || hourPosition > labels.length - 1) {
      return
    }

    const xPosition = chart.scales.x.getPixelForValue(hourPosition)
    const { top, bottom } = chart.chartArea
    const context = chart.ctx

    context.save()
    context.strokeStyle = '#c6201a'
    context.lineWidth = 1
    context.setLineDash([3, 3])
    context.beginPath()
    context.moveTo(xPosition, top)
    context.lineTo(xPosition, bottom)
    context.stroke()
    context.setLineDash([])

    context.fillStyle = '#c6201a'
    context.fillRect(xPosition - 8, top - 18, 16, 18)
    context.fillStyle = '#ffffff'
    context.font = 'bold 8px sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText('live', xPosition, top - 9)
    context.restore()
  },
})

const chartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: 'index',
  },
  layout: {
    padding: {
      top: 20,
      right: 6,
      left: 2,
    },
  },
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        pointStyle: 'circle',
        boxWidth: 6,
        boxHeight: 6,
        color: '#94a3b8',
        font: { size: 10 },
      },
    },
    tooltip: {
      enabled: true,
      displayColors: false,
    },
  },
  scales: {
    x: {
      grid: {
        color: 'rgba(148, 163, 184, 0.12)',
        borderDash: [2, 3],
        drawTicks: false,
      },
      border: { display: false },
      ticks: {
        autoSkip: false,
        maxRotation: 0,
        color: '#737373',
        font: { size: 10 },
      },
      title: {
        display: true,
        text: 'Time',
        color: '#334155',
        font: { size: 10, weight: 'normal' },
      },
    },
    y: {
      min: 0,
      max: 250,
      ticks: {
        stepSize: 50,
        color: '#737373',
        font: { size: 10 },
        callback(value) {
          return value === 0 ? '' : value
        },
      },
      grid: {
        color: 'rgba(148, 163, 184, 0.16)',
        borderDash: [2, 3],
        drawTicks: false,
      },
      border: { display: false },
      title: {
        display: true,
        text: 'Count',
        color: '#334155',
        font: { size: 10, weight: 'normal' },
      },
    },
  },
}

const OverallOccupancyChart = () => {
  const occupancyQuery = useOccupancy()
  const buckets = occupancyQuery.data?.buckets ?? []
  const occupancyByHour = new Map(
    buckets.map((bucket) => [formatHourLabel(bucket.local), bucket.avg]),
  )
  const data = {
    labels,
    datasets: [
      {
        label: 'Occupancy',
        data: labels.map((label) => occupancyByHour.get(label) ?? null),
        borderColor: '#35a9a7',
        backgroundColor: 'rgba(53, 169, 167, 0.08)',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHitRadius: 8,
        tension: 0.35,
        fill: true,
      },
    ],
  }
  const statusMessage = !occupancyQuery.canFetch
    ? 'Select a site and date to view occupancy.'
    : occupancyQuery.isLoading
      ? 'Loading occupancy...'
      : occupancyQuery.isError
        ? getApiErrorMessage(occupancyQuery.error, 'Unable to load occupancy.')
        : buckets.length === 0
          ? 'No occupancy data found for this date.'
          : null

  return (
    <section className="bg-[#f6f7f9] px-4 pb-6 sm:px-6 lg:px-8">
      <div className="rounded-md bg-white p-3 shadow-sm sm:p-4">
        <h2 className="mb-1 text-xs font-medium text-slate-900 sm:text-sm">
          Overall Occupancy
        </h2>
        {statusMessage ? (
          <p
            className="flex h-52 items-center justify-center text-center text-xs text-slate-500 sm:h-56"
            role={occupancyQuery.isError ? 'alert' : 'status'}
          >
            {statusMessage}
          </p>
        ) : (
          <div className="h-52 w-full sm:h-56">
            <Line
              data={data}
              options={chartOptions}
              plugins={
                occupancyQuery.isSelectedDateToday
                  ? [currentTimeMarker(true)]
                  : []
              }
              aria-label="Overall occupancy by time from 8 AM to 6 PM"
              role="img"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export default OverallOccupancyChart
