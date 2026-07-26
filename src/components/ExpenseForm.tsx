import React, { useState } from "react";
import type { Category, ExpenseFormData } from "../types/expense";

const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Entertainment",
  "Other",
];

interface Props {
  onAdd: (data: ExpenseFormData) => void;
}

const defaultForm: ExpenseFormData = {
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
};

export const ExpenseForm = ({ onAdd }: Props) => {
  const [form, setForm] = useState<ExpenseFormData>(defaultForm);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Title is required.");
    if (!form.amount || parseFloat(form.amount) <= 0) return setError("Enter a valid amount.");
    setError("");
    onAdd(form);
    setForm(defaultForm);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>
      {error && <p className="form-error">{error}</p>}
      <div className="form-grid">
        <input
          name="title"
          placeholder="Expense title"
          value={form.title}
          onChange={handleChange}
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount (₹)"
          min="0"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input name="date" type="date" value={form.date} onChange={handleChange} />
      </div>
      <button type="submit" className="btn-primary">
        Add Expense
      </button>
    </form>
  );
};
