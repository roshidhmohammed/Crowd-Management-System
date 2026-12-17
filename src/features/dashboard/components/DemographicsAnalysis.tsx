import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { formatHourLabel } from "../../../shared/utils/convertDateIntoTime";
import type { DemographicsAnalysisProps } from "../types";
import { lineOptions } from "../utils/demographicsAnalysisChartConfig";

ChartJS.register(
  CategoryScale,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
);

const DemographicsAnalysis = ({
  buckets,
  statusMessage,
  isError,
}: DemographicsAnalysisProps) => {
  const timeSeriesData = {
    labels: buckets.map((bucket) => formatHourLabel(bucket.local)),
    datasets: [
      {
        label: "Male",
        data: buckets.map((bucket) => bucket.male),
        borderColor: "#78b3b3",
        backgroundColor: "rgba(120, 179, 179, 0.06)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.3,
        fill: true,
      },
      {
        label: "Female",
        data: buckets.map((bucket) => bucket.female),
        borderColor: "#a6d9d9",
        backgroundColor: "rgba(166, 217, 217, 0.05)",
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <article className="min-w-0 rounded-md bg-white p-3 shadow-sm sm:p-4">
      <h3 className="mb-1 text-xs font-medium text-slate-800 sm:text-sm">
        Demographics Analysis
      </h3>
      {statusMessage ? (
        <p
          className="flex h-52 items-center justify-center text-center text-xs text-slate-500 sm:h-56"
          role={isError ? "alert" : "status"}
        >
          {statusMessage}
        </p>
      ) : (
        <div className="h-52 w-full sm:h-56">
          <Line
            data={timeSeriesData}
            options={lineOptions}
            aria-label="Male and female demographic counts over time"
            role="img"
          />
        </div>
      )}
    </article>
  );
};

export default DemographicsAnalysis;
