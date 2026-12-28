# Como rodar

## Requisitos
- Node.js 22.9 ou mais novo
- PostgreSQL 17 em `localhost:5432`

## Instalação
```powershell
npm install
psql -U postgres -c "CREATE DATABASE missions_db;"
psql -U postgres -c "CREATE DATABASE missions_test_db;"
```

## Configuração
Crie o `.env` na raiz:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=missions_db
```

Crie o `.env.test`:
```env
NODE_ENV=test
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=missions_test_db
```

Os arquivos com senha não devem ir para o Git.

## Execução
```powershell
npm run dev        # desenvolvimento, porta 3000
npm run dev:test   # ambiente de teste, porta 3001
```

A tabela `missions` é criada quando o servidor sobe.