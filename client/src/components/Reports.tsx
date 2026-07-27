import { useRef, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import type { Expense } from "../types/expense";
import {
  formatCurrency,
  formatWeekLabel,
  formatMonthLabel,
  getWeekKey,
  getMonthKey,
  getYearKey,
  groupBy,
  exportCSV,
  exportPDF,
} from "../utils/helpers";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

type Tab = "daily" | "weekly" | "monthly" | "yearly";

const TABS: { key: Tab; label: string }[] = [
  { key: "daily", label: "Daily" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" },
];

const CATEGORY_COLORS: Record<string, string> = {
  Food: "#6366f1",
  Transport: "#f59e0b",
  Shopping: "#ec4899",
  Health: "#10b981",
  Entertainment: "#3b82f6",
  Other: "#8b5cf6",
};

const BAR_COLOR = "rgba(99, 102, 241, 0.8)";
const LINE_COLOR = "#6366f1";

const chartOptions = (title: string) => ({
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: false },
    tooltip: {
      callbacks: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        label: (ctx: any) => ` ${formatCurrency(ctx.parsed.y ?? ctx.parsed)}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        callback: (v: any) => `₹${Number(v).toLocaleString("en-IN")}`,
      },
      grid: { color: "rgba(0,0,0,0.05)" },
    },
    x: { grid: { display: false } },
  },
  maintainAspectRatio: true,
  title,
});

interface Props {
  expenses: Expense[];
}

export const Reports = ({ expenses }: Props) => {
  const [tab, setTab] = useState<Tab>("monthly");
  const [exportOpen, setExportOpen] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);

  const filename = `expenses-${tab}-${new Date().toISOString().slice(0, 10)}`;

  // --- grouped totals by period ---
  const getPeriodData = () => {
    let grouped: Record<string, Expense[]>;
    let labelFn: (k: string) => string;

    switch (tab) {
      case "daily":
        grouped = groupBy(expenses, (e) => e.date);
        labelFn = (k) =>
          new Date(k).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
        break;
      case "weekly":
        grouped = groupBy(expenses, (e) => getWeekKey(e.date));
        labelFn = formatWeekLabel;
        break;
      case "monthly":
        grouped = groupBy(expenses, (e) => getMonthKey(e.date));
        labelFn = formatMonthLabel;
        break;
      case "yearly":
        grouped = groupBy(expenses, (e) => getYearKey(e.date));
        labelFn = (k) => k;
        break;
    }

    const sortedKeys = Object.keys(grouped).sort((a, b) => a.localeCompare(b));
    const labels = sortedKeys.map(labelFn);
    const totals = sortedKeys.map((k) => grouped[k].reduce((s, e) => s + e.amount, 0));

    return { labels, totals, sortedKeys, grouped };
  };

  // --- category breakdown for doughnut ---
  const getCategoryData = () => {
    const { sortedKeys, grouped } = getPeriodData();
    const catTotals: Record<string, number> = {};
    sortedKeys.forEach((k) =>
      grouped[k].forEach((e) => {
        catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
      }),
    );
    const cats = Object.keys(catTotals);
    return {
      labels: cats,
      datasets: [
        {
          data: cats.map((c) => catTotals[c]),
          backgroundColor: cats.map((c) => CATEGORY_COLORS[c] ?? "#94a3b8"),
          borderWidth: 0,
        },
      ],
    };
  };

  const { labels, totals } = getPeriodData();
  const totalSpent = totals.reduce((s, v) => s + v, 0);
  const maxPeriod = labels[totals.indexOf(Math.max(...totals))] ?? "—";
  const avgSpend = totals.length ? totalSpent / totals.length : 0;

  const barData = {
    labels,
    datasets: [
      {
        data: totals,
        backgroundColor: BAR_COLOR,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const lineData = {
    labels,
    datasets: [
      {
        data: totals,
        borderColor: LINE_COLOR,
        backgroundColor: "rgba(99,102,241,0.1)",
        borderWidth: 2,
        pointBackgroundColor: LINE_COLOR,
        pointRadius: 4,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const doughnutData = getCategoryData();

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-900">Reports</h2>
        {expenses.length > 0 && (
          <div className="relative" ref={exportRef}>
            <button
              onClick={() => setExportOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 transition cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                />
              </svg>
              Export
              <svg
                className={`w-3.5 h-3.5 transition-transform ${exportOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {exportOpen && (
              <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 z-10 overflow-hidden">
                <button
                  onClick={() => {
                    exportCSV(expenses, filename);
                    setExportOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition cursor-pointer"
                >
                  📄 Export CSV
                </button>
                <button
                  onClick={() => {
                    exportPDF(expenses, filename);
                    setExportOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition cursor-pointer"
                >
                  📑 Export PDF
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 bg-white rounded-2xl p-1.5 shadow-sm">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
              tab === key
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-500 hover:text-indigo-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {expenses.length === 0 ? (
        <p className="text-center text-gray-400 bg-white rounded-2xl py-10 shadow-sm">
          No data to display. Add some expenses first.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Total</p>
              <p className="text-lg font-bold text-indigo-600">{formatCurrency(totalSpent)}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Avg / Period</p>
              <p className="text-lg font-bold text-gray-800">{formatCurrency(avgSpend)}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Highest</p>
              <p className="text-lg font-bold text-red-500 truncate text-sm">{maxPeriod}</p>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-700 mb-4">Spending — Bar Chart</p>
            <Bar data={barData} options={chartOptions("Bar") as object} />
          </div>

          {/* Line Chart */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-700 mb-4">Spending Trend — Line Chart</p>
            <Line data={lineData} options={chartOptions("Line") as object} />
          </div>

          {/* Doughnut Chart */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-700 mb-4">By Category — Doughnut</p>
            <div className="flex items-center gap-6">
              <div className="w-52 mx-auto">
                <Doughnut
                  data={doughnutData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { display: false },
                      tooltip: {
                        callbacks: {
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          label: (ctx: any) => ` ${formatCurrency(ctx.parsed)}`,
                        },
                      },
                    },
                    cutout: "65%",
                  }}
                />
              </div>
              {/* Legend */}
              <div className="flex flex-col gap-2 flex-1">
                {doughnutData.labels.map((cat, i) => (
                  <div key={cat} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{
                          backgroundColor: doughnutData.datasets[0].backgroundColor[i],
                        }}
                      />
                      <span className="text-sm text-gray-600">{cat}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      {formatCurrency(doughnutData.datasets[0].data[i])}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
