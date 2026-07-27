import "dotenv/config";
import express from "express";
import cors from "cors";
import expensesRouter from "./routes/expenses.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/health", (_req: express.Request, res: express.Response) => {
  res.json({ status: "ok" });
});

app.use("/api/expenses", expensesRouter);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app;
