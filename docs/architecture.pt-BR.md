# Arquitetura

O OpsFlow API e dividido em camada de ingestao, store de jobs, regras de retry e processador.

1. `/webhooks` recebe um evento com chave de idempotencia.
2. `jobStore` retorna um job existente para chaves duplicadas ou cria um job em fila.
3. `processJob` move o job entre running, succeeded, failed ou dead-letter.
4. `retryPolicy` centraliza tempo de retry e regras de esgotamento.

## Fronteiras

- O servidor cuida apenas de HTTP.
- O store controla estado dos jobs.
- O handler controla transicoes e logs.
- A politica de retry controla decisoes de tempo.

## Tratamento de Falhas

Falhas sao registradas nos logs do job. Um job que atinge o limite de tentativas vai para `dead_letter`, permitindo inspecao em vez de perda silenciosa do evento.
