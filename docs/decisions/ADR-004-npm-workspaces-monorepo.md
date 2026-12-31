# ADR-004: Monorepo com npm Workspaces

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O Orçaí começa com um backend e um aplicativo mobile que compartilham o produto e a API. A estrutura precisa centralizar o código sem adicionar ferramenta de monorepo além do npm Workspaces.

## Decisão

Manter backend e mobile no mesmo repositório Git e usar npm Workspaces para os diretórios `backend/` e `mobile/`. A documentação de produto, requisitos, arquitetura e decisões fica centralizada em `docs/`; workflows do GitHub ficam em `.github/workflows/`.

## Consequências

- Há uma raiz comum para os dois workspaces e suas configurações npm.
- A existência dos workspaces não implica dependências ou aplicações inicializadas.
- Não adicionar ferramentas adicionais de monorepo sem autorização.
- A organização não transforma backend e mobile em um único pacote de aplicação.

## Referências

- [Visão geral](../architecture/overview.md)
- `package.json` da raiz do repositório.
