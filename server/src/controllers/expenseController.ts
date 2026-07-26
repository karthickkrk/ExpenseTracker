import type { Request, Response } from "express";
import pool from "../db/pool.js";

export const getExpenses = async (_req: Request, res: Response) => {
  const { rows } = await pool.query(
    "SELECT * FROM expenses ORDER BY date DESC, created_at DESC"
  );
  res.json(rows);
};

export const createExpense = async (req: Request, res: Response) => {
  const { title, amount, category, date } = req.body;
  if (!title || !amount || !category || !date) {
    res.status(400).json({ message: "All fields are required." });
    return;
  }
  const { rows } = await pool.query(
    "INSERT INTO expenses (title, amount, category, date) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, Number(amount), category, date]
  );
  res.status(201).json(rows[0]);
};

export const updateExpense = async (req: Request, res: Response) => {
  const { title, amount, category, date } = req.body;
  const { rows } = await pool.query(
    "UPDATE expenses SET title=$1, amount=$2, category=$3, date=$4 WHERE id=$5 RETURNING *",
    [title, Number(amount), category, date, req.params.id]
  );
  if (rows.length === 0) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  res.json(rows[0]);
};

export const deleteExpense = async (req: Request, res: Response) => {
  const { rowCount } = await pool.query(
    "DELETE FROM expenses WHERE id=$1",
    [req.params.id]
  );
  if (rowCount === 0) {
    res.status(404).json({ message: "Expense not found." });
    return;
  }
  res.json({ message: "Deleted successfully." });
};
