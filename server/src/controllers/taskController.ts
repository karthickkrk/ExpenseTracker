import type { Request, Response } from "express";
import pool from "../db/pool.js";

const parseTask = (row: Record<string, unknown>) => ({ ...row, amount: Number(row.amount) });

export const getTasks = async (_req: Request, res: Response) => {
  const { rows } = await pool.query("SELECT * FROM tasks ORDER BY created_at DESC");
  res.json(rows.map(parseTask));
};

export const createTask = async (req: Request, res: Response) => {
  const { title, amount } = req.body as { title: string; amount: number };
  if (!title || amount == null) {
    res.status(400).json({ message: "Title and amount are required." });
    return;
  }
  const { rows } = await pool.query(
    "INSERT INTO tasks (title, amount) VALUES ($1, $2) RETURNING *",
    [title, Number(amount)]
  );
  res.status(201).json(parseTask(rows[0]));
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body as { status: "yet-to-done" | "done" };
  const { rows } = await pool.query(
    "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  if (!rows.length) {
    res.status(404).json({ message: "Task not found." });
    return;
  }
  res.json(parseTask(rows[0]));
};

export const updateTaskAmount = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { amount } = req.body as { amount: number };
  if (amount == null || isNaN(Number(amount)) || Number(amount) <= 0) {
    res.status(400).json({ message: "Valid amount is required." });
    return;
  }
  const { rows } = await pool.query(
    "UPDATE tasks SET amount = $1 WHERE id = $2 RETURNING *",
    [Number(amount), id]
  );
  if (!rows.length) {
    res.status(404).json({ message: "Task not found." });
    return;
  }
  res.json(parseTask(rows[0]));
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { rowCount } = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
  if (!rowCount) {
    res.status(404).json({ message: "Task not found." });
    return;
  }
  res.json({ message: "Deleted successfully." });
};
