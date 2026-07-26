import "dotenv/config";
import express from "express";
import cors from "cors";
import expensesRouter from "./routes/expenses.js";
import { migrate } from "./db/migrate.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/expenses", expensesRouter);

migrate()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Migration failed:", err);
    process.exit(1);
  });

export default app;
