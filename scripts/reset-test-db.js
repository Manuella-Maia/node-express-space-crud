// Script que limpa o banco de TESTES (não usar no banco principal)

import dotenv from "dotenv";           // lê variáveis de arquivos .env
import path from "path";               // monta caminhos de arquivos
import { fileURLToPath } from "url";   // converte URL do módulo em caminho
import pg from "pg";                   // driver do PostgreSQL para Node.js

const { Pool } = pg;                   // classe que gerencia as conexões

// Em módulos ES não existe __dirname pronto, então criamos
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Este arquivo está em scripts/, então subimos 1 nível até a raiz
const projectRoot = path.resolve(__dirname, "..");

// Carrega sempre o .env.test
dotenv.config({
  path: path.join(projectRoot, ".env.test"),
  override: true, // o arquivo vence variáveis que já existiam
});

// Trava de segurança: só continua se o banco for o de testes
if (process.env.DB_NAME !== "missions_test_db") {
  console.error("Abortado: este script só pode rodar em missions_test_db.");
  process.exit(1); // encerra com código de erro
}

// Cada conexão do PostgreSQL entra em UM banco específico.
// Para usar outro banco, é preciso outra conexão.
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",   // onde o servidor está
  port: Number(process.env.DB_PORT) || 5432,  // porta padrão do PostgreSQL
  user: process.env.DB_USER || "postgres",    // usuário (role) do banco
  password: process.env.DB_PASSWORD,          // vem do .env.test
  database: process.env.DB_NAME,              // missions_test_db
});

try {
  // TRUNCATE apaga todas as linhas de uma vez, mas mantém a tabela.
  // RESTART IDENTITY faz o ID automático voltar ao valor inicial (1).
  // A tabela precisa já existir, senão o comando dá erro.
  await pool.query("TRUNCATE TABLE missions RESTART IDENTITY;");
  console.log("Banco missions_test_db resetado com sucesso.");
} finally {
  // Fecha as conexões, com sucesso ou erro, para o script terminar
  await pool.end();
}