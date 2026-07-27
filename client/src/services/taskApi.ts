import type { Task, TaskStatus } from "../types/expense";

const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api/tasks`
  : "http://localhost:5000/api/tasks";

export const taskApi = {
  getAll: (): Promise<Task[]> => fetch(BASE).then((r) => r.json()),

  create: (title: string, amount: number): Promise<Task> =>
    fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, amount }),
    }).then((r) => r.json()),

  updateStatus: (id: string, status: TaskStatus): Promise<Task> =>
    fetch(`${BASE}/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).then((r) => r.json()),

  updateAmount: (id: string, amount: number): Promise<Task> =>
    fetch(`${BASE}/${id}/amount`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    }).then((r) => r.json()),

  delete: (id: string): Promise<void> =>
    fetch(`${BASE}/${id}`, { method: "DELETE" }).then(() => undefined),
};
