# ADR-007: Fronteira de integração e controle da IA

- **Status:** Aceito
- **Data:** 2026-12-29

## Contexto

O Orçaí AI deve oferecer orientação contextualizada sem comprometer privacidade, integridade financeira ou controle do usuário. Modelos de linguagem podem produzir erros e não são autoridade para autorização nem para cálculos financeiros.

## Decisão

Manter provedores de modelo atrás de uma abstração. Modelos não acessam diretamente o banco de dados; interagem por ferramentas restritas, com argumentos validados e autorização imposta pelo backend. Cálculos financeiros e regras de negócio são determinísticos.

Operações que alteram dados financeiros exigem revisão e confirmação explícita do usuário e validação no backend. A IA nunca executa pagamentos ou transferências autonomamente. A experiência diferencia fatos, inferências, estimativas e previsões; ações importantes são auditáveis. Entradas externas são tratadas como não confiáveis e as saídas são validadas antes de serem utilizadas.

## Consequências

- O contexto fornecido a um modelo deve ser limitado ao necessário e às permissões do usuário.
- Autorização não é delegada ao modelo nem ao cliente mobile.
- Testes e avaliações devem cobrir qualidade, fundamentação, permissões, ferramentas e incerteza.
- O provedor e modelo concretos não são selecionados por este ADR.
- Agentes autônomos, RAG, fine-tuning e bancos vetoriais não são introduzidos sem requisito concreto e aprovação arquitetural.

## Referências

- [Integrações](../architecture/integrations.md)
- [Dados e segurança](../architecture/data-and-security.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md), NFR-075 a NFR-091.
- [AGENTS.md](../../AGENTS.md), Artificial Intelligence.
