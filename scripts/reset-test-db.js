import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

dotenv.config({
  path: path.join(projectRoot, ".env.test"),
  override: true,
});

if (process.env.DB_NAME !== "missions_test_db") {
  console.error("Abortado: este script só pode rodar em missions_test_db.");
  process.exit(1);
}

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

try {
  await pool.query("TRUNCATE TABLE missions RESTART IDENTITY;");
  console.log("Banco missions_test_db resetado com sucesso.");
} finally {
  await pool.end();
}