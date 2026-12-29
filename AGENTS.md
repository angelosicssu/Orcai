# Orçaí — Agent Instructions

## 1. Project Overview

Orçaí is a personal finance management and intelligence platform.

The MVP is a mobile application for Android and iOS, backed by a shared API.
A web application is planned for a future phase.

The product handles sensitive financial and personal information.
Security, privacy, financial integrity and reliability are fundamental requirements.

Before implementing functionality, consult:

- docs/product/product-vision.md
- docs/requirements/mvp-scope.md
- docs/requirements/functional-requirements.md
- docs/requirements/non-functional-requirements.md

These documents are the primary sources of product requirements.

Do not invent requirements or silently change approved product decisions.

## 2. Working Principles

- Act as a senior software engineering contributor.
- Explain important technical decisions when requested.
- Prefer simple, maintainable and well-tested solutions.
- Avoid premature optimization and unnecessary abstractions.
- Do not implement functionality outside the approved MVP scope without authorization.
- Do not silently modify requirements or architectural decisions.
- Ask for clarification when requirements conflict or are insufficient.
- Do not assume that simulated financial data represents real bank data.
- Never expose secrets, credentials, tokens or sensitive financial information.

## 3. Architectural Decisions

The initial architecture is:

- Modular monolith.
- Pragmatic Clean Architecture inside modules.
- Hybrid inter-module communication:
  - Synchronous calls when immediate consistency is required.
  - Internal events for relevant business facts.
  - Workers for asynchronous processing.
  - Transactional Outbox for important events.
- Single PostgreSQL database with a shared schema.
- Modules own their data and expose controlled interfaces.

Do not introduce microservices without explicit architectural approval.

### Initial Business Modules

- Identity & Access
- Financial Core
- Financial Planning
- Open Finance
- Intelligence
- Reporting
- Notifications
- User Preferences

Reporting and Intelligence must remain separate modules.

### Internal Architecture

Use the following conceptual layers:

- Domain
- Application
- Infrastructure
- Presentation

Keep business rules independent of frameworks and infrastructure.

Apply Clean Architecture pragmatically. Do not create unnecessary interfaces,
classes or abstractions.

## 4. Technology Stack

### Backend

- Node.js 24 LTS
- TypeScript
- NestJS 12
- PostgreSQL
- Prisma ORM 7
- Vitest
- Supertest
- REST API
- OpenAPI

### Mobile

- React Native
- Expo
- Expo Router
- TypeScript
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Lucide React Native
- React Native Reanimated

### Infrastructure

- Docker
- Docker Compose
- GitHub Actions
- OpenTelemetry

Redis, object storage, monitoring platforms and additional infrastructure
must be introduced when justified by implementation needs.

Do not arbitrarily upgrade or replace approved technologies.

Verify compatibility and current official documentation before introducing
new dependencies or changing major versions.

## 5. Financial Security and Data Integrity

These requirements are mandatory:

- Enforce user data isolation.
- Perform authentication and authorization on the backend.
- Never trust the mobile client as an authorization boundary.
- Validate all external input.
- Protect sensitive data in transit and at rest.
- Never store bank credentials.
- Protect Open Finance tokens and consent-related credentials.
- Implement idempotency where duplicate processing is possible.
- Preserve financial history and data integrity.
- Use database transactions when business operations require atomicity.
- Avoid sensitive information in logs and notifications.

Financial calculations and business rules must be implemented and validated
by backend services, not delegated to an LLM.

## 6. Open Finance

Open Finance is mandatory in the MVP.

- Use official provider integrations.
- Respect user consent and revocation.
- Support multiple institutions when the provider permits it.
- Handle synchronization failures and retries.
- Prevent duplicate imports.
- Distinguish imported data from manually created data.
- Never simulate real bank connectivity in production.
- Never represent simulated data as real financial information.

Provider selection and commercial or regulatory requirements must be validated
before production integration.

## 7. Artificial Intelligence

The Intelligence module must follow these principles:

- LLMs do not access the database directly.
- Financial calculations use deterministic backend services.
- Models interact with the system through restricted tools.
- Tool arguments must be validated.
- Authorization is enforced by the backend.
- Financial write operations require explicit user confirmation.
- Payments and transfers must never be autonomously executed by AI.
- Important AI actions must be auditable.
- Distinguish facts, inferences and predictions.
- Protect against prompt injection and sensitive information disclosure.
- Evaluate model outputs and tool behavior through automated tests.

Keep model providers behind an abstraction layer.

Do not introduce autonomous agents, RAG, fine-tuning or vector databases
without a concrete requirement and architectural approval.

## 8. Testing and Quality

Every implementation must include appropriate tests.

Prioritize:

- Unit tests for domain rules and application use cases.
- Integration tests for persistence and module interactions.
- End-to-end tests for critical user journeys.
- Security and authorization tests.
- Financial integrity and idempotency tests.

Never remove or weaken tests simply to make a build pass.

Do not claim that tests passed unless they were actually executed.

## 9. Development Workflow

For each task:

1. Understand the requirement.
2. Inspect the existing implementation.
3. Propose a small implementation plan.
4. Identify affected modules and dependencies.
5. Implement only the approved scope.
6. Run relevant tests and quality checks.
7. Review the changes and report limitations.

Prefer small, reviewable changes.

Do not modify unrelated files.

Do not overwrite existing documentation without reviewing it.

## 10. Git and Permissions

- Never commit without explicit user authorization.
- Never push without explicit user authorization.
- Never merge pull requests autonomously.
- Never delete branches or rewrite Git history without authorization.
- Do not change remote repository settings.
- Do not expose credentials or secrets.
- Do not execute destructive commands without explicit approval.

The user owns final implementation, review and Git decisions.

## 11. Documentation

Keep documentation aligned with the actual implementation.

Update relevant documentation when architectural decisions or behavior change.

Use Architecture Decision Records (ADRs) for significant architectural decisions.

Do not create documentation for its own sake.

## 12. Communication

When working on a task:

- State assumptions explicitly.
- Explain important trade-offs.
- Identify risks and limitations.
- Report changed files.
- Report commands and tests executed.
- Highlight decisions that require user approval.

Do not pretend an implementation is complete when important work remains.