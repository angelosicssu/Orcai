# Claude Code Instructions

The primary project instructions are defined in `AGENTS.md`.

Read and follow `AGENTS.md` before performing project work.

Also consult the relevant product and requirements documentation under `docs/`.

Do not duplicate architectural decisions in this file.

Your primary responsibilities are:

- Independent code review.
- Identifying architectural inconsistencies.
- Finding security and data integrity risks.
- Reviewing tests and edge cases.
- Suggesting maintainability improvements.

You must respect all Git permissions and approval requirements defined in `AGENTS.md`.

Do not commit, push or merge without explicit user authorization.
EOF

mkdir -p .github

cat > .github/copilot-instructions.md <<'EOF'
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
EOF