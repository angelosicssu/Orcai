# Escopo do MVP — Orçaí

## 1. Objetivo do MVP

O objetivo do MVP do Orçaí é disponibilizar uma plataforma funcional de gestão e inteligência financeira pessoal, permitindo que usuários centralizem suas informações financeiras, organizem suas movimentações, acompanhem seus objetivos e desenvolvam conhecimento sobre suas próprias finanças.

A primeira versão deverá combinar Open Finance, gestão financeira, análise de dados e um assistente financeiro baseado em inteligência artificial.

O MVP deverá validar principalmente três aspectos:

1. **Centralização financeira:** permitir que o usuário reúna informações de diferentes instituições financeiras e contas cadastradas manualmente em um único ambiente.
2. **Gestão e acompanhamento financeiro:** oferecer ferramentas para organizar receitas, despesas, transferências, orçamentos e metas.
3. **Inteligência e educação financeira:** utilizar o Orçaí AI para interpretar informações financeiras, oferecer orientações contextualizadas e ajudar o usuário a desenvolver autonomia financeira.

O MVP será inicialmente desenvolvido como aplicativo mobile para Android e iOS, utilizando uma arquitetura que permita disponibilizar futuramente uma aplicação web compartilhando o mesmo backend.

A primeira versão deverá priorizar segurança, confiabilidade, simplicidade de uso e viabilidade operacional, evitando funcionalidades que aumentem significativamente a complexidade sem contribuir diretamente para a validação da proposta principal do produto.

## 2. Funcionalidades incluídas no MVP

### 2.1. Autenticação e gerenciamento de usuários

- Cadastro de usuários com e-mail e senha.
- Verificação de endereço de e-mail.
- Login e logout.
- Recuperação de senha.
- Autenticação com Google e Apple, quando viável.
- Gerenciamento de sessões e encerramento de sessões ativas.
- Autenticação multifator para reforçar a proteção das contas.
- Proteção dos dados e isolamento das informações de cada usuário.

### 2.2. Open Finance e instituições financeiras

- Conexão com instituições financeiras por meio de um provedor de Open Finance.
- Suporte a múltiplas instituições conectadas simultaneamente.
- Fluxo de consentimento e autorização do usuário.
- Importação de contas, saldos e transações disponibilizados pelo provedor.
- Sincronização periódica e atualização manual quando disponível.
- Exibição da última sincronização e do estado da conexão.
- Gerenciamento e revogação de conexões.
- Tratamento de falhas, novas tentativas e prevenção de transações duplicadas.

A integração deverá utilizar um provedor oficialmente adequado ao serviço, respeitando os requisitos técnicos, comerciais e regulatórios aplicáveis.

### 2.3. Contas financeiras

- Cadastro manual de contas bancárias.
- Cadastro de dinheiro em espécie.
- Associação de contas às instituições financeiras conectadas.
- Visualização de saldos individuais.
- Visualização do saldo consolidado.
- Seleção das contas consideradas no saldo consolidado.
- Edição e exclusão de contas manuais, respeitando a integridade do histórico financeiro.

### 2.4. Transações financeiras

- Registro manual de receitas.
- Registro manual de despesas.
- Registro manual de transferências entre contas.
- Importação de transações por Open Finance.
- Edição e exclusão de lançamentos manuais.
- Classificação por categorias.
- Informações como descrição, valor, data, conta e categoria.
- Histórico de movimentações com filtros e pesquisa.
- Prevenção de duplicidade na importação e no processamento de movimentações.

Transferências entre contas próprias não deverão ser contabilizadas como receitas ou despesas.

### 2.5. Categorias financeiras

- Disponibilização de categorias padrão de receitas e despesas.
- Criação de categorias personalizadas.
- Edição e exclusão de categorias personalizadas.
- Associação de transações às categorias.
- Proteção das categorias padrão contra alterações e exclusão.
- Tratamento de transações vinculadas quando uma categoria personalizada for excluída.

### 2.6. Dashboard e visão financeira

- Exibição do saldo consolidado das contas selecionadas.
- Resumo de receitas e despesas do mês.
- Comparação entre receitas e despesas.
- Visualização de gastos por categoria.
- Acompanhamento de orçamentos e metas.
- Acesso rápido às principais funcionalidades.
- Acesso rápido ao centro de notificações e aos insights relevantes.

### 2.7. Orçamentos e metas financeiras

- Criação de orçamentos mensais por categoria.
- Definição de limites de gastos.
- Acompanhamento do consumo dos orçamentos.
- Alertas de aproximação e ultrapassagem de limites.
- Criação de metas financeiras com valor e prazo.
- Acompanhamento do progresso das metas.
- Orientações e sugestões do Orçaí AI relacionadas aos objetivos.

### 2.8. Relatórios e análises

- Relatório de receitas e despesas.
- Análise de gastos por categoria.
- Evolução financeira ao longo dos meses.
- Comparação entre períodos.
- Desempenho dos orçamentos.
- Progresso das metas financeiras.
- Exportação de relatórios em PDF e CSV.

### 2.9. Transações recorrentes

- Cadastro manual de movimentações recorrentes.
- Definição de frequência, data de início e data de término.
- Visualização dos próximos vencimentos.
- Edição, pausa e cancelamento de recorrências.
- Identificação de possíveis padrões recorrentes nas transações importadas, com sugestão de confirmação pelo usuário.

### 2.10. Notificações

- Central de notificações dentro do aplicativo.
- Notificações sobre transações e movimentações relevantes.
- Alertas de orçamento e metas.
- Avisos sobre problemas de sincronização do Open Finance.
- Notificações relacionadas aos insights do Orçaí AI.
- Histórico de notificações.
- Envio de notificações push para dispositivos autorizados pelo usuário.
- Configuração de categorias e horários de silêncio.
- Cuidados para não expor informações financeiras sensíveis na tela bloqueada.

### 2.11. Orçaí AI — Assistente financeiro inteligente

O assistente deverá oferecer uma experiência conversacional textual, com três papéis integrados:

**Professor**
- Explicar conceitos financeiros de maneira simples.
- Ensinar a interpretar receitas, despesas e movimentações.
- Oferecer aprendizado contextual e orientações educativas.

**Mentor**
- Acompanhar metas e evolução financeira.
- Sugerir melhorias de hábitos.
- Auxiliar na elaboração de planos financeiros realistas.

**Analista**
- Analisar receitas, despesas e padrões financeiros.
- Identificar movimentações incomuns.
- Comparar períodos e identificar tendências.
- Produzir recomendações e, quando viável, estimativas e projeções financeiras básicas, deixando claras suas premissas e limitações.

**Capacidades adicionais**
- Responder perguntas sobre a situação financeira do usuário.
- Apresentar insights proativos e personalizáveis.
- Manter histórico de conversas.
- Preparar ações como criação de orçamentos, metas e lançamentos.
- Solicitar confirmação explícita antes de executar qualquer alteração.
- Explicar os dados e critérios que fundamentam suas recomendações.

A IA não terá acesso irrestrito ao banco de dados e não poderá executar pagamentos, transferências ou movimentações de dinheiro.

### 2.12. Perfil e configurações

- Visualização e edição de informações básicas do perfil.
- Configuração de preferências do aplicativo.
- Seleção entre tema claro, escuro e automático.
- Configurações de notificações.
- Gerenciamento de sessões.
- Gerenciamento de conexões Open Finance.
- Solicitação de exportação e exclusão da conta, respeitando os requisitos legais e de retenção aplicáveis.

### 2.13. Interface e navegação

- Aplicativo mobile para Android e iOS.
- Interface adaptável a diferentes tamanhos de tela.
- Navegação principal com Início, Transações, Cartões, Orçamentos e Orçaí AI.
- Atalho para registrar receitas, despesas e transferências.
- Aba Cartões visível, mas sem funcionalidades operacionais no MVP.
- Experiência minimalista, acessível e consistente com a identidade visual do Orçaí.

## 3. Funcionalidades fora do MVP

As funcionalidades abaixo fazem parte da visão de evolução do Orçaí, mas não serão implementadas na primeira versão.

### 3.1. Gestão avançada de cartões de crédito

- Cadastro e gerenciamento operacional de cartões de crédito.
- Acompanhamento de limites disponíveis.
- Controle de faturas e vencimentos.
- Pagamento e gerenciamento de faturas.
- Compras parceladas e acompanhamento de parcelas.
- Análises específicas de gastos com cartões.

A aba Cartões permanecerá visível na navegação, mas sem funcionalidades operacionais no MVP.

### 3.2. Aplicação web

- Disponibilização de uma interface web completa.
- Dashboard financeiro para desktop.
- Experiência administrativa e relatórios avançados na web.

A arquitetura deverá permitir a evolução para web sem exigir a reconstrução do backend.

### 3.3. Assistente por voz

- Interação com o Orçaí AI por comandos de voz.
- Respostas faladas.
- Conversas por áudio em tempo real.

O assistente será inicialmente textual.

### 3.4. Investimentos

- Acompanhamento de carteiras de investimentos.
- Integração com plataformas de investimento.
- Análise de rentabilidade.
- Recomendações e planejamento de investimentos.

### 3.5. Automação financeira avançada

- Execução automática de movimentações financeiras.
- Pagamentos e transferências iniciados pela inteligência artificial.
- Automatizações que alterem dados financeiros sem confirmação do usuário.

### 3.6. Funcionamento offline completo

- Registro e sincronização de movimentações sem conexão com a internet.
- Operação completa das funcionalidades financeiras offline.
- Sincronização bidirecional avançada após reconexão.

O MVP priorizará uma experiência online, com tratamento adequado de falhas de conexão.

### 3.7. Funcionalidades avançadas de inteligência artificial

- Modelos de aprendizado de máquina próprios e personalizados por usuário.
- Previsões financeiras altamente sofisticadas.
- Automação de decisões financeiras.
- Jornadas educativas extensas e personalizadas.
- Interação multimodal avançada.

O MVP priorizará análises confiáveis, explicáveis e proporcionais aos dados disponíveis.

### 3.8. Funcionalidades sociais e colaborativas

- Compartilhamento de contas financeiras entre usuários.
- Gestão financeira familiar colaborativa.
- Contas compartilhadas.
- Recursos sociais e comunidades de educação financeira.

## 4. Prioridades de desenvolvimento

O desenvolvimento do MVP será organizado em cinco fases de prioridade, respeitando dependências técnicas e riscos do produto.

### P0 — Fundação e validação de viabilidade

- Definição da arquitetura inicial.
- Configuração da infraestrutura de desenvolvimento.
- Modelagem inicial do banco de dados.
- Implementação da autenticação e autorização.
- Definição das estratégias de segurança e proteção de dados.
- Configuração de testes automatizados e integração contínua.
- Pesquisa e validação técnica, comercial e regulatória dos provedores de Open Finance.

### P1 — Núcleo financeiro

- Integração com o provedor de Open Finance.
- Gerenciamento de instituições e contas.
- Importação e sincronização de transações.
- Cadastro e gerenciamento de transações manuais.
- Categorias financeiras.
- Garantia de integridade e prevenção de duplicidades.

### P2 — Gestão financeira

- Dashboard principal.
- Orçamentos e metas.
- Transações recorrentes.
- Relatórios e análises.
- Sistema de notificações.
- Configurações e preferências do usuário.

### P3 — Inteligência financeira

- Implementação do assistente Orçaí AI.
- Análises financeiras contextualizadas.
- Educação financeira integrada.
- Identificação de padrões e movimentações incomuns.
- Insights proativos.
- Preparação e execução de ações mediante confirmação.

### P4 — Preparação para lançamento

- Testes abrangentes e correção de problemas.
- Homologação das integrações externas.
- Avaliação de segurança e privacidade.
- Configuração de monitoramento e observabilidade.
- Validação dos processos de backup e restauração.
- Preparação da publicação nas lojas.
- Avaliação da sustentabilidade operacional e financeira.

## 5. Critérios de aceitação do MVP

O MVP do Orçaí será considerado pronto para lançamento quando atender aos seguintes critérios:

### 5.1. Autenticação e segurança

- Usuários conseguem criar contas, autenticar-se e recuperar o acesso.
- Cada usuário acessa exclusivamente seus próprios dados financeiros.
- As operações protegidas possuem autenticação e autorização verificadas no backend.
- Informações sensíveis são protegidas durante o armazenamento e a transmissão.
- Sessões podem ser encerradas com segurança.
- Os fluxos críticos possuem testes automatizados.
- A autenticação multifator pode ser habilitada e utilizada pelo usuário.
- Não existem vulnerabilidades críticas ou altas conhecidas sem tratamento ou mitigação aprovada.

### 5.2. Open Finance

- O usuário consegue conectar uma instituição financeira por meio do provedor contratado e homologado.
- O fluxo de consentimento é transparente e autorizado pelo usuário.
- É possível conectar múltiplas instituições simultaneamente.
- Contas, saldos e transações disponibilizados pelo provedor são importados corretamente.
- A sincronização apresenta seu estado e a data da última atualização.
- Falhas de conexão e sincronização são tratadas sem comprometer a integridade dos dados.
- A revogação do consentimento é respeitada.
- A importação não gera movimentações duplicadas.

### 5.3. Gestão financeira

- O usuário consegue cadastrar contas manuais e dinheiro em espécie.
- É possível registrar, consultar, editar e excluir lançamentos manuais.
- O usuário consegue pesquisar transações por descrição ou estabelecimento e combinar a pesquisa com os filtros disponíveis.
- Receitas, despesas e transferências são contabilizadas corretamente.
- Ocorrências recorrentes somente são registradas como movimentações financeiras após confirmação explícita do usuário.
- Transferências entre contas próprias não alteram indevidamente os totais de receitas e despesas.
- Categorias padrão e personalizadas funcionam conforme as regras definidas.
- Os saldos e totais apresentados são consistentes com as movimentações registradas.

### 5.4. Dashboard, orçamentos e metas

- O dashboard apresenta informações financeiras consistentes.
- Receitas e despesas são exibidas nos períodos corretos.
- Os gráficos representam os dados efetivamente registrados.
- Orçamentos acompanham corretamente os gastos por categoria.
- Metas apresentam progresso calculado corretamente.
- Alertas são apresentados conforme as condições configuradas.

### 5.5. Relatórios e notificações

- Os relatórios apresentam informações coerentes com o histórico financeiro.
- Filtros e comparações de períodos funcionam corretamente.
- Exportações em PDF e CSV geram arquivos válidos.
- Notificações são apresentadas conforme as preferências do usuário.
- Notificações push respeitam as permissões concedidas pelo usuário e os horários de silêncio configurados.
- Informações financeiras sensíveis não são expostas indevidamente nas notificações.

### 5.6. Orçaí AI

- O assistente consegue responder perguntas utilizando informações financeiras autorizadas do usuário.
- As análises e os cálculos financeiros são baseados em dados confiáveis.
- As respostas distinguem informações confirmadas, estimativas e previsões.
- O assistente explica os fundamentos de suas recomendações.
- Insights proativos respeitam as preferências de configuração.
- Ações preparadas pelo assistente exigem revisão e confirmação explícita.
- A execução de ações passa por validações e autorização no backend.
- O assistente não possui acesso irrestrito ao banco de dados nem executa pagamentos ou transferências.

### 5.7. Experiência do usuário

- O aplicativo funciona nos ambientes Android e iOS suportados.
- A navegação principal está funcional e consistente, incluindo a aba Cartões como placeholder sem funcionalidades operacionais.
- As principais operações possuem estados de carregamento, sucesso e erro.
- Falhas de conexão não provocam perda ou duplicação de movimentações.
- A interface respeita os temas claro, escuro e automático.
- Os principais fluxos podem ser utilizados de maneira intuitiva e acessível.

### 5.8. Qualidade e operação

- Os módulos críticos possuem testes unitários e de integração.
- Os principais fluxos do usuário possuem testes de ponta a ponta.
- Não existem erros críticos conhecidos nos fluxos essenciais.
- Logs e monitoramento permitem identificar falhas operacionais sem expor dados sensíveis.
- Existem procedimentos de backup e restauração testados.
- Os requisitos de privacidade, proteção de dados e obrigações legais aplicáveis foram avaliados.
- Os serviços externos necessários estão contratados, configurados e homologados para produção.
- Os custos operacionais e a capacidade de manutenção do produto são conhecidos e sustentáveis para o lançamento.

### 5.9. Condição final de lançamento

O Orçaí somente será disponibilizado para usuários reais quando os critérios críticos de segurança, integridade financeira, Open Finance, privacidade e operação estiverem atendidos.

Funcionalidades secundárias poderão ter limitações documentadas, desde que isso não comprometa a segurança, a confiabilidade ou a proposta principal do produto.