import { type ChartOptions, type Plugin } from "chart.js";

export const labels = Array.from({ length: 24 }, (_, hour) => `${hour}:00`);

export const currentTimeMarker = (isToday: boolean): Plugin<"line"> => ({
  id: "currentTimeMarker",
  afterDatasetsDraw(chart) {
    if (!isToday) {
      return;
    }

    const { top, bottom } = chart.chartArea;
    const context = chart.ctx;
    const now = new Date();
    const hourPosition = Math.max(
      0,
      Math.min(now.getHours() + now.getMinutes() / 60, labels.length - 1),
    );
    const currentTimeX = chart.scales.x.getPixelForValue(hourPosition);

    context.save();
    context.strokeStyle = "#c6201a";
    context.lineWidth = 1;
    context.setLineDash([3, 3]);
    context.beginPath();
    context.moveTo(currentTimeX, top);
    context.lineTo(currentTimeX, bottom);
    context.stroke();
    context.setLineDash([]);

    context.fillStyle = "#c6201a";
    context.fillRect(currentTimeX - 8, top - 30, 16, 28);
    context.fillStyle = "#ffffff";
    context.font = "bold 8px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.translate(currentTimeX, top - 16);
    context.rotate(-Math.PI / 2);
    context.fillText("LIVE", 0, 0);
    context.restore();
  },
});

export const chartOptions: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    intersect: false,
    mode: "index",
  },
  layout: {
    padding: {
      top: 34,
      right: 6,
      left: 2,
    },
  },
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
    tooltip: {
      enabled: true,
      displayColors: false,
    },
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
        maxTicksLimit: labels.length,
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
      max: 250,
      ticks: {
        stepSize: 50,
        color: "#737373",
        font: { size: 10 },
        callback(value) {
          return value === 0 ? "" : value;
        },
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
