import { useState } from "react";
import type { Expense } from "../types/expense";
import {
  formatCurrency,
  formatDate,
  formatWeekLabel,
  formatMonthLabel,
  getWeekKey,
  getMonthKey,
  getYearKey,
  groupBy,
} from "../utils/helpers";

type Tab = "daily" | "weekly" | "monthly" | "yearly";

const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍔",
  Transport: "🚗",
  Shopping: "🛍️",
  Health: "💊",
  Entertainment: "🎬",
  Other: "📦",
};

const TABS: { key: Tab; label: string }[] = [
  { key: "daily", label: "Daily" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" },
];

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

export const TrackerView = ({ expenses, onDelete, onEdit }: Props) => {
  const [tab, setTab] = useState<Tab>("daily");

  const grouped = (() => {
    switch (tab) {
      case "daily":
        return groupBy(expenses, (e) => e.date);
      case "weekly":
        return groupBy(expenses, (e) => getWeekKey(e.date));
      case "monthly":
        return groupBy(expenses, (e) => getMonthKey(e.date));
      case "yearly":
        return groupBy(expenses, (e) => getYearKey(e.date));
    }
  })();

  const sortedKeys = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  const getLabel = (key: string) => {
    switch (tab) {
      case "daily":
        return formatDate(key);
      case "weekly":
        return formatWeekLabel(key);
      case "monthly":
        return formatMonthLabel(key);
      case "yearly":
        return key;
    }
  };

  return (
    <section>
      {/* Tabs — scrollable on very small screens */}
      <div className="flex gap-1.5 sm:gap-2 mb-4 bg-white rounded-2xl p-1.5 shadow-sm overflow-x-auto">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 min-w-[60px] py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
              tab === key
                ? "bg-indigo-600 text-white shadow"
                : "text-gray-500 hover:text-indigo-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {sortedKeys.length === 0 ? (
        <p className="text-center text-gray-400 bg-white rounded-2xl py-10 shadow-sm text-sm">
          No expenses found.
        </p>
      ) : (
        <div className="flex flex-col gap-3 sm:gap-4">
          {sortedKeys.map((key) => {
            const items = grouped[key];
            const periodTotal = items.reduce((sum, e) => sum + e.amount, 0);

            return (
              <div key={key} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                {/* Period Header */}
                <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 border-b border-gray-100">
                  <span className="text-base sm:text-lg font-semibold text-gray-900">
                    Expense History
                  </span>

                  <span className="text-xs sm:text-sm font-semibold text-gray-700">
                    {getLabel(key)}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-indigo-600">
                    Total : {formatCurrency(periodTotal)}
                  </span>
                </div>

                {/* Expense Rows */}
                <div className="divide-y divide-gray-50">
                  {items.map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 hover:bg-gray-50 transition"
                    >
                      <span className="text-lg sm:text-xl w-7 sm:w-8 text-center shrink-0">
                        {CATEGORY_ICONS[expense.category]}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                          {expense.title}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
                          {expense.category}
                          {tab !== "daily" && ` · ${formatDate(expense.date)}`}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-red-500 whitespace-nowrap">
                        {formatCurrency(expense.amount)}
                      </span>
                      <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                        <button
                          onClick={() => onEdit(expense)}
                          aria-label="Edit"
                          className="text-gray-600 hover:text-indigo-500 hover:bg-indigo-50 text-xs p-1.5 rounded-lg transition cursor-pointer"
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => onDelete(expense.id)}
                          aria-label="Delete"
                          className="text-gray-600 hover:text-red-500 hover:bg-red-50 text-xs p-1.5 rounded-lg transition cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
