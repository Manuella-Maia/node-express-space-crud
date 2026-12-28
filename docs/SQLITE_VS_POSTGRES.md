# SQLite vs. PostgreSQL 17 — Diferenças Aplicadas ao Projeto

| Aspecto | SQLite (anterior) | PostgreSQL 17 (atual) |
| :--- | :--- | :--- |
| **Arquitetura** | Arquivo local em disco; sem servidor dedicado. | Servidor cliente/servidor (`localhost:5432`) com bancos isolados (`missions_db` e `missions_test_db`). |
| **Conexões** | Abertura/fechamento manual por instância/operação. | Pool centralizado (`pg.Pool`) com empréstimo e devolução de conexões. |
| **Concorrência e locks** | Bloqueios em nível de arquivo; maior atrito em escritas simultâneas ou testes paralelos. | Controle de concorrência robusto com MVCC e transações estáveis. |
| **Isolamento de testes** | Exige cópia/remoção manual de arquivos `.sqlite`/`.db`. | Bancos separados no mesmo cluster (`\c missions_test_db`), facilitando inspeção via `psql`. |
| **Configuração na API** | Caminho de arquivo local. | Variáveis de conexão (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) separadas por `NODE_ENV`. |