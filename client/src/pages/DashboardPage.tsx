import { useState } from "react";
import { useExpenses } from "../hooks/useExpenses";
import { Summary } from "../components/Summary";
import { ExpenseForm } from "../components/ExpenseForm";
import { TrackerView } from "../components/TrackerView";
import { PlanOverview } from "../components/PlanOverview";
import type { Expense } from "../types/expense";

export const DashboardPage = () => {
  const {
    expenses,
    isLoading,
    addExpense,
    updateExpense,
    deleteExpense,
    totalAmount,
    baseAmount,
    setBaseAmount,
    balance,
  } = useExpenses();

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left — Summary + Form */}
      <aside className="w-full lg:w-600 flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
        <Summary
          expenses={expenses}
          total={totalAmount}
          baseAmount={baseAmount}
          balance={balance}
          onSetBaseAmount={setBaseAmount}
        />
        <ExpenseForm
          onAdd={addExpense}
          onUpdate={updateExpense}
          editingExpense={editingExpense}
          onCancelEdit={() => setEditingExpense(null)}
        />
      </aside>

      {/* Right — Tracker + Plan Overview */}
      <main className="flex-1 min-w-0 flex flex-col gap-6">
        {isLoading ? (
          <div className="bg-white rounded-2xl py-16 shadow-sm flex items-center justify-center">
            <p className="text-gray-400 text-sm">Loading expenses...</p>
          </div>
        ) : (
          <TrackerView expenses={expenses} onDelete={deleteExpense} onEdit={handleEdit} />
        )}
        <PlanOverview />
      </main>
    </div>
  );
};
