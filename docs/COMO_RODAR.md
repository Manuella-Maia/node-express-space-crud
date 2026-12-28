# Como Rodar — Ambiente de Teste (`missions_test_db`)

## Pré-requisitos
- PostgreSQL 17 rodando em `localhost:5432`
- Banco `missions_test_db` criado com a tabela `missions`
- Node.js 22+ (suporte nativo a `--env-file`)

## 1. Subir o servidor de teste (Terminal 1)
Na raiz do projeto (`C:\Users\manue\OneDrive\Documentos\GitHub\node-express-space-crud`):

```powershell
npm run dev:test
npm run test:integration

Invoke-RestMethod -Uri "http://localhost:3001/missions" -Method Post -ContentType "application/json" -Body '{"nome":"Missão Artemis II","crew":4,"spacecraft":"Orion","destinations":"Órbita Lunar","status":"Planejada","durations":"10 dias"}'

Invoke-RestMethod -Uri "http://localhost:3001/missions" -Method Get

Invoke-RestMethod -Uri "http://localhost:3001/missions/1" -Method Get

Invoke-RestMethod -Uri "http://localhost:3001/missions/1" -Method Put -ContentType "application/json" -Body '{"nome":"Missão Voyager 1","crew":0,"spacecraft":"Voyager","destinations":"Interestelar","status":"Em andamento","durations":"49 anos"}'

Invoke-RestMethod -Uri "http://localhost:3001/missions/1" -Method Delete; try { Invoke-RestMethod -Uri "http://localhost:3001/missions/999999" -Method Get } catch { $_.Exception.Response.StatusCode.Value__ }

\c missions_test_db
SELECT * FROM missions;

\c missions_db
SELECT * FROM missions;