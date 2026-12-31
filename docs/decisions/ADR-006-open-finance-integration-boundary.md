# ADR-006: Fronteira da integração Open Finance

- **Status:** Aceito; provedor específico pendente
- **Data:** 2026-12-29

## Contexto

Open Finance é obrigatório no MVP. O sistema deve respeitar consentimento e revogação, suportar múltiplas instituições quando possível, lidar com falhas e retries, evitar duplicidades e distinguir dados importados dos manuais. A seleção do provedor exige validação técnica, comercial e regulatória.

## Decisão

Manter a integração sob responsabilidade do módulo Open Finance e atrás de uma fronteira que isole as funcionalidades do produto de um fornecedor específico. Usar um provedor oficialmente adequado ao serviço, com consentimento do usuário e revogação respeitada. Não armazenar credenciais bancárias. Preservar origem e identificadores externos necessários à integridade e rastreabilidade.

O provedor concreto não é escolhido por este ADR. Sua seleção e condições de produção exigem validação própria.

## Consequências

- A integração não pode representar dados simulados como conexão bancária real em produção.
- Sincronização, retries, estado e última atualização precisam ser tratados e apresentados conforme requisitos.
- A capacidade de conectar várias instituições depende do provedor.
- Tokens e credenciais relacionados ao consentimento são sensíveis e requerem proteção.
- Contratos comerciais e requisitos regulatórios permanecem pendentes de validação.

## Referências

- [Integrações](../architecture/integrations.md)
- [Escopo do MVP](../requirements/mvp-scope.md), Open Finance.
- [Requisitos funcionais](../requirements/functional-requirements.md), FR-007 a FR-019.
- [AGENTS.md](../../AGENTS.md), Open Finance.
