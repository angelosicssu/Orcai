# Visão geral da arquitetura

## Propósito

Este documento descreve a arquitetura inicial do Orçaí e como seus principais componentes se relacionam. Ele complementa a visão do produto e os requisitos; não substitui essas fontes nem define comportamentos funcionais novos.

## Escopo

O MVP é composto por um aplicativo mobile para Android e iOS e uma API compartilhada. A arquitetura deve permitir uma aplicação web futura sem exigir a reconstrução do backend. A aplicação web não faz parte do MVP.

## Contexto do sistema

```mermaid
flowchart LR
  U[Usuário] --> M[Aplicativo mobile<br/>React Native + Expo]
  M -->|REST API| B[Backend<br/>NestJS modular monolith]
  B --> DB[(PostgreSQL<br/>schema compartilhado)]
  B --> OF[Provedor Open Finance<br/>a selecionar e validar]
  B --> AI[Provedor de IA<br/>atrás de abstração]
```

As fronteiras de confiança e os controles de dados estão descritos em [Dados e segurança](data-and-security.md). As responsabilidades das integrações externas estão em [Integrações](integrations.md).

## Estrutura lógica do backend

O backend é um monólito modular. A lista de módulos, suas fronteiras, camadas e propriedade dos dados estão descritas em [Arquitetura do backend](backend.md).

## Comunicação e processamento

O backend usa comunicação síncrona, eventos internos, workers e Transactional Outbox conforme [a decisão de comunicação entre módulos](../decisions/ADR-003-module-communication.md). Os mecanismos concretos ainda não estão definidos.

## Dados e confiança

Isolamento, segurança e integridade financeira seguem [Dados e segurança](data-and-security.md) e os requisitos correspondentes.

## Restrições e limites

Não introduzir microsserviços sem aprovação arquitetural explícita. Limites de Open Finance, IA e dados estão detalhados nos documentos de arquitetura vinculados acima; provedores e detalhes operacionais ainda sujeitos a validação permanecem pendentes.

## Referências

- [Visão do produto](../product/product-vision.md)
- [Escopo do MVP](../requirements/mvp-scope.md)
- [Requisitos funcionais](../requirements/functional-requirements.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md)
- ADRs [001](../decisions/ADR-001-modular-monolith-and-module-boundaries.md), [002](../decisions/ADR-002-backend-architecture.md), [003](../decisions/ADR-003-module-communication.md), [004](../decisions/ADR-004-npm-workspaces-monorepo.md), [005](../decisions/ADR-005-mobile-architecture.md), [006](../decisions/ADR-006-open-finance-integration-boundary.md) e [007](../decisions/ADR-007-ai-integration-boundary.md).
