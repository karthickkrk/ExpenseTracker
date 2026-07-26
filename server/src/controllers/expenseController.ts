import type { Request, Response } from "express";
import type { Expense } from "../types/expense.js";
import { generateId } from "../utils/helpers.js";

let expenses: Expense[] = [];

export const getExpenses = (_req: Request, res: Response) => {
  res.json(expenses);
};

export const createExpense = (req: Request, res: Response) => {
  const { title, amount, category, date } = req.body as Omit<Expense, "id">;
  if (!title || !amount || !category || !date) {
    res.status(400).json({ message: "All fields are required." });
    return;
  }
  const expense: Expense = { id: generateId(), title, amount: Number(amount), category, date };
  expenses.unshift(expense);
  res.status(201).json(expense);
};

export const updateExpense = (req: Request, res: Response) => {
  const idx = expenses.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  expenses[idx] = { ...expenses[idx], ...req.body, id: req.params.id };
  res.json(expenses[idx]);
};

export const deleteExpense = (req: Request, res: Response) => {
  const exists = expenses.some((e) => e.id === req.params.id);
  if (!exists) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  expenses = expenses.filter((e) => e.id !== req.params.id);
  res.json({ message: "Deleted successfully." });
};
