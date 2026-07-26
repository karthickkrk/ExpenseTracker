import type { Expense, ExpenseFormData } from "../types/expense";

const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/expenses`
  : "http://localhost:5000/api/expenses";

export const api = {
  getAll: (): Promise<Expense[]> => fetch(BASE).then((r) => r.json()),

  create: (data: ExpenseFormData): Promise<Expense> =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, amount: Number(data.amount) }),
    }).then((r) => r.json()),

  update: (id: string, data: ExpenseFormData): Promise<Expense> =>
    fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, amount: Number(data.amount) }),
    }).then((r) => r.json()),

  delete: (id: string): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then(() => undefined),
};
