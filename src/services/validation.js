import {
  insertMissions,
  selectMissions,
  selectMissionsById,
  updateMission,
  deleteMission,
} from "../models/missionModel.js";

// Anexa statusCode para o controller diferenciar validação (400) e não encontrado (404)
// de falhas inesperadas do PostgreSQL (500, como conexão caída ou erro de constraint).
function criarErro(message, statusCode) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

export async function validarCampos(dados) {
  if (!dados || typeof dados !== "object") {
    throw criarErro("Dados invalidos ou ausentes !", 400);
  }

  const { nome, crew, spacecraft, destinations, status, durations } = dados;

  if (
    !nome ||
    crew === undefined ||
    crew === null ||
    crew === "" ||
    !spacecraft ||
    !destinations ||
    !status ||
    !durations
  ) {
    throw criarErro("Dados invalidos ou ausentes !", 400);
  }

  // Garante dígitos antes de enviar ao pg, já que a coluna crew é INTEGER e rejeita texto misto.
  const crewStr = String(crew).trim();
  if (!/^\d+$/.test(crewStr)) {
    throw criarErro("O campo crew deve ser um número válido!", 400);
  }

  const crewNum = Number(crewStr);
  if (crewNum <= 0) {
    throw criarErro("Numero de tripulantes invalido !", 400);
  }

  dados.crew = crewNum;
}

export async function validarID(id) {
  if (id === undefined || id === null) {
    throw criarErro("Id não informado", 400);
  }

  // Evita que um id não numérico chegue ao WHERE id = $1 e dispare erro 22P02 do PostgreSQL.
  const idStr = String(id).trim();
  if (!/^\d+$/.test(idStr)) {
    throw criarErro("O id não é um número", 400);
  }

  // A tabela usa IDENTITY (começa em 1), então 0 ou negativos nunca existem no PostgreSQL.
  const idNumber = Number(idStr);
  if (idNumber < 1) {
    throw criarErro("Id inválido: número negativo ou igual a 0", 400);
  }

  return idNumber;
}

export async function cadastrarMissao(dados) {
  await validarCampos(dados);
  return insertMissions(dados);
}

export async function litarMissoes() {
  return selectMissions();
}

export async function litarMissaoId(id) {
  const idValid = await validarID(id);
  const missionById = await selectMissionsById(idValid);

  if (!missionById) {
    throw criarErro(`Missão com ID ${idValid} não encontrada.`, 404);
  }

  return missionById;
}

export async function atualizarMission(dados, id) {
  await validarCampos(dados);
  const idValid = await validarID(id);

  // Com UPDATE ... RETURNING *, o model retorna null (em vez de rowCount 0 do SQLite) quando não há match.
  const mission = await updateMission(dados, idValid);

  if (!mission) {
    throw criarErro("Missions não encontrada ! Id não existe no bd", 404);
  }

  return mission;
}

export async function deletarMissaoId(id) {
  const idValid = await validarID(id);

  // Operação atômica no PostgreSQL: apaga e já devolve o registro removido (sem SELECT prévio).
  const missionApagada = await deleteMission(idValid);

  if (!missionApagada) {
    throw criarErro(`Missão com ID ${idValid} não encontrada.`, 404);
  }

  return missionApagada;
}