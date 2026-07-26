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
  onEdit: (expense: Expense) => void;
}

export const ExpenseItem = ({ expense, onDelete, onEdit }: Props) => (
  <div className="flex items-center gap-3 sm:gap-4 bg-white rounded-2xl px-3 sm:px-4 py-3 sm:py-3.5 shadow-sm hover:shadow-md transition">
    <span className="text-xl sm:text-2xl w-8 sm:w-10 text-center shrink-0">
      {CATEGORY_ICONS[expense.category]}
    </span>
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-xs sm:text-sm text-gray-900 truncate">{expense.title}</p>
      <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">
        {expense.category} · {formatDate(expense.date)}
      </p>
    </div>
    <span className="font-bold text-red-500 whitespace-nowrap text-xs sm:text-sm">
      {formatCurrency(expense.amount)}
    </span>
    <div className="flex items-center gap-1 shrink-0">
      <button
        onClick={() => onEdit(expense)}
        aria-label="Edit expense"
        className="text-gray-300 hover:text-indigo-500 hover:bg-indigo-50 text-sm p-1.5 rounded-lg transition cursor-pointer"
      >
        ✎
      </button>
      <button
        onClick={() => onDelete(expense.id)}
        aria-label="Delete expense"
        className="text-gray-300 hover:text-red-500 hover:bg-red-50 text-sm p-1.5 rounded-lg transition cursor-pointer"
      >
        ✕
      </button>
    </div>
  </div>
);
