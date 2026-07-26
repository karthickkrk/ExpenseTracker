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
  <div className="expense-item">
    <span className="category-icon">{CATEGORY_ICONS[expense.category]}</span>
    <div className="expense-details">
      <p className="expense-title">{expense.title}</p>
      <p className="expense-meta">
        {expense.category} · {formatDate(expense.date)}
      </p>
    </div>
    <span className="expense-amount">{formatCurrency(expense.amount)}</span>
    <button className="btn-delete" onClick={() => onDelete(expense.id)} aria-label="Delete expense">
      ✕
    </button>
  </div>
);
