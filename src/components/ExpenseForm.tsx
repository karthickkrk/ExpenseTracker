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

const inputClass =
  "w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white transition";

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
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4"
    >
      <h2 className="text-base font-semibold text-gray-900">Add Expense</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="grid grid-cols-2 gap-3">
        <input
          name="title"
          placeholder="Expense title"
          value={form.title}
          onChange={handleChange}
          className={inputClass}
        />
        <input
          name="amount"
          type="number"
          placeholder="Amount (₹)"
          min="0"
          step="0.01"
          value={form.amount}
          onChange={handleChange}
          className={inputClass}
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className={inputClass}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
      >
        Add Expense
      </button>
    </form>
  );
};
