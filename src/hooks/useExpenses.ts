import { useState, useEffect } from "react";
import type { Expense, ExpenseFormData } from "../types/expense";
import { generateId } from "../utils/helpers";

const STORAGE_KEY = "expense-tracker-data";

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (data: ExpenseFormData) => {
    const newExpense: Expense = {
      id: generateId(),
      title: data.title,
      amount: parseFloat(data.amount),
      category: data.category,
      date: data.date,
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  return { expenses, addExpense, deleteExpense, totalAmount };
};
