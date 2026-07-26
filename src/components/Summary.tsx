import type { Expense, Category } from "../types/expense";
import { formatCurrency } from "../utils/helpers";

interface Props {
  expenses: Expense[];
  total: number;
}

export const Summary = ({ expenses, total }: Props) => {
  const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="summary">
      <div className="summary-card total">
        <p className="summary-label">Total Spent</p>
        <p className="summary-value">{formatCurrency(total)}</p>
      </div>
      <div className="summary-card">
        <p className="summary-label">Transactions</p>
        <p className="summary-value">{expenses.length}</p>
      </div>
      <div className="summary-card">
        <p className="summary-label">Top Category</p>
        <p className="summary-value">{topCategory ? (topCategory[0] as Category) : "—"}</p>
      </div>
    </div>
  );
};
