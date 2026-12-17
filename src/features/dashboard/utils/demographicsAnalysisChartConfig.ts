import { type ChartOptions } from "chart.js";

export const lineOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { intersect: false, mode: "index" },
  plugins: {
    legend: {
      position: "top",
      align: "end",
      labels: {
        usePointStyle: true,
        pointStyle: "circle",
        boxWidth: 6,
        boxHeight: 6,
        color: "#94a3b8",
        font: { size: 10 },
      },
    },
    tooltip: { displayColors: false },
  },
  scales: {
    x: {
      grid: {
        color: "rgba(148, 163, 184, 0.12)",
        drawTicks: false,
      },
      border: { display: false, dash: [2, 3] },
      ticks: {
        autoSkip: false,
        maxTicksLimit: 24,
        maxRotation: 0,
        color: "#737373",
        font: { size: 10 },
      },
      title: {
        display: true,
        text: "Time",
        color: "#334155",
        font: { size: 10, weight: "normal" },
      },
    },
    y: {
      min: 0,
      ticks: {
        stepSize: 50,
        color: "#737373",
        font: { size: 10 },
      },
      grid: {
        color: "rgba(148, 163, 184, 0.16)",
        drawTicks: false,
      },
      border: { display: false, dash: [2, 3] },
      title: {
        display: true,
        text: "Count",
        color: "#334155",
        font: { size: 10, weight: "normal" },
      },
    },
  },
};
