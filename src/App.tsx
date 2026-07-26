import { useExpenses } from "./hooks/useExpenses";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { Summary } from "./components/Summary";
import "./App.css";

function App() {
  const { expenses, addExpense, deleteExpense, totalAmount } = useExpenses();

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your daily spending</p>
      </header>
      <main className="app-main">
        <Summary expenses={expenses} total={totalAmount} />
        <ExpenseForm onAdd={addExpense} />
        <section>
          <h2 className="section-title">Recent Expenses</h2>
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </section>
      </main>
    </div>
  );
}

export default App;
