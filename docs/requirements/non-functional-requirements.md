# Requisitos Não Funcionais — Orçaí

## 1. Introdução

Este documento define os requisitos não funcionais do Orçaí, estabelecendo critérios de qualidade, segurança, confiabilidade, desempenho e operação que devem ser atendidos pelo sistema.

Enquanto os requisitos funcionais descrevem o que o sistema deve fazer, os requisitos não funcionais estabelecem como ele deve funcionar e quais condições devem ser respeitadas durante sua operação.

Os requisitos deste documento devem orientar as decisões de arquitetura, implementação, testes, implantação e manutenção do Orçaí.

### 1.1. Convenções

Cada requisito recebe um identificador único no formato `NFR-XXX`.

As prioridades utilizadas são:

- **MUST:** requisito obrigatório para o escopo definido.
- **SHOULD:** requisito importante, cuja implementação pode depender de viabilidade técnica ou operacional.
- **COULD:** melhoria desejável, sem obrigatoriedade para o MVP.

## 2. Segurança e Controle de Acesso

### NFR-001 — Comunicação segura

**Prioridade:** MUST

Toda comunicação entre os clientes, a API e os serviços externos deve utilizar canais e protocolos seguros, incluindo HTTPS com TLS para comunicação web e mecanismos equivalentes adequados às integrações utilizadas, protegendo os dados contra interceptação e manipulação durante a transmissão.

### NFR-002 — Armazenamento seguro de credenciais

**Prioridade:** MUST

Senhas de usuários nunca devem ser armazenadas em texto puro ou protegidas por criptografia reversível. O sistema deve utilizar algoritmos específicos para hash de senhas, com parâmetros de custo apropriados e mecanismos de proteção contra ataques de força bruta.

### NFR-003 — Proteção de segredos e tokens

**Prioridade:** MUST

Tokens de autenticação, credenciais de integração, chaves de API e outros segredos devem ser armazenados e manipulados de maneira segura, evitando exposição em código-fonte, logs, respostas da API ou armazenamento inadequado no cliente. Segredos do backend devem utilizar mecanismos apropriados de gerenciamento de segredos, enquanto credenciais mantidas no dispositivo devem utilizar os recursos seguros disponibilizados pelo sistema operacional.

### NFR-004 — Autorização no backend

**Prioridade:** MUST

Toda operação que acesse ou modifique dados protegidos deve validar as permissões do usuário no backend. A aplicação cliente não deve ser considerada uma fonte confiável de autorização.

### NFR-005 — Isolamento de dados entre usuários

**Prioridade:** MUST

O sistema deve garantir que cada usuário tenha acesso exclusivamente aos seus próprios dados e aos recursos explicitamente compartilhados ou autorizados.

### NFR-006 — Proteção contra acesso não autorizado

**Prioridade:** MUST

O sistema deve implementar mecanismos de proteção contra tentativas de autenticação indevidas, abuso de endpoints e acessos não autorizados, considerando limitação de requisições, monitoramento e bloqueios proporcionais ao risco.

### NFR-007 — Proteção de dados sensíveis

**Prioridade:** MUST

Dados pessoais e financeiros devem receber proteção compatível com seu nível de sensibilidade, incluindo controles de acesso, armazenamento seguro e exposição mínima durante o processamento.

### NFR-008 — Gerenciamento seguro de sessões

**Prioridade:** MUST

As sessões e os mecanismos de autenticação devem possuir controles adequados de validade, renovação, encerramento e revogação, reduzindo o risco de utilização indevida de sessões comprometidas.

### NFR-009 — Auditoria de operações sensíveis

**Prioridade:** MUST

O sistema deve registrar eventos relevantes de segurança e operações sensíveis, permitindo rastreabilidade e investigação de incidentes sem armazenar senhas, tokens ou dados financeiros desnecessários.

### NFR-010 — Princípio do menor privilégio

**Prioridade:** MUST

Usuários, componentes internos e integrações devem possuir somente as permissões necessárias para executar suas responsabilidades, evitando privilégios excessivos.

### NFR-011 — Proteção de dados armazenados

**Prioridade:** MUST

Dados pessoais e financeiros armazenados devem possuir proteção contra acesso indevido. A política de proteção em repouso deve contemplar bancos de dados, backups e arquivos que contenham dados sensíveis, incluindo criptografia e gerenciamento seguro das respectivas chaves, conforme os riscos e a arquitetura definidos.

## 3. Privacidade e Proteção de Dados

### NFR-012 — Conformidade com a LGPD

**Prioridade:** MUST

O sistema deve ser desenvolvido e operado em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD), respeitando os princípios, direitos dos titulares e obrigações aplicáveis ao tratamento de dados pessoais.

### NFR-013 — Minimização de dados

**Prioridade:** MUST

O sistema deve coletar e processar somente os dados pessoais e financeiros necessários para fornecer suas funcionalidades, evitando coleta e armazenamento excessivos.

### NFR-014 — Transparência no tratamento de dados

**Prioridade:** MUST

O sistema deve informar de maneira clara quais dados são coletados, para quais finalidades são utilizados, como são armazenados e com quais serviços ou terceiros podem ser compartilhados.

### NFR-015 — Gerenciamento de consentimentos

**Prioridade:** MUST

O sistema deve permitir que o usuário consulte e gerencie os consentimentos relacionados ao tratamento de seus dados e às integrações com instituições financeiras, respeitando os requisitos legais e regulatórios aplicáveis.

### NFR-016 — Retenção e exclusão de dados

**Prioridade:** MUST

O sistema deve possuir políticas de retenção e exclusão de dados, considerando as finalidades do tratamento, solicitações dos titulares, obrigações legais e regulatórias e necessidades legítimas de auditoria.

### NFR-017 — Controle de acesso aos dados pessoais

**Prioridade:** MUST

O acesso a dados pessoais e financeiros deve ser limitado a pessoas e componentes autorizados, de acordo com suas responsabilidades e necessidades operacionais.

### NFR-018 — Proteção de dados utilizados pela IA

**Prioridade:** MUST

O processamento de informações pessoais e financeiras pelo assistente de IA deve respeitar as permissões do usuário, as finalidades autorizadas e os controles de privacidade do sistema.

Dados enviados a provedores externos de IA devem ser limitados ao necessário, considerando as garantias contratuais, políticas de retenção e condições de utilização desses serviços.

### NFR-019 — Revogação de consentimentos

**Prioridade:** MUST

A revogação de consentimentos e autorizações deve interromper os tratamentos e acessos correspondentes, respeitando os prazos e obrigações legais aplicáveis.

## 4. Integridade e Consistência dos Dados

### NFR-020 — Consistência das operações financeiras

**Prioridade:** MUST

O sistema deve garantir que operações financeiras sejam processadas de maneira consistente, preservando a integridade dos registros e evitando estados parcialmente atualizados.

### NFR-021 — Integridade transacional

**Prioridade:** MUST

Operações que envolvam múltiplas alterações relacionadas devem utilizar mecanismos transacionais apropriados, garantindo que todas as alterações sejam concluídas com sucesso ou revertidas em caso de falha.

### NFR-022 — Prevenção de duplicidade

**Prioridade:** MUST

O sistema deve implementar mecanismos de identificação e prevenção de registros duplicados, especialmente durante importações e sincronizações de transações provenientes do Open Finance.

### NFR-023 — Idempotência de operações

**Prioridade:** MUST

Operações que possam ser repetidas devido a falhas de comunicação, novas tentativas ou reprocessamentos devem possuir mecanismos de idempotência, evitando efeitos financeiros duplicados.

### NFR-024 — Rastreabilidade de alterações financeiras

**Prioridade:** MUST

O sistema deve manter informações suficientes para rastrear alterações relevantes nos registros financeiros, identificando sua origem e preservando o histórico necessário para auditoria.

### NFR-025 — Preservação dos dados de origem

**Prioridade:** MUST

Informações financeiras importadas de instituições externas devem preservar sua origem e os dados originais recebidos, permitindo enriquecimentos internos sem comprometer a integridade das informações fornecidas pela instituição.

### NFR-026 — Precisão dos valores monetários

**Prioridade:** MUST

O sistema deve utilizar representações numéricas apropriadas para valores monetários, evitando erros de precisão decorrentes de operações com ponto flutuante inadequado.

### NFR-027 — Consistência entre saldos e transações

**Prioridade:** MUST

O sistema deve preservar a consistência entre os registros financeiros e os saldos apresentados, considerando a origem dos dados, atualizações externas, lançamentos manuais e transferências.

### NFR-028 — Tratamento seguro de falhas

**Prioridade:** MUST

Falhas durante operações financeiras não devem resultar em perda silenciosa de informações, duplicidade de registros ou estados inconsistentes. O sistema deve permitir identificar e tratar operações que não tenham sido concluídas corretamente.

## 5. Desempenho e Escalabilidade

### NFR-029 — Tempo de resposta

**Prioridade:** MUST

O sistema deve atender a metas de desempenho definidas para as principais operações, considerando os tempos de resposta percebidos pelo usuário, o volume de dados processados e as condições de utilização. As metas devem ser documentadas e verificadas por meio de testes de desempenho antes da disponibilização para usuários reais.

### NFR-030 — Eficiência no processamento

**Prioridade:** MUST

O sistema deve utilizar recursos computacionais de maneira eficiente, evitando processamento desnecessário, consultas ineficientes e operações que comprometam o desempenho geral da aplicação.

### NFR-031 — Processamento de operações demoradas

**Prioridade:** MUST

Operações que possam levar tempo significativo, como sincronizações financeiras, geração de relatórios e processamento de análises por IA, devem ser executadas de maneira que não bloqueiem desnecessariamente a utilização das demais funcionalidades.

### NFR-032 — Escalabilidade da aplicação

**Prioridade:** SHOULD

A arquitetura deve permitir aumentar a capacidade de processamento e atendimento de usuários conforme o crescimento da utilização do Orçaí, sem exigir uma reestruturação completa do sistema.

### NFR-033 — Eficiência das consultas e do acesso aos dados

**Prioridade:** MUST

O sistema deve utilizar estratégias adequadas de consulta, indexação e acesso ao banco de dados, evitando operações desnecessariamente custosas e degradação de desempenho.

### NFR-034 — Controle de consumo de recursos

**Prioridade:** MUST

O sistema deve monitorar e controlar o consumo de recursos computacionais e serviços externos, permitindo identificar desperdícios, limitações e riscos de custos operacionais excessivos.

### NFR-035 — Processamento concorrente

**Prioridade:** MUST

O sistema deve tratar corretamente operações simultâneas, preservando a integridade dos dados e evitando conflitos, condições de corrida e atualizações inconsistentes.

## 6. Disponibilidade e Recuperação

### NFR-036 — Disponibilidade dos serviços

**Prioridade:** MUST

Os serviços essenciais do Orçaí devem possuir mecanismos que favoreçam sua disponibilidade e reduzam interrupções durante a utilização da aplicação. Antes do lançamento para usuários reais, devem ser definidas e documentadas metas de disponibilidade compatíveis com a infraestrutura, os serviços contratados e a criticidade das funcionalidades.

### NFR-037 — Recuperação após falhas

**Prioridade:** MUST

O sistema deve possuir mecanismos para recuperar suas operações após falhas de aplicação, infraestrutura ou serviços externos, preservando a integridade dos dados.

### NFR-038 — Resiliência a falhas de serviços externos

**Prioridade:** MUST

A indisponibilidade ou instabilidade de serviços externos, incluindo provedores de Open Finance e IA, não deve comprometer desnecessariamente as funcionalidades independentes dessas integrações.

### NFR-039 — Continuidade das operações

**Prioridade:** MUST

O sistema deve permitir que funcionalidades não dependentes de serviços indisponíveis continuem operando sempre que tecnicamente possível, comunicando claramente eventuais limitações ao usuário.

### NFR-040 — Backup dos dados

**Prioridade:** MUST

O sistema deve possuir uma política documentada de backup dos dados e configurações essenciais, definindo frequência, retenção, localização, proteção contra acesso não autorizado e medidas para reduzir riscos de perda ou corrupção.

### NFR-041 — Restauração de backups

**Prioridade:** MUST

O sistema deve permitir restaurar dados a partir de backups válidos, com procedimentos documentados e testes periódicos de recuperação. Os testes devem verificar a integridade dos dados restaurados e o cumprimento dos objetivos de recuperação definidos para o serviço.

### NFR-042 — Monitoramento de disponibilidade

**Prioridade:** MUST

O sistema deve monitorar a disponibilidade de seus componentes essenciais e identificar falhas que possam comprometer a utilização das funcionalidades.

### NFR-043 — Comunicação de falhas ao usuário

**Prioridade:** MUST

O sistema deve informar de maneira clara quando funcionalidades estiverem indisponíveis, sincronizações falharem ou dados apresentados estiverem desatualizados. Quando aplicável, deve apresentar o horário da última atualização bem-sucedida e evitar transmitir uma falsa percepção de que os dados estão atualizados.

## 7. Manutenibilidade e Qualidade do Código

### NFR-044 — Organização e modularidade

**Prioridade:** MUST

O sistema deve possuir uma organização interna clara e modular, permitindo que funcionalidades sejam desenvolvidas, testadas e modificadas com baixo acoplamento entre componentes.

### NFR-045 — Padronização do código

**Prioridade:** MUST

O código-fonte deve seguir padrões consistentes de nomenclatura, organização, formatação e documentação, facilitando sua leitura e manutenção.

### NFR-046 — Testabilidade

**Prioridade:** MUST

A arquitetura e a implementação devem permitir a realização de testes automatizados em diferentes níveis, incluindo testes unitários, de integração e de ponta a ponta, conforme a natureza das funcionalidades.

### NFR-047 — Prevenção de regressões

**Prioridade:** MUST

Alterações no sistema devem ser acompanhadas por verificações automatizadas capazes de identificar regressões em funcionalidades existentes.

### NFR-048 — Documentação técnica

**Prioridade:** MUST

O projeto deve manter documentação técnica suficiente e atualizada para explicar sua arquitetura, decisões relevantes, integrações, configurações e procedimentos de desenvolvimento e operação.

### NFR-049 — Evolução tecnológica

**Prioridade:** SHOULD

A estrutura do sistema deve permitir a evolução de tecnologias, bibliotecas e integrações, reduzindo dependências desnecessárias e evitando acoplamento excessivo a fornecedores específicos.

### NFR-050 — Revisão e análise estática

**Prioridade:** MUST

O processo de desenvolvimento deve incluir mecanismos automatizados de análise estática e verificação de qualidade, identificando problemas de código, possíveis vulnerabilidades e violações de padrões definidos pelo projeto.

### NFR-051 — Separação de responsabilidades

**Prioridade:** MUST

Os componentes do sistema devem possuir responsabilidades bem definidas, evitando concentração excessiva de regras de negócio, acesso a dados e comunicação com serviços externos em componentes inadequados.

## 8. Usabilidade e Acessibilidade

### NFR-052 — Facilidade de utilização

**Prioridade:** MUST

A interface deve permitir que usuários compreendam e utilizem as funcionalidades principais sem exigir conhecimentos técnicos ou financeiros avançados.

### NFR-053 — Consistência da interface

**Prioridade:** MUST

Os elementos visuais, componentes, interações e padrões de navegação devem manter consistência entre as diferentes telas e funcionalidades da aplicação.

### NFR-054 — Feedback das operações

**Prioridade:** MUST

O sistema deve fornecer feedback claro sobre ações realizadas, operações em andamento, conclusões, falhas e situações que exijam atenção do usuário.

### NFR-055 — Prevenção de erros de utilização

**Prioridade:** MUST

A interface deve adotar mecanismos para prevenir erros comuns de utilização, incluindo validações, confirmações para operações sensíveis e mensagens de orientação compreensíveis.

### NFR-056 — Acessibilidade da interface

**Prioridade:** MUST

A aplicação deve seguir boas práticas de acessibilidade, utilizando WCAG 2.2 nível AA como referência para conteúdos e interfaces aplicáveis, complementadas pelas diretrizes de acessibilidade das plataformas móveis. Devem ser considerados contraste, legibilidade, navegação por tecnologias assistivas, identificação de componentes e áreas de interação adequadas.

### NFR-057 — Adaptação a diferentes dispositivos

**Prioridade:** MUST

A interface deve funcionar adequadamente em diferentes tamanhos de tela e dispositivos suportados, preservando legibilidade, organização e acesso às funcionalidades.

### NFR-058 — Personalização visual

**Prioridade:** MUST

A aplicação deve permitir preferências visuais, incluindo temas claro, escuro e automático, mantendo consistência e legibilidade em todas as opções.

### NFR-059 — Clareza das informações financeiras

**Prioridade:** MUST

Valores, indicadores, gráficos e relatórios devem ser apresentados de maneira clara e compreensível, evitando ambiguidades e facilitando a interpretação das informações financeiras.

### NFR-060 — Proteção visual de informações sensíveis

**Prioridade:** MUST

A interface deve evitar a exposição desnecessária de informações financeiras e pessoais, especialmente em notificações, telas de bloqueio e contextos nos quais terceiros possam visualizar o dispositivo.

### NFR-061 — Linguagem acessível

**Prioridade:** MUST

Mensagens, orientações e explicações apresentadas pelo sistema devem utilizar linguagem clara e adequada ao público-alvo, explicando termos financeiros ou técnicos quando necessário.

## 9. Compatibilidade e Interoperabilidade

### NFR-062 — Compatibilidade com plataformas suportadas

**Prioridade:** MUST

O aplicativo deve funcionar corretamente nas versões mínimas de Android e iOS definidas e documentadas pelo projeto, respeitando as limitações técnicas das plataformas e verificando a compatibilidade antes de cada lançamento.

### NFR-063 — Compatibilidade entre versões

**Prioridade:** MUST

Atualizações do aplicativo e do backend devem preservar a compatibilidade necessária para evitar interrupções indevidas na comunicação entre versões suportadas dos clientes e da API.

### NFR-064 — Padronização das interfaces de integração

**Prioridade:** MUST

As integrações com serviços externos devem utilizar interfaces e contratos bem definidos, documentados e validados, reduzindo dependências de implementações específicas de fornecedores.

### NFR-065 — Tratamento de formatos de dados externos

**Prioridade:** MUST

O sistema deve validar, normalizar e tratar adequadamente os formatos de dados recebidos de instituições financeiras e outros serviços externos, considerando diferenças de estrutura, representação e disponibilidade de informações.

### NFR-066 — Isolamento de integrações externas

**Prioridade:** MUST

Falhas, alterações ou substituições de fornecedores externos devem ser tratadas de maneira isolada, reduzindo seu impacto sobre as regras de negócio e demais componentes do sistema.

### NFR-067 — Evolução das integrações

**Prioridade:** SHOULD

A arquitetura deve permitir adicionar, atualizar ou substituir integrações externas sem exigir alterações generalizadas nas funcionalidades que dependem delas.

## 10. Observabilidade e Operação

### NFR-068 — Registro estruturado de eventos

**Prioridade:** MUST

O sistema deve produzir registros estruturados de eventos relevantes para facilitar a identificação de falhas, análise de comportamento e investigação de incidentes.

### NFR-069 — Monitoramento de métricas

**Prioridade:** MUST

O sistema deve disponibilizar métricas que permitam acompanhar o desempenho, consumo de recursos, disponibilidade e comportamento dos componentes essenciais.

### NFR-070 — Identificação e rastreamento de requisições

**Prioridade:** MUST

O sistema deve permitir correlacionar requisições e operações relacionadas entre seus componentes, facilitando a investigação de falhas e comportamentos inesperados.

### NFR-071 — Alertas operacionais

**Prioridade:** SHOULD

O sistema deve possuir mecanismos de alerta para situações relevantes, como indisponibilidade de serviços, falhas recorrentes, consumo excessivo de recursos e possíveis incidentes de segurança.

### NFR-072 — Verificação de integridade dos serviços

**Prioridade:** MUST

Os componentes essenciais devem disponibilizar mecanismos apropriados para verificar sua condição operacional e identificar situações que impeçam seu funcionamento correto.

### NFR-073 — Gestão de incidentes

**Prioridade:** MUST

O projeto deve possuir procedimentos documentados para identificar, investigar, tratar e registrar incidentes operacionais e de segurança, considerando sua gravidade e impacto.

### NFR-074 — Proteção de registros operacionais

**Prioridade:** MUST

Logs, métricas e informações de diagnóstico devem ser protegidos contra acesso não autorizado e não devem expor credenciais, tokens ou informações pessoais e financeiras desnecessárias.

## 11. Confiabilidade e Governança da Inteligência Artificial

### NFR-075 — Transparência das respostas da IA

**Prioridade:** MUST

O assistente deve distinguir informações obtidas dos dados financeiros do usuário, interpretações, estimativas, previsões e recomendações, evitando apresentar inferências como fatos confirmados.

### NFR-076 — Fundamentação das análises financeiras

**Prioridade:** MUST

As análises e recomendações financeiras devem utilizar informações disponíveis e relevantes para o contexto do usuário, permitindo identificar os dados e critérios que fundamentaram suas conclusões quando aplicável.

### NFR-077 — Precisão dos cálculos financeiros

**Prioridade:** MUST

Cálculos financeiros, indicadores, agregações e validações que exijam precisão devem ser realizados por mecanismos determinísticos, não dependendo exclusivamente da geração de respostas de modelos de linguagem.

### NFR-078 — Tratamento de incertezas

**Prioridade:** MUST

Quando não possuir informações suficientes ou confiáveis para responder, o assistente deve reconhecer suas limitações, solicitar esclarecimentos quando necessário ou informar que não é possível concluir a análise.

### NFR-079 — Isolamento e autorização das ferramentas da IA

**Prioridade:** MUST

As ferramentas disponibilizadas ao assistente devem possuir permissões restritas, validar as autorizações no backend e impedir o acesso a informações ou operações fora do contexto permitido ao usuário.

### NFR-080 — Controle de execução de ações pela IA

**Prioridade:** MUST

A execução de operações que alterem informações financeiras ou configurações do usuário deve exigir confirmação explícita, validação e autorização do backend, mantendo os limites definidos para o assistente.

### NFR-081 — Controle de consumo dos serviços de IA

**Prioridade:** MUST

O processamento de solicitações de IA deve possuir mecanismos de controle de consumo, limitação de requisições e acompanhamento de custos, evitando utilização descontrolada de recursos e serviços externos.

### NFR-082 — Substituição e evolução dos provedores de IA

**Prioridade:** SHOULD

A arquitetura deve permitir avaliar, atualizar ou substituir provedores e modelos de IA com impacto limitado sobre as funcionalidades e regras de negócio do Orçaí.

## 12. Implantação e Configuração

### NFR-083 — Separação de ambientes

**Prioridade:** MUST

O projeto deve manter ambientes separados para desenvolvimento, testes e produção, evitando compartilhamento inadequado de dados, credenciais e configurações.

### NFR-084 — Gerenciamento de configurações

**Prioridade:** MUST

As configurações da aplicação devem ser gerenciadas de maneira centralizada e segura, evitando valores sensíveis ou específicos de ambiente diretamente incorporados ao código-fonte.

### NFR-085 — Reprodutibilidade dos ambientes

**Prioridade:** MUST

O projeto deve possuir procedimentos e configurações que permitam reproduzir os ambientes necessários ao desenvolvimento, testes e implantação de maneira consistente.

### NFR-086 — Controle de alterações no banco de dados

**Prioridade:** MUST

Alterações na estrutura do banco de dados devem ser versionadas, rastreáveis e executadas por mecanismos controlados de migração, considerando a integridade e compatibilidade dos dados existentes.

### NFR-087 — Verificações antes da implantação

**Prioridade:** MUST

O processo de implantação deve incluir verificações automatizadas adequadas, incluindo testes, validações de configuração e verificações de qualidade e segurança compatíveis com o ambiente de destino.

### NFR-088 — Reversibilidade de implantações

**Prioridade:** MUST

O processo de implantação deve possuir uma estratégia documentada de recuperação quando uma atualização comprometer o funcionamento do sistema. A estratégia pode envolver reversão, correção para frente ou restauração controlada, considerando os riscos e a compatibilidade das alterações realizadas.

### NFR-089 — Proteção contra manipulação das entradas da IA

**Prioridade:** MUST

O sistema deve tratar entradas fornecidas ao assistente, incluindo mensagens do usuário, documentos e dados provenientes de fontes externas, como conteúdo potencialmente não confiável. Deve implementar controles para reduzir riscos de prompt injection e outras tentativas de manipular o comportamento do assistente, suas instruções ou suas ferramentas. Instruções encontradas em conteúdos externos não devem substituir as políticas e permissões definidas pelo sistema. Os argumentos e operações solicitados pela IA devem ser validados no backend antes de qualquer execução.

### NFR-090 — Avaliação e testes da IA

**Prioridade:** MUST

O projeto deve manter avaliações e testes reproduzíveis para os principais casos de uso do assistente, incluindo qualidade e fundamentação das respostas, precisão de informações financeiras, respeito às permissões, segurança das ferramentas e tratamento de solicitações inadequadas ou sem informações suficientes. Alterações relevantes em modelos, prompts, ferramentas ou fluxos da IA devem ser avaliadas para identificar regressões antes de serem disponibilizadas aos usuários.

### NFR-091 — Validação das saídas da IA

**Prioridade:** MUST

As saídas produzidas por modelos de IA não devem ser consideradas confiáveis automaticamente. Dados estruturados, argumentos de ferramentas e solicitações de alteração devem ser validados quanto ao formato, aos valores permitidos, ao contexto do usuário, às regras de negócio e às autorizações no backend antes de serem utilizados ou executados.
