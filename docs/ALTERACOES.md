# Registro de Alterações — Ambiente de Teste PostgreSQL 17

## Resumo
Configuração de um ambiente de testes isolado para a API CRUD de missões (`node-express-space-crud`), separando o banco de testes (`missions_test_db`) do banco principal (`missions_db`) e padronizando a execução dos testes de integração na porta `3001`.

## Principais mudanças
- **Isolamento de banco:** criação do banco `missions_test_db` no cluster PostgreSQL 17 (mantendo `missions_db` intacto).
- **Configuração de ambiente:** uso de arquivo de variáveis dedicado para testes (`src/.env.test` / `.env.test`, fora do `.gitignore` apenas como referência — manter arquivos reais com credenciais ignorados) e carregamento explícito via `config/db.js` e helper em `tests/integration/env.js`.
- **Script de execução:** adição do script `dev:test` no `package.json` usando `--env-file` para subir o servidor de teste na porta `3001`.
- **Exports de compatibilidade:** exposição de `pool` (named export e default export) em `config/db.js` para destravar imports do Jest (`tests/unit/validations.test.js`).
- **Ajuste de URL nos testes de integração:** correção da montagem de URL nos scripts de `tests/integration/` para usar `${BASE_URL}` diretamente (evitando duplicação `http://localhost:http://localhost:3001`).

## Verificação
- Confirmação de `missions_test_db` e `missions_db` via `psql` (`\l` e `SELECT * FROM missions;`).
- Execução da suíte `npm run test:integration` contra o servidor em `http://localhost:3001`.
- Validação manual dos 5 cenários CRUD (`POST`, `GET`, `GET /:id`, `PUT`, `DELETE` + `404` em ID inexistente) via `Invoke-RestMethod`.