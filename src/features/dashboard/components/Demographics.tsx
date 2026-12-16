import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
  type ChartOptions,
  type Plugin,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { FiUser } from 'react-icons/fi'
import { getApiErrorMessage } from '../../../lib/axios'
import { useDemographics } from '../hooks/useDemographics'
import DemographicsAnalysis from './DemographicsAnalysis'

ChartJS.register(ArcElement, Legend, Tooltip)

const doughnutCenterText: Plugin<'doughnut'> = {
  id: 'demographicsCenterText',
  afterDraw(chart) {
    const { left, right, top, bottom } = chart.chartArea
    const centerX = (left + right) / 2
    const centerY = (top + bottom) / 2
    const context = chart.ctx

    context.save()
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillStyle = '#64748b'
    context.font = '10px sans-serif'
    context.fillText('Total Crowd', centerX, centerY - 7)
    context.fillStyle = '#1e293b'
    context.font = 'bold 12px sans-serif'
    const values = chart.data.datasets[0]?.data ?? []
    const total = values.reduce((sum, value) => sum + Number(value), 0)
    context.fillText(`${total.toFixed(0)}%`, centerX, centerY + 8)
    context.restore()
  },
}

const doughnutOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '78%',
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => `${context.label}: ${context.parsed}%`,
      },
    },
  },
}

const Demographics = () => {
  const demographicsQuery = useDemographics()
  const buckets = demographicsQuery.data?.buckets ?? []
  const maleTotal = buckets.reduce((total, bucket) => total + bucket.male, 0)
  const femaleTotal = buckets.reduce((total, bucket) => total + bucket.female, 0)
  const total = maleTotal + femaleTotal
  const malePercentage = total > 0 ? (maleTotal / total) * 100 : 0
  const femalePercentage = total > 0 ? (femaleTotal / total) * 100 : 0
  const doughnutData = {
    labels: ['Male', 'Female'],
    datasets: [
      {
        data: [malePercentage, femalePercentage],
        backgroundColor: ['#78b3b3', '#b0dddd'],
        borderWidth: 0,
        hoverOffset: 3,
      },
    ],
  }
  const statusMessage = !demographicsQuery.canFetch
    ? 'Select a site and date to view demographics.'
    : demographicsQuery.isLoading
      ? 'Loading demographics...'
      : demographicsQuery.isError
        ? getApiErrorMessage(
            demographicsQuery.error,
            'Unable to load demographics.',
          )
        : buckets.length === 0
          ? 'No demographics data found for this date.'
          : null

  return (
    <section className="bg-[#f6f7f9] px-4 pb-6 sm:px-6 lg:px-8">
      <h2 className="mb-3 text-sm font-medium text-slate-900">Demographics</h2>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)]">
        <article className="rounded-md bg-white p-3 shadow-sm sm:p-4">
          <h3 className="mb-2 text-xs font-medium text-slate-800 sm:text-sm">
            Chart of Demographics
          </h3>
          {statusMessage ? (
            <p
              className="flex h-40 items-center justify-center text-center text-xs text-slate-500 sm:h-44"
              role={demographicsQuery.isError ? 'alert' : 'status'}
            >
              {statusMessage}
            </p>
          ) : (
            <>
              <div className="mx-auto h-40 w-full max-w-48 sm:h-44">
                <Doughnut
                  data={doughnutData}
                  options={doughnutOptions}
                  plugins={[doughnutCenterText]}
                  aria-label={`Demographics: ${malePercentage.toFixed(0)} percent male and ${femalePercentage.toFixed(0)} percent female`}
                  role="img"
                />
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-700 sm:flex-col sm:gap-2">
                <div className="flex items-center gap-2">
                  <FiUser size={15} className="text-[#78b3b3]" />
                  <span>{malePercentage.toFixed(0)}% Males</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiUser size={15} className="text-[#a6d9d9]" />
                  <span>{femalePercentage.toFixed(0)}% Females</span>
                </div>
              </div>
            </>
          )}
        </article>

        <DemographicsAnalysis
          buckets={buckets}
          statusMessage={statusMessage}
          isError={demographicsQuery.isError}
        />
      </div>
    </section>
  )
}

export default Demographics
