# ADR-002: Arquitetura pragmática do backend

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O backend precisa manter regras financeiras independentes de framework e infraestrutura, com uma estrutura que permita testes e evolução sem criar abstrações desnecessárias. A stack inicial do projeto já especifica NestJS e TypeScript.

## Decisão

Usar Node.js 24 LTS, TypeScript e NestJS 12 no backend. Organizar responsabilidades conceitualmente em Domain, Application, Infrastructure e Presentation, aplicando Clean Architecture de forma pragmática dentro dos módulos. Regras de negócio e cálculos financeiros não dependem de frameworks ou LLMs.

PostgreSQL e Prisma ORM 7 são a persistência aprovada. A API é REST e usa OpenAPI. Vitest e Supertest são a stack de testes aprovada. Compatibilidade deve ser verificada antes de introduzir dependências ou mudar versões principais.

## Consequências

- Casos de uso e regras financeiras permanecem testáveis sem depender diretamente de infraestrutura.
- NestJS e Prisma ficam em responsabilidades de apresentação e infraestrutura apropriadas, sem ditar regras do domínio.
- Interfaces e classes só são adicionadas quando necessárias para isolamento, teste ou evolução concreta.

## Referências

- [Arquitetura do backend](../architecture/backend.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md)
- [AGENTS.md](../../AGENTS.md), seções de arquitetura, stack e IA.
