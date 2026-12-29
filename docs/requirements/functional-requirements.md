# Requisitos Funcionais — Orçaí

## 1. Introdução

Este documento especifica os requisitos funcionais do Orçaí, descrevendo os comportamentos, funcionalidades e regras de negócio que o sistema deverá implementar.

Os requisitos estão organizados por módulos para facilitar o desenvolvimento, a validação e a manutenção do produto.

### 1.1. Convenções

Cada requisito recebe um identificador único no formato `FR-XXX`, permitindo rastreabilidade entre documentação, implementação e testes.

- **FR:** Functional Requirement (Requisito Funcional).
- **MUST:** requisito obrigatório para o MVP.
- **SHOULD:** requisito desejável, cuja ausência não impede necessariamente o lançamento.

## 2. Autenticação e gerenciamento de usuários

### FR-001 — Cadastro de usuário

**Prioridade:** MUST

O sistema deve permitir que uma pessoa crie uma conta utilizando endereço de e-mail e senha.

### FR-002 — Verificação de e-mail

**Prioridade:** MUST

O sistema deve verificar o endereço de e-mail do usuário por meio de um mecanismo de confirmação.

### FR-003 — Autenticação

**Prioridade:** MUST

O sistema deve permitir que usuários registrados e verificados acessem suas contas mediante autenticação.

### FR-004 — Recuperação de senha

**Prioridade:** MUST

O sistema deve disponibilizar um fluxo seguro de recuperação de senha.

### FR-005 — Gerenciamento de sessões

**Prioridade:** MUST

O sistema deve permitir que o usuário consulte e encerre sessões ativas, incluindo sessões em outros dispositivos.

### FR-006 — Autenticação por provedores externos

**Prioridade:** SHOULD

O sistema deve permitir autenticação por provedores externos, como Google e Apple, conforme viabilidade técnica e comercial.

## 3. Open Finance

### FR-007 — Conexão com instituições financeiras

**Prioridade:** MUST

O sistema deve permitir que o usuário conecte suas contas financeiras por meio de um provedor de Open Finance integrado ao Orçaí.

### FR-008 — Múltiplas instituições conectadas

**Prioridade:** MUST

O sistema deve permitir que o usuário conecte e gerencie contas de diferentes instituições financeiras simultaneamente.

### FR-009 — Consentimento do usuário

**Prioridade:** MUST

O sistema deve apresentar claramente as informações sobre o compartilhamento de dados e exigir o consentimento explícito do usuário antes de iniciar uma conexão.

### FR-010 — Gerenciamento de consentimentos

**Prioridade:** MUST

O sistema deve permitir que o usuário consulte as instituições conectadas, os consentimentos concedidos, seus respectivos estados e as opções de revogação.

### FR-011 — Revogação de acesso

**Prioridade:** MUST

O sistema deve permitir que o usuário solicite a desconexão de uma instituição financeira, respeitando os mecanismos de revogação disponibilizados pelo provedor.

### FR-012 — Importação de contas

**Prioridade:** MUST

O sistema deve importar as contas disponibilizadas pelas instituições financeiras autorizadas pelo usuário.

### FR-013 — Importação de saldos

**Prioridade:** MUST

O sistema deve importar os saldos disponibilizados pelo provedor e registrar a data e o horário da última atualização.

### FR-014 — Importação de transações

**Prioridade:** MUST

O sistema deve importar as transações disponibilizadas pelas instituições financeiras conectadas, preservando os identificadores externos necessários para rastreabilidade e prevenção de duplicidades.

### FR-015 — Sincronização de dados

**Prioridade:** MUST

O sistema deve permitir a atualização dos dados financeiros por sincronização automática, quando disponibilizada pelo provedor, e por solicitação manual do usuário.

### FR-016 — Estado da sincronização

**Prioridade:** MUST

O sistema deve informar o estado da sincronização, incluindo situações de sucesso, processamento, falha e necessidade de nova autorização.

### FR-017 — Tratamento de falhas

**Prioridade:** MUST

O sistema deve tratar falhas de comunicação com provedores e instituições financeiras, permitindo novas tentativas controladas sem provocar duplicidade de dados.

### FR-018 — Histórico de sincronizações

**Prioridade:** SHOULD

O sistema deve manter um histórico das sincronizações realizadas, incluindo data, horário, resultado e informações relevantes sobre falhas.

### FR-019 — Atualização de consentimento expirado

**Prioridade:** MUST

O sistema deve identificar consentimentos expirados ou que necessitem de renovação e orientar o usuário sobre como restabelecer a conexão.

## 4. Gerenciamento de contas

### FR-020 — Listagem de contas

**Prioridade:** MUST

O sistema deve apresentar todas as contas financeiras cadastradas pelo usuário, incluindo contas conectadas via Open Finance, contas manuais e dinheiro em espécie.

### FR-021 — Cadastro manual de conta

**Prioridade:** MUST

O sistema deve permitir o cadastro manual de contas financeiras, com informações como nome, instituição, tipo e saldo inicial, quando aplicável.

### FR-022 — Cadastro de dinheiro em espécie

**Prioridade:** MUST

O sistema deve permitir que o usuário cadastre e gerencie uma conta que represente seu dinheiro em espécie.

### FR-023 — Identificação da origem da conta

**Prioridade:** MUST

O sistema deve identificar se uma conta foi obtida por integração Open Finance ou cadastrada manualmente.

### FR-024 — Detalhamento de conta

**Prioridade:** MUST

O sistema deve permitir a visualização dos detalhes de uma conta, incluindo seu tipo, origem, saldo e informações de atualização, quando disponíveis.

### FR-025 — Edição de conta manual

**Prioridade:** MUST

O sistema deve permitir que o usuário edite as informações das contas cadastradas manualmente.

### FR-026 — Exclusão de conta

**Prioridade:** MUST

O sistema deve permitir a exclusão de contas manuais, respeitando as regras de integridade dos registros financeiros associados.

### FR-027 — Inclusão no saldo consolidado

**Prioridade:** MUST

O sistema deve permitir que o usuário escolha quais contas serão consideradas no cálculo do saldo consolidado, sem alterar os saldos ou registros originais.

### FR-028 — Saldo consolidado

**Prioridade:** MUST

O sistema deve calcular e apresentar o saldo consolidado com base nas contas selecionadas pelo usuário, considerando a atualização e a disponibilidade dos dados.

## 5. Gerenciamento de transações

### FR-029 — Listagem de transações

**Prioridade:** MUST

O sistema deve apresentar as transações financeiras do usuário, incluindo receitas, despesas e transferências, independentemente de sua origem.

### FR-030 — Cadastro manual de receita

**Prioridade:** MUST

O sistema deve permitir que o usuário registre receitas manualmente, informando valor, descrição, data, conta de destino e categoria.

### FR-031 — Cadastro manual de despesa

**Prioridade:** MUST

O sistema deve permitir que o usuário registre despesas manualmente, informando valor, descrição, data, conta de origem e categoria.

### FR-032 — Cadastro de transferência

**Prioridade:** MUST

O sistema deve permitir que o usuário registre transferências entre suas próprias contas, identificando a conta de origem e a conta de destino.

### FR-033 — Validação de transferências

**Prioridade:** MUST

O sistema deve validar as contas envolvidas em uma transferência e impedir operações inválidas, como transferências entre a mesma conta.

### FR-034 — Tratamento contábil de transferências

**Prioridade:** MUST

O sistema deve tratar transferências como movimentações internas, sem contabilizá-las como receitas ou despesas nos relatórios financeiros.

### FR-035 — Edição de transações manuais

**Prioridade:** MUST

O sistema deve permitir que o usuário edite transações cadastradas manualmente, respeitando as regras de integridade financeira.

### FR-036 — Exclusão de transações manuais

**Prioridade:** MUST

O sistema deve permitir que o usuário exclua transações cadastradas manualmente, mantendo a consistência dos saldos e históricos financeiros.

### FR-037 — Identificação da origem da transação

**Prioridade:** MUST

O sistema deve identificar se uma transação foi cadastrada manualmente ou importada por meio do Open Finance.

### FR-038 — Proteção de transações importadas

**Prioridade:** MUST

O sistema deve preservar os dados originais recebidos das instituições financeiras, impedindo a alteração de informações de origem, como identificadores externos, valores e datas originais. O usuário poderá adicionar ou modificar informações complementares mantidas pelo Orçaí, como categorias e observações, sem comprometer a rastreabilidade e a integridade dos dados importados.

### FR-039 — Prevenção de transações duplicadas

**Prioridade:** MUST

O sistema deve utilizar identificadores e regras de deduplicação para impedir que uma mesma transação importada seja registrada mais de uma vez.

### FR-040 — Categorização de transações

**Prioridade:** MUST

O sistema deve permitir associar categorias às transações, respeitando o tipo da movimentação.

### FR-041 — Filtros de transações

**Prioridade:** MUST

O sistema deve permitir filtrar transações por período, tipo, categoria, conta e origem.

### FR-042 — Detalhamento de transação

**Prioridade:** MUST

O sistema deve permitir visualizar os detalhes de uma transação, incluindo valor, descrição, data, categoria, conta relacionada e origem.

### FR-043 — Histórico financeiro

**Prioridade:** MUST

O sistema deve manter o histórico das movimentações financeiras do usuário, respeitando as regras de edição, exclusão e rastreabilidade.

### FR-044 — Tratamento de falhas no registro

**Prioridade:** MUST

O sistema deve tratar falhas durante o registro ou atualização de transações, evitando operações parcialmente concluídas e inconsistências nos saldos.

## 6. Gerenciamento de categorias

### FR-045 — Listagem de categorias

**Prioridade:** MUST

O sistema deve apresentar as categorias disponíveis para o usuário, separadas entre receitas e despesas.

### FR-046 — Categorias padrão

**Prioridade:** MUST

O sistema deve disponibilizar categorias padrão para receitas e despesas, incluindo:

**Receitas:**
- Salário
- Investimentos
- Outros recebimentos

**Despesas:**
- Alimentação
- Transporte
- Moradia
- Saúde
- Educação
- Lazer
- Compras
- Outros gastos

### FR-047 — Criação de categorias personalizadas

**Prioridade:** MUST

O sistema deve permitir que o usuário crie categorias personalizadas, informando nome e tipo de movimentação.

### FR-048 — Edição de categorias personalizadas

**Prioridade:** MUST

O sistema deve permitir que o usuário edite suas categorias personalizadas.

### FR-049 — Exclusão de categorias personalizadas

**Prioridade:** MUST

O sistema deve permitir que o usuário exclua categorias personalizadas, desde que os vínculos com transações existentes sejam tratados de forma segura.

### FR-050 — Proteção de categorias padrão

**Prioridade:** MUST

O sistema deve impedir que categorias padrão sejam editadas ou excluídas pelos usuários.

### FR-051 — Compatibilidade entre categoria e transação

**Prioridade:** MUST

O sistema deve permitir a associação de categorias somente quando seu tipo for compatível com o tipo da transação.

### FR-052 — Reatribuição de categorias

**Prioridade:** MUST

Quando uma categoria personalizada possuir transações associadas, o sistema deve permitir que o usuário selecione uma categoria substituta antes de concluir sua exclusão, preservando o histórico financeiro.

### FR-053 — Isolamento de categorias por usuário

**Prioridade:** MUST

O sistema deve garantir que categorias personalizadas sejam acessíveis somente pelo usuário proprietário, enquanto categorias padrão poderão ser compartilhadas entre os usuários.

## 7. Orçamentos e metas financeiras

### FR-054 — Criação de orçamento

**Prioridade:** MUST

O sistema deve permitir que o usuário crie orçamentos mensais por categoria para controlar seus gastos, definindo uma categoria e um valor limite para cada período mensal de referência.

### FR-055 — Orçamentos por categoria

**Prioridade:** MUST

O sistema deve permitir que o usuário mantenha orçamentos independentes para diferentes categorias de despesas.

### FR-056 — Edição de orçamento

**Prioridade:** MUST

O sistema deve permitir que o usuário edite os valores e as configurações de seus orçamentos.

### FR-057 — Exclusão de orçamento

**Prioridade:** MUST

O sistema deve permitir que o usuário exclua orçamentos sem apagar o histórico de transações financeiras.

### FR-058 — Acompanhamento de orçamento

**Prioridade:** MUST

O sistema deve calcular e apresentar o valor utilizado, o valor restante e o percentual consumido de cada orçamento.

### FR-059 — Alertas de orçamento

**Prioridade:** MUST

O sistema deve notificar o usuário quando os gastos atingirem limites de acompanhamento configurados para seus orçamentos.

### FR-060 — Histórico de orçamentos

**Prioridade:** SHOULD

O sistema deve permitir consultar o desempenho de orçamentos em períodos anteriores.

### FR-061 — Criação de metas financeiras

**Prioridade:** MUST

O sistema deve permitir que o usuário crie metas financeiras, informando nome, valor desejado e prazo, quando aplicável.

### FR-062 — Acompanhamento de metas

**Prioridade:** MUST

O sistema deve apresentar o progresso das metas financeiras, considerando o valor acumulado e o objetivo definido.

### FR-063 — Edição de metas

**Prioridade:** MUST

O sistema deve permitir que o usuário edite as informações de suas metas financeiras.

### FR-064 — Conclusão e cancelamento de metas

**Prioridade:** MUST

O sistema deve permitir que o usuário marque metas como concluídas ou as cancele, preservando seu histórico.

### FR-065 — Recomendações para orçamentos e metas

**Prioridade:** SHOULD

O sistema deve permitir que o Orçaí AI apresente sugestões para ajustes de orçamento e estratégias para alcançar metas, utilizando informações financeiras autorizadas e explicando os fundamentos das recomendações.

## 8. Dashboard e visão geral financeira

### FR-066 — Visualização do dashboard

**Prioridade:** MUST

O sistema deve disponibilizar um dashboard como tela inicial após a autenticação, apresentando um resumo da situação financeira do usuário.

### FR-067 — Saldo consolidado no dashboard

**Prioridade:** MUST

O dashboard deve apresentar o saldo consolidado das contas selecionadas pelo usuário, respeitando a disponibilidade e a data de atualização dos dados.

### FR-068 — Resumo de receitas e despesas

**Prioridade:** MUST

O dashboard deve apresentar o total de receitas e despesas do período selecionado.

### FR-069 — Evolução financeira

**Prioridade:** MUST

O dashboard deve apresentar uma visualização da evolução financeira do usuário ao longo do tempo, utilizando os dados disponíveis.

### FR-070 — Gastos por categoria

**Prioridade:** MUST

O dashboard deve apresentar a distribuição das despesas por categoria no período selecionado.

### FR-071 — Resumo de orçamentos

**Prioridade:** MUST

O dashboard deve apresentar o progresso dos orçamentos ativos, destacando valores utilizados e limites disponíveis.

### FR-072 — Resumo de metas financeiras

**Prioridade:** MUST

O dashboard deve apresentar o progresso das metas financeiras ativas.

### FR-073 — Acesso ao Orçaí AI

**Prioridade:** MUST

O dashboard deve disponibilizar um acesso rápido ao assistente financeiro Orçaí AI.

### FR-074 — Atalho para operações financeiras

**Prioridade:** MUST

O dashboard deve disponibilizar um atalho para iniciar o registro de uma receita, despesa ou transferência.

### FR-075 — Notificações recentes

**Prioridade:** SHOULD

O dashboard deve apresentar um resumo das notificações recentes e permitir o acesso ao centro de notificações.

### FR-076 — Seleção de período

**Prioridade:** MUST

O sistema deve permitir que o usuário selecione períodos de referência para atualizar os indicadores e gráficos do dashboard.

### FR-077 — Atualização dos indicadores

**Prioridade:** MUST

O sistema deve atualizar os indicadores do dashboard conforme os dados financeiros disponíveis, informando quando as informações relevantes estiverem desatualizadas.

## 9. Relatórios e análises financeiras

### FR-078 — Visão geral de relatórios

**Prioridade:** MUST

O sistema deve disponibilizar uma área de relatórios financeiros com informações detalhadas sobre receitas, despesas e movimentações do usuário.

### FR-079 — Relatório de receitas e despesas

**Prioridade:** MUST

O sistema deve apresentar relatórios que permitam analisar receitas e despesas em períodos selecionados.

### FR-080 — Relatório de despesas por categoria

**Prioridade:** MUST

O sistema deve apresentar a distribuição das despesas por categoria, permitindo identificar as principais fontes de gastos.

### FR-081 — Evolução financeira por período

**Prioridade:** MUST

O sistema deve apresentar a evolução das receitas, despesas e resultados financeiros ao longo do tempo.

### FR-082 — Comparação entre períodos

**Prioridade:** MUST

O sistema deve permitir comparar indicadores financeiros entre diferentes períodos, como meses consecutivos ou períodos definidos pelo usuário.

### FR-083 — Filtros de relatórios

**Prioridade:** MUST

O sistema deve permitir filtrar relatórios por período, conta, categoria e tipo de movimentação, conforme aplicável.

### FR-084 — Análise de orçamentos

**Prioridade:** MUST

O sistema deve apresentar análises do desempenho dos orçamentos, incluindo limites definidos, valores utilizados e histórico de consumo.

### FR-085 — Análise de metas financeiras

**Prioridade:** MUST

O sistema deve apresentar informações sobre o progresso e o histórico das metas financeiras do usuário.

### FR-086 — Exportação de relatórios em PDF

**Prioridade:** MUST

O sistema deve permitir exportar relatórios financeiros em formato PDF, respeitando os filtros e períodos selecionados.

### FR-087 — Exportação de dados em CSV

**Prioridade:** MUST

O sistema deve permitir exportar dados financeiros em formato CSV, respeitando os filtros e períodos selecionados.

### FR-088 — Consistência dos relatórios

**Prioridade:** MUST

O sistema deve garantir que os indicadores e relatórios sejam calculados a partir dos registros financeiros válidos, respeitando as regras de contabilização de receitas, despesas e transferências.

## 10. Notificações e alertas

### FR-089 — Centro de notificações

**Prioridade:** MUST

O sistema deve disponibilizar um centro de notificações no qual o usuário possa consultar os avisos e alertas recebidos.

### FR-090 — Notificações financeiras

**Prioridade:** MUST

O sistema deve gerar notificações relacionadas a eventos financeiros relevantes, como novas transações, movimentações incomuns e atualizações de orçamento.

### FR-091 — Notificações de metas

**Prioridade:** MUST

O sistema deve notificar o usuário sobre eventos relevantes relacionados às suas metas financeiras, como progresso significativo, proximidade do prazo e conclusão.

### FR-092 — Notificações de Open Finance

**Prioridade:** MUST

O sistema deve notificar o usuário sobre eventos importantes das conexões financeiras, como falhas de sincronização, consentimentos expirados e necessidade de renovação de acesso.

### FR-093 — Notificações de segurança

**Prioridade:** MUST

O sistema deve notificar o usuário sobre eventos relevantes de segurança, como novos acessos e alterações importantes na conta.

### FR-094 — Preferências de notificações

**Prioridade:** MUST

O sistema deve permitir que o usuário personalize as categorias de notificações que deseja receber.

### FR-095 — Configuração de frequência

**Prioridade:** SHOULD

O sistema deve permitir que o usuário configure a frequência de determinados avisos e insights, evitando notificações excessivas.

### FR-096 — Horários de silêncio

**Prioridade:** MUST

O sistema deve permitir que o usuário configure horários nos quais notificações não urgentes não devem ser enviadas.

### FR-097 — Histórico de notificações

**Prioridade:** MUST

O sistema deve manter um histórico das notificações recebidas, permitindo que o usuário consulte avisos anteriores.

### FR-098 — Controle de leitura

**Prioridade:** MUST

O sistema deve permitir que o usuário identifique notificações não lidas e marque notificações como lidas.

### FR-099 — Notificações push

**Prioridade:** MUST

O sistema deve disponibilizar notificações push nos dispositivos autorizados pelo usuário, respeitando suas preferências e permissões.

### FR-100 — Proteção de informações nas notificações

**Prioridade:** MUST

O sistema deve evitar a exposição de informações financeiras sensíveis em notificações exibidas na tela bloqueada do dispositivo.

## 11. Orçaí AI — Assistente financeiro inteligente

### FR-101 — Acesso ao assistente financeiro

**Prioridade:** MUST

O sistema deve disponibilizar uma área própria para interação com o Orçaí AI, permitindo que o usuário converse com seu assistente financeiro.

### FR-102 — Interação por linguagem natural

**Prioridade:** MUST

O assistente deve permitir que o usuário faça perguntas e solicite análises financeiras utilizando linguagem natural.

### FR-103 — Contexto financeiro do usuário

**Prioridade:** MUST

O assistente deve utilizar informações financeiras autorizadas do usuário para contextualizar suas respostas e recomendações.

### FR-104 — Histórico de conversas

**Prioridade:** MUST

O sistema deve manter o histórico de conversas do usuário com o assistente, permitindo consultar interações anteriores.

### FR-105 — Explicação de conceitos financeiros

**Prioridade:** MUST

O assistente deve explicar conceitos financeiros de maneira acessível, ajudando o usuário a compreender melhor sua organização financeira e suas decisões.

### FR-106 — Análise de receitas e despesas

**Prioridade:** MUST

O assistente deve analisar receitas, despesas e movimentações financeiras, identificando padrões e apresentando informações relevantes.

### FR-107 — Comparação de períodos

**Prioridade:** MUST

O assistente deve comparar informações financeiras entre diferentes períodos, destacando variações relevantes e possíveis explicações.

### FR-108 — Identificação de movimentações incomuns

**Prioridade:** MUST

O assistente deve identificar movimentações potencialmente incomuns com base no histórico financeiro disponível, apresentando os motivos que justificam o alerta.

### FR-109 — Recomendações financeiras

**Prioridade:** MUST

O assistente deve apresentar recomendações relacionadas à organização financeira, considerando o contexto e os objetivos do usuário.

### FR-110 — Projeções financeiras

**Prioridade:** SHOULD

Quando disponível no MVP, o assistente poderá apresentar estimativas e projeções financeiras básicas com base nos dados disponíveis, identificando claramente suas premissas, incertezas e limitações. Projeções avançadas não fazem parte do escopo obrigatório do MVP.

### FR-111 — Resumos financeiros

**Prioridade:** MUST

O assistente deve gerar resumos da situação financeira do usuário, destacando informações relevantes sobre receitas, despesas, orçamentos e metas.

### FR-112 — Sugestões de perguntas

**Prioridade:** SHOULD

O sistema deve apresentar sugestões de perguntas e assuntos que ajudem o usuário a explorar suas informações financeiras.

### FR-113 — Insights proativos

**Prioridade:** MUST

O sistema deve permitir que o assistente identifique oportunidades de melhoria, padrões e situações relevantes e apresente insights sem depender exclusivamente de perguntas do usuário.

### FR-114 — Personalização de insights

**Prioridade:** MUST

O sistema deve permitir que o usuário configure o recebimento de insights proativos, incluindo sua ativação, categorias de interesse e frequência.

### FR-115 — Explicabilidade das recomendações

**Prioridade:** MUST

O assistente deve explicar os dados, critérios e fundamentos utilizados em suas análises e recomendações, diferenciando fatos registrados, inferências e estimativas.

### FR-116 — Preparação de ações financeiras

**Prioridade:** MUST

O assistente deve permitir preparar ações relacionadas às funcionalidades do sistema, como registrar uma transação, criar um orçamento ou criar uma meta financeira.

### FR-117 — Revisão e confirmação de ações

**Prioridade:** MUST

Toda ação preparada pelo assistente que altere informações financeiras ou configurações do usuário deve ser apresentada para revisão e exigir confirmação explícita antes de sua execução.

### FR-118 — Autorização e validação de ações

**Prioridade:** MUST

O sistema deve validar as permissões do usuário, os dados recebidos e as regras de negócio no backend antes de executar qualquer ação solicitada pelo assistente.

### FR-119 — Restrição de operações autônomas

**Prioridade:** MUST

O assistente não deve executar ações que alterem informações do usuário sem confirmação explícita, nem realizar pagamentos ou transferências financeiras.

### FR-120 — Acesso controlado aos dados

**Prioridade:** MUST

O assistente deve acessar informações financeiras exclusivamente por meio de mecanismos e operações autorizados pelo backend, sem acesso direto ou irrestrito ao banco de dados.

### FR-121 — Registro de ações executadas

**Prioridade:** MUST

O sistema deve manter registros auditáveis das ações solicitadas, confirmadas e executadas pelo assistente, respeitando as regras de privacidade e proteção de dados.

### FR-122 — Apresentação visual de informações

**Prioridade:** SHOULD

O assistente deve permitir apresentar resultados de análises financeiras por meio de gráficos, indicadores e outros elementos visuais quando isso facilitar a compreensão.

### FR-123 — Tratamento de incertezas e limitações

**Prioridade:** MUST

O assistente deve informar quando não possuir dados suficientes para realizar uma análise confiável, evitando apresentar suposições como informações confirmadas.

## 12. Gerenciamento de transações recorrentes

### FR-124 — Cadastro de recorrência

**Prioridade:** MUST

O sistema deve permitir que o usuário cadastre receitas e despesas recorrentes, informando descrição, valor, categoria, conta relacionada e frequência.

### FR-125 — Configuração de frequência

**Prioridade:** MUST

O sistema deve permitir configurar recorrências com frequência semanal, mensal, anual ou personalizada.

### FR-126 — Definição de período

**Prioridade:** MUST

O sistema deve permitir definir a data de início e, opcionalmente, a data de encerramento de uma recorrência.

### FR-127 — Consulta de recorrências

**Prioridade:** MUST

O sistema deve apresentar as recorrências cadastradas pelo usuário, incluindo frequência, valor, próxima ocorrência e situação atual.

### FR-128 — Próximas ocorrências

**Prioridade:** MUST

O sistema deve calcular e apresentar as próximas ocorrências previstas de cada recorrência.

### FR-129 — Edição de recorrências

**Prioridade:** MUST

O sistema deve permitir que o usuário edite as informações de uma recorrência, respeitando o histórico de ocorrências anteriores.

### FR-130 — Pausa e retomada de recorrências

**Prioridade:** MUST

O sistema deve permitir pausar e retomar recorrências sem perder suas configurações e seu histórico.

### FR-131 — Cancelamento de recorrências

**Prioridade:** MUST

O sistema deve permitir cancelar recorrências, preservando os registros financeiros já realizados.

### FR-132 — Lembretes de ocorrências

**Prioridade:** SHOULD

O sistema deve notificar o usuário sobre ocorrências previstas, respeitando suas preferências de notificações.

### FR-133 — Identificação de padrões recorrentes

**Prioridade:** MUST

O sistema deve analisar transações disponíveis e identificar padrões que possam representar receitas ou despesas recorrentes.

### FR-134 — Sugestão de recorrências

**Prioridade:** MUST

O sistema deve apresentar sugestões de recorrências identificadas, informando os dados utilizados para identificar o padrão.

### FR-135 — Confirmação de recorrências identificadas

**Prioridade:** MUST

O sistema deve exigir a confirmação do usuário antes de cadastrar uma recorrência identificada automaticamente.

### FR-136 — Registro de ocorrências

**Prioridade:** MUST

O sistema deve permitir que o usuário confirme e registre manualmente a realização de cada ocorrência, mantendo o vínculo com sua recorrência de origem. O cadastro de uma recorrência ou a identificação automática de um padrão não deve gerar lançamentos financeiros automaticamente; cada ocorrência deverá ser registrada somente após confirmação explícita do usuário.

### FR-137 — Histórico de ocorrências

**Prioridade:** MUST

O sistema deve manter o histórico das ocorrências registradas, permitindo consultar suas datas, valores e situações.

## 13. Perfil e configurações

### FR-138 — Visualização do perfil

**Prioridade:** MUST

O sistema deve permitir que o usuário consulte suas informações de perfil, incluindo nome e endereço de e-mail.

### FR-139 — Edição do perfil

**Prioridade:** MUST

O sistema deve permitir que o usuário atualize informações pessoais editáveis de seu perfil.

### FR-140 — Preferências de aparência

**Prioridade:** MUST

O sistema deve permitir selecionar entre tema claro, tema escuro e tema automático, seguindo a configuração do dispositivo.

### FR-141 — Preferências de interface

**Prioridade:** SHOULD

O sistema deve permitir que o usuário personalize preferências de apresentação e utilização da interface, quando disponíveis.

### FR-142 — Gerenciamento de dispositivos e sessões

**Prioridade:** MUST

O sistema deve permitir consultar dispositivos e sessões com acesso à conta e encerrar sessões individualmente ou remotamente.

### FR-143 — Gerenciamento de autenticação

**Prioridade:** MUST

O sistema deve permitir que o usuário altere sua senha e gerencie os métodos de autenticação disponíveis para sua conta.

### FR-144 — Autenticação multifator

**Prioridade:** MUST

O sistema deve permitir habilitar mecanismos adicionais de autenticação para aumentar a proteção da conta.

### FR-145 — Preferências de privacidade

**Prioridade:** MUST

O sistema deve disponibilizar informações e controles relacionados ao tratamento de dados pessoais e às permissões concedidas pelo usuário.

### FR-146 — Exportação de dados pessoais

**Prioridade:** MUST

O sistema deve permitir que o usuário solicite a exportação de seus dados pessoais e financeiros em formato estruturado.

### FR-147 — Solicitação de exclusão da conta

**Prioridade:** MUST

O sistema deve permitir que o usuário solicite o encerramento e a exclusão de sua conta, respeitando obrigações legais de retenção e os procedimentos aplicáveis.

### FR-148 — Encerramento de sessão

**Prioridade:** MUST

O sistema deve permitir que o usuário encerre sua sessão atual de maneira segura.

## 14. Navegação e apresentação do MVP

### FR-149 — Pesquisa de transações

**Prioridade:** MUST

O sistema deve permitir que o usuário pesquise transações por informações textuais, como descrição e estabelecimento, respeitando o isolamento de dados e os filtros aplicados.

### FR-150 — Exibição da aba Cartões

**Prioridade:** MUST

O sistema deve apresentar a aba Cartões na navegação principal do aplicativo, permitindo sua visualização sem disponibilizar funcionalidades operacionais de gerenciamento de cartões no MVP.
