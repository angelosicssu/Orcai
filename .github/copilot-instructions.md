# GitHub Copilot Instructions

The primary project instructions are defined in `AGENTS.md`.

Follow `AGENTS.md` and consult the relevant product and requirements
documentation under `docs/`.

Important principles:

- Respect the modular monolith architecture.
- Follow pragmatic Clean Architecture.
- Keep business rules independent of infrastructure.
- Preserve module boundaries.
- Prioritize financial data security and integrity.
- Enforce user isolation and backend authorization.
- Never expose secrets or sensitive financial data.
- Do not delegate financial calculations to LLMs.
- AI write operations require explicit user confirmation.
- Write tests for business rules and critical behavior.
- Avoid unnecessary abstractions and dependencies.
- Do not implement outside the approved MVP scope.
- Never commit or push without explicit user authorization.
