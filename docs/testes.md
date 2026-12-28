# Testes

## Unitários (Jest)
```powershell
npm test
```

## API (Postman e Newman)
A coleção está em `postman/missions.postman_collection.json`.

Terminal 1:
```powershell
npm run dev:test
```

Terminal 2:
```powershell
npm run test:api
```

| Ordem | Requisição | Esperado |
|---|---|---|
| 1 | POST (guarda o ID) | 201 |
| 2 | GET lista | 200 |
| 3 | GET por ID | 200 |
| 4 | PUT | 200 ou 204 |
| 5 | DELETE | 200 ou 204 |
| 6 | GET do ID excluído | 404 |

Para alterar um teste, edite no Postman e exporte por cima do arquivo (Collection v2.1).