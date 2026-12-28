# PostgreSQL no projeto

O projeto usava SQLite e foi migrado para PostgreSQL 17 como estudo.

## Implementação
- `src/config/db.js`: cria o pool de conexões (`pg.Pool`).
- `.env` e `.env.test`: separam o banco principal do banco de testes.
- `scripts/reset-test-db.js`: limpa o banco de testes (`npm run db:test:reset`).

## Diferenças aplicadas

| Aspecto | SQLite | PostgreSQL |
|---|---|---|
| Arquitetura | Arquivo local | Servidor separado |
| Conexão | Caminho do arquivo | Host, porta, usuário, senha e banco |
| Parâmetros | `?` | `$1`, `$2` |
| ID criado | `lastID` | `RETURNING id` |
| Linhas afetadas | `changes` | `rowCount` |
| Escritas simultâneas | Uma por vez | Várias ao mesmo tempo (MVCC) |

## Consultas úteis
```powershell
psql -U postgres -d missions_db -c "\dt"
psql -U postgres -d missions_db -c "\d missions"
psql -U postgres -d missions_db -c "SELECT * FROM missions;"
```

# SQLite vs. PostgreSQL 17 — Diferenças Aplicadas ao Projeto

| Aspecto | SQLite (anterior) | PostgreSQL 17 (atual) |
| :--- | :--- | :--- |
| **Arquitetura** | Arquivo local em disco; sem servidor dedicado. | Servidor cliente/servidor (`localhost:5432`) com bancos isolados (`missions_db` e `missions_test_db`). |
| **Conexões** | Abertura/fechamento manual por instância/operação. | Pool centralizado (`pg.Pool`) com empréstimo e devolução de conexões. |
| **Concorrência e locks** | Bloqueios em nível de arquivo; maior atrito em escritas simultâneas ou testes paralelos. | Controle de concorrência robusto com MVCC e transações estáveis. |
| **Isolamento de testes** | Exige cópia/remoção manual de arquivos `.sqlite`/`.db`. | Bancos separados no mesmo cluster (`\c missions_test_db`), facilitando inspeção via `psql`. |
| **Configuração na API** | Caminho de arquivo local. | Variáveis de conexão (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) separadas por `NODE_ENV`. |