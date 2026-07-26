import type { Request, Response } from "express";

export const getExpenses = (_req: Request, res: Response) => {
  res.json([]);
};

export const createExpense = (_req: Request, res: Response) => {
  res.status(201).json({ message: "Created" });
};

export const deleteExpense = (req: Request, res: Response) => {
  res.json({ message: `Deleted ${req.params.id}` });
};
