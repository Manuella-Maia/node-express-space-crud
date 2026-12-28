// Script responsável por garantir a estrutura inicial das tabelas no PostgreSQL.
import { pool } from "../config/db.js";// Reutiliza o pool de conexões configurado com dotenv/pg.

export async function createTables() {// Executa o DDL no banco alvo do pool (missions_db).
  // Diferenças principais em relação ao SQLite:
  // - INTEGER GENERATED ALWAYS AS IDENTITY substitui AUTOINCREMENT.
  // - IF NOT EXISTS evita erro caso a tabela já tenha sido criada.
    await pool.query(`
        CREATE TABLE IF NOT EXISTS missions (
            id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            nome TEXT NOT NULL,
            crew INTEGER,
            spacecraft TEXT,
            destinations TEXT,
            status TEXT,
            durations TEXT
        );
    `);

    // Confirma no console que a verificação/criação terminou sem exceção.
    console.log('Tabela missions verificada/criada');
}