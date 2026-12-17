import { type ChartOptions, type Plugin } from "chart.js";

export const doughnutCenterText: Plugin<"doughnut"> = {
  id: "demographicsCenterText",
  afterDraw(chart) {
    const { left, right, top, bottom } = chart.chartArea;
    const centerX = (left + right) / 2;
    const centerY = (top + bottom) / 2;
    const context = chart.ctx;

    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#64748b";
    context.font = "10px sans-serif";
    context.fillText("Total Crowd", centerX, centerY - 7);
    context.fillStyle = "#1e293b";
    context.font = "bold 12px sans-serif";
    const values = chart.data.datasets[0]?.data ?? [];
    const total = values.reduce((sum, value) => sum + Number(value), 0);
    context.fillText(`${total.toFixed(0)}%`, centerX, centerY + 8);
    context.restore();
  },
};

export const doughnutOptions: ChartOptions<"doughnut"> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "78%",
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => `${context.label}: ${context.parsed}%`,
      },
    },
  },
};
