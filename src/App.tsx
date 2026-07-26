import { useExpenses } from "./hooks/useExpenses";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { Summary } from "./components/Summary";

function App() {
  const { expenses, addExpense, deleteExpense, totalAmount, baseAmount, setBaseAmount, balance } =
    useExpenses();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto px-4 pb-16">
        <header className="text-center py-10">
          <h1 className="text-3xl font-bold text-gray-900">💰 Expense Tracker</h1>
          <p className="text-gray-500 mt-1">Track your daily spending</p>
        </header>
        <main className="flex flex-col gap-6">
          <Summary
            expenses={expenses}
            total={totalAmount}
            baseAmount={baseAmount}
            balance={balance}
            onSetBaseAmount={setBaseAmount}
          />
          <ExpenseForm onAdd={addExpense} />
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Recent Expenses</h2>
            <ExpenseList expenses={expenses} onDelete={deleteExpense} />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
