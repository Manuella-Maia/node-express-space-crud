// Configuração central de conexão com o PostgreSQL para a API.
// Em vez de abrir/fechar conexão a cada requisição (como era comum com arquivo SQLite),
// usamos um pool reaproveitável para manter a performance e evitar estourar conexões no servidor.
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";

const { Pool } = pg;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const isTest = process.env.NODE_ENV === "test";
const envFile = isTest ? ".env.test" : ".env";

dotenv.config({
  path: path.join(projectRoot, envFile),
  override: true,
});

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.on("error", (err) => {
  console.error("Erro inesperado no Pool do PostgreSQL:", err);
  process.exit(1);
});

export {pool};
export default pool;