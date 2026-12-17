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
} from "chart.js";
import { Line } from "react-chartjs-2";
import { getApiErrorMessage } from "../../../lib/axios";
import { formatHourLabel } from "../../../shared/utils/convertDateIntoTime";
import { useOccupancy } from "../hooks/useOccupancy";
import {
  chartOptions,
  currentTimeMarker,
  labels,
} from "../utils/overallOccupancyChartConfig";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
);

const OverallOccupancyChart = () => {
  const occupancyQuery = useOccupancy();
  const buckets = occupancyQuery.data?.buckets ?? [];
  const occupancyByHour = new Map(
    buckets.map((bucket) => [formatHourLabel(bucket.local), bucket.avg]),
  );
  const data = {
    labels,
    datasets: [
      {
        label: "Occupancy",
        data: labels.map((label) => occupancyByHour.get(label) ?? null),
        borderColor: "#35a9a7",
        backgroundColor: "rgba(53, 169, 167, 0.08)",
        borderWidth: 1.5,
        pointRadius: 0,
        pointHitRadius: 8,
        tension: 0.35,
        fill: true,
      },
    ],
  };
  const statusMessage = !occupancyQuery.canFetch
    ? "Select a site and date to view occupancy."
    : occupancyQuery.isLoading
      ? "Loading occupancy..."
      : occupancyQuery.isError
        ? getApiErrorMessage(occupancyQuery.error, "Unable to load occupancy.")
        : buckets.length === 0
          ? "No occupancy data found for this date."
          : null;

  return (
    <section className="bg-[#f6f7f9] px-4 pb-6 sm:px-6 lg:px-8">
      <div className="rounded-md bg-white p-3 shadow-sm sm:p-4">
        <h2 className="mb-1 text-xs font-medium text-slate-900 sm:text-sm">
          Overall Occupancy
        </h2>
        {statusMessage ? (
          <p
            className="flex h-52 items-center justify-center text-center text-xs text-slate-500 sm:h-56"
            role={occupancyQuery.isError ? "alert" : "status"}
          >
            {statusMessage}
          </p>
        ) : (
          <div className="h-52 w-full sm:h-56">
            <Line
              key={occupancyQuery.isSelectedDateToday ? "today" : "historical"}
              data={data}
              options={chartOptions}
              plugins={
                occupancyQuery.isSelectedDateToday
                  ? [currentTimeMarker(true)]
                  : []
              }
              aria-label="Overall occupancy by hour from midnight to 11 PM"
              role="img"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default OverallOccupancyChart;
