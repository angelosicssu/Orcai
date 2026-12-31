# Dados e segurança

## Propósito

Consolidar os limites arquiteturais que protegem dados pessoais e financeiros e preservam a integridade financeira. Os controles funcionais e de qualidade detalhados continuam definidos nos requisitos.

## Isolamento e autorização

- Toda operação protegida verifica autenticação e autorização no backend.
- Cada usuário acessa somente os próprios dados e recursos explicitamente autorizados.
- O cliente mobile não é confiável como autoridade de acesso.
- Usuários, módulos e integrações recebem apenas as permissões necessárias.
- Operações sensíveis são rastreáveis sem registrar tokens, senhas ou dados financeiros desnecessários.

## Proteção e privacidade

Dados devem ser protegidos em trânsito, em repouso e durante o processamento. Senhas são armazenadas por hash apropriado, nunca em texto puro ou criptografia reversível. Tokens, segredos e credenciais de integração não devem aparecer no código-fonte, logs ou respostas da API.

O tratamento deve respeitar a LGPD, minimização de dados, transparência, finalidade e consentimento. Retenção, exclusão e revogação devem considerar obrigações legais aplicáveis. Dados enviados a serviços de IA devem se limitar ao necessário e às permissões concedidas.

Logs, métricas, notificações e informações exibidas na tela de bloqueio não devem expor informação pessoal ou financeira desnecessária.

## Integridade financeira

- Regras de negócio e cálculos financeiros são validados por serviços determinísticos do backend.
- Operações com alterações relacionadas usam transações quando a atomicidade for necessária.
- Operações repetíveis por retry ou reprocessamento têm idempotência adequada.
- Importações evitam duplicidade e preservam origem e dados externos necessários à rastreabilidade.
- Transferências entre contas próprias não são tratadas como receita ou despesa.
- Falhas não devem causar perda silenciosa, duplicidade ou estados parcialmente atualizados.

## Dados e persistência

O PostgreSQL é compartilhado entre os módulos, mas cada módulo mantém responsabilidade pelos próprios dados e fornece interfaces controladas. A representação de valores monetários deve evitar erros de precisão. Políticas específicas de criptografia, gestão de chaves, retenção e recuperação devem ser definidas conforme riscos e arquitetura operacional, sem presumir um fornecedor ou mecanismo não aprovado.

## IA e operações financeiras

Modelos não consultam diretamente o banco. O backend fornece ferramentas restritas, valida argumentos e saídas e verifica autorização em cada chamada. A IA diferencia dados confirmados de interpretações, estimativas e previsões, reconhece incerteza e não substitui cálculos determinísticos.

Toda alteração financeira preparada pela IA exige revisão e confirmação explícita do usuário e autorização no backend. Pagamentos e transferências nunca são executados autonomamente pela IA. Entradas externas são tratadas como não confiáveis para reduzir prompt injection.

## Referências

- [Requisitos não funcionais](../requirements/non-functional-requirements.md), em especial NFR-001 a NFR-028, NFR-060, NFR-074 e NFR-075 a NFR-091.
- [Requisitos funcionais](../requirements/functional-requirements.md), incluindo FR-117 a FR-121.
- [Integrações](integrations.md)
- ADRs [001](../decisions/ADR-001-modular-monolith-and-module-boundaries.md), [006](../decisions/ADR-006-open-finance-integration-boundary.md) e [007](../decisions/ADR-007-ai-integration-boundary.md).
