import { Router } from "express";

const router = Router();

// GET /api/expenses
router.get("/", (_req, res) => {
  res.json({ message: "Expense routes — coming soon" });
});

export default router;
