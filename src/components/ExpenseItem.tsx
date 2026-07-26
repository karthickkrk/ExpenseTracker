import type { Expense } from "../types/expense";
import { formatCurrency, formatDate } from "../utils/helpers";

const CATEGORY_ICONS: Record<string, string> = {
  Food: "🍔",
  Transport: "🚗",
  Shopping: "🛍️",
  Health: "💊",
  Entertainment: "🎬",
  Other: "📦",
};

interface Props {
  expense: Expense;
  onDelete: (id: string) => void;
}

export const ExpenseItem = ({ expense, onDelete }: Props) => (
  <div className="flex items-center gap-4 bg-white rounded-2xl px-4 py-3.5 shadow-sm hover:shadow-md transition">
    <span className="text-2xl w-10 text-center">{CATEGORY_ICONS[expense.category]}</span>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-sm text-gray-900 truncate">{expense.title}</p>
      <p className="text-xs text-gray-400 mt-0.5">
        {expense.category} · {formatDate(expense.date)}
      </p>
    </div>
    <span className="font-bold text-red-500 whitespace-nowrap">
      {formatCurrency(expense.amount)}
    </span>
    <button
      onClick={() => onDelete(expense.id)}
      aria-label="Delete expense"
      className="text-gray-300 hover:text-red-500 hover:bg-red-50 text-sm px-2 py-1 rounded-lg transition cursor-pointer"
    >
      ✕
    </button>
  </div>
);
