# Golden Raspberry Awards API

API RESTful para leitura da lista de indicados e vencedores da categoria **Pior Filme** do Golden Raspberry Awards (Razzie Awards), conforme a especificação da avaliação Outsera.

## Stack

- Java 21
- Spring Boot 4
- Spring Data JPA
- H2 (banco embutido em memória)
- Maven Wrapper

## Pré-requisitos

- JDK 21+

## Como executar

Na pasta `backend`:

```bash
./mvnw spring-boot:run
```

A aplicação sobe em `http://localhost:8080` e, no startup, lê o CSV `src/main/resources/Movielist.csv` e popula o H2.

### Endpoint

```http
GET /producers/award-intervals
```

Retorna os produtores com o **menor** e o **maior** intervalo entre dois prêmios consecutivos:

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

Quando houver empate no menor ou no maior intervalo, todos os produtores empatados são retornados nos respectivos arrays.

Console do H2 (opcional): `http://localhost:8080/h2-console`  
- JDBC URL: `jdbc:h2:mem:razzies`  
- User: `sa`  
- Password: *(vazio)*

## Testes de integração

```bash
./mvnw test
```

Os testes sobem o contexto Spring completo, carregam o CSV no H2 e validam a resposta do endpoint contra o dataset fornecido na proposta.

## Estrutura

```
backend/
├── src/main/java/com/outsera/awards/
│   ├── config/          # Importação do CSV no startup
│   ├── controller/      # Endpoints REST (Richardson nível 2)
│   ├── domain/          # Entidade Movie
│   ├── dto/             # Contratos de resposta
│   ├── repository/      # Acesso a dados
│   └── service/         # Cálculo de intervalos
├── src/main/resources/
│   ├── Movielist.csv
│   └── application.properties
└── src/test/java/       # Testes de integração
```

## Configuração do CSV

Por padrão o arquivo é `classpath:Movielist.csv`. Para apontar outro arquivo:

```properties
app.csv.resource=file:/caminho/para/outro.csv
```
