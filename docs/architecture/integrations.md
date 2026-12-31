# Arquitetura de integrações

## Propósito

Descrever as fronteiras de confiança e responsabilidades comuns às integrações externas. Fornecedores, contratos comerciais e detalhes operacionais são definidos separadamente quando validados.

## Open Finance

Open Finance é obrigatório no MVP e deve usar um provedor oficialmente adequado ao serviço. O provedor específico permanece pendente de validação técnica, comercial e regulatória.

O módulo Open Finance é responsável pela integração. O fluxo deve respeitar consentimento e revogação, suportar múltiplas instituições quando o provedor permitir, expor estado e última sincronização e tratar falhas e retries, conforme os requisitos funcionais.

Importações devem evitar duplicidade, distinguir dados importados dos manuais e preservar origem e identificadores externos necessários. O sistema não armazena credenciais bancárias; proteção de tokens, origem e integridade seguem [Dados e segurança](data-and-security.md). Dados simulados não podem ser apresentados como conexão real em produção.

## Inteligência artificial

O módulo Intelligence acessa informações financeiras por capacidades controladas do backend, nunca por acesso irrestrito ao banco. Provedores de modelo ficam atrás de uma abstração. O acesso, a validação de ferramentas, a confirmação de operações, os cálculos e a proteção contra entradas manipuladas seguem [Dados e segurança](data-and-security.md) e ADR-007.

Dados enviados a provedores externos devem ser minimizados e tratados conforme permissões, finalidades, garantias contratuais e políticas de retenção aplicáveis. O provedor de IA e suas condições devem ser avaliados antes do uso em produção.

## Resiliência e observabilidade

Integrações externas devem ficar isoladas e suas falhas não devem interromper funcionalidades independentes quando tecnicamente possível. Tratamento de falhas, observabilidade e comunicação de dados desatualizados seguem os requisitos não funcionais.

## Decisões ainda não tomadas

- Provedor Open Finance e requisitos comerciais/regulatórios específicos.
- Provedor/modelo de IA e condições contratuais específicas.
- Transporte, agendamento e infraestrutura concretos para workers e retries.

## Referências

- [Requisitos funcionais](../requirements/functional-requirements.md), seções Open Finance e Orçaí AI.
- [Requisitos não funcionais](../requirements/non-functional-requirements.md), NFR-015, NFR-018, NFR-019, NFR-038, NFR-064 a NFR-067 e NFR-075 a NFR-091.
- ADR [006 — Open Finance](../decisions/ADR-006-open-finance-integration-boundary.md) e [007 — IA](../decisions/ADR-007-ai-integration-boundary.md).
