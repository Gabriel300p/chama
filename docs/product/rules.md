# Regras, hipóteses e decisões — Chama

## 1. Origem e convenções

Fonte: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado em 12/11/2026, especialmente as seções 2, 3, 7, 8 e 9.

- **Regra fixa:** exigência explícita do briefing, preservada na implementação.
- **Pendência:** assunto sem definição suficiente no briefing.
- **Proposta:** alternativa documentada para discussão; ainda não é uma decisão nem um requisito obrigatório.
- **Decisão adotada:** escolha registrada durante a construção, com justificativa e impactos.

Este documento é atualizado durante o trabalho. O conteúdo inicial veio do briefing; as decisões da primeira versão estão na seção 5, preservando as propostas e o histórico originais.

## 2. Regras de negócio fixas

Os identificadores originais foram preservados. As descrições abaixo sintetizam as regras da seção 8 do PDF.

| ID | Regra | Consequência para o produto |
| --- | --- | --- |
| RN01 | O código do pedido é uma referência livre, sem consulta ou validação de existência em base. | Não exigir pedido previamente cadastrado nem usar sua existência como condição de envio. Obrigatoriedade e limites do campo são uma definição separada, em L03. |
| RN02 | A solicitação gera a notificação diretamente para o entregador. | Não apresentar lista intermediária para escolher um entregador. O vínculo de destino ainda precisa da decisão L01. |
| RN03 | O envio cria um registro real no serviço mockado compartilhado. | Entregador e Admin leem a mesma solicitação criada pelo Solicitante; uma mudança de tela isolada não satisfaz a regra. |
| RN04 | O Entregador deve ser notificado da solicitação. | Escolher e justificar o canal em P04; o envio é sempre simulado. |
| RN05 | O Admin lista todos os contatos solicitados/mensagens disparadas e seu atendimento. | Cada solicitação precisa indicar se foi atendida ou não. |
| RN06 | O Admin pode filtrar a lista, pelo menos por status. | Disponibilizar o filtro de atendimento; filtros adicionais dependem de P02. |
| RN07 | Telefone do entregador e telefone do solicitante são dados distintos. | O primeiro é interno e visível no Admin; o segundo aparece na notificação para retorno. Não reutilizar um campo para os dois papéis. |
| RN08 | Login é opcional no teste. | O fluxo principal pode funcionar sem autenticação. |
| RN09 | As visões dos três perfis ficam separadas. | Cada perfil tem sua própria tela/contexto, com informações e ações pertinentes. |

Restrições adicionais da seção 2: notificações sem envio real; sem banco ou persistência entre sessões; sem confirmação automática de atendimento; sem histórico/avaliação do entregador ou mapas/rastreamento. O registro operacional exigido no Admin continua fazendo parte do MVP.

## 3. Pendências propositais do briefing

P01–P04 foram **decididas para a primeira versão**, na seção 5. A tabela abaixo preserva as propostas iniciais para rastrear a evolução; não indica aprovação externa das escolhas.

| ID | Pergunta do briefing | Proposta inicial e justificativa | Impactos se adotada |
| --- | --- | --- | --- |
| P01 | O que define que uma solicitação foi atendida? | Marcação manual pelo Entregador após o retorno de contato. Reconhece uma ação humana e evita presumir atendimento por leitura, envio ou tempo decorrido. | Definir ação de confirmação, responsável e momento; refletir o novo status no Admin. A participação do Admin e a possibilidade de reabrir continuam por definir. |
| P02 | Que filtros o Admin tem além de status? | Busca por código do pedido e filtro por período de criação, para localizar um contato e acompanhar a operação de um intervalo. | Definir correspondência da busca, limites do período e combinação com status. Priorizar o filtro obrigatório antes dos adicionais. |
| P03 | Como é o estado vazio do Entregador? | Mensagem “Nenhuma solicitação recebida”, com orientação de que novos contatos aparecerão ali. Evita confundir ausência de demanda com erro. | Distinguir ausência inicial, lista sem pendentes e falha de carregamento. |
| P04 | Qual é o canal de notificação? | Notificação dentro da aplicação, simulada. Permite demonstrar a entrega sem credenciais, custo de provedor ou uso de telefone pessoal; o Solicitante recebe confirmação e o Entregador vê o contato no próprio produto. | Exige que o Entregador esteja no aplicativo. Em uso real, alcance fora da aplicação precisaria ser validado. Não usar SMS, push ou WhatsApp reais. |

## 4. Lacunas adicionais e hipóteses

| ID | Lacuna | Hipótese/proposta para avaliação | O que precisa ser definido |
| --- | --- | --- | --- |
| L01 | Como determinar o entregador sem validar o pedido e sem lista de escolha? | Um entregador fictício previamente associado ao contexto da loja/sessão de demonstração. O código permanece apenas uma referência. | Confirmar a regra de associação e como demonstrá-la. Não inventar consulta a uma base de pedidos ou derivar telefone a partir do código. |
| L02 | Quais configurações o Admin pode alterar? | Começar com configurações relacionadas ao canal simulado e ao contexto fictício de atendimento, caso façam sentido após L01/P04. | Definir campos, valores permitidos e efeito observável. A existência da área é obrigatória; esses campos são apenas sugestão. |
| L03 | Quais campos do formulário são obrigatórios e quais validações locais existem? | Código de referência, telefone de retorno e mensagem, com orientações claras. Nome do solicitante/loja pode facilitar identificação, mas não é exigência explícita. | Obrigatoriedade, formatos, limites e mensagens. Distinguir preenchimento/formato de consulta de existência do pedido, proibida como exigência pela RN01. |
| L04 | Como navegar entre os perfis sem login? | Entrada de demonstração com seleção de perfil e páginas separadas. | Forma de troca e contexto fictício. Separação visual não equivale a autorização real. |
| L05 | O compartilhamento deve funcionar também em abas distintas? | Navegação entre perfis na mesma instância, mantendo os dados em memória, atende a uma demonstração básica. | Confirmar se múltiplas abas são necessárias. Não prometer sincronização entre abas/dispositivos sem implementá-la. |
| L06 | Como tratar reenvio, duplicidade e falha de notificação? | Evitar múltiplos envios durante uma operação; preservar os campos quando houver erro. | Política de repetição, consistência entre registro e notificação e mensagem de recuperação. Falha de entrega não significa atendimento. |
| L07 | Qual prazo deve orientar o planejamento? | O PDF menciona 7 dias corridos para entrega e 2 horas para construção. | Confirmar com a pessoa responsável se as 2 horas são uma sessão específica e como entram a apresentação e os 15 minutos de uso. Não tratar as duas indicações como equivalentes. |
| L08 | Como a sessão começa e termina? | Coleção vazia no início para evidenciar a solicitação criada na demonstração. | Uso de dados iniciais, reinício e comportamento ao recarregar. Não exigir persistência entre sessões. |

As lacunas orientam o alinhamento e as escolhas durante a construção; não impedem documentar os requisitos explícitos. Não constituem autorização para aumentar o escopo do MVP.

## 5. Decisões adotadas

Decisões de implementação adotadas em 12/11/2026 no pedido de primeira versão. São hipóteses do protótipo, abertas à avaliação de produto.

| ID | Decisão adotada e justificativa | Impacto verificável |
| --- | --- | --- |
| P01 | Somente o Entregador confirma atendimento após retornar o contato, em diálogo com confirmação/cancelamento. Admin acompanha; não reabre nem atende pelo Entregador. | Ler um aviso, copiar telefone ou esperar não muda status. Confirmar atualiza as três visões. |
| P02 | Status, busca parcial por referência/código/nome/loja sem distinguir maiúsculas e período de criação (toda a sessão ou hoje no fuso local). Filtros se combinam na URL. | Limpar filtros recupera a lista; busca vazia não exclui registros. |
| P03 | Estado inicial “Nenhuma solicitação recebida”, com orientação sobre novos avisos; filtro sem resultados tem mensagem diferente. | O primeiro envio substitui o vazio por um cartão de contato. Falhas não são apresentadas como lista vazia. |
| P04 | Caixa de avisos dentro do aplicativo, explicitamente simulada. Criação do registro e do aviso ocorre na mesma operação. | Sem SMS, ligação, push, WhatsApp, credenciais ou requisição externa. Telefone pode ser copiado; o protótipo não realiza retorno real. |
| L01 | Um entregador fictício associado à operação da demonstração, definido nas configurações. | Referência livre não consulta pedidos nem altera o destino. Não há lista intermediária de entregadores. |
| L02 | Admin altera nome da loja, nome/telefone interno do entregador e disponibilidade para novos contatos. | Novos registros capturam o novo contexto; anteriores preservam o contexto original. Pausar bloqueia novos envios sem apagar contatos; retomar permite enviar. |
| L03 | Referência obrigatória de 1–40 caracteres, mensagem de 5–500 caracteres e telefone brasileiro com DDD de 10–11 dígitos. Nome é opcional, até 60 caracteres; sem nome usa-se a loja. | Valida-se preenchimento/formato, nunca existência de pedido ou titularidade de telefone. Pontuação telefônica é removida; texto alfabético não é aceito. |
| L04 | Rotas `/`, `/entregador`, `/admin` e `/configuracoes`, com seletor de perfil para demonstração. | Informações próprias por visão; seleção de perfil não é autenticação. O protótipo não é uma fronteira de autorização para produção. |
| L05 | Um serviço em memória e assinatura por `useSyncExternalStore`, compartilhado pelas rotas na mesma instância/aba. | Navegar pelo seletor preserva dados. Abas/dispositivos independentes não sincronizam. Sem servidor de dados ou banco. |
| L06 | Botão de envio desabilitado durante a operação; sucesso após criação; erro mantém campos. Pausa e validação inválida não criam registros/avisos. | Duplo clique comum gera um registro, verificado no navegador. Reenvio intencional posterior pode criar outro contato; não se faz deduplicação por conteúdo. Reinício invalida operações em voo. |
| L08 | Sessão começa vazia. “Preencher com dados de exemplo” só preenche o formulário; enviar é uma ação separada. Recarregar apaga dados/configurações. Reinício explícito exige confirmação. | Nada é persistido entre sessões, e não há números operacionais fictícios na interface. |

L07 permanece pendente de alinhamento com a pessoa recrutadora: não assumimos um prazo ou uma interpretação para os dois horizontes citados no briefing. A implementação usa IA na composição, código, testes e revisão visual; não houve validação humana externa das hipóteses.

Documentos associados: [primeira versão](../primeira-versao.md), [fluxos](fluxos.md), [requisitos](requisitos.md), [critérios de aceite](criterios-aceite.md) e [design](../design/README.md).

## 6. Histórico de decisões e alterações

| Data | Referência | Registro | Motivo/impacto |
| --- | --- | --- | --- |
| 2026-11-12 | Documentação inicial | Requisitos e regras extraídos do PDF; P01–P04 e L01–L08 registrados em aberto. | Permitir construção com rastreabilidade, sem apresentar hipóteses como regras já validadas. |

| 2026-11-12 | Primeira versão | P01–P04 e L01–L06/L08 decididas; três perfis, serviço em memória e configurações implementados. | Tornar demonstrável o fluxo completo; L07 permanece em aberto. |

Para novas entradas: informar data, referência, decisão anterior quando houver, nova decisão, justificativa e impacto. Preservar o histórico mesmo quando a escolha anterior for substituída.

## 7. Definição da evolução — 15/11/2026

O [pacote de definição](../definicao-chama/README.md) registra o novo alinhamento de produto e design. Esta seção não altera a implementação ou os resultados de teste da v1. RN01–RN09 permanecem fixas; os critérios E01–E14 do pacote são prospectivos.

| Referência | Evolução acordada | Impacto |
| --- | --- | --- |
| D01–D03 | Três apps com entradas independentes, identidades fictícias e várias duplas de uma loja por entregador. Referência continua livre e destinatário predefinido. | Substitui a alternância global do piloto na experiência futura; preservar compartilhamento do mesmo registro. |
| D04 | Atendimento significa conversa realizada, declarada pelo entregador; não tentativa de ligação ou solução da entrega. | Abrir discador, ler aviso e passagem de tempo não atendem o contato. |
| D05–D08 | Formulário único, contato habitual por loja neste navegador, aviso de repetição com reenvio consciente e painel inferior do entregador. | Preferência local é exceção explícita; registros operacionais continuam no mock em memória. |
| D09–D10 | Admin com Agora/lista, atividade e linha do tempo; atenção após 15 minutos como hipótese. | Não apresentar o limiar como SLA validado. Filtros adicionais seguem para revisão. |
| D11–D12 | Apoio operacional e pausa por loja foram incluídos, retirados por Gabriel e depois expressamente retomados. Estado final: ambos em escopo da evolução. | Pausa mantém efeito funcional das configurações; apoio é extensão escolhida. Admin registra ciência, loja vê “Operação avisada”, contato continua pendente. Repetição do apoio e retirada do destaque seguem em Q02. |
| D13–D16 | Chama nos três apps; laranja/grafite, urbano e alto astral; chama mínima, ilustrações humanas e um tema principal após comparação. | Direção aprovada não equivale à aprovação do desenho ou dos tokens propostos. Linear retirado das referências. |
| D17–D18 | Revisão por IA separada da criação; síntese e diário de IA distintos. | Não alegar teste com usuários ou validação humana externa. |
| B01–B07 | Detalhes próprios de participantes, cadastros, vínculos avançados, orientação pelo Admin, reabertura, dois temas e case de portfólio ficam no backlog. | Não ampliar telas ou engenharia sem priorização. |
| D19 | Deploy discutido e adiado; candidata com três publicações e mock remoto em memória. | Não contratar, publicar nem introduzir banco nesta entrega. Condições de hospedagem ainda não verificadas na conta. |
| D20 | Na execução, Gabriel apontou Auto Layout incorreto no Figma e propôs Paper, conectando o Desktop ao Codex. Material reconstruído no Paper e exportado para PDF/HTML. | O arquivo Figma permanece como rascunho substituído, sem validação visual final. O handoff passa a referenciar o arquivo de design atual e o catálogo futuro. Nenhum plano foi atualizado. |

Os documentos antigos preservam seu contexto histórico. Para as decisões da evolução, consultar a [matriz atual](../definicao-chama/04-decisoes-backlog.md). Regras ainda em aberto devem ser revisadas antes de implementar a respectiva jornada.

## 8. Revisão da entrega de produto — 15/11/2026

A [entrega 02, v0.3](../entrega-chama/README.md) registra o alinhamento vigente da evolução. Esta seção prevalece sobre decisões anteriores conflitantes da seção 7, sem alterar o comportamento ou os resultados da v1.

| Referência | Decisão vigente | Consequência |
| --- | --- | --- |
| D21/D27 | Central privada no Notion, capítulos separados, matrizes consultáveis e diagramas visuais com fonte editável no Paper. | Cópias e exports identificam revisão; sincronização Paper parcial por limite semanal real do MCP. |
| D22 | Claro e escuro planejados desde o sistema, com opção Sistema e preferência por app. | Substitui a escolha anterior de implementar um único tema; dois temas deixam de ser backlog. |
| D25 | Um pedido de apoio e uma ciência por contato; ao confirmar conversa, o sinal deixa de exigir ação e preserva histórico. | Q02 resolvida. Admin continua sem atender pelo entregador. |
| D26 | Busca por referência e filtros separados de status, loja e entregador, combinados. | Q03 resolvida; vazio, limpeza e retorno do detalhe especificados. |
| D29 | Apoio e pausa por loja mantidos por confirmação explícita na revisão do plano. | Ambos fazem parte dos fluxos da evolução. |
| D30 | Brasa e Sinal rejeitadas; Gabriel pediu para adiar as telas. | Não ampliar essas propostas ou inferir aprovação visual. |
| D31 | Loja web desktop responsiva; entregador PWA orientado ao celular; Admin web desktop responsivo. | Corrige o enquadramento inadequado da loja como interface de celular. |
| D32 | shadcn/ui já presente no Chama como base e B-Boss como referência arquitetural. | Inventariar e adaptar padrões antes de criar componentes; não copiar marca ou recursos fora do desafio. |

Limites de preenchimento herdados do piloto foram explicitados em produto e F01. O alerta de referência repetida compara texto literalmente após remover espaços nas extremidades, preservando caixa, espaços internos e zeros à esquerda. “0” é válido. Isso não consulta existência de pedido.

E15/E16 acrescentam tema independente e filtros separados aos critérios prospectivos E01–E14. A revisão independente por API OpenAI foi executada para documentos e diagramas; não substitui aprovação humana ou teste funcional. Logo e nova direção visual permanecem para a etapa própria. Nenhum código de aplicação, dependência, commit, push ou deploy foi realizado nesta entrega.


## 9. Foundation v0.1 — documentação do código atual — 15/11/2026

O portal `apps/docs` documenta os três aplicativos Nx atuais e reutiliza `@chama/ui`. A escolha de uma quarta entrada no mesmo workspace foi confirmada por Gabriel; não cria biblioteca independente nem altera RN01–RN09 ou decisões P01–P04.

**Estado observado nesta etapa histórica (superado pela seção 12):** os apps então compartilhavam contratos e implementação do mock, mas cada app possuía sua própria instância em memória. RN03 continuava pendente na evolução Nx. O piloto integrado em `src` permanece histórico e não comprova sincronização entre os apps atuais. O portal separa esses estados e importa este arquivo diretamente, sem uma segunda versão normativa.

A interface atual usa Manrope e coral provisórios. O estudo B — Ritmo de bairro foi selecionado para continuar a marca, com paleta aberta; não foi aplicado aos apps. A documentação registra somente tokens e componentes existentes. Esta Foundation não implementa tema escuro, backend compartilhado, apoio, pausa ou configurações ausentes da revisão Nx.

Entrega, verificações e evidências: [Foundation v0.1](../entrega-chama/foundation-v01.md). Deploy permanece adiado. A demonstração humana da WeFit e a integração completa do MVP não são declaradas concluídas pela documentação.


### Complemento — tema do portal

A pedido de Gabriel, o portal passou a oferecer switch claro/escuro com preferência local do navegador. Os valores escuros são uma extensão de apresentação de `apps/docs`, não aprovação de tokens da marca ou implementação de tema nos três apps do produto. A limitação de tema registrada na entrega original da Foundation acima descreve aquela revisão anterior.


## 10. Central de produto — migração editorial do Notion

As decisões posteriores registradas no Notion são incorporadas sem alterar RN01–RN09. Origem: Decisões e backlog e Marco 02, v0.5, consultados na migração. O padrão de diagrama aprovado não representa aprovação automática de todos os comportamentos.

| Referência | Decisão vigente | Consequência |
| --- | --- | --- |
| D33 | Draw.io para os originais dos diagramas; Notion para apresentação e comentários na entrega anterior. | Paper permanece histórico. Os arquivos portáveis por assunto preservam suas revisões; corrige a situação antiga de D21/D27. |
| D34 | Padrão do Marco 01 aprovado e continuidade autorizada. | A expansão de fluxos, estados, jornadas, arquitetura e matrizes foi entregue para revisão; não equivale a requisitos aprovados ou implementação concluída. |
| D35 | Consolidação e apresentação final foram adiadas naquele marco. | Esta migração não cria deck final nem retoma funcionalidades dos apps por consequência editorial. |
| D36 | Gabriel escolheu central de produto no portal, com case na entrada, essencial conectado e manutenção futura no repositório. | O Notion é preservado como fonte histórica; sem sincronização automática. Carbon orienta árvore lateral e hierarquia. Diagramas web exploráveis mostram caminho principal e exceções sob demanda. |
| D37 | F01 web com três diagramas completos e conectados, preservando a estrutura dos originais draw.io e explicações junto às decisões. | Primeiro fluxo exemplar para revisão antes de expandir os demais. Preparar a documentação enquanto os apps são construídos, sem novos selos de construção nem aprofundamento editorial nesta rodada. Não altera regras de negócio. |
| D38 | Central ampliada autorizada: experiência F02–F05, V00/jornadas/blueprint, arquitetura A01–A03, estados S01–S03, critérios E01–E16 e Input/Status/Feedback reais. | Incluir documentação de apoio e pausa. Antecipar estrutura e corrigir fatos conforme o checkout, sem implementar funcionalidades dos apps, reescrever fontes históricas, acrescentar selos de construção ou preparar apresentação final. |

Regras de negócio continuam canônicas neste arquivo. A página de decisões do portal extrai seus trechos daqui. O conteúdo editorial fica versionado com o app docs; fontes e revisões são identificadas. A interpretação atual distingue piloto histórico, especificação de evolução e implementação Nx.

**Atualização de marca:** o kit final C — Assinatura foi concluído na frente própria (commit bbc2be9). Isso supera a situação histórica do estudo B descrita na seção 9, mas não aplica o kit aos apps ou substitui os tokens atuais. O inventário do portal identifica esse estado sem alterar os assets.

O portal continua disponível em preview privado via Tailscale, conforme solicitação posterior de Gabriel. Isso não conclui hospedagem/integração do MVP. Registro desta entrega: [Central de produto](../entrega-chama/portal-notion.md).

## 11. Reconstrução do solicitante — 16/11/2026

Escolhas explícitas de Gabriel: foco no envio rápido, formulário sempre visível no desktop com acompanhamento ao lado; nome/telefone editados mantidos apenas na sessão, separados por loja; envio limpa referência/mensagem; todas as pendências, recentes primeiro; diálogo de duplicidade com consulta ou reenvio consciente. Rascunho preservado ao consultar histórico/detalhes. Recarregar reinicia dados e preferências desta sessão.

Esta revisão mantém o mock local por app, sem autenticação, notificações reais ou sincronização entre perfis. Código de pilotos foi aposentado com checkpoint Git e instruções em [recuperação](../architecture/legacy-recovery.md). A mudança substitui a descrição anterior de limite de três pendências e restauração do contato após enviar.

## 12. Mock compartilhado por HTTPS — 16/11/2026

Escolhas confirmadas por Gabriel nesta entrega: um serviço em memória compartilhado entre loja, entregador e admin; atualização imediata por SSE; preview HTTPS privado pelo Tailscale existente. A sessão começa com exemplos, recarregar páginas preserva os registros e reiniciar a API restaura os exemplos. O admin pode limpar ou restaurar a demonstração com confirmação explícita, afetando todos os apps conectados. Isso substitui o ciclo de registros locais por app descrito na seção 11; rascunhos e preferências da loja continuam locais.

RN03 passa a ser atendida pelo transporte compartilhado. Escopo: criar contato, receber aviso interno simulado, confirmar conversa e atualizar histórico e métricas. Reenvios da mesma operação não duplicam registros; uma sessão reiniciada rejeita tentativas antigas. Falha de rede mantém os últimos dados com aviso, preserva o formulário e não enfileira envios nem apresenta sucesso sem confirmação. Reconectar busca o estado atual completo.

Cenários explícitos `scenario` permanecem locais e identificados, sem alterar a sessão compartilhada. Sem banco, autenticação de produção, notificações externas, pausa, apoio ou publicação pública nesta entrega. O adiamento de deploy da decisão D19 é substituído apenas para o preview privado autorizado nesta conversa. [Contrato e verificação](../architecture/shared-service.md).

## 13. Acabamento do solicitante — 16/11/2026

Gabriel escolheu concluir a experiência completa do solicitante para demonstração, priorizando desktop e lapidando a composição existente. Histórico em tabela no desktop e cartões abaixo de 768 px; detalhes permanecem em modal. Tabela, filtros e toasts da B-Boss orientam componentes compartilhados em `packages/ui`, disponíveis para adoção posterior pelo admin, sem migrá-lo nesta etapa.

Histórico: busca por pedido ou mensagem, situação, períodos Todos/Hoje/7/30 dias, filtros ativos removíveis, limpeza, ordenação e páginas de 10/25/50 registros. Padrão: todos os períodos/situações, dez registros e criação decrescente. Pedido e Ação são colunas fixas; Mensagem, Situação e Solicitado em podem ser ocultadas. Filtros, ordenação, página, tamanho e colunas ficam na URL, sem localStorage. Alterar consulta/ordenação/tamanho retorna à primeira página; alterar colunas preserva a página. Limpar filtros preserva apresentação e ordenação.

CSV exporta todos os resultados filtrados, na ordenação atual e somente com as colunas de dados visíveis, sem Ação. Mensagens são completas; aspas/quebras são preservadas e conteúdo interpretável como fórmula é tratado como texto. Sem resultados, a exportação fica indisponível. O histórico distingue ausência inicial de contatos e consulta sem correspondências.

Sucesso do envio usa toast com identificação do pedido e ação “Ver solicitação”, mantendo o formulário pronto para novo pedido. Nome/telefone permanecem na sessão; referência/mensagem são limpas e as pendências atualizadas. Validação e falhas de envio continuam junto do formulário. Toasts não tomam foco ao aparecer, pausam por hover/foco e permitem fechamento; abrir/fechar o detalhe por essa ação mantém uma rota de foco utilizável.

A API compartilhada integrada em paralelo foi preservada conforme a seção 12. Esta etapa não acrescenta serviço, autenticação, notificações externas ou ações de cancelar/editar/confirmar pelo solicitante. [Componentes e contratos](../../packages/ui/README.md).


## 14. Portfólio público e isolamento por visitante — 16/11/2026

A publicação autorizada usa Vercel Hobby para a Central, apresentação e três apps; a API permanece em memória na VPS existente, em processo separado do preview privado. O caminho `/api` mantém a mesma origem para os navegadores e encaminha o tráfego por HTTPS a uma porta dedicada de Tailscale Funnel. Isso substitui o adiamento de publicação pública descrito nas seções anteriores, preservando seus registros históricos.

Cada visitante tem uma sala em memória compartilhada pelas suas abas, identificada por cookie HttpOnly/Secure. Outros navegadores recebem salas distintas. Limpar/restaurar afeta somente essa sala. Duas horas de inatividade expiram a demonstração; há limites de 100 salas e 500 contatos por sala. Expiração ou reinício não reenviam formulários automaticamente. A retomada é explícita e preserva o rascunho. Não há banco, login de produção ou notificação externa. [Contrato e operação públicos](../architecture/public-portfolio.md).

A trilha de apresentação reserva 12 minutos para problema, escolhas, produto, linguagem, construção com IA e evidências. Depois, até 15 minutos de exploração pela pessoa avaliadora. Preparação e testes técnicos não equivalem a apresentação realizada ou pesquisa com usuários.


## 15. Integração das configurações do Admin — 16/11/2026

A interface da frente própria do Admin foi integrada a partir de cópia somente leitura do checkout revisado, preservando seu preview e trabalho local. O registro de origem está em [admin-import.json](../evidence/chama-portfolio/admin-import.json). O acesso normal usa a API; `scenario` e `settingsScenario` explícitos preservam os cenários locais isolados.

Neste recorte, L02 passa a ser disponibilidade por loja com motivo obrigatório para pausa e um tempo de atenção inteiro positivo para a operação. Isso substitui os campos de nome/telefone configuráveis da primeira v1: participantes continuam fictícios e fixos. Pausar bloqueia novos registros no servidor; retomar permite enviar o formulário preservado. Outra loja continua disponível, contatos anteriores podem ser confirmados e retries de uma operação já aceita devolvem o mesmo registro mesmo durante a pausa. O tempo de atenção apenas destaca pendências; não é SLA nem confirmação automática.

Configurações acompanham a sala do visitante e são atualizadas por SSE. Recarregar preserva os valores enquanto a sala existir; limpar/restaurar a demonstração os reinicia. Preferências de colunas/densidade/página pertencem ao navegador e não alteram dados operacionais. Sem apoio integrado ou edição/cancelamento de contatos pelo Admin.


## 16. Operação pública única e Entregador instalável — 16/11/2026

Escolha explícita de Gabriel: Loja e Admin no computador e Entregador no celular compartilham a mesma operação fictícia, sem login, código ou pareamento. Isso substitui o isolamento por visitante e a expiração após duas horas das seções 14–15. Todos os navegadores veem contatos e configurações comuns, respeitando os participantes fixos. O limite é de 500 contatos na operação pública; retry idempotente permanece válido no limite.

Limpar ou restaurar é manual no Admin, com aviso e confirmação de que afeta todas as pessoas e dispositivos. Reiniciar o processo também restaura exemplos e configurações. A memória não persiste após reinício; não há banco ou serviço pago novo. O identificador da operação muda no reset e rejeita escritas antigas. `POST /api/demo/session` permanece compatível como leitura dos metadados comuns, sem cookie de isolamento.

O Entregador é um PWA instalável no Android e iPhone, permanece acessível pelo navegador e exige conexão. Manifesto, ícones e instruções seguem a identidade existente. Sem service worker, cache offline, push ou fila de mutações. Ao voltar ao primeiro plano ou recuperar conexão, os apps consultam dados atuais e recuperam o SSE; reenvio após falha continua explícito. A publicação pública e os previews privados mantêm processos separados.


## 17. Entregador atualizado e frentes separadas — 16/11/2026

Gabriel confirmou o preview de 15443 como interface correta: superfícies cinza escuras, carrossel, confirmação por gesto/teclado, notificações internas e horários de Brasília. Essa interface substitui o Entregador claro da publicação anterior. Seus componentes passam a consumir a API comum, inclusive o tempo de atenção do Admin. Conversas recentes mostram três itens inicialmente e permitem carregar mais, sem descartar o histórico analítico da API. Ler um aviso ou abrir o discador continua separado da confirmação de conversa. Avisos locais de registros removidos são descartados no reset.

Escolha explícita: adotar Gabriel, Z Deli, Holy Burger e Osnir Hamburger nos três apps. Dados e telefones continuam fictícios, sem integração com essas empresas. Os identificadores de loja existentes são preservados, com jardim acrescentado; o identificador técnico anterior do entregador é mantido para compatibilidade. Os três restaurantes estão vinculados ao mesmo entregador.

As frentes usam endereços separados da Vercel, sem compra de domínio. Loja, Entregador e Admin mantêm /api na própria origem, encaminhando para a mesma operação pública em memória. A Central mantém o endereço existente e passa a apontar para as frentes; as rotas anteriores continuam acessíveis. Manifesto do Entregador usa a raiz do seu endereço. PWA continua online, sem push, service worker ou fila automática.

## 18. Prova de conceito de Web Push — 16/11/2026

Gabriel aprovou implementar a possibilidade estudada de Web Push, com pedidos
fictícios e adesão explícita do aparelho. Este recorte substitui a ausência de
push/service worker das seções 16–17 somente no preview da prova de conceito.
Preserva a operação compartilhada; QR code/link temporário vincula o recebimento
ao entregador, sem introduzir login ou salas isoladas.

O convite é de uso único e vale dez minutos; o vínculo dura duas horas e termina
em reset/reinício. Avisar na nova solicitação e uma vez ao atingir o limite atual
do Admin, mesmo após visualizar, enquanto a conversa continuar pendente. Loja e
pedido aparecem no push; os demais detalhes ficam no app. Abrir seleciona o card
sem confirmar conversa. Falha no push não descarta a solicitação ou provoca novo
registro. Exemplos iniciais não são reenviados. O preview não é evidência de
funcionamento físico em Android/iPhone ou de entrega garantida.

[Contrato, configuração e validação](../architecture/courier-push.md).

Revisão de localização: Gabriel pediu remover o botão e o modal de conexão da
Loja e colocá-los no PWA do Entregador. A ação “QR Code” fica ao lado das
notificações; o convite usa a origem/basepath do próprio PWA. A geração, validade
e vinculação ao destinatário continuam com os contratos existentes.

Revisão de interação: QR passa a ser somente um ícone cinza em botão circular.
A gaveta substitui o modal, com QR, explicação e cópia no final do campo; sem
download ou geração manual de convite. A oferta de permissão aparece na entrada
do Entregador, com solicitação nativa no toque por exigência do navegador. Não
depende de QR e não há ação “Avisos no celular” no menu. Permissão existente
reconecta o vínculo da operação; no iPhone, orientar abrir pela tela inicial.

“Conversas anteriores” substitui “Conversas recentes”. Selecionar uma conversa
confirmada usa o mesmo destaque “Em foco” e movimento da lista de pendências;
o carrossel contém todo o histórico, mesmo quando a lista exibe apenas a primeira
página. Abrir ou navegar no histórico não altera a confirmação.

Revisão de foco e estado vazio: navegar no carrossel conserva uma linha “Em foco”,
mesmo além do bloco já exibido. Tocar novamente nessa linha desmarca a conversa e
volta ao estado sem seleção. A lista de conversas anteriores tem scroll infinito
virtualizado; selecionar pelo carrossel não depende da paginação visual. Sem
pendências, a seção correspondente é omitida. O empty state ganha respiro e só
anima texto e ilustração juntos, com tratamento de imagem pronta/falha e movimento
reduzido. [Recorte e verificação](../evidence/courier-push/history-motion/README.md).

Publicação autorizada: Gabriel pediu subir o Entregador na Vercel para testar o
fluxo completo como PWA. Web Push passa a estar habilitado também na operação
pública demonstrativa, com adesão explícita do aparelho, sem transformar o
protótipo em operação de produção. Contatos e configurações existentes foram
preservados na migração. [Verificação pública e roteiro físico](../evidence/courier-push/public-pwa/README.md).

Ação de instalação: após pedido de Gabriel para seguir a B-Boss, o drawer do QR
passa a oferecer “Instalar app”. Chrome/Edge elegíveis usam o evento nativo
capturado desde a entrada; iPhone mostra passos no mesmo drawer, também na
orientação inicial. A ação some em standalone ou após `appinstalled`. Não abre
outro modal da aplicação nem repete um evento de instalação já consumido.
[Reuso e verificação](../evidence/courier-push/install-action/README.md).


## Recuperação do Entregador

Leitura lenta usa skeleton; com dados disponíveis, falhas curtas preservam a tela. Após cinco segundos de interrupção, mostrar um único aviso neutro no contato selecionado ou a ilustração de reconexão na área vazia, sem afirmar “tudo em dia”. Leituras transitórias admitem duas tentativas adicionais (1 e 3 segundos), pausam sem rede e repetem a consulta a cada quinze segundos somente enquanto houver erro. Confirmação não tem fila ou retry automático; resposta incerta exige reconsulta. Mudança de operação descarta snapshots anteriores e revalida alvos de push. Sem dados, erro final tem explicação e tentativa manual; imagem nunca bloqueia texto/ação.


## Retomada móvel e alertas de atenção — 16/11/2026

Após feedback de Gabriel, o Entregador reconcilia contatos e configurações a cada retorno do segundo plano, com skeleton enquanto espera e sem um corte fixo por duração da inatividade. Preservar seleção e leitura dentro da mesma operação; recriar estados transitórios de gestos e drawers. Não recarregar a página inteira nem repetir confirmações. Links de push resolvidos são consumidos uma vez, evitando que avisos antigos reapareçam após reset ou retomada.

Alertas de tempo voltam ao drawer, separados dos avisos de chegada e com leitura independente, sem duplicação por atualização. Ler continua diferente de confirmar uma conversa. [Comportamento e limites](../architecture/entregador-retomada.md).


## Instalação móvel direta e skeleton do header

Gabriel pediu corrigir o skeleton dos botões do header e acionar a instalação diretamente no dispositivo móvel, sem drawer intermediário. O QR permanece no desktop. Navegadores sem instalação programática recebem orientação no próprio header; no Safari, indicar Compartilhar e Adicionar à Tela de Início. Não afirmar instalação concluída antes do evento do navegador. A ação móvel já instalada é ocultada também no skeleton.
