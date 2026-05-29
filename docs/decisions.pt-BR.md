# Decisoes de Engenharia

## Primeira release em memoria

A primeira release usa store em memoria para que avaliadores rodem os testes imediatamente. A interface do store permite trocar a persistencia por PostgreSQL ou Redis depois.

## Idempotencia como comportamento central

Duplicidade de webhook e comum em integracoes reais. A idempotencia e testada como comportamento principal, nao como detalhe de implementacao.
