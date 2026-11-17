# Requisitos do produto — Chama

> **Documento histórico:** veja a [primeira versão](../primeira-versao.md) e suas escolhas na seção 5 do [histórico de decisões](historico-decisoes.md). As seções abaixo preservam a especificação original. Para o comportamento da entrega, consulte as [regras vigentes](../../regras.md).

## 1. Fonte e estado

Base: [desafio-wefit_3.pdf](https://drive.google.com/file/d/1ItUDhsEGV5JfOsER3X8_MwW1Jv9NjNKq/view), consultado em 12/11/2026. Os números de seção abaixo se referem ao PDF. A documentação especifica o comportamento esperado; não atesta implementação.

As regras fixas e as decisões vigentes têm sua referência central em [regras.md](../../regras.md). As propostas históricas não ampliam automaticamente o escopo obrigatório.

## 2. Problema e objetivo

Hoje, operadores de lojas parceiras entram em contato diretamente com o celular pessoal do entregador, sem controle operacional e expondo seu número. A WeFind precisa de um caminho estruturado para pedir retorno e acompanhar os contatos solicitados. O cenário e os dados são fictícios (seções 5 e 6).

O Chama deve permitir que o Solicitante informe uma referência de pedido e peça contato, que o Entregador receba os dados para retornar e que o Admin acompanhe solicitações e atendimento. O fluxo precisa funcionar com dados compartilhados; telas independentes com resultados apenas visuais não atendem ao teste.

O briefing não estabelece metas numéricas de redução de chamadas ou tempo de atendimento. A evidência de sucesso do MVP é a execução do fluxo descrito nos [critérios de aceite](criterios-aceite.md).

## 3. Perfis e necessidades

| Perfil | Necessidade | Informações e ações esperadas |
| --- | --- | --- |
| Solicitante | Pedir retorno sobre um pedido sem acessar o telefone pessoal do entregador. | Informar a referência e os dados necessários ao retorno; enviar a solicitação e receber feedback. |
| Entregador | Receber contexto suficiente para retornar o contato. | Ver referência do pedido, telefone do solicitante e mensagem; acessar a notificação simulada. A confirmação de atendimento depende de P01. |
| Admin | Acompanhar o acionamento e o atendimento da operação. | Ver todas as solicitações, seus status, telefone interno do entregador, filtros e configurações. |

Cada perfil deve ter uma visão separada (RN09). A eventual seleção de perfil serve à demonstração e não exige login (RN08).

## 4. Escopo

### MVP obrigatório

- Três visões distintas: Solicitante, Entregador e Admin.
- Solicitação de contato com código do pedido como referência, sem consulta de existência e sem seleção intermediária de entregador.
- Registro funcional em um serviço mockado compartilhado.
- Notificação simulada para o Entregador, com canal escolhido e justificado.
- Admin com configurações, listagem completa e indicação de atendimento.
- Filtro por status no Admin.
- Telefones de solicitante e entregador representados separadamente.
- Decisões, hipóteses e pendências documentadas durante a construção em `regras.md`.

### Fora do escopo obrigatório

- Banco de dados real e persistência entre sessões.
- Envio real por SMS, push, WhatsApp ou outro provedor.
- Confirmação automática de atendimento.
- Histórico de entregas, avaliação ou rating do entregador.
- Mapa, cálculo de rota ou rastreamento.

Login/autenticação é opcional. Funcionalidades extras só devem ser consideradas após o fluxo obrigatório estar completo (seções 1 e 2).

## 5. Requisitos funcionais

| ID | Necessidade e comportamento esperado | Origem | Pendências relacionadas |
| --- | --- | --- | --- |
| RF01 | Acessar separadamente as visões dos três perfis, sem misturar suas tarefas e informações numa mesma tela. | Seções 2 e 7; RN08, RN09 | L04 |
| RF02 | Informar o código do pedido como referência, sem exigir cadastro prévio ou validar sua existência. | Seção 7; RN01 | L03 |
| RF03 | Solicitar contato diretamente com o entregador, sem uma lista intermediária de seleção. | Seção 7; RN02 | L01, L03 |
| RF04 | Criar uma solicitação no serviço mockado e disponibilizar o mesmo registro nas visões do Entregador e do Admin. | Seção 1; RN03 | L05, L06, L08 |
| RF05 | Notificar o Entregador de forma simulada e mostrar código do pedido, contato do solicitante e mensagem necessários ao retorno. | Seções 2 e 7; RN04, RN07 | P03, P04 |
| RF06 | Listar no Admin todos os contatos solicitados/mensagens disparadas, identificando atendimento ou ausência dele. | Seção 7; RN05 | P01 |
| RF07 | Filtrar a listagem do Admin por status de atendimento. | RN06 | P02, para eventuais filtros adicionais |
| RF08 | Disponibilizar configurações no Admin, com campos e efeitos a especificar. | Seções 2 e 7 | L02 |
| RF09 | Manter o telefone do entregador como dado interno visível no Admin e o do solicitante como contato de retorno na notificação. | RN07 | L03 |
| RF10 | Permitir representar a mudança para atendida segundo uma regra deliberada e documentada, refletindo-a na lista do Admin. | RN05; seção 9 | P01 |

RF10 não determina quem confirma atendimento. Essa escolha deve ser registrada antes de implementar a transição.

## 6. Requisitos de funcionamento e entrega

| ID | Requisito | Origem |
| --- | --- | --- |
| RE01 | Interações devem produzir mudanças reais no estado do serviço mockado; não apenas simular navegação ou sucesso visual. | Seção 1; RN03 |
| RE02 | Os três perfis devem consumir o mesmo estado durante a sessão demonstrada. Persistência entre sessões não é necessária. | Seções 1, 2 e 3 |
| RE03 | Notificações devem ser identificáveis como simulação e não dependem de um envio externo real. | Seção 2 |
| RE04 | Usar IA efetivamente para construir a interface e o serviço mockado. | Seções 1 e 3 |
| RE05 | Manter `regras.md` atualizado ao longo do trabalho, incluindo mudanças de decisão. | Seção 3 |
| RE06 | Entregar a solução e sua documentação no repositório do teste criado pelo GitHub Classroom. | Instruções iniciais |
| RE07 | Apresentar o protótipo, permitir até 15 minutos de interação e explicar hipóteses e pontos para alinhamento com produto. | Seção 4 |

O template fornecido, seu Design System e a stack inicial podem ser usados ou adaptados; seu uso não é obrigatório. Os dois horizontes de tempo citados no PDF estão registrados em L07 para esclarecimento.

## 7. Necessidades de dados do produto

Esta seção registra os dados exigidos pelo briefing. Não é uma descrição de entidades já implementadas nem um contrato de backend. Tipos, identificadores técnicos e validações serão definidos durante a construção.

| Informação | Finalidade | Visibilidade necessária | Origem/limite |
| --- | --- | --- | --- |
| Código do pedido | Contextualizar o contato. | Solicitante, Entregador e Admin. | Seção 7; RN01. Não pressupõe entidade Pedido ou consulta a catálogo. |
| Telefone do solicitante | Permitir o retorno do Entregador. | Notificação do Entregador; coleta/origem a definir. | Seção 7; RN07; L03. |
| Mensagem do solicitante | Explicar a necessidade do contato. | Notificação do Entregador; coleta/origem a definir. | Seção 7; obrigatoriedade e limites em L03. |
| Entregador destinatário | Direcionar a notificação. | Contexto interno do serviço e acompanhamento operacional. | RN02, RN04; vínculo ainda em L01. |
| Telefone do entregador | Dado interno da operação. | Admin; não exibir ao Solicitante. | RN07 e problema descrito na seção 5. |
| Solicitação registrada | Representar o pedido de contato compartilhado. | Entregador e Admin, com feedback de envio ao Solicitante. | RN03, RN05. |
| Status de atendimento | Distinguir atendida e não atendida. | Admin. | RN05, RN06; critério de mudança em P01. |
| Configurações | Representar parâmetros administráveis. | Admin. | Seções 2 e 7; conteúdo em L02. |

Identificador interno da solicitação, data de criação, data de atendimento e nome de loja/solicitante podem apoiar a implementação, mas não são campos fixados pelo briefing. Registrar a decisão se forem adotados, especialmente se habilitarem filtros de P02.

O status de atendimento é diferente da entrega ou leitura de uma notificação. Uma solicitação não pode ser considerada atendida apenas porque foi criada, notificada ou visualizada.

## 8. Prioridade de construção

Ordem sugerida, sem estimativa de prazo:

1. Decidir e registrar L01, P01, P04 e os campos mínimos de L03.
2. Construir o registro compartilhado e demonstrar criação no Solicitante com leitura nas outras duas visões.
3. Completar notificação, confirmação de atendimento e atualização do Admin.
4. Adicionar filtro por status, configurações definidas em L02 e estados vazios/erros.
5. Conferir os cenários obrigatórios, atualizar a documentação e preparar a apresentação.

Filtros adicionais e outros extras vêm depois do fluxo mínimo. Todas as funcionalidades acima permanecem planejadas até que exista evidência de implementação e verificação.

## 9. Glossário

| Termo | Significado |
| --- | --- |
| Chama | Produto fictício para solicitar retorno de contato e acompanhar atendimento. |
| WeFind | Empresa fictícia de entregas atendendo lojas parceiras. |
| Solicitante | Operador da loja que pede contato. |
| Solicitação | Registro do pedido de contato; não equivale a um pedido de entrega cadastrado. |
| Notificação simulada | Representação funcional do aviso ao Entregador, sem envio real a um provedor. |
| Atendimento | Resultado do contato, segundo critério ainda a decidir em P01. |
| Serviço mockado compartilhado | Fonte comum de dados fictícios que sustenta as três visões durante a demonstração. |
