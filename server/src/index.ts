import "dotenv/config";
import express from "express";
import cors from "cors";
import expensesRouter from "./routes/expenses.js";
import { migrate } from "./db/migrate.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());

app.get("/health", (_req: express.Request, res: express.Response) => {
  res.json({ status: "ok" });
});

app.use("/api/expenses", expensesRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  migrate().catch((err) => console.error("❌ Migration failed:", err));
});

export default app;
