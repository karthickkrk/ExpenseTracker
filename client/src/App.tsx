import { useState } from "react";
import { useExpenses } from "./hooks/useExpenses";
import { ExpenseForm } from "./components/ExpenseForm";
import { Summary } from "./components/Summary";
import { TrackerView } from "./components/TrackerView";
import { Reports } from "./components/Reports";
import type { Expense } from "./types/expense";

function App() {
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
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Expense Tracker</h1>
          </div>
          <p className="hidden sm:block text-sm text-gray-400">Track your daily spending</p>
        </div>
      </header>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Desktop: 2-column | Mobile: stacked */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left column — Summary + Form */}
          <aside className="w-full lg:w-[600px]  flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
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

          {/* Right column — Tracker */}
          <main className="flex-1 min-w-0">
            {isLoading ? (
              <div className="bg-white rounded-2xl py-16 shadow-sm flex items-center justify-center">
                <p className="text-gray-400 text-sm">Loading expenses...</p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <TrackerView expenses={expenses} onDelete={deleteExpense} onEdit={handleEdit} />
                <Reports expenses={expenses} />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
