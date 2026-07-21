# Golden Raspberry Awards API

API RESTful para leitura da lista de indicados e vencedores da categoria **Pior Filme** do Golden Raspberry Awards, conforme a avaliação Outsera.

Arquitetura orientada a **DDD** e práticas de **Clean Code / Clean Architecture**.

## Stack

- Node.js 20+ / TypeScript (strict)
- Express (adapter HTTP)
- SQLite em memória (`better-sqlite3`)
- `node:test` + `tsx`

## Arquitetura (DDD + Clean Architecture)

```
src/
├── domain/            # Núcleo: entidades, VOs, domínio puro (sem frameworks)
│   └── movie/
├── application/       # Casos de uso + ports (interfaces)
├── infrastructure/    # Adapters: SQLite, CSV, HTTP
└── main/              # Composition Root + bootstrap
```

| Camada             | Responsabilidade                                                            |
| ------------------ | --------------------------------------------------------------------------- |
| **Domain**         | `Movie`, `ProducerName`, `AwardInterval`, `ProducerAwardIntervalCalculator` |
| **Application**    | `GetProducerAwardIntervalsUseCase`, `BootstrapMovieCatalogUseCase`          |
| **Infrastructure** | Persistência SQLite, leitura CSV, rotas Express                             |
| **Main**           | Wiring de dependências (`compositionRoot`)                                  |

Dependências apontam para dentro: domínio não conhece Express nem SQLite.

## Testes de integração

Conforme a especificação, apenas testes de integração são implementados. Eles sobem o contexto completo (CSV → SQLite em memória → HTTP) e validam a resposta contra o dataset da proposta:

```bash
npm test
```

## Como executar

```bash
npm install
npm start
```

API em `http://localhost:8080`.

```http
GET /producers/award-intervals
```

Resposta esperada (dataset da proposta):

```json
{
  "min": [
    {
      "producer": "Joel Silver",
      "interval": 1,
      "previousWin": 1990,
      "followingWin": 1991
    }
  ],
  "max": [
    {
      "producer": "Matthew Vaughn",
      "interval": 13,
      "previousWin": 2002,
      "followingWin": 2015
    }
  ]
}
```

## Scripts

| Comando             | Descrição            |
| ------------------- | -------------------- |
| `npm start`         | Sobe a API           |
| `npm run dev`       | Reload automático    |
| `npm test`          | Testes de integração |
| `npm run typecheck` | Checagem de tipos    |
| `npm run build`     | Compila para `dist/` |

## Configuração

| Variável   | Padrão               | Descrição   |
| ---------- | -------------------- | ----------- |
| `PORT`     | `8080`               | Porta HTTP  |
| `CSV_PATH` | `data/Movielist.csv` | Arquivo CSV |
