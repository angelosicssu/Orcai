# ADR-001: Monólito modular e fronteiras dos módulos

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O MVP precisa oferecer um backend compartilhado para os clientes mobile, preservar integridade financeira e permitir evolução do produto. A arquitetura do projeto estabelece monólito modular, módulos donos dos próprios dados e PostgreSQL único com schema compartilhado. Reporting e Intelligence têm responsabilidades separadas.

## Decisão

Adotar um monólito modular. Os módulos iniciais são Identity & Access, Financial Core, Financial Planning, Open Finance, Intelligence, Reporting, Notifications e User Preferences. Cada módulo é responsável pelos próprios dados e expõe interfaces controladas. Todos usam um PostgreSQL com schema compartilhado. Reporting e Intelligence permanecem módulos separados.

Notifications é responsável por geração, processamento, entrega e histórico das notificações, respeitando as preferências mantidas por User Preferences. User Preferences é responsável por essas preferências.

Não introduzir microsserviços sem aprovação arquitetural explícita.

## Consequências

- O MVP mantém um backend único e fronteiras internas explícitas.
- A consistência transacional pode ser mantida dentro do banco compartilhado quando a operação exigir atomicidade.
- O schema compartilhado não autoriza acesso irrestrito aos dados de outros módulos.
- Uma futura extração de serviços exigiria nova decisão arquitetural e não é pressuposta.

## Referências

- [Visão geral](../architecture/overview.md)
- [Arquitetura do backend](../architecture/backend.md)
- [AGENTS.md](../../AGENTS.md), seção de decisões arquiteturais.
