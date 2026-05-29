# OpsFlow API

OpsFlow API e um servico confiavel de webhooks e orquestracao de jobs para automacoes de negocio.

## Problema

Automacoes falham quando APIs externas ficam lentas, webhooks duplicados chegam ou retries nao sao rastreados. O OpsFlow modela o comportamento central de um backend resiliente: idempotencia, estados de job, agendamento de retry, logs e dead-letter.

## Fluxo de Demonstracao

```bash
npm test
node src/server.js
```

Depois envie um webhook:

```bash
curl -X POST http://localhost:3000/webhooks -H "content-type: application/json" -d "{\"idempotencyKey\":\"evt-1\",\"type\":\"crm.lead.created\",\"payload\":{\"leadId\":\"L1\"}}"
```

## Arquitetura

- `jobStore.js` armazena jobs e garante idempotencia.
- `retryPolicy.js` calcula delays de retry e regras de dead-letter.
- `handlers.js` processa jobs e registra transicoes de estado.
- `server.js` expoe endpoints minimos de health, ingestao e listagem.

## Stack

Node.js 24, ES modules, servidor HTTP nativo, `node:test` nativo e arquitetura extensivel para PostgreSQL, filas e provedores externos.

## Como Rodar

```bash
cd OpsFlow-API
npm test
```

## O Que Este Projeto Demonstra

- Design de API backend
- Ingestao idempotente de webhooks
- Raciocinio de retry e dead-letter
- Logs operacionais estruturados
- Infraestrutura de automacao para integracoes externas

## Roadmap

- Adicionar persistencia em PostgreSQL.
- Adicionar geracao de documento OpenAPI.
- Separar processo de worker.
- Adicionar autenticacao para fontes de webhook.

Veja tambem: [README em ingles](README.md).
