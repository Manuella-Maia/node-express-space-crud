import {
  cadastrarMissao,
  litarMissoes,
  litarMissaoId,
  atualizarMission,
  deletarMissaoId,
} from "../services/validation.js";

function responderErro(res, error) {
  const status = error?.statusCode ?? 500;
  const mensagem =
    status === 500 ? "Erro interno no servidor ou no banco de dados." : error.message;
  return res.status(status).json({ erro: mensagem });
}

export async function createMission(req, res) {
  try {
    const missionCreated = await cadastrarMissao(req.body);

    return res.status(201).json({
      mensagem: "Dados salvos no banco PostgreSQL",
      dados: missionCreated.id,
    });
  } catch (error) {
    return responderErro(res, error);
  }
}

export async function getMissions(req, res) {
  try {
    const missions = await litarMissoes();

    return res.status(200).json({
      mensagem: "Listagem de missions:",
      dados: missions.dados,
    });
  } catch (error) {
    return responderErro(res, error);
  }
}

export async function getMissionsById(req, res) {
  try {
    const mission = await litarMissaoId(req.params.id);

    return res.status(200).json({
      mensagem: "Mission retornada:",
      dados: mission,
    });
  } catch (error) {
    return responderErro(res, error);
  }
}

export async function putMission(req, res) {
  try {
    const missionUpdate = await atualizarMission(req.body, req.params.id);

    return res.status(200).json({
      mensagem: "Mission atualizada com sucesso:",
      dados: missionUpdate,
    });
  } catch (error) {
    return responderErro(res, error);
  }
}

export async function missionDelete(req, res) {
  try {
    const missionApagada = await deletarMissaoId(req.params.id);

    return res.status(200).json({
      mensagem: `A missão "${missionApagada.nome}" foi removida.`,
      dados: missionApagada,
    });
  } catch (error) {
    return responderErro(res, error);
  }
}