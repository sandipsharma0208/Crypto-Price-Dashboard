import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import "chartjs-adapter-date-fns";
import { BTCPricePoint } from "../types/crypto";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

type Props = {
  data: BTCPricePoint[];
  loading: boolean;
};

export default function BTCChart({ data, loading }: Props) {
  const chartData = {
    labels: data.map((p) => p[0]),
    datasets: [
      {
        label: "BTC price (USD)",
        data: data.map((p) => ({ x: p[0], y: p[1] })),
        fill: true,
        tension: 0.3,
        pointRadius: 0,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
      },
    ],
  };

  const chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      x: {
        type: "time",
        time: { unit: "hour", displayFormats: { hour: "HH:mm" } },
        ticks: { maxRotation: 0, autoSkip: true },
      },
      y: {
        ticks: { callback: (val: any) => `$${Number(val).toFixed(2)}` },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <div className="flex flex-wrap items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Bitcoin Price Trend (Last 6h)</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Auto-refresh every 30s
        </span>
      </div>
      {loading ? (
        <div className="flex items-center justify-center h-64 sm:h-80 md:h-[480px]">
          Loading chart…
        </div>
      ) : (
        <div className="relative w-full h-64 sm:h-80 md:h-[480px]">
          <Line data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}
