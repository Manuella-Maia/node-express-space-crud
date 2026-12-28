import express from 'express'; // Framework HTTP para rotas, middlewares e respostas JSON.
import cors from 'cors'; // Permite requisições cross-origin (ex.: front-end servido separado ou testes).
import 'dotenv/config'; // Garante variáveis do .env carregadas antes de qualquer uso de process.env.
import { createTables } from './src/database/tables.js'; // DDL inicial no PostgreSQL (padronizado com "e").
import { definedRoutes } from './src/routes/missionRoutes.js'; // Rotas CRUD de /missions.

const app = express();

app.use(cors()); // Habilita CORS globalmente.
app.use(express.json()); // Faz o parse de JSON em req.body (essencial para POST/PUT).
app.use(express.static('public')); // Serve arquivos estáticos (HTML/CSS/JS do frontend).

const PORT = process.env.PORT || 3000; // Usa PORT do .env se existir, senão 3000.

// Garante que a tabela missions exista no PostgreSQL antes de aceitar requisições.
createTables()
  .then(() => {
    app.use('/missions', definedRoutes); // Monta os endpoints sob /missions.

    app.listen(PORT, () => {
      console.log(`### SERVIDOR LIGADO NA PORTA ${PORT} ###`);
    });
  })
  .catch((erro) => {
    console.error('Erro crítico ao iniciar o banco:', erro);
    process.exit(1); // Encerra o processo com código de falha em vez de ficar pendurado.
  });