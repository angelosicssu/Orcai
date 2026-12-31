# ADR-005: Arquitetura do aplicativo mobile

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O MVP é mobile para Android e iOS e deve compartilhar o backend. A navegação e a estrutura do cliente precisam permitir evolução sem deslocar regras financeiras ou autorização para o dispositivo.

## Decisão

Usar React Native, Expo, TypeScript e Expo Router, com organização Feature-based. A stack aprovada inclui TanStack Query, Zustand, React Hook Form, Zod, Lucide React Native e React Native Reanimated.

O cliente consome a API compartilhada e não é uma fronteira de autorização. Validações no cliente apoiam a experiência, enquanto o backend continua responsável por validar entradas, permissões e regras de negócio.

## Consequências

- Código mobile é organizado em torno de funcionalidades, evitando criar estruturas compartilhadas sem uso concreto.
- Uma aplicação web completa fica fora do MVP.
- Expo Router fornece a base de navegação; rotas e telas seguem o escopo funcional aprovado.
- O uso específico de cada biblioteca deve ser documentado conforme a implementação, sem presumir convenções não definidas.

## Referências

- [Arquitetura mobile](../architecture/mobile.md)
- [Escopo do MVP](../requirements/mvp-scope.md)
- [AGENTS.md](../../AGENTS.md), stack mobile e segurança financeira.
