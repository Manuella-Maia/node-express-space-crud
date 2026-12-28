import { pool } from "../config/db.js"; // Pool do driver pg (node-postgres) configurado com .env.

export async function insertMissions(dados) {
  try {
    const { nome, crew, spacecraft, destinations, status, durations } = dados;

    // Placeholders posicionais ($1..$6) em vez de '?' do SQLite.
    // RETURNING * faz o PostgreSQL devolver o registro gravado (incluindo o id gerado por IDENTITY)
    // em uma única ida ao banco, dispensando lastID e SELECT extra.
    const resultado = await pool.query(
      `INSERT INTO missions (nome, crew, spacecraft, destinations, status, durations)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [nome, crew, spacecraft, destinations, status, durations]
    );

    // No pg, o resultado vem em .rows (não em lastID).
    return resultado.rows[0];
  } catch (error) {
    console.error("Falha na estrutura create:", error.message);
    throw error;
  }
}

export async function selectMissions(limit = 100) {
  try {
    // ORDER BY id garante ordem estável (o PostgreSQL não promete ordem fixa sem ORDER BY),
    // e LIMIT $1 usa parâmetro tipado do pg em vez de interpolação.
    const listMissions = await pool.query(
      "SELECT * FROM missions ORDER BY id ASC LIMIT $1",
      [limit]
    );

    return { dados: listMissions.rows };
  } catch (error) {
    console.error("Falha na estrutura select:", error.message);
    throw error;
  }
}

export async function selectMissionsById(id) {
  try {
    // Colunas INTEGER no PostgreSQL rejeitam strings inválidas com erro 22P02 se não forem filtradas antes.
    const listMissionsById = await pool.query(
      "SELECT * FROM missions WHERE id = $1",
      [id]
    );

    return listMissionsById.rows[0] ?? null;
  } catch (error) {
    console.error("Falha na estrutura selectbyid:", error.message);
    throw error;
  }
}

export async function updateMission(dados, id) {
  try {
    const { nome, crew, spacecraft, destinations, status, durations } = dados;

    // $7 corresponde ao id no WHERE; RETURNING * devolve a linha já atualizada pelo PostgreSQL
    // (ou fica vazio se nenhum id bateu, permitindo checar null no service).
    const missionUpdate = await pool.query(
      `UPDATE missions
       SET nome = $1,
           crew = $2,
           spacecraft = $3,
           destinations = $4,
           status = $5,
           durations = $6
       WHERE id = $7
       RETURNING *`,
      [nome, crew, spacecraft, destinations, status, durations, id]
    );

    return missionUpdate.rows[0] ?? null;
  } catch (error) {
    console.error("Falha na estrutura de update:", error.message);
    throw error;
  }
}

export async function deleteMission(id) {
  try {
    // DELETE ... RETURNING * remove e já retorna a linha excluída de forma atômica no PostgreSQL,
    // evitando SELECT prévio (race condition) e substituindo a dependência de changes do SQLite.
    const missionDeleted = await pool.query(
      "DELETE FROM missions WHERE id = $1 RETURNING *",
      [id]
    );

    return missionDeleted.rows[0] ?? null;
  } catch (error) {
    console.error("Falha na estrutura delete:", error.message);
    throw error;
  }
}