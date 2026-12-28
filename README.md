<p align="center">
  <img src="./public/assets/imgsProject/capaProjeto.png" alt="Missions API">
</p>

<h1 align="center">Missions API 💻</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-005CFE?style=for-the-badge&logo=express" alt="Express">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest">
  <img src="https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="Postman">
</p>

<p align="center"><b>API RESTful com CRUD completo para controlar missões espaciais, usando Express e PostgreSQL.</b></p>

## 📚 Documentação

- [Como rodar](./docs/como-rodar.md)
- [PostgreSQL no projeto](./docs/postgresql.md)
- [Testes](./docs/testes.md)

## 🛠️ Tecnologias

- **Node.js** e **Express**: servidor e rotas.
- **PostgreSQL 17** com o driver `pg`: persistência dos dados.
- **Jest**: testes unitários das validações.
- **Postman** e **Newman**: testes da API.
- **Nodemon**: reinicia o servidor durante o desenvolvimento.

## 📁 Estrutura

| Caminho | Responsabilidade |
|---|---|
| `server.js` | Inicia o servidor Express |
| `src/config/` | Conexão com o PostgreSQL |
| `src/controllers/` | Lógica das rotas |
| `src/database/` | Criação das tabelas |
| `src/models/` | Consultas SQL |
| `src/routes/` | Definição dos endpoints |
| `src/services/` | Validações |
| `public/` | Frontend (HTML, CSS e JS) |
| `scripts/` | Reset do banco de testes |
| `tests/` | Testes automatizados |
| `postman/` | Coleção de testes da API |

## 📍 Endpoints

| Rota | Descrição |
|---|---|
| `POST /missions` | Cria uma missão |
| `GET /missions` | Lista as missões (limite de 100) |
| `GET /missions/:id` | Busca uma missão pelo ID |
| `PUT /missions/:id` | Atualiza uma missão |
| `DELETE /missions/:id` | Exclui uma missão |

### Corpo do POST e do PUT

```json
{
  "nome": "Marte Alpha",
  "crew": 4,
  "spacecraft": "Starship",
  "destinations": "Marte",
  "status": "Em Planejamento",
  "durations": "24 meses"
}
```

### Resposta do POST (201)

`dados` é o ID gerado pelo banco.

```json
{ "mensagem": "Dados salvos no banco PostgreSQL", "dados": 1 }
```

### Erros

```json
{ "erro": "O id não é um número" }
{ "erro": "O nome esta vazio !" }
{ "erro": "O tipo armazenado em crew e direfente de number !" }
{ "erro": "Numero de tripulantes invalido !" }
{ "erro": "Dados invalidos ou ausentes !" }
```

Um ID que não existe retorna `404`.

## 🧠 Conceitos aplicados

- Separação de responsabilidades entre rotas, controllers e models.
- Verbos HTTP e status codes (`200`, `201`, `404`, `500`).
- Pool de conexões e consultas parametrizadas.

## 💡 Lições aprendidas

- No Express, a ordem `(req, res)` importa.
- Sem `app.use(express.json())`, o `req.body` em JSON fica `undefined`.
- Valores não devem ser concatenados no SQL: usar `$1`, `$2`.
- No `pg`, `rows` traz as linhas e `rowCount` indica quantas foram afetadas.
- `RETURNING` devolve o ID criado no próprio `INSERT`.

---

<p align="center">Projeto feito no desafio #7DaysOfCode da Alura 🚀</p>