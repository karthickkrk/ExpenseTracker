import React, { useState } from "react";
import type { Expense, Category } from "../types/expense";
import { formatCurrency } from "../utils/helpers";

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

  const isOverBudget = baseAmount > 0 && balance < 0;

  return (
    <div className="flex flex-col gap-3">
      {/* Budget Bar */}
      <div className="bg-white rounded-2xl px-5 py-4 shadow-sm flex items-center justify-between gap-4">
        <span className="font-semibold text-gray-800 whitespace-nowrap">💼 Budget</span>
        {editing ? (
          <div className="flex gap-2 flex-1 justify-end">
            <input
              type="number"
              className="w-44 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white transition"
              placeholder="Enter base amount"
              value={input}
              min="0"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <button
              onClick={handleSave}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
            >
              Set
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-indigo-600">{formatCurrency(baseAmount)}</span>
            <button
              onClick={() => setEditing(true)}
              className="text-sm text-gray-500 border border-gray-200 px-3 py-1 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition cursor-pointer"
            >
              Edit
            </button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-rose-600 text-white rounded-2xl p-5 text-center shadow-sm">
          <p className="text-xs uppercase tracking-widest text-rose-200 mb-2">Total Spent</p>
          <p className="text-2xl font-bold">{formatCurrency(total)}</p>
        </div>

        <div
          className={`rounded-2xl p-5 text-center shadow-sm text-white ${isOverBudget ? "bg-red-500" : "bg-emerald-500"}`}
        >
          <p className="text-xs uppercase tracking-widest text-white/80 mb-2">Balance</p>
          <p className="text-2xl font-bold">{baseAmount > 0 ? formatCurrency(balance) : "—"}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 text-center shadow-sm">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Top Category</p>
          <p className="text-2xl font-bold text-gray-800">
            {topCategory ? (topCategory[0] as Category) : "—"}
          </p>
        </div>
      </div>
    </div>
  );
};
