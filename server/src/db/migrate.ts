import pool from "./pool.js";

export const migrate = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS expenses (
      id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title     VARCHAR(255) NOT NULL,
      amount    NUMERIC(12, 2) NOT NULL,
      category  VARCHAR(50) NOT NULL,
      date      DATE NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title      VARCHAR(255) NOT NULL,
      amount     NUMERIC(12, 2) NOT NULL,
      status     VARCHAR(20) NOT NULL DEFAULT 'yet-to-done',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  console.log("✅ Database migrated successfully.");
};
