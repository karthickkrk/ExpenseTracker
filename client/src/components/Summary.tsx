import React, { useState } from "react";
import type { Expense, Category } from "../types/expense";
import { formatCurrency } from "../utils/helpers";
import { useTasks } from "../hooks/useTasks";

interface Props {
  expenses: Expense[];
  total: number;
  baseAmount: number;
  balance: number;
  onSetBaseAmount: (amount: number) => void;
}

export const Summary = ({ expenses, total, baseAmount, balance, onSetBaseAmount }: Props) => {
  const [input, setInput] = useState(baseAmount > 0 ? String(baseAmount) : "");
  const [editing, setEditing] = useState(baseAmount === 0);
  const { doneTotal } = useTasks();
  const effectiveBalance = balance - doneTotal;

  const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  const handleSave = () => {
    const val = parseFloat(input);
    if (!input || isNaN(val) || val <= 0) return;
    onSetBaseAmount(val);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSave();
  };

  const isOverBudget = baseAmount > 0 && effectiveBalance < 0;
  const spentPct = baseAmount > 0 ? Math.min(((total + doneTotal) / baseAmount) * 100, 100) : 0;

  return (
    <div className="flex flex-col gap-3">
      {/* Budget Card */}
      <div className="bg-white rounded-2xl px-4 sm:px-5 py-4 shadow-sm">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="font-semibold text-gray-800 text-sm sm:text-base">💼 Budget</span>
          {editing ? (
            <div className="flex gap-2 flex-1 justify-end min-w-0">
              <input
                type="number"
                className="w-full max-w-[160px] px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white transition"
                placeholder="Enter base amount"
                value={input}
                min="0"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              />
              <button
                onClick={handleSave}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer whitespace-nowrap"
              >
                Set
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-base sm:text-lg font-bold text-indigo-600">
                {formatCurrency(baseAmount)}
              </span>
              <button
                onClick={() => setEditing(true)}
                className="text-xs sm:text-sm text-gray-500 border border-gray-200 px-2 sm:px-3 py-1 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition cursor-pointer"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {/* Progress bar */}
        {baseAmount > 0 && (
          <div className="mt-3">
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? "bg-red-500" : "bg-indigo-500"}`}
                style={{ width: `${spentPct}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1 text-right">
              {spentPct.toFixed(0)}% of budget used
            </p>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="bg-rose-600 text-white rounded-2xl p-3 sm:p-5 text-center shadow-sm">
          <p className="text-[10px] sm:text-xs uppercase tracking-widest text-rose-200 mb-1 sm:mb-2">
            Spent
          </p>
          <p className="text-base sm:text-xl font-bold leading-tight">{formatCurrency(total)}</p>
        </div>

        <div
          className={`rounded-2xl p-3 sm:p-5 text-center shadow-sm text-white ${isOverBudget ? "bg-red-500" : "bg-emerald-500"}`}
        >
          <p className="text-[10px] sm:text-xs uppercase tracking-widest text-white/80 mb-1 sm:mb-2">
            Balance
          </p>
          <p className="text-base sm:text-xl font-bold leading-tight">
            {baseAmount > 0 ? formatCurrency(effectiveBalance) : "—"}
          </p>
        </div>

        <div className="bg-violet-400 rounded-2xl p-3 sm:p-5 text-center shadow-sm">
          <p className="text-[10px] sm:text-xs uppercase tracking-widest text-violet-100 mb-1 sm:mb-2">
            Top
          </p>
          <p className="text-base sm:text-xl font-bold text-white leading-tight truncate px-1">
            {topCategory ? (topCategory[0] as Category) : "—"}
          </p>
        </div>
      </div>
    </div>
  );
};
