// CONEXÃO COM O POSTGRESQL
// O PostgreSQL é um SERVIDOR: a API se conecta a ele pela rede
// (aqui, localhost:5432). No SQLite, o banco era só um arquivo.

import dotenv from "dotenv";               // lê variáveis de arquivos .env
import path from "node:path";              // monta caminhos de arquivos
import { fileURLToPath } from "node:url";  // converte URL do módulo em caminho
import pg from "pg";                       // driver do PostgreSQL para Node.js

// Pool = conjunto de conexões reaproveitáveis
const { Pool } = pg;

// Em módulos ES não existe __dirname pronto, então criamos
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Este arquivo está em src/config, então subimos 2 níveis até a raiz
const projectRoot = path.resolve(__dirname, "../..");

// Escolhe as configurações (e o banco) conforme o ambiente
const isTest = process.env.NODE_ENV === "test";
const envFile = isTest ? ".env.test" : ".env";

dotenv.config({
  path: path.join(projectRoot, envFile),
  override: true, // o arquivo vence variáveis que já existiam
  quiet: true,    // esconde a mensagem informativa do dotenv
});

// Abrir conexão no PostgreSQL tem custo. O pool mantém algumas
// abertas e empresta uma para cada consulta (máximo padrão: 10).
// Ele só conecta de fato quando a primeira consulta é feita.
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",    // onde o servidor está
  port: Number(process.env.DB_PORT) || 5432,   // porta padrão do PostgreSQL
  user: process.env.DB_USER || "postgres",     // usuário (role) do banco
  password: process.env.DB_PASSWORD,           // fica só no .env, nunca no código
  database: process.env.DB_NAME,               // missions_db ou missions_test_db
});

// Dispara se uma conexão PARADA no pool falhar (ex.: o servidor
// do banco reiniciou). Erros de consulta são tratados com try/catch.
pool.on("error", (err) => {
  console.error("Erro inesperado no Pool do PostgreSQL:", err);
  process.exit(1); // encerra a API
});

// Uso nas rotas:
//   const { rows } = await pool.query(
//     "SELECT * FROM missions WHERE id = $1", [id]
//   );
// $1 é um parâmetro: o valor vai separado do SQL (evita SQL Injection).
// rows é a lista de linhas encontradas.
// No INSERT, "RETURNING id" devolve o ID criado.

export { pool };      // import { pool } from ...
export default pool;  // import pool from ...