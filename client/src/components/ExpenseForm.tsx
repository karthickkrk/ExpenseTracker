import React, { useState, useEffect } from "react";
import type { Category, Expense, ExpenseFormData } from "../types/expense";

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
  onUpdate?: (id: string, data: ExpenseFormData) => void;
  editingExpense?: Expense | null;
  onCancelEdit?: () => void;
}

const defaultForm: ExpenseFormData = {
  title: "",
  amount: "",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
};

const inputClass =
  "w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none focus:border-indigo-500 focus:bg-white transition";

export const ExpenseForm = ({ onAdd, onUpdate, editingExpense, onCancelEdit }: Props) => {
  const [form, setForm] = useState<ExpenseFormData>(defaultForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
      });
    } else {
      setForm(defaultForm);
    }
  }, [editingExpense]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Title is required.");
    if (!form.amount || parseFloat(form.amount) <= 0) return setError("Enter a valid amount.");
    setError("");
    if (editingExpense && onUpdate) {
      onUpdate(editingExpense.id, form);
    } else {
      onAdd(form);
    }
    setForm(defaultForm);
  };

  const isEditing = !!editingExpense;

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col gap-4 ${isEditing ? "ring-2 ring-indigo-400" : ""}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm sm:text-base font-semibold text-gray-900">
          {isEditing ? "✏️ Edit Expense" : "➕ Add Expense"}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs sm:text-sm text-gray-400 hover:text-gray-600 transition cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>

      {error && <p className="text-red-500 text-xs sm:text-sm">{error}</p>}

      {/* 1-col on mobile, 2-col on sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
        className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer text-sm sm:text-base"
      >
        {isEditing ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
};
