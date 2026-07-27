import type { Request, Response } from "express";
import { randomUUID } from "crypto";
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data", "expenses.json");

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  created_at: string;
}

const load = (): Expense[] => {
  try {
    return JSON.parse(readFileSync(DB_PATH, "utf-8")) as Expense[];
  } catch {
    return [];
  }
};

const save = (expenses: Expense[]) =>
  writeFileSync(DB_PATH, JSON.stringify(expenses, null, 2));

export const getExpenses = (_req: Request, res: Response) => {
  const expenses = load();
  const sorted = expenses.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  res.json(sorted);
};

export const createExpense = (req: Request, res: Response) => {
  const { title, amount, category, date } = req.body;
  if (!title || !amount || !category || !date) {
    res.status(400).json({ message: "All fields are required." });
    return;
  }
  const expense: Expense = {
    id: randomUUID(),
    title,
    amount: Number(amount),
    category,
    date,
    created_at: new Date().toISOString(),
  };
  const expenses = load();
  expenses.push(expense);
  save(expenses);
  res.status(201).json(expense);
};

export const updateExpense = (req: Request, res: Response) => {
  const { id } = req.params;
  const expenses = load();
  const index = expenses.findIndex((e) => e.id === id);
  if (index === -1) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  const { title, amount, category, date } = req.body;
  expenses[index] = { ...expenses[index], title, amount: Number(amount), category, date };
  save(expenses);
  res.json(expenses[index]);
};

export const deleteExpense = (req: Request, res: Response) => {
  const { id } = req.params;
  const expenses = load();
  const filtered = expenses.filter((e) => e.id !== id);
  if (filtered.length === expenses.length) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  save(filtered);
  res.json({ message: "Deleted successfully." });
};
