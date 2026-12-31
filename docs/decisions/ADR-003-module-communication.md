# ADR-003: Comunicação entre módulos

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O monólito modular precisa equilibrar consistência imediata, baixo acoplamento e processamento assíncrono. Operações financeiras também exigem integridade e proteção contra duplicidade.

## Decisão

Adotar comunicação híbrida:

- Chamadas síncronas quando consistência imediata for necessária.
- Eventos internos para fatos de negócio relevantes.
- Workers para processamento assíncrono.
- Transactional Outbox para eventos importantes.

O desenho concreto deve manter validação de autorização no backend, preservar atomicidade quando exigida e permitir idempotência em operações sujeitas a retries ou reprocessamentos.

## Consequências

- A comunicação é escolhida conforme a necessidade de consistência e o tempo de processamento.
- Eventos não substituem chamadas síncronas quando o resultado imediato é requisito da operação.
- Transporte, biblioteca de filas, agendamento e implantação de workers permanecem decisões de implementação futuras.
- A Outbox não define por si só o provedor de mensageria.

## Referências

- [Arquitetura do backend](../architecture/backend.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md), NFR-020 a NFR-028 e NFR-031.
- [AGENTS.md](../../AGENTS.md), decisões arquiteturais.
