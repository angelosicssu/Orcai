# Arquitetura do backend

## Propósito

Registrar a organização lógica aprovada para a API do Orçaí. Este documento descreve responsabilidades e limites, sem antecipar uma árvore de diretórios ou escolhas de bibliotecas ainda não necessárias.

## Base tecnológica

O backend usa Node.js 24 LTS, TypeScript, NestJS 12, PostgreSQL 19 e Prisma ORM 8, REST e OpenAPI. Vitest e Supertest fazem parte da stack aprovada. O Prisma ORM 8 usa contratos de dados e o runtime PostgreSQL; sua configuração CLI fica em `backend/prisma.config.ts`, e o contrato gerado é mantido em `backend/src/prisma/` para inclusão no build.

## Monólito modular

O backend é uma aplicação implantável como monólito, organizada em módulos de negócio com interfaces controladas. Não se introduzem microsserviços sem aprovação arquitetural explícita.

Módulos iniciais:

| Módulo | Limite arquitetural |
| --- | --- |
| Identity & Access | Identidade, autenticação, sessões e autorização. |
| Financial Core | Núcleo dos dados e operações financeiras. |
| Financial Planning | Orçamentos, metas e planejamento financeiro. |
| Open Finance | Consentimentos, conexões e integração com provedor Open Finance. |
| Intelligence | Assistente e análises de inteligência financeira. |
| Reporting | Relatórios e exportações, separado de Intelligence. |
| Notifications | Geração, processamento, entrega e histórico de notificações; aplica as preferências mantidas por User Preferences. |
| User Preferences | Preferências do usuário, incluindo preferências de notificações. |

Esses nomes estabelecem fronteiras iniciais; não definem por si só todos os casos de uso ou modelos internos. Responsabilidades adicionais devem seguir os requisitos aprovados.

## Camadas conceituais

- **Domain:** regras e conceitos de negócio independentes de frameworks e infraestrutura.
- **Application:** coordenação de casos de uso e regras de aplicação.
- **Infrastructure:** persistência, provedores externos e mecanismos técnicos.
- **Presentation:** REST API, validação de entrada e tradução entre contratos externos e casos de uso.

As dependências devem preservar as regras de negócio de acoplamento a frameworks e serviços externos. Clean Architecture é aplicada pragmaticamente: criar abstrações apenas quando uma necessidade real as justificar.

## Dados e interfaces entre módulos

O sistema usa um único PostgreSQL com schema compartilhado. Cada módulo é dono dos seus dados e fornece acesso por interfaces controladas. Regras detalhadas de integridade, precisão monetária, rastreabilidade e segurança estão em [Dados e segurança](data-and-security.md).

## Comunicação

- Chamada síncrona quando o resultado imediato é necessário para manter consistência.
- Evento interno para comunicar fatos relevantes sem acoplar consumidores à implementação emissora.
- Worker para processamento assíncrono que não deve bloquear a operação principal.
- Transactional Outbox para eventos importantes cuja publicação precisa acompanhar uma transação.

O mecanismo concreto de fila, transporte de eventos e hospedagem de workers não está definido aqui.

## Segurança

O backend é responsável por autenticação, autorização e validação. Os controles de dados e os limites de segurança da IA estão descritos em [Dados e segurança](data-and-security.md); as fronteiras das integrações estão em [Integrações](integrations.md).

## Referências

- [Visão geral da arquitetura](overview.md)
- [Dados e segurança](data-and-security.md)
- [Integrações](integrations.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md)
- ADRs [001](../decisions/ADR-001-modular-monolith-and-module-boundaries.md), [002](../decisions/ADR-002-backend-architecture.md) e [003](../decisions/ADR-003-module-communication.md).
