import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { SensorConfig, SensorHistoryPoint } from "@/types/sensor";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface TrendChartProps {
  config: SensorConfig;
  history: SensorHistoryPoint[];
  color: string;
}

export default function TrendChart({ config, history, color }: TrendChartProps) {
  const labels = history
    .filter((_, i) => i % 12 === 0 || i === history.length - 1)
    .map((p) => p.time);
  const values = history
    .filter((_, i) => i % 12 === 0 || i === history.length - 1)
    .map((p) => p.value);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        borderColor: color,
        backgroundColor: `${color}33`,
        borderWidth: 2,
        tension: 0.35,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: "#0d1f17",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(13,31,23,0.96)",
        titleColor: "#f5f0e1",
        bodyColor: "#f5f0e1",
        borderColor: `${color}55`,
        borderWidth: 1,
        padding: 10,
        titleFont: { family: "JetBrains Mono, monospace", size: 11 },
        bodyFont: { family: "JetBrains Mono, monospace", size: 13, weight: "bold" as const },
        displayColors: false,
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} ${config.unit}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "rgba(245,240,225,0.35)",
          font: { family: "JetBrains Mono, monospace", size: 10 },
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 5,
        },
        border: { display: false },
      },
      y: {
        grid: {
          color: "rgba(255,255,255,0.05)",
        },
        ticks: {
          color: "rgba(245,240,225,0.35)",
          font: { family: "JetBrains Mono, monospace", size: 10 },
          maxTicksLimit: 4,
        },
        border: { display: false },
        suggestedMin: config.min,
        suggestedMax: config.max,
      },
    },
  };

  return (
    <div className="h-[160px] w-full">
      <Line data={data} options={options} />
    </div>
  );
}
