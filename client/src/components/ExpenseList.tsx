import type { Expense } from "../types/expense";
import { ExpenseItem } from "./ExpenseItem";

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

export const ExpenseList = ({ expenses, onDelete, onEdit }: Props) => {
  if (expenses.length === 0) {
    return (
      <p className="text-center text-gray-400 bg-white rounded-2xl py-10 shadow-sm">
        No expenses yet. Add one above!
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
};
