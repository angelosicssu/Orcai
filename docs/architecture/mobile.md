# Arquitetura mobile

## Propósito e escopo

O cliente do MVP é um aplicativo para Android e iOS feito com React Native, Expo, TypeScript e Expo Router. A organização aprovada é Feature-based. A aplicação web é futura e não integra este escopo.

## Organização por funcionalidades

O código mobile deve agrupar a experiência por funcionalidades, mantendo componentes e regras de interface próximos dos fluxos que atendem. Estruturas compartilhadas só devem ser criadas quando houver uso comum concreto. Esta orientação não prescreve nomes de diretórios ou uma árvore física antes da implementação.

Expo Router é a base de navegação. A navegação principal do MVP está descrita nos requisitos, incluindo a aba Cartões visível sem recursos operacionais de gerenciamento de cartões.

## Acesso à API e estado

O aplicativo consome a API compartilhada do backend. TanStack Query e Zustand fazem parte da stack aprovada; a divisão exata de cada tipo de estado deve acompanhar as necessidades reais das funcionalidades e não é fixada aqui.

React Hook Form e Zod são as ferramentas aprovadas para formulários e validação no cliente. Essas validações ajudam a experiência, mas não substituem a validação e as regras aplicadas pelo backend.

## Limite de confiança

O cliente não é uma fronteira de autorização; a API valida identidade, permissões, propriedade dos dados e regras financeiras. Os controles detalhados de credenciais e dados estão em [Dados e segurança](data-and-security.md).

O aplicativo deve comunicar operações em andamento, falhas e dados desatualizados. A proteção visual de informações sensíveis segue [Dados e segurança](data-and-security.md) e os requisitos não funcionais.

## Acessibilidade e experiência

A implementação deve respeitar os requisitos de acessibilidade, adaptação a diferentes telas, temas claro/escuro/automático e linguagem acessível definidos nos requisitos não funcionais. A experiência deve manter o usuário no controle das ações financeiras.

## Referências

- [Visão geral da arquitetura](overview.md)
- [Dados e segurança](data-and-security.md)
- [Escopo do MVP](../requirements/mvp-scope.md)
- [Requisitos funcionais](../requirements/functional-requirements.md)
- ADR [005 — Arquitetura mobile](../decisions/ADR-005-mobile-architecture.md).
